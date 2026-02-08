import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getPopularProducts } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";

const PopularProducts: React.FC = () => {
  const popularProducts = getPopularProducts();

  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Produits Populaires
            </h2>
            <p className="text-muted-foreground">
              Les favoris de nos clients, plébiscités pour leur qualité exceptionnelle.
            </p>
          </div>
          <Link
            to="/boutique"
            className="inline-flex items-center space-x-2 text-sm font-medium text-primary hover:text-accent transition-colors group"
          >
            <span>Voir tout</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularProducts.map((product, index) => (
            <div
              key={product.id}
              className="fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/boutique" className="btn-primary inline-flex items-center space-x-2">
            <span>Explorer toute la boutique</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
