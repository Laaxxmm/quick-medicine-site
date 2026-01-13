"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Check, CheckCircle, Menu, X, ChevronRight, ArrowRight, ArrowLeft, ArrowUpRight, User, Users, Mail, Phone, MapPin, Globe, Star, Zap, Activity, BarChart, PieChart, Shield, Lock, Unlock, Eye, Search, Home, Settings, FileText, Image, Play, Pause, Calendar, Clock, CreditCard, DollarSign, ShoppingCart, Tag, Filter, Grid, List, Layout, Box, Layers, Monitor, Smartphone, Briefcase, Award, PenTool, Book, BookOpen, GraduationCap, Lightbulb, Heart, ThumbsUp, Smile, Frown, MessageCircle, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface SearchFilterProps {
  onSearch: (query: string) => void;
  onFilter: (filters: any) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ onSearch, onFilter }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onSearch(e.target.value);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
    onFilter({ ...filters, [name]: value });
  };

  return (
    <motion.div className="bg-muted rounded-2xl p-6 shadow-2xl shadow-black/10">
      <div className="mb-4">
        <label htmlFor="search" className="block text-sm font-medium text-white">
          Search
        </label>
        <input
          type="text"
          id="search"
          className="mt-1 p-2 w-full rounded-md bg-black border border-border text-white focus:ring-primary focus:border-primary"
          placeholder="Search for medicines..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="category" className="block text-sm font-medium text-white">
          Category
        </label>
        <select
          id="category"
          name="category"
          className="mt-1 p-2 w-full rounded-md bg-black border border-border text-white focus:ring-primary focus:border-primary"
          onChange={handleFilterChange}
          value={filters.category}
        >
          <option value="">All Categories</option>
          <option value="painRelief">Pain Relief</option>
          <option value="coldAndFlu">Cold & Flu</option>
          <option value="vitamins">Vitamins</option>
        </select>
      </div>
      <div>
        <label htmlFor="brand" className="block text-sm font-medium text-white">
          Brand
        </label>
        <select
          id="brand"
          name="brand"
          className="mt-1 p-2 w-full rounded-md bg-black border border-border text-white focus:ring-primary focus:border-primary"
          onChange={handleFilterChange}
          value={filters.brand}
        >
          <option value="">All Brands</option>
          <option value="cipla">Cipla</option>
          <option value="sunPharma">Sun Pharma</option>
          <option value="drReddys">Dr. Reddy's</option>
        </select>
      </div>
    </motion.div>
  );
};

interface ProductListingProps {
  products: Product[];
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const ProductListing: React.FC<ProductListingProps> = ({ products }) => {
  return (
    <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </motion.div>
  );
};

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div className="bg-muted rounded-2xl p-4 shadow-2xl shadow-black/10">
      <Image
        src={product.image}
        alt={product.name}
        width={600}
        height={400}
        className="rounded-2xl mb-4"
        style={{ width: '100%', height: 'auto' }} // Responsive image
      />
      <h3 className="text-xl font-semibold text-white mb-2">{product.name}</h3>
      <p className="text-secondary">{product.description}</p>
      <p className="text-primary font-bold mt-2">₹{product.price}</p>
      <button className="bg-primary text-black rounded-md py-2 px-4 mt-4 hover:bg-accent transition-colors duration-300">
        Add to Cart
      </button>
    </motion.div>
  );
};

interface ProductDetailsProps {
  product: Product | null;
  onClose: () => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onClose }) => {
  if (!product) {
    return null;
  }

  return (
    <motion.div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50">
      <motion.div className="bg-muted rounded-2xl p-8 shadow-2xl shadow-black/10 max-w-2xl w-full">
        <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-primary">
          <X />
        </button>
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={400}
          className="rounded-2xl mb-4"
          style={{ width: '100%', height: 'auto' }} // Responsive image
        />
        <h2 className="text-3xl font-semibold text-white mb-4">{product.name}</h2>
        <p className="text-secondary mb-4">{product.description}</p>
        <p className="text-primary font-bold mb-4">₹{product.price}</p>
        <button className="bg-primary text-black rounded-md py-2 px-4 hover:bg-accent transition-colors duration-300">
          Add to Cart
        </button>
      </motion.div>
    </motion.div>
  );
};

const HeroSection = () => {
  return (
    <motion.div className="relative py-24 md:py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-[clamp(3rem,8vw,6rem)] font-heading font-bold mb-4">
          Your Medicines, Delivered in 20 Minutes
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary mb-8">
          Quick Medicine offers a wide range of medicines and healthcare products, delivered to your doorstep in just 20 minutes.
        </p>
        <Link href="/" className="bg-primary text-black rounded-md py-3 px-6 text-[clamp(1rem,2vw,1.25rem)] font-semibold hover:bg-accent transition-colors duration-300">
          Explore Medicines
        </Link>
      </div>
    </motion.div>
  );
};

const Page: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Paracetamol",
      description: "For pain relief and fever reduction.",
      price: 10,
      image: "https://placehold.co/600x400/000000/FFFFFF/png?text=Paracetamol",
    },
    {
      id: 2,
      name: "Cetirizine",
      description: "For allergy relief.",
      price: 8,
      image: "https://placehold.co/600x400/000000/FFFFFF/png?text=Cetirizine",
    },
    {
      id: 3,
      name: "Vitamin C",
      description: "Boost your immunity.",
      price: 15,
      image: "https://placehold.co/600x400/000000/FFFFFF/png?text=Vitamin+C",
    },
    {
      id: 4,
      name: "Ibuprofen",
      description: "Effective for pain and inflammation.",
      price: 12,
      image: "https://placehold.co/600x400/000000/FFFFFF/png?text=Ibuprofen",
    },
    {
      id: 5,
      name: "Loratadine",
      description: "Non-drowsy allergy relief.",
      price: 9,
      image: "https://placehold.co/600x400/000000/FFFFFF/png?text=Loratadine",
    },
    {
      id: 6,
      name: "Multivitamin",
      description: "Comprehensive daily vitamins.",
      price: 20,
      image: "https://placehold.co/600x400/000000/FFFFFF/png?text=Multivitamin",
    },
  ]);

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSearch = (query: string) => {
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredProducts([...filtered]);
  };

  const handleFilter = (filters: any) => {
    let filtered = [...products];
    if (filters.category) {
      filtered = filtered.filter((product) => product.description.toLowerCase().includes(filters.category.toLowerCase()));
    }
    if (filters.brand) {
      filtered = filtered.filter((product) => product.name.toLowerCase().includes(filters.brand.toLowerCase()));
    }
    setFilteredProducts([...filtered]);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  return (
    <motion.div className="bg-black text-white min-h-screen">
      <HeroSection />
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <SearchFilter onSearch={handleSearch} onFilter={handleFilter} />
          </div>
          <div className="lg:col-span-3">
            <ProductListing products={filteredProducts} />
          </div>
        </div>
      </section>
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetails product={selectedProduct} onClose={handleCloseDetails} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Page;