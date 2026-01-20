import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-gray-100 border-t overflow-hidden"
    >
      {/* Background Shape (Nicepage style) */}
      <div className="absolute right-0 top-0 w-[60%] h-full bg-amber-200 opacity-40 rounded-l-[60%]" />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto py-24 px-6 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Caring for pets is our passion
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          We provide gentle, professional care that keeps every dog happy,
          healthy, and confident. Your pet’s comfort always comes first.
        </p>

        <button className="bg-amber-600 text-white px-10 py-4 uppercase tracking-widest font-semibold hover:bg-amber-700 transition">
          Contact Us
        </button>

        {/* Footer Bottom */}
        <div className="mt-16 text-sm text-gray-500">
          © {new Date().getFullYear()} Pet-Caretaker. All rights reserved.
        </div>
      </motion.div>
    </footer>
  );
}
