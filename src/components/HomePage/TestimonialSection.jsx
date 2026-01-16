"use client";

import { Star } from "lucide-react";
import { motion } from "motion/react";
import Marquee from "react-fast-marquee";

const testimonials = [
  {
    name: "Sarah Chen",
    location: "Singapore",
    score: 8.5,
    testimonial:
      "The practice tests are incredibly accurate. I scored exactly as predicted after completing 10 mock tests.",
    avatar: "SC",
    stars: 5,
  },
  {
    name: "Mohammed Al-Rashid",
    location: "UAE",
    score: 8.0,
    testimonial:
      "Best IELTS preparation platform I've used. The detailed feedback helped me improve my writing band score by 1.5.",
    avatar: "MR",
    stars: 5,
  },
  {
    name: "Emma Thompson",
    location: "UK",
    score: 7.5,
    testimonial:
      "The speaking test simulations were perfect. Felt just like the real exam. Highly recommend!",
    avatar: "ET",
    stars: 5,
  },
  {
    name: "Raj Patel",
    location: "India",
    score: 8.0,
    testimonial:
      "Achieved my target score in just 3 weeks. The structured approach and realistic test conditions made all the difference.",
    avatar: "RP",
    stars: 5,
  },
  {
    name: "Yuki Tanaka",
    location: "Japan",
    score: 7.5,
    testimonial:
      "The listening practice tests are excellent. The variety of accents helped me feel confident on exam day.",
    avatar: "YT",
    stars: 5,
  },
  {
    name: "Ana Martinez",
    location: "Spain",
    score: 8.0,
    testimonial:
      "From 6.0 to 8.0 in reading! The tips and practice materials are comprehensive and effective.",
    avatar: "AM",
    stars: 5,
  },
  {
    name: "Kim Min-ji",
    location: "South Korea",
    score: 7.5,
    testimonial:
      "The mock test interface is identical to the real exam. No surprises on test day!",
    avatar: "KM",
    stars: 5,
  },
  {
    name: "David Wilson",
    location: "Australia",
    score: 8.5,
    testimonial:
      "Used this platform for 2 months. The instant scoring on listening and reading saved me so much time.",
    avatar: "DW",
    stars: 5,
  },
];

const TestimonialCard = ({ testimonial }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <div className="h-full bg-card border border-border rounded-2xl p-6 flex flex-col justify-between min-h-[220px]">
        <div className="space-y-4">
          <div className="flex gap-1">
            {[...Array(testimonial.stars)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <p className="text-foreground/80 text-sm leading-relaxed">
            &quot;{testimonial.testimonial}&quot;
          </p>
        </div>
        <div className="flex items-center gap-3 pt-4">
          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
            {testimonial.avatar}
          </div>
          <div>
            <p className="font-medium text-foreground text-sm">
              {testimonial.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {testimonial.location} · Band {testimonial.score}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const TestimonialSection = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold tracking-tight text-foreground mb-4">
            Success Stories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of students who achieved their target IELTS scores
            with our mock test platform
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* First Marquee - Left to Right */}
          <Marquee
            direction="left"
            speed={25}
            pauseOnHover={true}
            gradient={false}
            className="overflow-hidden"
          >
            <div className="flex gap-6 px-3">
              {testimonials.slice(0, 4).map((testimonial, index) => (
                <div key={index} className="w-[320px] sm:w-[380px] shrink-0">
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </Marquee>

          {/* Second Marquee - Right to Left */}
          <Marquee
            direction="right"
            speed={30}
            pauseOnHover={true}
            gradient={false}
            className="overflow-hidden"
          >
            <div className="flex gap-6 px-3">
              {testimonials.slice(4, 8).map((testimonial, index) => (
                <div key={index} className="w-[320px] sm:w-[380px] shrink-0">
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </Marquee>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 bg-muted/50 rounded-full px-6 py-3">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-background bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">
              10,000+ students trust us
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
