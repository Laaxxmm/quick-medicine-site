"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronRight, X } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="border border-Border rounded-2xl overflow-hidden mb-4"
      layout
    >
      <motion.button
        className="w-full text-left py-4 px-6 flex items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ backgroundColor: "#1A1A1A" }}
        transition={{ duration: 0.2 }}
      >
        <h3 className="text-lg font-medium text-Foreground">{question}</h3>
        <ChevronRight
          className={`w-6 h-6 text-Foreground transition-transform duration-300 ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </motion.button>
      <motion.div
        className="px-6 pb-4 text-Secondary"
        style={{ overflow: "hidden" }}
        initial={{ height: 0 }}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isOpen && <p>{answer}</p>}
      </motion.div>
    </motion.div>
  );
};

interface FAQSectionProps {
  title: string;
  faqs: { question: string; answer: string }[];
}

const FAQSection: React.FC<FAQSectionProps> = ({ title, faqs }) => {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-Foreground mb-8">{title}</h2>
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
};

const Page = () => {
  const generalQuestions = [
    {
      question: "What is Quick Medicine?",
      answer:
        "Quick Medicine is an online platform that provides quick and reliable access to medicines and healthcare products in Bangalore. We offer a wide range of products and deliver them to your doorstep within 20 minutes.",
    },
    {
      question: "How does Quick Medicine work?",
      answer:
        "Simply browse our website or app, select the products you need, and place your order. We'll deliver your order to your doorstep within 20 minutes.",
    },
  ];

  const deliveryQuestions = [
    {
      question: "How long does delivery take?",
      answer: "We guarantee delivery within 20 minutes.",
    },
    {
      question: "What are your delivery charges?",
      answer: "Delivery charges may vary depending on your location and order value.",
    },
  ];

  const medicineQuestions = [
    {
      question: "Do you require a prescription for medicines?",
      answer:
        "Yes, for certain prescription medicines, you will need to upload a valid prescription.",
    },
    {
      question: "Are the medicines genuine?",
      answer:
        "Yes, we source our medicines directly from authorized distributors and manufacturers, ensuring their authenticity and quality.",
    },
  ];

  const accountQuestions = [
    {
      question: "How do I create an account?",
      answer: "You can create an account on our website or app by providing your basic details.",
    },
    {
      question: "How do I update my account information?",
      answer:
        "You can update your account information by logging into your account and navigating to the 'My Profile' section.",
    },
  ];

  return (
    <motion.div
      className="bg-Background text-Foreground min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-[clamp(3rem, 8vw, 6rem)] font-extrabold text-Foreground mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-Secondary text-[clamp(1rem, 2vw, 1.25rem)]">
            Find answers to common questions about Quick Medicine.
          </p>
        </div>
      </section>

      <FAQSection title="General Questions" faqs={generalQuestions} />
      <FAQSection title="Delivery Questions" faqs={deliveryQuestions} />
      <FAQSection title="Medicine Questions" faqs={medicineQuestions} />
      <FAQSection title="Account Questions" faqs={accountQuestions} />
    </motion.div>
  );
};

export default Page;