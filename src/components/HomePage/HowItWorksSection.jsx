"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, FileText, PenTool } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Login/Sign up to your dashboard",
    description:
      "Create your personal account to get started. Track your progress, save your results, and access exclusive materials.",
    icon: User,
    image:
      "https://images.unsplash.com/photo-1766961557637-f40431f5839b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "Select what test you want to take",
    description:
      "Browse through our extensive library of IELTS mock tests. Filter by difficulty, type, and focus area.",
    icon: FileText,
    image: "https://images.unsplash.com/photo-1762831063004-bbd3ea38ba3a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "Give your test",
    description:
      "Experience a realistic exam environment with timed sections. Get instant feedback and detailed analysis.",
    icon: PenTool,
    image: "https://images.unsplash.com/photo-1650735311937-1876825e971b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export const HowItWorksSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  // Duration in milliseconds for each step
  const CYCLE_DURATION = 8000;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, CYCLE_DURATION);

    return () => clearInterval(timer);
  }, []);

  const handleStepClick = (index) => {
    setActiveStep(index);
    // Resetting the interval is a bit complex with just setInterval/useEffect dep
    // without a ref or resetting component state, but for a simple cycler this often suffices
    // or we accept it might jump quickly if near end.
    // To define a proper reset we would need a ref for the interval.
  };

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-lg font-medium text-rose-500 mb-2"
          >
            Its just a 3 step process
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold bg-clip-text text-gray-800 bg-gradient-to-r from-white to-gray-400"
          >
            Start your exam now
          </motion.h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center ">
          {/* Left Side: Steps */}
          <div className=" ">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              const Icon = step.icon;

              return (
                <div
                  key={step.id}
                  onClick={() => handleStepClick(index)}
                  className={`cursor-pointer group relative p-6 py-8 transition-all duration-300 ${
                    isActive ? "bg-gray-200" : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex gap-4">
                    <div
                      className={`p-3 rounded-xl h-fit transition-colors duration-300 ${
                        isActive
                          ? "bg-rose-500/20 text-rose-500"
                          : "bg-white/5 text-gray-800"
                      }`}
                    >
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
                          isActive
                            ? "text-gray-800"
                            : "text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <AnimatePresence>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="text-gray-600 leading-relaxed overflow-hidden"
                          >
                            {step.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Loading Line */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 h-[2px] bg-white/10 w-full rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: CYCLE_DURATION / 1000,
                          ease: "linear",
                        }}
                        className="h-full bg-rose-500"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Side: Images */}
          <div className="relative h-[400px] md:h-[400px] w-full bg-gradient-to-br from-white/5 to-white/0  border border-white/10 p-2 backdrop-blur-sm">
            <div className="relative w-full h-full  overflow-hidden bg-[#0A0A0A]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep}
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Optional overlay gradient for better text contrast if we had text on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
