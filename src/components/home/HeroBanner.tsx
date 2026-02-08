import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HeroBanner: React.FC = () => {
  return (
    <section className="relative hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-primary-foreground space-y-6 slide-up">
            <span className="inline-block badge-accent">
              Nouvelle Collection 2024
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              L'élégance à portée de main
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-lg">
              Découvrez notre sélection exclusive de produits haut de gamme, 
              conçus pour sublimer votre quotidien.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/boutique"
                className="btn-accent inline-flex items-center space-x-2 group"
              >
                <span>Voir la boutique</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="btn-outline border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                Nous contacter
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-strong">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1000&fit=crop"
                alt="Collection élégante de produits"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 lg:-bottom-6 lg:-left-6 bg-card rounded-xl p-4 shadow-strong animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full accent-gradient flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">%</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">Jusqu'à -30%</p>
                  <p className="text-sm text-muted-foreground">Sur une sélection</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
