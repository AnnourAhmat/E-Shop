import React from "react";
import { ShoppingCart, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useCartContext } from "@/context/CartContext";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCartContext();

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success(`${product.name} ajouté au panier`);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <article className="product-card group">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="product-image w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 badge-accent">
            {product.badge}
          </span>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}

        {/* Quick Add Button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 p-3 rounded-full bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-medium hover:shadow-strong"
          aria-label={`Ajouter ${product.name} au panier`}
        >
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        {/* Category */}
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {product.category === "electronics" && "Électronique"}
          {product.category === "fashion" && "Mode"}
          {product.category === "home" && "Maison"}
          {product.category === "sports" && "Sports"}
        </p>

        {/* Name */}
        <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 fill-accent text-accent" />
          <span className="text-sm font-medium text-foreground">{product.rating}</span>
          <span className="text-sm text-muted-foreground">({product.reviews} avis)</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 pt-1">
          <span className="text-lg font-bold text-foreground">
            {product.price.toFixed(2)} €
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {product.originalPrice.toFixed(2)} €
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
