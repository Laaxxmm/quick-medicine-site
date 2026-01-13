"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Check, Mail, User, Users, Globe, Award, Lightbulb, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// ==========================================================================
// Our Story Section
// ==========================================================================

interface OurStoryProps {
  title: string;
  content: string;
}

const OurStory: React.FC<OurStoryProps> = ({ title, content }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted rounded-2xl"
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">{title}</h2>
        <p className="text-lg text-secondary text-center">{content}</p>
      </div>
    </motion.section>
  );
};

// ==========================================================================
// Team Section
// ==========================================================================

interface TeamMember {
  name: string;
  title: string;
  imageUrl: string;
}

interface TeamProps {
  members: TeamMember[];
}

const Team: React.FC<TeamProps> = ({ members }) => {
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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={index}
              className="text-center"
              variants={itemVariants}
            >
              <Image
                src={member.imageUrl}
                alt={member.name}
                width={200}
                height={200}
                className="rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-white">{member.name}</h3>
              <p className="text-secondary">{member.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================================================
// Mission Vision Section
// ==========================================================================

interface MissionVisionProps {
  mission: string;
  vision: string;
}

const MissionVision: React.FC<MissionVisionProps> = ({ mission, vision }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-muted rounded-2xl"
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-lg text-secondary">{mission}</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
          <p className="text-lg text-secondary">{vision}</p>
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================================================
// Values Section
// ==========================================================================

interface ValueProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface ValuesProps {
  values: ValueProps[];
}

const Values: React.FC<ValuesProps> = ({ values }) => {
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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="text-center"
              variants={itemVariants}
            >
              <div className="text-primary text-5xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold text-white">{value.title}</h3>
              <p className="text-secondary">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================================================
// Hero Section
// ==========================================================================

interface HeroProps {
  title: string;
  subtitle: string;
}

const HeroSection: React.FC<HeroProps> = ({ title, subtitle }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="relative py-36 md:py-48 bg-cover bg-center"
      style={{ backgroundImage: `url("https://placehold.co/1920x1080/000000/FFFFFF/png?text=Hero")` }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 1, delay: 0.2 }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-white mb-4"
          variants={{
            hidden: { opacity: 0, y: -50 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-secondary"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {subtitle}
        </motion.p>
      </div>
    </motion.section>
  );
};

// ==========================================================================
// Page Component
// ==========================================================================

const Page: React.FC = () => {
  const teamMembers: TeamMember[] = [
    {
      name: "Dr. Alice Johnson",
      title: "Chief Medical Officer",
      imageUrl: "https://placehold.co/200x200/000000/FFFFFF/png?text=Alice",
    },
    {
      name: "Bob Williams",
      title: "Head of Pharmacy",
      imageUrl: "https://placehold.co/200x200/000000/FFFFFF/png?text=Bob",
    },
    {
      name: "Eva Martinez",
      title: "Operations Manager",
      imageUrl: "https://placehold.co/200x200/000000/FFFFFF/png?text=Eva",
    },
  ];

  const ourValues: ValueProps[] = [
    {
      title: "Efficiency",
      description: "We deliver medicines quickly and reliably.",
      icon: <Zap size={48} />,
    },
    {
      title: "Care",
      description: "We prioritize your health and well-being.",
      icon: <Heart size={48} />,
    },
    {
      title: "Innovation",
      description: "We constantly improve our services.",
      icon: <Lightbulb size={48} />,
    },
  ];

  return (
    <div className="bg-black text-white">
      <HeroSection title="About Quick Medicine" subtitle="Your trusted partner for fast and reliable healthcare in Bangalore." />
      <OurStory
        title="Our Story"
        content="Quick Medicine was founded with a simple goal: to make healthcare more accessible and convenient for everyone in Bangalore. We understand that life can be busy, and getting to a pharmacy or clinic isn't always easy. That's why we offer a fast, reliable, and convenient way to get the medicines and healthcare products you need, delivered right to your door in just 20 minutes."
      />
      <Team members={teamMembers} />
      <MissionVision
        mission="To provide quick, reliable, and accessible healthcare solutions to the community, ensuring everyone has access to the medicines and care they need, when they need it."
        vision="To be the leading provider of on-demand healthcare services in Bangalore, recognized for our speed, reliability, and commitment to customer satisfaction."
      />
      <Values values={ourValues} />
    </div>
  );
};

export default Page;