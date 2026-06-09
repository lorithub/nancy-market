import React from 'react';
import { ArrowDownRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="px-4 pt-6 pb-12">
      <div className="max-w-7xl mx-auto bg-sage rounded-5xl p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-forest animate-reveal">
        {/* Badge supérieur */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest text-cream text-xs font-bold utility-label">
            <Sparkles className="w-3.5 h-3.5 text-olive" />
            Épicerie Béninoise & Divers
          </span>
          <span className="text-xs font-bold utility-label text-forest/80">
            Livraison Rapide Cotonou & Calavi
          </span>
        </div>

        {/* Titre massif Anton 23vw */}
        <div className="relative z-10 my-4">
          <h1 className="hero-title text-forest select-none">
            NANCY
            <br />
            MARKET
          </h1>
        </div>

        {/* Grille inférieure avec description + image flottante */}
        <div className="grid md:grid-cols-12 gap-8 items-end mt-8 relative z-10">
          <div className="md:col-span-7 space-y-6">
            <p className="text-lg sm:text-xl text-forest/90 max-w-xl leading-relaxed font-normal">
              Du <strong className="font-bold">Gari Sohoui</strong> croustillant au{' '}
              <strong className="font-bold">Jus de Bissap</strong> glacé, retrouvez tous vos
              produits du quotidien sélectionnés avec soin à Cotonou. Commandez en un clic sur WhatsApp.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#catalogue"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-forest text-cream hover:bg-forest/90 font-bold text-xs utility-label shadow-forest transition-transform hover:-translate-y-1"
              >
                <span>Explorer la boutique</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Visuel flottant parallax */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 animate-float">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
                alt="Produits frais et épicerie Nancy Market"
                className="w-full h-full object-cover rounded-4xl border-4 border-cream shadow-forest"
              />
              <div className="absolute -bottom-4 -left-4 bg-cream text-forest px-5 py-3 rounded-full shadow-forest border border-moss/40">
                <span className="block text-[10px] font-bold utility-label text-forest/70">
                  100% Frais & Local
                </span>
                <span className="font-display text-xl tracking-tight">DÈS 25 FCFA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}