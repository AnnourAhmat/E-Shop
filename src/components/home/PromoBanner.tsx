import React from "react";
import { Link } from "react-router-dom";
import { Truck, Shield, RefreshCw, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Livraison Gratuite",
    description: "À partir de 50€ d'achat",
  },
  {
    icon: Shield,
    title: "Paiement Sécurisé",
    description: "Transactions 100% protégées",
  },
  {
    icon: RefreshCw,
    title: "Retours Gratuits",
    description: "Sous 30 jours",
  },
  {
    icon: Headphones,
    title: "Support 24/7",
    description: "Équipe à votre écoute",
  },
];

const PromoBanner: React.FC = () => {
  return (
    <>
      {/* Features Bar */}
      <section className="py-12 bg-background border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-3 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Banner */}
      <section className="py-16 lg:py-20 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center text-primary-foreground">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
              Restez Informé
            </h2>
            <p className="text-primary-foreground/80 mb-8">
              Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives 
              et les dernières nouveautés.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Adresse email"
              />
              <button type="submit" className="btn-accent whitespace-nowrap">
                S'inscrire
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default PromoBanner;
