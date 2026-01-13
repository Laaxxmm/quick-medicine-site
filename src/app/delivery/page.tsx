"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Check, CheckCircle, Menu, X, ChevronRight, ArrowRight, ArrowLeft, ArrowUpRight, User, Users, Mail, Phone, MapPin, Globe, Star, Zap, Activity, BarChart, PieChart, Shield, Lock, Unlock, Eye, Search, Home, Settings, FileText, Image, Play, Pause, Calendar, Clock, CreditCard, DollarSign, ShoppingCart, Tag, Filter, Grid, List, Layout, Box, Layers, Monitor, Smartphone, Briefcase, Award, PenTool, Book, BookOpen, GraduationCap, Lightbulb, Heart, ThumbsUp, Smile, Frown, MessageCircle, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface DeliveryProcessProps {
  ref: React.RefObject<HTMLDivElement>;
}

const DeliveryProcess: React.FC<DeliveryProcessProps> = React.forwardRef<HTMLDivElement, DeliveryProcessProps>(({ }, ref) => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        rootMargin: "-100px 0px -100px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  return (
    <motion.section
      ref={(el) => {
        sectionRef.current = el;
        if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement>).current = el;
        }
      }}
      className="py-24 md:py-32 bg-muted"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8" variants={itemVariants}>
          Our Streamlined Delivery Process
        </motion.h2>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={itemVariants}>
          <motion.div className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6" variants={itemVariants}>
            <Zap className="text-primary w-10 h-10 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Fast Order Processing</h3>
            <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">Your order is processed swiftly upon confirmation, ensuring minimal delay.</p>
          </motion.div>
          <motion.div className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6" variants={itemVariants}>
            <MapPin className="text-primary w-10 h-10 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Precise Location Tracking</h3>
            <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">Track your delivery in real-time with our accurate location tracking system.</p>
          </motion.div>
          <motion.div className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6" variants={itemVariants}>
            <Clock className="text-primary w-10 h-10 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">20-Minute Delivery Guarantee</h3>
            <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">We guarantee delivery within 20 minutes, ensuring you get your essentials when you need them.</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
});

DeliveryProcess.displayName = "DeliveryProcess";

interface AreaCoverageProps {
  ref: React.RefObject<HTMLDivElement>;
}

const AreaCoverage: React.FC<AreaCoverageProps> = React.forwardRef<HTMLDivElement, AreaCoverageProps>(({ }, ref) => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        rootMargin: "-100px 0px -100px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };


  return (
    <motion.section
      ref={(el) => {
        sectionRef.current = el;
        if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement>).current = el;
        }
      }}
      className="py-24 md:py-32"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8" variants={itemVariants}>
          Coverage Area in Bangalore
        </motion.h2>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" variants={itemVariants}>
          <motion.div className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6" variants={itemVariants}>
            <Globe className="text-primary w-10 h-10 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Extensive Network</h3>
            <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">We cover most areas within Bangalore, ensuring you receive your delivery no matter where you are.</p>
          </motion.div>
          <motion.div className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6" variants={itemVariants}>
            <MapPin className="text-primary w-10 h-10 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Check Your Location</h3>
            <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">Enter your address to verify if you are within our delivery range.</p>
            <input type="text" placeholder="Enter your address" className="mt-4 p-2 w-full rounded-md bg-muted text-foreground border border-border" />
            <button className="mt-4 bg-primary text-black px-4 py-2 rounded-md hover:scale-105 transition-transform duration-300">Check Coverage</button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
});

AreaCoverage.displayName = "AreaCoverage";

interface TrackOrderProps {
  ref: React.RefObject<HTMLDivElement>;
}

const TrackOrder: React.FC<TrackOrderProps> = React.forwardRef<HTMLDivElement, TrackOrderProps>(({ }, ref) => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        rootMargin: "-100px 0px -100px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };


  return (
    <motion.section
      ref={(el) => {
        sectionRef.current = el;
        if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement>).current = el;
        }
      }}
      className="py-24 md:py-32 bg-muted"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8" variants={itemVariants}>
          Track Your Order
        </motion.h2>
        <motion.div className="bg-black rounded-2xl shadow-2xl shadow-black/10 p-6" variants={itemVariants}>
          <ShoppingCart className="text-primary w-10 h-10 mb-4" />
          <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Real-Time Updates</h3>
          <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">Enter your order ID to get real-time updates on your delivery status.</p>
          <div className="flex flex-col md:flex-row gap-4 mt-4">
            <input type="text" placeholder="Enter your Order ID" className="p-2 w-full rounded-md bg-muted text-foreground border border-border" />
            <button className="bg-primary text-black px-4 py-2 rounded-md hover:scale-105 transition-transform duration-300">Track Now</button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
});

TrackOrder.displayName = "TrackOrder";

interface FAQProps {
  ref: React.RefObject<HTMLDivElement>;
}

const FAQ: React.FC<FAQProps> = React.forwardRef<HTMLDivElement, FAQProps>(({ }, ref) => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        rootMargin: "-100px 0px -100px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  const faqData = [
    {
      question: "How quickly can I expect my delivery?",
      answer: "We guarantee delivery within 20 minutes of placing your order."
    },
    {
      question: "What areas in Bangalore do you cover?",
      answer: "We cover most areas within Bangalore. Please check your location on our website or app to confirm coverage."
    },
    {
      question: "How can I track my order?",
      answer: "You can track your order in real-time using the order ID provided in your confirmation email or SMS."
    },
    {
      question: "What happens if my order is delayed?",
      answer: "In the rare event of a delay, we will notify you immediately and provide updates on the new estimated delivery time. We strive to maintain our 20-minute delivery guarantee."
    },
    {
      question: "Are there any delivery charges?",
      answer: "Delivery charges may apply based on your location and order value. Please refer to our pricing details during checkout."
    }
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <motion.section
      ref={(el) => {
        sectionRef.current = el;
        if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement>).current = el;
        }
      }}
      className="py-24 md:py-32"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8" variants={itemVariants}>
          Frequently Asked Questions
        </motion.h2>
        <motion.div variants={itemVariants}>
          {faqData.map((item, index) => (
            <motion.div
              key={index}
              className="bg-black rounded-2xl shadow-2xl shadow-black/10 mb-4 overflow-hidden"
              variants={itemVariants}
            >
              <button
                className="flex items-center justify-between w-full p-4 text-foreground font-lexend font-semibold hover:bg-muted transition-colors duration-300"
                onClick={() => toggleAccordion(index)}
              >
                {item.question}
                {activeIndex === index ? <X className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
              </button>
              <motion.div
                className="p-4 text-secondary text-[clamp(1rem,2vw,1.25rem)]"
                style={{ height: activeIndex === index ? "auto" : 0, overflow: 'hidden' }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {item.answer}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
});

FAQ.displayName = "FAQ";

interface HeroProps {
  ref: React.RefObject<HTMLDivElement>;
}

const Hero: React.FC<HeroProps> = React.forwardRef<HTMLDivElement, HeroProps>(({ }, ref) => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      {
        rootMargin: "-100px 0px -100px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  return (
    <motion.section
      ref={(el) => {
        sectionRef.current = el;
        if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement>).current = el;
        }
      }}
      className="relative py-24 md:py-32 bg-black"
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h1 className="text-foreground text-[clamp(3rem,8vw,6rem)] font-lexend font-bold mb-4" variants={itemVariants}>
          Fast & Reliable Delivery
        </motion.h1>
        <motion.p className="text-secondary text-[clamp(1rem,2vw,1.25rem)] mb-8" variants={itemVariants}>
          Get your medicines and healthcare products delivered to your doorstep in just 20 minutes.
        </motion.p>
        <motion.div className="flex gap-4" variants={itemVariants}>
          <Link href="/" className="bg-primary text-black px-6 py-3 rounded-2xl hover:scale-105 transition-transform duration-300">
            Explore Products
          </Link>
          <Link href="/" className="bg-muted text-foreground px-6 py-3 rounded-2xl hover:scale-105 transition-transform duration-300">
            Learn More
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
});

Hero.displayName = "Hero";

const Page = () => {
  const deliveryProcessRef = useRef<HTMLDivElement>(null);
  const areaCoverageRef = useRef<HTMLDivElement>(null);
  const trackOrderRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-black text-foreground font-inter">
      <Hero ref={heroRef} />
      <DeliveryProcess ref={deliveryProcessRef} />
      <AreaCoverage ref={areaCoverageRef} />
      <TrackOrder ref={trackOrderRef} />
      <FAQ ref={faqRef} />
    </div>
  );
};

export default Page;