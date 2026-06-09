import React from 'react';
import { Phone, MapPin, Store } from 'lucide-react';
import { SHOP_CONFIG } from '../data/products';

export default function Footer() {
  return (
    <footer className="px-4 pb-8 pt-12">
      <div className="max-w-7xl mx-auto bg-forest text-cream rounded-5xl p-10 md:p-16 shadow-forest">
        <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-sage/20">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-sage text-forest flex items-center justify-center">
                <Store className="w-5 h-5" />
              </span>
              <span className="font-display text-3xl uppercase">Nancy Market</span>
            </div>
            <p className="text-sm text-sage/90 leading-relaxed">
              Votre épicerie de proximité à Cotonou. Produits vivriers béninois, jus artisanaux et
              essentiels du quotidien livrés chez vous.
            </p>
          </div>

          <div className="space-y-3">
            <span className="block text-xs font-bold utility-label text-sage">Contact & Horaires</span>
            <p className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-sage shrink-0" />
              <span>Cotonou, République du Bénin</span>
            </p>
            <p className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-sage shrink-0" />
              <span>WhatsApp : +{SHOP_CONFIG.whatsappNumber}</span>
            </p>
            <p className="text-xs text-sage/70">Ouvert du Lundi au Samedi • 07h30 – 21h00</p>
          </div>

          <div className="space-y-3 md:text-right">
            <span className="block text-xs font-bold utility-label text-sage">Commande Express</span>
            <p className="text-sm text-sage/90">
              Paiement en espèces à la livraison ou par Mobile Money (MTN / Moov).
            </p>
            <a
              href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-full bg-sage text-forest font-bold text-xs utility-label hover:bg-olive transition"
            >
              Écrire sur WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-sage/70">
          <span>© 2026 Nancy Market Cotonou. Tous droits réservés.</span>
          <span className="utility-label text-[10px]">
            Architecture Frontend par Lorie (@lorithub)
          </span>
        </div>
      </div>
    </footer>
  );
}