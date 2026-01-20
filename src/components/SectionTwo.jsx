import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../animations/variants";

export default function SectionTwo() {
  return (
    <section id="about" className="py-24 bg-white">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center"
      >
        <motion.div
          variants={fadeUp}
          className="w-[360px] h-[360px] rounded-full bg-cover bg-center mx-auto"
          style={{
            backgroundImage:
              "url(https://breedadvisor.com/wp-content/uploads/2020/03/boost-your-mood-header.gif)",
          }}
        />

        <motion.div variants={fadeUp}>
          <h2 className="text-3xl font-bold text-amber-600 mb-6">
            Dogs improve your mood
          </h2>

          <ul className="space-y-3 text-gray-700 leading-relaxed">
            <li>• Reduce stress naturally</li>
            <li>• Encourage active living</li>
            <li>• Build emotional connection</li>
            <li>• Bring daily happiness</li>
          </ul>

          <button className="mt-8 uppercase tracking-widest border-b-2 border-amber-600">
            Learn More
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
