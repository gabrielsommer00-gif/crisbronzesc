import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import type { GalleryItem, PhotoPresentation } from './src/types/crisBronze';

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = process.cwd();
const PHOTOS_DIR = path.resolve(ROOT_DIR, 'public/images/cris-bronze');
const META_DIR = path.resolve(ROOT_DIR, 'data');
const META_FILE = path.resolve(META_DIR, 'cris-bronze-gallery.json');

const ALLOWED_EXT_BY_MIME: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
  'image/gif': '.gif',
};

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);

interface StoredPhotoMeta {
  title?: string;
  caption?: string;
  category?: 'Bronze' | 'Espaço' | 'Rituais';
  aspect?: 'portrait' | 'landscape' | 'square';
  presentation?: PhotoPresentation;
  uploadedAt?: string;
}

type MetaStore = Record<string, StoredPhotoMeta>;

function ensureDirectories(): void {
  fs.mkdirSync(PHOTOS_DIR, { recursive: true });
  fs.mkdirSync(META_DIR, { recursive: true });
}

function readMetaStore(): MetaStore {
  try {
    if (!fs.existsSync(META_FILE)) return {};
    const raw = fs.readFileSync(META_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as MetaStore) : {};
  } catch {
    return {};
  }
}

function writeMetaStore(store: MetaStore): void {
  ensureDirectories();
  fs.writeFileSync(META_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function sanitizeBaseName(name: string): string {
  const base = path.basename(name, path.extname(name))
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return base || `resultado-${Date.now()}`;
}

function clampPresentation(input?: Partial<PhotoPresentation>): PhotoPresentation {
  const clamp = (val: unknown, min: number, max: number, fallback: number): number => {
    const num = typeof val === 'number' && Number.isFinite(val) ? val : fallback;
    return Math.min(max, Math.max(min, Math.round(num)));
  };
  return {
    brightness: clamp(input?.brightness, 90, 115, 100),
    contrast: clamp(input?.contrast, 95, 115, 100),
    warmth: clamp(input?.warmth, 95, 115, 100),
  };
}

function isSafePhotoPath(filename: string): string | null {
  const cleanName = path.basename(filename);
  if (!cleanName || cleanName !== filename) return null;
  const ext = path.extname(cleanName).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) return null;
  const resolved = path.resolve(PHOTOS_DIR, cleanName);
  if (!resolved.startsWith(PHOTOS_DIR + path.sep)) return null;
  return resolved;
}

function formatDefaultTitle(filename: string, index: number): string {
  if (filename === 'marquinha-de-sol-01.webp') {
    return 'Resultado Real — Marquinha Definida';
  }
  const stem = path
    .basename(filename, path.extname(filename))
    .replace(/[-_]+/g, ' ')
    .trim();
  if (!stem) return `Resultado Cris Bronze ${index + 1}`;
  return stem.charAt(0).toUpperCase() + stem.slice(1);
}

function listOriginalPhotos(): GalleryItem[] {
  ensureDirectories();
  const metaStore = readMetaStore();
  const entries = fs.readdirSync(PHOTOS_DIR, { withFileTypes: true });

  const imageFiles = entries
    .filter((entry) => entry.isFile() && ALLOWED_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => {
      const fullPath = path.join(PHOTOS_DIR, entry.name);
      const stat = fs.statSync(fullPath);
      return {
        name: entry.name,
        mtimeMs: stat.mtimeMs,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  return imageFiles.map((file, idx) => {
    const meta = metaStore[file.name] || {};
    const title = meta.title?.trim() || formatDefaultTitle(file.name, idx);
    return {
      id: `orig-${file.name}`,
      filename: file.name,
      title,
      caption: meta.caption ?? 'Fotografia original · Resultado preservado na íntegra',
      category: meta.category || 'Bronze',
      aspect: meta.aspect || 'portrait',
      imageUrl: `/images/cris-bronze/${encodeURIComponent(file.name)}`,
      isProvisional: false,
      presentation: clampPresentation(meta.presentation),
    };
  });
}

async function startServer(): Promise<void> {
  ensureDirectories();
  const app = express();

  app.use(express.json({ limit: '30mb' }));

  // Serve exclusive original Cris Bronze photographs directly from /public/images/cris-bronze
  app.use(
    '/images/cris-bronze',
    express.static(PHOTOS_DIR, {
      maxAge: '1h',
      fallthrough: false,
    })
  );

  // List all original image files in /public/images/cris-bronze/
  app.get('/api/cris-bronze-photos', (_req: Request, res: Response) => {
    try {
      const photos = listOriginalPhotos();
      res.json({
        directory: '/public/images/cris-bronze/',
        count: photos.length,
        photos,
      });
    } catch {
      res.status(500).json({ error: 'Falha ao listar fotografias originais.' });
    }
  });

  // Receive raw original image file directly into /public/images/cris-bronze/ without re-encoding or generative processing
  app.post('/api/cris-bronze-photos', (req: Request, res: Response) => {
    try {
      const body = req.body as {
        filename?: string;
        mimeType?: string;
        dataUrl?: string;
        title?: string;
        caption?: string;
        category?: 'Bronze' | 'Espaço' | 'Rituais';
        aspect?: 'portrait' | 'landscape' | 'square';
        presentation?: Partial<PhotoPresentation>;
      };

      if (!body || typeof body.dataUrl !== 'string') {
        res.status(400).json({ error: 'Arquivo de imagem ausente.' });
        return;
      }

      const match = body.dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/);
      if (!match) {
        res.status(400).json({ error: 'Formato de arquivo inválido.' });
        return;
      }

      const detectedMime = match[1].toLowerCase();
      const base64Payload = match[2].replace(/\s+/g, '');
      const allowedExt = ALLOWED_EXT_BY_MIME[detectedMime];
      if (!allowedExt) {
        res.status(415).json({ error: 'Formato não suportado. Utilize JPG, PNG, WebP, AVIF ou GIF.' });
        return;
      }

      const requestedExt = body.filename ? path.extname(body.filename).toLowerCase() : '';
      const finalExt = ALLOWED_EXTENSIONS.has(requestedExt) ? requestedExt : allowedExt;
      const baseSlug = sanitizeBaseName(body.filename || 'cris-bronze-resultado');

      let finalFilename = `${baseSlug}${finalExt}`;
      if (fs.existsSync(path.join(PHOTOS_DIR, finalFilename))) {
        finalFilename = `${baseSlug}-${Date.now()}${finalExt}`;
      }

      const targetPath = isSafePhotoPath(finalFilename);
      if (!targetPath) {
        res.status(400).json({ error: 'Nome de arquivo inválido.' });
        return;
      }

      const rawBytes = Buffer.from(base64Payload, 'base64');
      if (rawBytes.length === 0 || rawBytes.length > 20 * 1024 * 1024) {
        res.status(400).json({ error: 'Tamanho de arquivo inválido (máximo 20 MB).' });
        return;
      }

      // Write exact unmodified bytes directly into /public/images/cris-bronze/
      fs.writeFileSync(targetPath, rawBytes);

      const metaStore = readMetaStore();
      metaStore[finalFilename] = {
        title: typeof body.title === 'string' && body.title.trim() ? body.title.trim() : formatDefaultTitle(finalFilename, 0),
        caption: typeof body.caption === 'string' ? body.caption.trim() : 'Fotografia original · Resultado preservado na íntegra',
        category: body.category === 'Espaço' || body.category === 'Rituais' ? body.category : 'Bronze',
        aspect: body.aspect === 'landscape' || body.aspect === 'square' ? body.aspect : 'portrait',
        presentation: clampPresentation(body.presentation),
        uploadedAt: new Date().toISOString(),
      };
      writeMetaStore(metaStore);

      const photos = listOriginalPhotos();
      const created = photos.find((p) => p.filename === finalFilename);
      res.status(201).json({ photo: created, photos });
    } catch {
      res.status(500).json({ error: 'Erro ao salvar fotografia original no servidor.' });
    }
  });

  // Update non-destructive presentation metadata (CSS-only presentation, original image file untouched)
  app.patch('/api/cris-bronze-photos/:filename', (req: Request, res: Response) => {
    try {
      const targetPath = isSafePhotoPath(String(req.params.filename || ''));
      if (!targetPath || !fs.existsSync(targetPath)) {
        res.status(404).json({ error: 'Fotografia não encontrada.' });
        return;
      }

      const filename = path.basename(targetPath);
      const body = req.body as Partial<StoredPhotoMeta>;
      const metaStore = readMetaStore();
      const current = metaStore[filename] || {};

      metaStore[filename] = {
        ...current,
        title: typeof body.title === 'string' ? body.title.trim() : current.title,
        caption: typeof body.caption === 'string' ? body.caption.trim() : current.caption,
        category:
          body.category === 'Bronze' || body.category === 'Espaço' || body.category === 'Rituais'
            ? body.category
            : current.category,
        presentation: body.presentation
          ? clampPresentation(body.presentation)
          : current.presentation,
      };
      writeMetaStore(metaStore);

      const photos = listOriginalPhotos();
      res.json({ photos });
    } catch {
      res.status(500).json({ error: 'Erro ao atualizar ajustes de apresentação.' });
    }
  });

  // Remove a photo from /public/images/cris-bronze/
  app.delete('/api/cris-bronze-photos/:filename', (req: Request, res: Response) => {
    try {
      const targetPath = isSafePhotoPath(String(req.params.filename || ''));
      if (!targetPath || !fs.existsSync(targetPath)) {
        res.status(404).json({ error: 'Fotografia não encontrada.' });
        return;
      }

      const filename = path.basename(targetPath);
      fs.unlinkSync(targetPath);

      const metaStore = readMetaStore();
      delete metaStore[filename];
      writeMetaStore(metaStore);

      const photos = listOriginalPhotos();
      res.json({ photos });
    } catch {
      res.status(500).json({ error: 'Erro ao remover fotografia.' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/images/cris-bronze/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cris Bronze server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
