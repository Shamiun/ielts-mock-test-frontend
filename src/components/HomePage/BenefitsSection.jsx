"use client";

import React from "react";
import { motion } from "motion/react";
import {
  BarChart3,
  ScanEye,
  Gauge,
  Clock,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import { BenefitCard } from "./Cards/BenefitCard";

const benefits = [
  {
    id: 1,
    title: "Real-time Analytics",
    description:
      "Get instant insights into your performance with detailed graphical breakdowns.",
    icon: BarChart3,
    type: "analytics",
  },
  {
    id: 2,
    title: "AI Feedback",
    description:
      "Receive personalized, AI-driven corrections for your writing and speaking tasks.",
    icon: ScanEye,
    type: "ai-feedback",
  },
  {
    id: 3,
    title: "Band Score Predictor",
    description:
      "Accurately predict your IELTS band score based on your mock test performance.",
    icon: Gauge,
    type: "band-score",
  },
  {
    id: 4,
    title: "Time Management",
    description:
      "Master the clock with simulated timed tests that mimic exam conditions.",
    icon: Clock,
    type: "time-management",
  },
  {
    id: 5,
    title: "Progress Tracking",
    description:
      "Visualise your improvement over time and identify areas that need focus.",
    icon: TrendingUp,
    type: "progress",
  },
  {
    id: 6,
    title: "Study Material",
    description:
      "Access a library of curated study materials and practice questions.",
    icon: BookOpen,
    type: "study-material",
  },
];

const GlowingRay = () => {
  // Desktop Path: Zig-zag flow 1->2->3 -> 4->5->6
  // Coordinates are percentage based roughly centering on the cards in a 3-col grid
  // Row 1 Y ~ 20%, Row 2 Y ~ 80% (approx based on layout)
  // Col 1 X ~ 16%, Col 2 X ~ 50%, Col 3 X ~ 84%
  const desktopPath =
    "M 16 20 L 50 20 L 84 20 C 92 20 92 35 84 40 L 16 60 C 8 65 8 80 16 80 L 50 80 L 84 80";

  // Tablet Path (2 cols): 1->2 -> 3->4 -> 5->6
  // Row 1 Y ~ 12%, Row 2 Y ~ 45%, Row 3 Y ~ 82%
  // Col 1 X ~ 25%, Col 2 X ~ 75%
  const tabletPath =
    "M 25 10 L 75 10 C 85 10 85 20 75 25 L 25 42 C 15 47 15 57 25 62 L 75 80"; // Simplified for 2x3

  // Mobile Path (1 col): Straight line down
  const mobilePath = "M 50 5 L 50 95";

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Desktop SVG */}
      <svg
        className="hidden lg:block w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <path
          d={desktopPath}
          stroke="#e2e8f0"
          strokeWidth="0.5"
          fill="none"
          className="opacity-50"
        />
        <motion.path
          d={desktopPath}
          stroke="url(#gradient-ray)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: [0, 0.3, 0], // Grow segment, then shrink
            opacity: [0, 1, 0],
            strokeDashoffset: [0, -100], // Move it? No pathLength is easier for "ray" look if defined right
          }}
          // Using strokeDasharray technique for the "moving pulse"
          style={{
            strokeDasharray: "10 100", // Short dash, long gap (relative to coordinate space approx)
          }}
          transition={{
            duration: 5,
            ease: "linear",
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
        {/* Better Ray Animation: Moving Dash */}
        <motion.path
          d={desktopPath}
          stroke="url(#blue-glow)"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0.1, pathOffset: 0, opacity: 0 }} // motion 11/react syntax might vary, falling back to dasharray
          style={{ pathLength: 0.15, opacity: 0 }}
          animate={{
            pathOffset: [0, 1],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 3,
          }}
        />

        <defs>
          <linearGradient id="blue-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Mobile/Tablet Simple Vertical Line (Simpler implementation for smaller screens as 'flow' is less zig-zaggy) */}
      <svg className="lg:hidden absolute left-1/2 -translate-x-1/2 w-[2px] h-full overflow-visible">
        <rect width="2" height="100%" fill="#f1f5f9" />
        <motion.rect
          width="2"
          height="20%"
          fill="url(#mobile-gradient)"
          animate={{ top: ["-20%", "120%"] }} // CSS top equiv
          style={{ position: "absolute" }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <defs>
          <linearGradient id="mobile-gradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export const BenefitsSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Why Students Prefer Our Mock Tests
          </h2>
          <p className="text-slate-600 text-lg">
            Experience the most realistic IELTS simulation with advanced
            analytics to skyrocket your band score.
          </p>
        </div>

        {/* Grid Container */}
        <div className="relative">
          {/* Flow Animation Layer */}
          {/* <GlowingRay /> */}

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-y-16 lg:gap-x-12 relative z-10">
            {benefits.map((benefit, index) => (
              <div key={benefit.id} className="h-full">
                <BenefitCard {...benefit} index={index} />
              </div>
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            // whileInView={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-3 bg-blue-50 border border-blue-100 px-6 py-3 rounded-full"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white"
                />
              ))}
            </div>
            <span className="text-sm font-medium text-slate-700">
              Users who complete{" "}
              <span className="text-blue-600 font-bold">3+ mocks</span> see an
              average band increase of{" "}
              <span className="text-blue-600 font-bold">0.5</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
