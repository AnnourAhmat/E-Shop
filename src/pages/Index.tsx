import React from "react";
import Layout from "@/components/layout/Layout";
import HeroBanner from "@/components/home/HeroBanner";
import CategoriesSection from "@/components/home/CategoriesSection";
import PopularProducts from "@/components/home/PopularProducts";
import PromoBanner from "@/components/home/PromoBanner";

const Index: React.FC = () => {
  return (
    <Layout>
      <HeroBanner />
      <CategoriesSection />
      <PopularProducts />
      <PromoBanner />
    </Layout>
  );
};

export default Index;
