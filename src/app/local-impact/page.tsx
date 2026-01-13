"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Check, CheckCircle, Menu, X, ChevronRight, ArrowRight, ArrowLeft, ArrowUpRight, User, Users, Mail, Phone, MapPin, Globe, Star, Zap, Activity, BarChart, PieChart, Shield, Lock, Unlock, Eye, Search, Home, Settings, FileText, Image, Play, Pause, Calendar, Clock, CreditCard, DollarSign, ShoppingCart, Tag, Filter, Grid, List, Layout, Box, Layers, Monitor, Smartphone, Briefcase, Award, PenTool, Book, BookOpen, GraduationCap, Lightbulb, Heart, ThumbsUp, Smile, Frown, MessageCircle, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CommunityStoryProps {
  title: string;
  description: string;
  image: string;
}

const CommunityStory: React.FC<CommunityStoryProps> = ({ title, description, image }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5 }}
    >
      <Image
        src={image}
        alt={title}
        width={600}
        height={400}
        className="object-cover w-full h-64"
      />
      <div className="p-6">
        <h3 className="text-H3Size font-heading mb-2">{title}</h3>
        <p className="text-Secondary">{description}</p>
      </div>
    </motion.div>
  );
};

interface PartnershipProps {
  name: string;
  logo: string;
}

const Partnership: React.FC<PartnershipProps> = ({ name, logo }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-4 flex items-center justify-center"
      variants={{
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5 }}
    >
      <Image
        src={logo}
        alt={name}
        width={120}
        height={120}
        className="object-contain"
      />
    </motion.div>
  );
};

interface StatisticProps {
  label: string;
  value: string;
}

const Statistic: React.FC<StatisticProps> = ({ label, value }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="text-center"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="text-Primary text-5xl font-bold">{value}</div>
      <div className="text-Secondary">{label}</div>
    </motion.div>
  );
};

interface FuturePlanProps {
  title: string;
  description: string;
  icon: keyof typeof LucideIcons;
}

const LucideIcons = {
    Check, CheckCircle, Menu, X, ChevronRight, ArrowRight, ArrowLeft, ArrowUpRight, User, Users, Mail, Phone, MapPin, Globe, Star, Zap, Activity, BarChart, PieChart, Shield, Lock, Unlock, Eye, Search, Home, Settings, FileText, Image, Play, Pause, Calendar, Clock, CreditCard, DollarSign, ShoppingCart, Tag, Filter, Grid, List, Layout, Box, Layers, Monitor, Smartphone, Briefcase, Award, PenTool, Book, BookOpen, GraduationCap, Lightbulb, Heart, ThumbsUp, Smile, Frown, MessageCircle, Share2
};

const FuturePlan: React.FC<FuturePlanProps> = ({ title, description, icon }) => {
    const IconComponent = LucideIcons[icon] || LucideIcons.CheckCircle;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="flex items-start space-x-4"
      variants={{
        hidden: { opacity: 0, x: -30 },
        visible: { opacity: 1, x: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5 }}
    >
      <div className="text-Primary">
        <IconComponent size={32} />
      </div>
      <div>
        <h4 className="text-H3Size font-heading mb-1">{title}</h4>
        <p className="text-Secondary">{description}</p>
      </div>
    </motion.div>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-H1Size font-heading mb-4">Our Impact in Bangalore</h1>
        <p className="text-Secondary text-lg">
          Discover how Quick Medicine is making a difference in the local community, providing quick and reliable access to healthcare.
        </p>
      </div>
    </section>
  );
};

const CommunityStoriesSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-24 md:py-32 bg-Muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-H2Size font-heading mb-12 text-center">Community Stories</h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <CommunityStory
            title="Saving Lives in Emergency"
            description="Quick Medicine delivered life-saving medication to a patient within 15 minutes, averting a potential crisis."
            image="https://placehold.co/600x400/000000/FFFFFF/png?text=Emergency+Delivery"
          />
          <CommunityStory
            title="Supporting Elderly Care"
            description="We ensure that elderly residents receive their vital medications on time, improving their quality of life."
            image="https://placehold.co/600x400/000000/FFFFFF/png?text=Elderly+Care"
          />
          <CommunityStory
            title="Empowering Healthcare Access"
            description="Providing access to essential medicines to underserved communities."
            image="https://placehold.co/600x400/000000/FFFFFF/png?text=Healthcare+Access"
          />
        </motion.div>
      </div>
    </section>
  );
};

const PartnershipsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-H2Size font-heading mb-12 text-center">Our Partnerships</h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Partnership name="Apollo Pharmacy" logo="https://placehold.co/400x400/000000/FFFFFF/png?text=Apollo" />
          <Partnership name="Manipal Hospitals" logo="https://placehold.co/400x400/000000/FFFFFF/png?text=Manipal" />
          <Partnership name="Fortis Healthcare" logo="https://placehold.co/400x400/000000/FFFFFF/png?text=Fortis" />
          <Partnership name="Narayana Health" logo="https://placehold.co/400x400/000000/FFFFFF/png?text=Narayana" />
        </motion.div>
      </div>
    </section>
  );
};

const StatisticsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-24 md:py-32 bg-Muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-H2Size font-heading mb-12 text-center">Key Statistics</h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Statistic label="Deliveries Made" value="50,000+" />
          <Statistic label="Lives Impacted" value="25,000+" />
          <Statistic label="Delivery Time (Avg)" value="18 mins" />
        </motion.div>
      </div>
    </section>
  );
};

const FuturePlansSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-H2Size font-heading mb-12 text-center">Future Plans</h2>
        <motion.div
          ref={ref}
          className="space-y-8"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <FuturePlan title="Expanding Reach" description="Extending our services to cover all of Bangalore." icon="MapPin" />
          <FuturePlan title="24/7 Availability" description="Providing round-the-clock access to medicines." icon="Clock" />
          <FuturePlan title="Telemedicine Integration" description="Integrating telemedicine services for remote consultations." icon="Smartphone" />
        </motion.div>
      </div>
    </section>
  );
};

const Page: React.FC = () => {
  return (
    <div className="bg-Background text-Foreground min-h-screen">
      <HeroSection />
      <CommunityStoriesSection />
      <PartnershipsSection />
      <StatisticsSection />
      <FuturePlansSection />
    </div>
  );
};

export default Page;