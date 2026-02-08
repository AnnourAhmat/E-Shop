import React from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useCartContext } from "@/context/CartContext";

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCartContext();

  const total = getCartTotal();
  const shipping = total >= 50 ? 0 : 5.99;
  const finalTotal = total + shipping;

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center bg-background">
          <div className="text-center px-4">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">
              Votre panier est vide
            </h1>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Vous n'avez pas encore ajouté de produits à votre panier. 
              Découvrez notre collection et trouvez ce qui vous plaît !
            </p>
            <Link to="/boutique" className="btn-primary inline-flex items-center space-x-2">
              <span>Découvrir la boutique</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-background min-h-screen">
        {/* Header */}
        <section className="bg-secondary py-12">
          <div className="container mx-auto px-4">
            <h1 className="font-display text-4xl font-bold text-foreground">
              Votre Panier
            </h1>
            <p className="text-muted-foreground mt-2">
              {cart.length} article{cart.length !== 1 ? "s" : ""} dans votre panier
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 lg:py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <article
                  key={item.product.id}
                  className="bg-card rounded-lg p-4 sm:p-6 shadow-soft flex flex-col sm:flex-row gap-4 fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Product Image */}
                  <div className="w-full sm:w-24 h-32 sm:h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                          {item.product.category === "electronics" && "Électronique"}
                          {item.product.category === "fashion" && "Mode"}
                          {item.product.category === "home" && "Maison"}
                          {item.product.category === "sports" && "Sports"}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-foreground mt-1">
                          {item.product.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                        aria-label={`Supprimer ${item.product.name} du panier`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
                          aria-label="Diminuer la quantité"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
                          aria-label="Augmenter la quantité"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <p className="font-bold text-foreground">
                        {(item.product.price * item.quantity).toFixed(2)} €
                      </p>
                    </div>
                  </div>
                </article>
              ))}

              {/* Clear Cart Button */}
              <div className="pt-4">
                <button
                  onClick={clearCart}
                  className="text-sm text-muted-foreground hover:text-destructive transition-colors"
                >
                  Vider le panier
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg p-6 shadow-soft sticky top-24">
                <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                  Récapitulatif
                </h2>

                <div className="space-y-4 pb-6 border-b border-border">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Sous-total</span>
                    <span>{total.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Livraison</span>
                    <span>
                      {shipping === 0 ? (
                        <span className="text-accent font-medium">Gratuite</span>
                      ) : (
                        `${shipping.toFixed(2)} €`
                      )}
                    </span>
                  </div>
                  {total < 50 && (
                    <p className="text-xs text-muted-foreground">
                      Plus que <span className="font-medium text-accent">{(50 - total).toFixed(2)} €</span> pour la livraison gratuite
                    </p>
                  )}
                </div>

                <div className="flex justify-between py-6 border-b border-border">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="font-bold text-xl text-foreground">
                    {finalTotal.toFixed(2)} €
                  </span>
                </div>

                <button className="w-full btn-accent mt-6 flex items-center justify-center space-x-2">
                  <span>Commander</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/boutique"
                  className="block text-center mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Continuer vos achats
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
