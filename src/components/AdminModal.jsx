import React, { useState } from 'react';
import { X, Lock, Plus, Pencil, Trash2, Eye, EyeOff, Download, Upload, RotateCcw } from 'lucide-react';
import { SHOP_CONFIG, INITIAL_PRODUCTS } from '../data/products';

export default function AdminModal({ isOpen, onClose, products, setProducts }) {
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinError, setPinError] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Épicerie Sèche',
    price: '',
    unit: '1 kg / Unité',
    description: '',
    image: '',
    inStock: true,
  });

  if (!isOpen) return null;

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === SHOP_CONFIG.adminPin) {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      name: '',
      category: 'Épicerie Sèche',
      price: '',
      unit: '1 kg / Unité',
      description: '',
      image: '',
      inStock: true,
    });
  };

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      unit: product.unit,
      description: product.description,
      image: product.image,
      inStock: product.inStock,
    });
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const cleanPrice = Number(formData.price) || 500;
    const defaultImg =
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80';

    if (editingId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                ...formData,
                price: cleanPrice,
                image: formData.image.trim() || defaultImg,
              }
            : p
        )
      );
    } else {
      const newProduct = {
        id: `prod-${Date.now()}`,
        name: formData.name,
        category: formData.category,
        price: cleanPrice,
        unit: formData.unit,
        variants: [formData.unit],
        description: formData.description || 'Produit disponible chez Nancy Market à Cotonou.',
        image: formData.image.trim() || defaultImg,
        inStock: formData.inStock,
        featured: false,
      };
      setProducts((prev) => [newProduct, ...prev]);
    }
    resetForm();
  };

  const toggleStock = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const deleteProduct = (id) => {
    if (window.confirm('Supprimer définitivement ce produit du catalogue ?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(products, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nancy-market-catalogue-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (Array.isArray(imported)) {
          setProducts(imported);
          alert('Catalogue importé avec succès !');
        }
      } catch {
        alert('Fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest/80 backdrop-blur-sm">
      <div className="bg-cream text-forest w-full max-w-4xl max-h-[90vh] rounded-5xl overflow-hidden shadow-forest border-2 border-sage flex flex-col">
        {/* Header */}
        <div className="p-6 bg-forest text-cream flex items-center justify-between">
          <div>
            <h2 className="font-display text-3xl">GESTION BOUTIQUE</h2>
            <p className="text-[10px] utility-label text-sage">
              Espace Commerçant • Nancy Market
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-cream/10 hover:bg-cream/20 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Écran PIN ou Panneau Admin */}
        {!isAuthenticated ? (
          <div className="p-10 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-sage text-forest flex items-center justify-center">
              <Lock className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display text-3xl mb-1">ACCÈS PROTÉGÉ</h3>
              <p className="text-sm text-forest/75">
                Entrez le code PIN de gestion de la boutique (défaut : <strong>1234</strong>)
              </p>
            </div>
            <form onSubmit={handlePinSubmit} className="w-full max-w-xs space-y-3">
              <input
                type="password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full text-center font-display text-3xl tracking-[0.5em] bg-olive rounded-full py-3 px-6 border border-moss focus:outline-none focus:border-forest"
              />
              {pinError && (
                <p className="text-xs font-bold text-red-700">Code PIN incorrect. Réessayez.</p>
              )}
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-forest text-cream font-bold text-xs utility-label hover:bg-forest/90 transition"
              >
                Déverrouiller
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Outils Export / Import / Reset */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-sage/50 p-4 rounded-3xl border border-moss">
              <span className="text-xs font-bold utility-label">
                Sauvegarde locale ({products.length} articles)
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleExportJSON}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest text-cream text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" /> Exporter JSON
                </button>
                <label className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-cream text-forest border border-moss text-xs font-bold cursor-pointer hover:bg-olive">
                  <Upload className="w-3.5 h-3.5" /> Importer JSON
                  <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                </label>
                <button
                  onClick={() => {
                    if (window.confirm('Restaurer le catalogue initial par défaut ?')) {
                      setProducts(INITIAL_PRODUCTS);
                    }
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-cream text-forest/70 border border-moss text-xs font-bold hover:text-forest"
                  title="Réinitialiser"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Formulaire Ajout / Modification */}
            <form
              onSubmit={handleSaveProduct}
              className="bg-olive p-6 rounded-4xl border border-moss space-y-4"
            >
              <h3 className="font-display text-2xl">
                {editingId ? 'MODIFIER LE PRODUIT' : 'AJOUTER UN NOUVEAU PRODUIT'}
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold utility-label mb-1">Nom du produit *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Gari Blanc de Savalou"
                    className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold utility-label mb-1">Catégorie *</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Ex: Céréales & Tubercules"
                    className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold utility-label mb-1">Prix (FCFA) *</label>
                  <input
                    type="number"
                    required
                    min="50"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="1500"
                    className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold utility-label mb-1">Format / Unité *</label>
                  <input
                    type="text"
                    required
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    placeholder="Ex: Bouteille 1L / Sac 5 kg"
                    className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold utility-label mb-1">URL Image (Optionnel)</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold utility-label mb-1">Description</label>
                <textarea
                  rows="2"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Courte description du produit..."
                  className="w-full bg-cream rounded-2xl px-4 py-2.5 text-sm border border-moss"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream text-xs font-bold utility-label hover:bg-forest/90"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingId ? 'Enregistrer' : 'Ajouter au catalogue'}</span>
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-3 rounded-full bg-cream text-forest text-xs font-bold uppercase border border-moss"
                  >
                    Annuler
                  </button>
                )}
              </div>
            </form>

            {/* Liste des produits existants */}
            <div className="space-y-3">
              <h3 className="font-display text-2xl">CATALOGUE ACTUEL</h3>
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-wrap items-center justify-between gap-3 bg-olive/60 p-3.5 rounded-3xl border border-moss/40"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-2xl object-cover"
                    />
                    <div>
                      <span className="font-display text-lg block leading-tight">{product.name}</span>
                      <span className="text-xs text-forest/70">
                        {product.price.toLocaleString('fr-FR')} FCFA • {product.unit}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleStock(product.id)}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold ${
                        product.inStock
                          ? 'bg-sage text-forest'
                          : 'bg-red-100 text-red-800'
                      }`}
                      title="Basculer disponibilité"
                    >
                      {product.inStock ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{product.inStock ? 'En stock' : 'Rupture'}</span>
                    </button>

                    <button
                      onClick={() => handleEditClick(product)}
                      className="p-2 rounded-full bg-cream text-forest hover:bg-sage border border-moss/40"
                      title="Modifier"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 rounded-full bg-cream text-red-700 hover:bg-red-50 border border-moss/40"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}