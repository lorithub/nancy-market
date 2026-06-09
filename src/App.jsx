import React, { useState, useMemo } from 'react';
import { INITIAL_PRODUCTS } from './data/products';
import { useLocalStorage } from './hooks/useLocalStorage';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import AdminModal from './components/AdminModal';
import Footer from './components/Footer';

export default function App() {
  const [products, setProducts] = useLocalStorage('nancy_market_products_v1', INITIAL_PRODUCTS);
  const [cart, setCart] = useLocalStorage('nancy_market_cart_v1', []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tout');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Catégories dynamiques extraites du catalogue
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['Tout', ...unique];
  }, [products]);

  // Filtrage recherche + catégorie
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'Tout' || product.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // Gestion du Panier
  const handleAddToCart = (product, quantity = 1, variant = null) => {
    const chosenVariant = variant || product.variants?.[0] || product.unit;
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.variant === chosenVariant
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          variant: chosenVariant,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id, variant, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id, variant);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.variant === variant ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (id, variant) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.variant === variant)));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream text-forest relative">
      {/* Overlay SVG Noise persistant à 4% */}
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      <main>
        <Hero />

        {/* Section Catalogue */}
        <section id="catalogue" className="px-4 py-12 max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="text-xs font-bold utility-label text-forest/70 block mb-2">
              Sélection du Jour • Prix en FCFA
            </span>
            <h2 className="section-title text-forest">LE MARCHÉ</h2>
          </div>

          {/* Filtres par catégorie */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold utility-label transition border ${
                  selectedCategory === cat
                    ? 'bg-forest text-cream border-forest shadow-forest'
                    : 'bg-olive text-forest border-moss/50 hover:bg-sage'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grille Produits */}
          {filteredProducts.length === 0 ? (
            <div className="bg-olive rounded-5xl p-12 text-center border border-moss">
              <p className="font-display text-3xl mb-2">Aucun produit trouvé</p>
              <p className="text-sm text-forest/75 mb-4">
                Essayez un autre mot-clé ou réinitialisez les filtres.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tout');
                }}
                className="px-6 py-3 rounded-full bg-forest text-cream text-xs font-bold utility-label"
              >
                Tout afficher
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelectProduct={setSelectedProduct}
                  onQuickAdd={(prod) => handleAddToCart(prod, 1)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Modales & Tiroirs */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        setProducts={setProducts}
      />
    </div>
  );
}