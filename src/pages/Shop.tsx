import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/products/ProductCard";
import { products, categories, filterProducts, searchProducts } from "@/data/products";

const priceRanges = [
  { id: "all", label: "Tous les prix", min: undefined, max: undefined },
  { id: "0-50", label: "Moins de 50€", min: 0, max: 50 },
  { id: "50-100", label: "50€ - 100€", min: 50, max: 100 },
  { id: "100-200", label: "100€ - 200€", min: 100, max: 200 },
  { id: "200+", label: "Plus de 200€", min: 200, max: undefined },
];

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get("category") || ""
  );
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Update category from URL params
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  // Filtered and searched products
  const filteredProducts = useMemo(() => {
    let result = products;

    // Apply search
    if (searchQuery.trim()) {
      result = searchProducts(searchQuery);
    }

    // Apply category filter
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Apply price filter
    const priceRange = priceRanges.find((r) => r.id === selectedPriceRange);
    if (priceRange && (priceRange.min !== undefined || priceRange.max !== undefined)) {
      result = result.filter((p) => {
        const matchesMin = priceRange.min === undefined || p.price >= priceRange.min;
        const matchesMax = priceRange.max === undefined || p.price <= priceRange.max;
        return matchesMin && matchesMax;
      });
    }

    return result;
  }, [searchQuery, selectedCategory, selectedPriceRange]);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId) {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedPriceRange("all");
    setSearchParams({});
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedPriceRange !== "all";

  return (
    <Layout>
      <div className="bg-background min-h-screen">
        {/* Page Header */}
        <section className="bg-secondary py-12 lg:py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Notre Boutique
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Découvrez notre collection complète de produits soigneusement sélectionnés 
              pour vous offrir le meilleur de la qualité.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-8 lg:py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-8">
                {/* Search */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Rechercher</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Rechercher un produit..."
                      className="form-input pl-10"
                      aria-label="Rechercher un produit"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Catégories</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleCategoryChange("")}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        !selectedCategory
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      Toutes les catégories
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => handleCategoryChange(category.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category.id
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold text-foreground mb-4">Prix</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <button
                        key={range.id}
                        onClick={() => setSelectedPriceRange(range.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedPriceRange === range.id
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="w-full btn-outline text-sm"
                  >
                    Effacer les filtres
                  </button>
                )}
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Mobile Filter Bar */}
              <div className="lg:hidden mb-6 space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un produit..."
                    className="form-input pl-10"
                    aria-label="Rechercher un produit"
                  />
                </div>

                {/* Filter Toggle */}
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filtres</span>
                  {hasActiveFilters && (
                    <span className="w-5 h-5 rounded-full accent-gradient text-primary text-xs flex items-center justify-center">
                      !
                    </span>
                  )}
                </button>

                {/* Mobile Filters */}
                {isFilterOpen && (
                  <div className="p-4 bg-card rounded-lg border border-border space-y-4 animate-fade-in">
                    {/* Categories */}
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Catégories</h4>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleCategoryChange("")}
                          className={`px-3 py-1 rounded-full text-sm transition-colors ${
                            !selectedCategory
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          Toutes
                        </button>
                        {categories.map((category) => (
                          <button
                            key={category.id}
                            onClick={() => handleCategoryChange(category.id)}
                            className={`px-3 py-1 rounded-full text-sm transition-colors ${
                              selectedCategory === category.id
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {category.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price */}
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Prix</h4>
                      <select
                        value={selectedPriceRange}
                        onChange={(e) => setSelectedPriceRange(e.target.value)}
                        className="form-input"
                        aria-label="Sélectionner une gamme de prix"
                      >
                        {priceRanges.map((range) => (
                          <option key={range.id} value={range.id}>
                            {range.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="text-sm text-accent hover:underline"
                      >
                        Effacer les filtres
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">{filteredProducts.length}</span>{" "}
                  produit{filteredProducts.length !== 1 ? "s" : ""} trouvé
                  {filteredProducts.length !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="fade-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Aucun produit trouvé
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Essayez de modifier vos critères de recherche ou de filtrage.
                  </p>
                  <button onClick={clearFilters} className="btn-primary">
                    Effacer les filtres
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Shop;
