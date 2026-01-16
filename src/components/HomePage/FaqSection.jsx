"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Plus, Minus } from "lucide-react";

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    // Left side
    {
      question: "Why should I take the IELTS mock test?",
      answer:
        "Taking an IELTS mock test helps you familiarize yourself with the exam format, identify your strengths and weaknesses, and improve your time management skills, ultimately boosting your confidence for the real test.",
    },
    {
      question: "Is the mock test format similar to the real IELTS?",
      answer:
        "Yes, our mock tests are designed to mirror the actual IELTS exam structure, including the Listening, Reading, Writing, and Speaking modules, ensuring you get a realistic testing experience.",
    },
    {
      question: "How soon will I get my results?",
      answer:
        "You will receive your Listening and Reading scores immediately after completing the test. Writing and Speaking evaluations are typically provided within 24-48 hours by our expert examiners.",
    },
    {
      question: "Can I retake the mock tests?",
      answer:
        "Absolutely! You can retake the mock tests as many times as you like to track your progress. We recommend reviewing your feedback before retaking to maximize your improvement.",
    },
    // Right side
    {
      question: "Do you offer partial mock tests?",
      answer:
        "Yes, we offer both full-length mock tests and module-specific practice tests, allowing you to focus on specific areas like Writing or Speaking if you need targeted practice.",
    },
    {
      question: "Is the Speaking test conducted with a live examiner?",
      answer:
        "Our premium mock tests include a live video speaking session with a certified examiner. Standard tests use an AI-assisted recording system that provides detailed feedback on fluency, vocabulary, and pronunciation.",
    },
    {
      question: "How accurate are the AI scores?",
      answer:
        "Our AI scoring system is trained on thousands of real IELTS tests and is highly accurate for Listening and Reading. For Writing and Speaking, it acts as a preliminary guide, with human review available for precise feedback.",
    },
    {
      question: "Can I access the tests on my mobile?",
      answer:
        "Yes, our platform is fully responsive. You can access practice materials and take certain tests on your mobile device, though we recommend a desktop/laptop for the full exam simulation experience.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const leftFaqs = faqData.slice(0, 4);
  const rightFaqs = faqData.slice(4, 8);

  return (
    <section className="py-24 bg-background w-full overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Mobile Header (Visible only on small screens) */}
        <div className="md:hidden text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl font-bold tracking-tighter"
          >
            FAQ
          </motion.h2>
          <p className="text-muted-foreground mt-2">
            Frequently Asked Questions
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="flex-1 w-full flex flex-col gap-6">
            {leftFaqs.map((faq, index) => (
              <FaqItem
                key={index}
                index={index} // 0-3
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => toggleFAQ(index)}
              />
            ))}
          </div>

          {/* Center Column (Desktop Only) */}
          <div className="hidden md:flex flex-col items-center justify-center self-center shrink-0">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative py-20"
            >
              <h2 className="text-[120px] lg:text-[180px] font-black tracking-tighter leading-none select-none text-foreground/90">
                FAQ
              </h2>
              {/* Optional descriptive text floating near the big FAQ */}
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-medium tracking-widest uppercase text-muted-foreground"
              >
                Common Questions
              </motion.span>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="flex-1 w-full flex flex-col gap-6">
            {rightFaqs.map((faq, index) => (
              <FaqItem
                key={index + 4} // Unique key
                index={index + 4} // 4-7
                faq={faq}
                isOpen={openIndex === index + 4}
                onClick={() => toggleFAQ(index + 4)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FaqItem = ({ faq, isOpen, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left py-4 border-b border-border/60 group-hover:border-primary/50 transition-colors"
      >
        <span
          className={`text-lg font-medium transition-colors ${
            isOpen
              ? "text-primary"
              : "text-foreground/80 group-hover:text-foreground"
          }`}
        >
          {faq.question}
        </span>
        <div
          className={`p-2 rounded-full transition-all duration-300 ${
            isOpen
              ? "bg-primary/10 rotate-180"
              : "bg-secondary group-hover:bg-secondary/80"
          }`}
        >
          <ChevronDown
            className={`w-4 h-4 transition-colors ${
              isOpen ? "text-primary" : "text-muted-foreground"
            }`}
          />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-4 pt-2 text-muted-foreground leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
