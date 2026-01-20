import React from "react";
import { motion } from "framer-motion";
import { fadeUp, fadeScale } from "../animations/variants";

export default function SectionOne() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-gray-100 overflow-hidden flex items-center"
    >
      {/* BACKGROUND SHAPE */}
      <div className="absolute left-0 top-20 w-[70%] h-[75%] bg-amber-200 opacity-50 rounded-[60%]" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">
        
        {/* TEXT GROUP */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-amber-600 text-white p-10 max-w-lg"
        >
          <h1 className="text-5xl font-bold leading-tight mb-6">
            We make pets pretty!
          </h1>

          <p className="mb-8 text-white/90">
            Gentle grooming and loving care that keeps dogs calm,
            happy, and confident.
          </p>

          <button className="bg-white text-amber-600 px-10 py-3 uppercase tracking-widest font-semibold">
            Read More
          </button>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          variants={fadeScale}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="w-[420px] h-[420px] rounded-full bg-cover bg-center mx-auto"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1548199973-03cce0bbc87b)",
          }}
        />
      </div>
    </section>
  );
}
