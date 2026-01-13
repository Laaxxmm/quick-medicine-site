"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Check, CheckCircle, Menu, X, ChevronRight, ArrowRight, ArrowLeft, ArrowUpRight, User, Users, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

interface ContactFormProps { }

const ContactForm: React.FC<ContactFormProps> = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., send data to an API)
    console.log("Form submitted", { name, email, message });
    // Reset form fields
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <motion.div
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6 md:p-8 lg:p-10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-2xl font-lexend text-white mb-4">Send us a message</h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="block text-secondary text-sm font-bold mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white bg-muted leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-secondary text-sm font-bold mb-2">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white bg-muted leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-secondary text-sm font-bold mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            rows={4}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-white bg-muted leading-tight focus:outline-none focus:shadow-outline"
            placeholder="Enter your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="bg-primary hover:bg-accent text-black font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors duration-300"
        >
          Submit
        </button>
      </form>
    </motion.div>
  );
};

interface ContactInfoProps { }

const ContactInfo: React.FC<ContactInfoProps> = () => {
  return (
    <motion.div
      className="bg-muted rounded-2xl shadow-2xl shadow-black/10 p-6 md:p-8 lg:p-10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="text-2xl font-lexend text-white mb-4">Contact Information</h3>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Phone className="text-primary" size={20} />
          <a href="tel:+919999999999" className="text-secondary hover:text-primary transition-colors duration-300">
            +91 9999999999
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="text-primary" size={20} />
          <a href="mailto:info@quickmedicine.com" className="text-secondary hover:text-primary transition-colors duration-300">
            info@quickmedicine.com
          </a>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="text-primary" size={20} />
          <p className="text-secondary">
            123 Main Street, Bangalore, India
          </p>
        </div>
      </div>
    </motion.div>
  );
};

interface HeroSectionProps { }

const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section className="relative py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          className="text-[clamp(3rem,8vw,6rem)] font-lexend text-white mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Contact Us
        </motion.h1>
        <motion.p
          className="text-[clamp(1rem,2vw,1.25rem)] text-secondary max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          We're here to help! Reach out to us with any questions or concerns. Our team is dedicated to providing you with quick and reliable support.
        </motion.p>
      </div>
    </section>
  );
};

interface PageProps { }

const Page: React.FC<PageProps> = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection />
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </div>
  );
};

export default Page;