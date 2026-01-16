"use client"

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

// --- Visual Components for each Card ---

const AnalyticsVisual = () => {
  return (
    <div className="flex items-end justify-center h-full gap-2 pb-2 px-4">
      {[40, 70, 50, 90, 60].map((height, i) => (
        <motion.div
          key={i}
          initial={{ height: "10%" }}
          animate={{ height: `${height}%` }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: i * 0.2,
          }}
          className="w-3 bg-blue-500/80 rounded-t-sm"
        />
      ))}
    </div>
  );
};

const AIFeedbackVisual = () => {
  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden rounded-lg bg-slate-50/50 p-3">
      <div className="space-y-2 w-full opacity-50">
        <div className="h-2 w-3/4 bg-slate-300 rounded"></div>
        <div className="h-2 w-full bg-slate-300 rounded"></div>
        <div className="h-2 w-5/6 bg-slate-300 rounded"></div>
      </div>
      <motion.div
        className="absolute top-0 left-0 w-full h-[2px] bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

const BandScoreVisual = () => {
  return (
    <div className="flex items-center justify-center h-full relative">
      <svg className="w-20 h-20 -rotate-90">
        <circle
          cx="40"
          cy="40"
          r="36"
          stroke="#e2e8f0"
          strokeWidth="6"
          fill="transparent"
        />
        <motion.circle
          cx="40"
          cy="40"
          r="36"
          stroke="#3b82f6"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray="226" // 2 * pi * 36
          strokeDashoffset="226"
          animate={{ strokeDashoffset: 45 }} // ~80% filled
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeOut",
            repeatDelay: 1,
          }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold text-slate-700">7.5</span>
        <span className="text-[10px] text-slate-500 uppercase">Band</span>
      </div>
    </div>
  );
};

const TimeManagementVisual = () => {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="relative w-16 h-16 rounded-full border-4 border-slate-200">
        <motion.div
          className="absolute top-1/2 left-1/2 w-[2px] h-6 bg-slate-800 origin-bottom"
          style={{ x: "-50%", y: "-100%" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-[2px] h-4 bg-blue-500 origin-bottom"
          style={{ x: "-50%", y: "-100%" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-slate-800 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
};

const ProgressVisual = () => {
  return (
    <div className="flex items-center justify-center h-full w-full px-4">
      <svg className="w-full h-[60px] overflow-visible">
        <motion.path
          d="M 5,50 C 20,50 40,30 60,35 S 100,10 140,5"
          fill="transparent"
          stroke="#3b82f6"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
            repeatDelay: 1,
          }}
        />
      </svg>
    </div>
  );
};

const StudyMaterialVisual = () => {
  return (
    <div className="flex items-center justify-center h-full perspective-midrange">
      <motion.div
        className="w-12 h-16 bg-blue-100 border border-blue-200 rounded-r-md relative origin-left shadow-md"
        animate={{ rotateY: [0, -40, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-y-0 left-0 w-1 bg-blue-300/50"></div>
        <div className="absolute inset-y-2 right-2 left-2 flex flex-col gap-1">
          <div className="h-1 bg-blue-300/50 rounded w-full" />
          <div className="h-1 bg-blue-300/50 rounded w-2/3" />
        </div>
      </motion.div>
      {/* "Back" cover for visual depth */}
      <div className="absolute w-12 h-16 bg-blue-50 border border-blue-200 rounded-l-md -translate-x-[2px] z-[-1]" />
    </div>
  );
};

// --- Main Card Component ---

export const BenefitCard = ({ title, description, icon: Icon, type }) => {
  const getVisual = () => {
    switch (type) {
      case "analytics":
        return <AnalyticsVisual />;
      case "ai-feedback":
        return <AIFeedbackVisual />;
      case "band-score":
        return <BandScoreVisual />;
      case "time-management":
        return <TimeManagementVisual />;
      case "progress":
        return <ProgressVisual />;
      case "study-material":
        return <StudyMaterialVisual />;
      default:
        return <div className="bg-slate-50 w-full h-full rounded-md" />;
    }
  };

  return (
    <div className="group relative bg-white rounded-2xl p-6 border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-slate-200 h-full flex flex-col">
      {/* Visual Area */}
      <div className="h-32 mb-6 w-full bg-slate-50/50 rounded-xl overflow-hidden border border-slate-100/50 flex items-center justify-center">
        {getVisual()}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3">
        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-1 group-hover:scale-110 transition-transform duration-300">
          <Icon size={20} strokeWidth={2} />
        </div>
        <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};
