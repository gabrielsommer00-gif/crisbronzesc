import React, { useState } from 'react';
import { MessageCircle, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { buildWhatsAppLink, formatBRL } from '../data/initialData';
import { BoutiqueCategory, BoutiqueProduct } from '../types/crisBronze';
import { SafeImage } from './BrandMark';

interface BoutiqueSectionProps {
  products: BoutiqueProduct[];
  onOpenAdminBoutique: () => void;
}

const BOUTIQUE_CATEGORIES: Array<'Todas' | BoutiqueCategory> = [
  'Todas',
  'Moda Praia',
  'Saídas de Praia',
  'Acessórios',
  'Autocuidado',
];

const CURATED_SECTIONS: Array<{
  category: BoutiqueCategory;
  description: string;
}> = [
  {
    category: 'Moda Praia',
    description:
      'Modelagens selecionadas para valorizar a silhueta e as linhas do bronze com conforto.',
  },
  {
    category: 'Saídas de Praia',
    description:
      'Peças leves e elegantes para compor a produção pós-sessão ou momentos ao sol.',
  },
  {
    category: 'Acessórios',
    description:
      'Detalhes minimalistas em tons naturais e dourado discreto para o dia a dia.',
  },
  {
    category: 'Autocuidado',
    description:
      'Itens de hidratação corporal escolhidos para manter o viço e a maciez da pele.',
  },
];

export const BoutiqueSection: React.FC<BoutiqueSectionProps> = ({
  products,
  onOpenAdminBoutique,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | BoutiqueCategory>('Todas');

  const filteredProducts =
    selectedCategory === 'Todas'
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="boutique"
      className="py-16 sm:py-24 bg-[#F5F0E9] text-[#2B1A1C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="block text-xs tracking-[0.2em] uppercase text-[#C58A32] font-semibold mb-2.5">
              Boutique Feminina
            </span>
            <h2
              className="font-display text-[#650817] font-medium leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                textWrap: 'balance',
              }}
            >
              Curadoria de moda praia e acessórios
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar boutique por categoria"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-white border border-[#E9DED0] rounded-full self-start lg:self-auto shadow-[0_6px_18px_-14px_rgba(43,26,28,0.16)]"
          >
            {BOUTIQUE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 sm:px-4 py-2 min-h-[38px] text-xs font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#650817] text-white'
                      : 'text-[#6C5D57] hover:text-[#650817]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Catalog Grid when real products are added via Admin Panel */}
        {products.length > 0 ? (
          filteredProducts.length === 0 ? (
            <div className="py-16 px-6 text-center bg-white rounded-[24px] border border-[#E9DED0]">
              <p className="font-display text-2xl text-[#650817] mb-2">
                Nenhuma peça cadastrada em {selectedCategory}
              </p>
              <p className="text-sm text-[#6C5D57] mb-6">
                Selecione outra categoria ou consulte as novidades disponíveis pelo WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('Todas')}
                className="px-6 py-2.5 min-h-[42px] bg-[#650817] text-white text-xs font-semibold tracking-wider uppercase rounded-full hover:bg-[#46040F] transition-colors"
              >
                Ver todas as categorias
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredProducts.map((product) => {
                const whatsappHref = buildWhatsAppLink(
                  `Olá, Cris Bronze! Gostaria de solicitar a compra / consultar disponibilidade da peça "${product.name}" (${product.category} · ${formatBRL(product.priceCents)}) da Boutique Feminina.`
                );
                const isSoldOut = product.availability === 'Esgotado';

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between bg-white rounded-[24px] border border-[#E9DED0] overflow-hidden shadow-[0_12px_32px_-22px_rgba(43,26,28,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C58A32]/55"
                  >
                    <div>
                      <div className="p-3 pb-0">
                        <div className="aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F5F0E9]">
                          <SafeImage
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            fallbackTitle={product.name}
                          />
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6C5D57] mb-2">
                          <span className="uppercase tracking-[0.14em]">{product.category}</span>
                          <span
                            className={`font-semibold ${
                              isSoldOut ? 'text-[#650817]' : 'text-[#C58A32]'
                            }`}
                          >
                            {product.availability}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-semibold text-[#2B1A1C] mb-1.5">
                          {product.name}
                        </h3>

                        {product.description && (
                          <p className="text-sm text-[#6C5D57] leading-relaxed mb-4">
                            {product.description}
                          </p>
                        )}

                        <p className="font-display text-[1.85rem] font-semibold text-[#650817] tabular-nums leading-none mt-2">
                          {formatBRL(product.priceCents)}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-semibold tracking-[0.1em] uppercase rounded-full transition-colors whitespace-nowrap ${
                          isSoldOut
                            ? 'bg-[#F5F0E9] text-[#6C5D57] border border-[#E9DED0] hover:border-[#650817]'
                            : 'bg-[#650817] text-white hover:bg-[#46040F]'
                        }`}
                      >
                        <MessageCircle className="w-4 h-4 text-[#DFAF63]" />
                        <span>{isSoldOut ? 'Consultar reposição' : 'Solicitar compra'}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )
        ) : (
          /* Clean Vitrine Structure (no invented products or fake inventory) */
          <div className="space-y-6">
            <div className="bg-white rounded-[24px] border border-[#E9DED0] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_10px_30px_-22px_rgba(43,26,28,0.12)]">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#650817] font-semibold mb-2">
                  <ShoppingBag className="w-4 h-4 text-[#C58A32]" />
                  <span>Vitrine Presencial · Catálogo Digital em Atualização</span>
                </div>
                <p className="text-sm sm:text-[15px] text-[#6C5D57] leading-relaxed">
                  Nossa boutique reúne peças reais de moda praia e acessórios disponíveis na loja.
                  Não exibimos estoque nem preços fictícios — as novidades podem ser consultadas no
                  WhatsApp ou cadastradas diretamente pelo Painel Administrativo.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={buildWhatsAppLink(
                    'Olá, Cris Bronze! Gostaria de consultar as peças e tamanhos disponíveis na Boutique Feminina.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#650817] text-white text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:bg-[#46040F] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFAF63]" />
                  <span>Consultar peças</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenAdminBoutique}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] border border-[#E9DED0] bg-[#F5F0E9] text-[#650817] text-xs font-semibold tracking-[0.1em] uppercase rounded-full hover:border-[#C58A32] hover:bg-white transition-colors whitespace-nowrap"
                >
                  <Plus className="w-4 h-4 text-[#C58A32]" />
                  <span>Cadastrar peças</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CURATED_SECTIONS.filter(
                (item) => selectedCategory === 'Todas' || item.category === selectedCategory
              ).map((section) => (
                <div
                  key={section.category}
                  className="bg-white rounded-[22px] border border-[#E9DED0] p-6 flex flex-col justify-between shadow-[0_8px_24px_-20px_rgba(43,26,28,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C58A32]/50"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#F5F0E9] flex items-center justify-center mb-5">
                      <Sparkles className="w-4 h-4 text-[#C58A32]" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#650817] mb-2">
                      {section.category}
                    </h3>
                    <p className="text-sm text-[#6C5D57] leading-relaxed mb-6">
                      {section.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppLink(
                      `Olá, Cris Bronze! Gostaria de ver as opções disponíveis na categoria "${section.category}" da Boutique Feminina.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#650817] hover:text-[#C58A32] transition-colors min-h-[38px]"
                  >
                    <span>Pedir fotos no WhatsApp</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
