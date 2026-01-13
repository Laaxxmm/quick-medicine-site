"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Check, CheckCircle, Menu, X, ChevronRight, ArrowRight, ArrowLeft, ArrowUpRight, User, Users, Mail, Phone, MapPin, Globe, Star, Zap, Activity, BarChart, PieChart, Shield, Lock, Unlock, Eye, Search, Home, Settings, FileText, Image, Play, Pause, Calendar, Clock, CreditCard, DollarSign, ShoppingCart, Tag, Filter, Grid, List, Layout, Box, Layers, Monitor, Smartphone, Briefcase, Award, PenTool, Book, BookOpen, GraduationCap, Lightbulb, Heart, ThumbsUp, Smile, Frown, MessageCircle, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  image: string;
}

const HeroSection: React.FC<HeroProps> = ({ title, subtitle, image }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <motion.div
          className="text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h1 className="text-white text-[clamp(3rem,8vw,6rem)] font-lexend font-bold mb-4">{title}</h1>
          <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">{subtitle}</p>
          <div className="mt-8 flex justify-center gap-4">
            <Link href="/products" className="bg-primary text-black py-3 px-6 rounded-2xl hover:bg-accent transition-colors duration-300 font-bold">
              Order Now <ArrowRight className="inline-block ml-2" size={20} />
            </Link>
            <Link href="/about" className="text-white border border-primary py-3 px-6 rounded-2xl hover:bg-muted transition-colors duration-300">
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
      <div className="absolute inset-0 h-full w-full object-cover object-center opacity-20 z-10">
        <Image
          src={image}
          alt="Hero Background"
          layout="fill"
          objectFit="cover"
          quality={75}
        />
      </div>
    </section>
  );
};

interface HowItWorksProps {
  steps: { id: number; title: string; description: string; icon: keyof typeof import("lucide-react"); }[];
}

const HowItWorksSection: React.FC<HowItWorksProps> = ({ steps }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          How Quick Medicine Works
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {steps.map((step) => (
            <motion.div
              key={step.id}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6 flex flex-col items-center text-center"
              variants={itemVariants}
            >
              {React.createElement(step.icon, { size: 48, color: "#00FFCC", className: "mb-4" })}
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">{step.title}</h3>
              <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface BenefitsProps {
  benefits: { id: number; title: string; description: string; icon: keyof typeof import("lucide-react"); }[];
}

const BenefitsSection: React.FC<BenefitsProps> = ({ benefits }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          Benefits of Using Quick Medicine
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.id}
              className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6 flex flex-col items-start"
              variants={itemVariants}
            >
              {React.createElement(benefit.icon, { size: 32, color: "#00FFCC", className: "mb-4" })}
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">{benefit.title}</h3>
              <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface TestimonialProps {
  testimonials: { id: number; name: string; quote: string; image: string }[];
}

const TestimonialsSection: React.FC<TestimonialProps> = ({ testimonials }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          What Our Customers Say
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6"
              variants={itemVariants}
            >
              <div className="flex items-center mb-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
                />
                <div>
                  <h4 className="text-white font-lexend font-semibold">{testimonial.name}</h4>
                </div>
              </div>
              <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)] italic">"{testimonial.quote}"</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface CTAProps { }

const CTASection: React.FC<CTAProps> = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-4">Ready to experience quick and reliable healthcare?</h2>
          <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)] mb-8">Order your medicines and healthcare products now and get them delivered in 20 minutes!</p>
          <Link href="/products" className="bg-primary text-black py-3 px-6 rounded-2xl hover:bg-accent transition-colors duration-300 font-bold">
            Order Now <ArrowRight className="inline-block ml-2" size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const Page = () => {
  const howItWorksSteps = [
    { id: 1, title: "Browse Products", description: "Explore our wide range of medicines and healthcare products.", icon: Search },
    { id: 2, title: "Place Your Order", description: "Add your desired items to the cart and proceed to checkout.", icon: ShoppingCart },
    { id: 3, title: "Fast Delivery", description: "Get your order delivered to your doorstep in just 20 minutes.", icon: Zap },
  ];

  const benefitsData = [
    { id: 1, title: "20-Minute Delivery", description: "Get your medicines delivered to your doorstep in just 20 minutes.", icon: Clock },
    { id: 2, title: "Wide Range of Products", description: "Choose from a wide selection of medicines, healthcare products, and personal care items.", icon: ShoppingCart },
    { id: 3, title: "Reliable Service", description: "Trust Quick Medicine for reliable and efficient healthcare solutions.", icon: Shield },
  ];

  const testimonialsData = [
    { id: 1, name: "Priya Sharma", quote: "Quick Medicine is a lifesaver! I got my medicines delivered in just 20 minutes. Highly recommended!", image: "https://placehold.co/200x200/000000/FFFFFF/png?text=Priya+Sharma" },
    { id: 2, name: "Ramesh Kumar", quote: "I was impressed with the speed and efficiency of Quick Medicine. I will definitely be using them again.", image: "https://placehold.co/200x200/000000/FFFFFF/png?text=Ramesh+Kumar" },
  ];

  return (
    <div className="bg-black text-white font-inter">
      <HeroSection
        title="Your Medicines, Delivered in 20 Minutes"
        subtitle="Quick Medicine provides fast and reliable access to medicines and healthcare products in Bangalore."
        image="https://placehold.co/1920x1080/000000/FFFFFF/png?text=Hero"
      />
      <HowItWorksSection steps={howItWorksSteps} />
      <BenefitsSection benefits={benefitsData} />
      <TestimonialsSection testimonials={testimonialsData} />
      <CTASection />
    </div>
  );
};

export default Page;