import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag, Check } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants?.[0] || product.unit);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleConfirm = () => {
    onAddToCart(product, quantity, selectedVariant);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest/70 backdrop-blur-sm">
      <div className="bg-cream text-forest w-full max-w-2xl rounded-5xl overflow-hidden shadow-forest border-2 border-sage relative animate-reveal">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-11 h-11 rounded-full bg-forest text-cream flex items-center justify-center hover:scale-105 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="h-64 md:h-full bg-sage/30">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-sage text-forest text-[10px] font-bold utility-label mb-3">
                {product.category}
              </span>
              <h2 className="font-display text-4xl leading-none mb-3">{product.name}</h2>
              <p className="text-sm text-forest/80 leading-relaxed mb-5">{product.description}</p>

              {/* Choix du format / variante */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-5">
                  <label className="block text-[10px] font-bold utility-label text-forest/70 mb-2">
                    Format / Conditionnement
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-3.5 py-2 rounded-full text-xs font-bold border transition flex items-center gap-1.5 ${
                          selectedVariant === variant
                            ? 'bg-forest text-cream border-forest'
                            : 'bg-olive text-forest border-moss hover:bg-sage'
                        }`}
                      >
                        {selectedVariant === variant && <Check className="w-3.5 h-3.5" />}
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantité */}
              <div>
                <label className="block text-[10px] font-bold utility-label text-forest/70 mb-2">
                  Quantité
                </label>
                <div className="inline-flex items-center gap-4 bg-olive px-4 py-2 rounded-full border border-moss">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1 hover:text-forest/60"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-display text-xl w-6 text-center">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1 hover:text-forest/60"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-forest/15 flex items-center justify-between gap-4">
              <div>
                <span className="block text-[10px] font-bold utility-label text-forest/60">Total</span>
                <span className="font-display text-3xl">
                  {(product.price * quantity).toLocaleString('fr-FR')} FCFA
                </span>
              </div>

              <button
                onClick={handleConfirm}
                disabled={!product.inStock}
                className="flex items-center gap-2 px-6 py-4 rounded-full bg-forest text-cream hover:bg-forest/90 disabled:opacity-40 text-xs font-bold utility-label shadow-forest transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Ajouter au panier</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}