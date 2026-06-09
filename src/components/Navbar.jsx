import React from 'react';
import { ShoppingBag, Search, Settings, Store } from 'lucide-react';

export default function Navbar({ searchQuery, setSearchQuery, cartCount, onOpenCart, onOpenAdmin }) {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <nav className="max-w-7xl mx-auto bg-forest/95 backdrop-blur-md text-cream rounded-full px-6 py-3.5 shadow-forest flex flex-wrap items-center justify-between gap-4 border border-sage/20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-full bg-sage text-forest flex items-center justify-center transition-transform group-hover:rotate-12">
            <Store className="w-5 h-5" />
          </span>
          <div>
            <span className="font-display text-2xl tracking-tight uppercase block leading-none">
              Nancy Market
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-sage block">
              Cotonou • Bénin
            </span>
          </div>
        </a>

        {/* Barre de recherche */}
        <div className="relative flex-1 max-w-md order-3 md:order-2 w-full">
          <Search className="w-4 h-4 text-sage absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher gari, bissap, riz, kluiklui..."
            className="w-full bg-cream/10 text-cream placeholder:text-sage/70 text-sm rounded-full pl-11 pr-4 py-2.5 border border-sage/30 focus:outline-none focus:border-sage transition"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5 order-2 md:order-3">
          <button
            onClick={onOpenAdmin}
            title="Espace Gestion Boutique"
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-cream/10 hover:bg-cream/20 text-sage text-xs font-bold utility-label transition"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Gestion</span>
          </button>

          <button
            onClick={onOpenCart}
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-sage text-forest hover:bg-olive font-bold text-xs utility-label transition shadow-lg"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Panier</span>
            {cartCount > 0 && (
              <span className="bg-forest text-cream text-[11px] w-5 h-5 rounded-full flex items-center justify-center tracking-normal">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}