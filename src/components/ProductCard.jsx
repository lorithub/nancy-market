import React from 'react';
import { Plus, Eye } from 'lucide-react';

export default function ProductCard({ product, onSelectProduct, onQuickAdd }) {
  return (
    <article
      className={`group bg-olive/70 hover:bg-olive rounded-4xl p-4 border border-moss/40 shadow-forest transition-all duration-500 flex flex-col justify-between ${
        !product.inStock ? 'opacity-60' : ''
      }`}
    >
      <div>
        {/* Image arrondie 2.5rem */}
        <div
          onClick={() => onSelectProduct(product)}
          className="relative h-56 w-full overflow-hidden rounded-4xl cursor-pointer bg-sage/40"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <span className="absolute top-3 left-3 px-3.5 py-1.5 rounded-full bg-cream/95 text-forest text-[10px] font-bold utility-label shadow-sm">
            {product.category}
          </span>
          {!product.inStock && (
            <div className="absolute inset-0 bg-forest/75 flex items-center justify-center">
              <span className="px-4 py-2 rounded-full bg-cream text-forest text-xs font-bold utility-label">
                Rupture de stock
              </span>
            </div>
          )}
        </div>

        {/* Infos produit */}
        <div className="px-2 pt-5 pb-3">
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <h3
              onClick={() => onSelectProduct(product)}
              className="font-display text-2xl text-forest tracking-tight cursor-pointer hover:opacity-80"
            >
              {product.name}
            </h3>
            <span className="text-xs font-bold text-forest/70 shrink-0">{product.unit}</span>
          </div>

          <p className="text-sm text-forest/80 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* Prix & Boutons */}
      <div className="px-2 pt-3 mt-2 border-t border-forest/10 flex items-center justify-between gap-2">
        <div>
          <span className="font-display text-2xl text-forest">
            {product.price.toLocaleString('fr-FR')}
          </span>
          <span className="text-xs font-bold text-forest/80 ml-1">FCFA</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectProduct(product)}
            title="Voir les détails et formats"
            className="p-3 rounded-full bg-cream text-forest hover:bg-sage transition"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            onClick={() => onQuickAdd(product)}
            disabled={!product.inStock}
            className="flex items-center gap-1.5 px-4 py-3 rounded-full bg-forest text-cream hover:bg-forest/90 disabled:opacity-40 text-xs font-bold utility-label transition"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter</span>
          </button>
        </div>
      </div>
    </article>
  );
}