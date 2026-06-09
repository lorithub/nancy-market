import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Send, MapPin, Wallet, User } from 'lucide-react';
import { SHOP_CONFIG } from '../data/products';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onRemoveItem, onClearCart }) {
  const [customerName, setCustomerName] = useState('');
  const [zoneId, setZoneId] = useState(SHOP_CONFIG.deliveryZones[0].id);
  const [neighborhood, setNeighborhood] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Espèces à la livraison');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const selectedZone = SHOP_CONFIG.deliveryZones.find((z) => z.id === zoneId) || SHOP_CONFIG.deliveryZones[0];
  const deliveryFee = cart.length > 0 ? selectedZone.fee : 0;
  const total = subtotal + deliveryFee;

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.variant}) x${item.quantity} = ${(
          item.price * item.quantity
        ).toLocaleString('fr-FR')} FCFA`
    );

    const message = [
      `🛍️ *NOUVELLE COMMANDE — ${SHOP_CONFIG.name.toUpperCase()}*`,
      `────────────────────`,
      `👤 *Client :* ${customerName || 'Client Boutique'}`,
      `📍 *Zone :* ${selectedZone.label}`,
      neighborhood ? `🏠 *Précision quartier :* ${neighborhood}` : null,
      `💳 *Paiement :* ${paymentMethod}`,
      `────────────────────`,
      `📦 *ARTICLES COMMANDÉS :*`,
      ...lines,
      `────────────────────`,
      `• Sous-total : ${subtotal.toLocaleString('fr-FR')} FCFA`,
      `• Livraison : ${deliveryFee === 0 ? 'Gratuite' : `${deliveryFee.toLocaleString('fr-FR')} FCFA`}`,
      `💰 *TOTAL À PAYER : ${total.toLocaleString('fr-FR')} FCFA*`,
      ``,
      `Merci de me confirmer la disponibilité et l'heure de livraison !`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-forest/70 backdrop-blur-sm">
      <div className="bg-cream text-forest w-full max-w-lg h-full flex flex-col justify-between shadow-forest border-l-2 border-sage overflow-hidden">
        {/* Header Panier */}
        <div className="p-6 bg-forest text-cream flex items-center justify-between">
          <div>
            <h2 className="font-display text-3xl tracking-tight">VOTRE PANIER</h2>
            <p className="text-[10px] utility-label text-sage">
              Commande directe WhatsApp • Cotonou
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenu scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-16 bg-olive/50 rounded-4xl p-6 border border-moss/40">
              <p className="font-display text-2xl mb-2">Votre panier est vide</p>
              <p className="text-sm text-forest/75">
                Ajoutez du gari, du jus de bissap, du riz ou vos produits quotidiens pour lancer votre commande.
              </p>
            </div>
          ) : (
            <>
              {/* Liste des articles */}
              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className="flex items-center gap-3.5 bg-olive/80 p-3.5 rounded-3xl border border-moss/40"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-2xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-lg leading-tight truncate">{item.name}</h4>
                      <span className="text-xs text-forest/70 block">{item.variant}</span>
                      <span className="text-xs font-bold text-forest">
                        {(item.price * item.quantity).toLocaleString('fr-FR')} FCFA
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 bg-cream px-2.5 py-1.5 rounded-full border border-moss/40">
                      <button
                        onClick={() => onUpdateQty(item.id, item.variant, item.quantity - 1)}
                        className="p-0.5 hover:opacity-60"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.variant, item.quantity + 1)}
                        className="p-0.5 hover:opacity-60"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id, item.variant)}
                      className="p-2 text-forest/50 hover:text-red-700 transition"
                      title="Retirer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Formulaire Tunnel WhatsApp */}
              <form id="whatsapp-checkout-form" onSubmit={handleWhatsAppOrder} className="space-y-4 bg-sage/40 p-5 rounded-4xl border border-moss">
                <h3 className="font-display text-xl uppercase">Informations de livraison</h3>

                <div>
                  <label className="flex items-center gap-1.5 text-[10px] font-bold utility-label mb-1.5">
                    <User className="w-3.5 h-3.5" /> Votre Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: Adjovi Kossi"
                    className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss focus:outline-none focus:border-forest"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[10px] font-bold utility-label mb-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Zone de livraison *
                  </label>
                  <select
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                    className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss focus:outline-none focus:border-forest"
                  >
                    {SHOP_CONFIG.deliveryZones.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.label} — {zone.fee === 0 ? 'Gratuit' : `+${zone.fee} FCFA`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold utility-label mb-1.5">
                    Repère / Rue / Maison (Optionnel)
                  </label>
                  <input
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    placeholder="Ex: Haie Vive, près de la pharmacie..."
                    className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss focus:outline-none focus:border-forest"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[10px] font-bold utility-label mb-1.5">
                    <Wallet className="w-3.5 h-3.5" /> Mode de paiement
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Espèces à la livraison', 'MTN / Moov Mobile Money'].map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => setPaymentMethod(mode)}
                        className={`px-3 py-2.5 rounded-2xl text-xs font-bold border text-center transition ${
                          paymentMethod === mode
                            ? 'bg-forest text-cream border-forest'
                            : 'bg-cream text-forest border-moss'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer Totaux + Bouton WhatsApp */}
        {cart.length > 0 && (
          <div className="p-6 bg-olive border-t border-moss space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-forest/80">
                <span>Sous-total articles</span>
                <span className="font-bold">{subtotal.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between text-forest/80">
                <span>Frais de livraison</span>
                <span className="font-bold">
                  {deliveryFee === 0 ? 'Gratuit' : `${deliveryFee.toLocaleString('fr-FR')} FCFA`}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-forest/15">
                <span className="text-xs font-bold utility-label">Total estimé</span>
                <span className="font-display text-3xl text-forest">
                  {total.toLocaleString('fr-FR')} FCFA
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClearCart}
                className="px-4 py-4 rounded-full bg-cream text-forest hover:bg-sage text-xs font-bold uppercase border border-moss transition"
              >
                Vider
              </button>
              <button
                type="submit"
                form="whatsapp-checkout-form"
                className="flex-1 flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-forest text-cream hover:bg-forest/90 text-xs font-bold utility-label shadow-forest transition"
              >
                <Send className="w-4 h-4" />
                <span>Commander sur WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}