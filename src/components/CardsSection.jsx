import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../animations/variants";

const cards = [
  {
    title: "Grooming Care",
    image:
      "https://images.ctfassets.net/rt5zmd3ipxai/3Ug2KAjZyv0NydshuqUd1u/89525f52917f217ca0500ed2dfc056f9/AdobeStock_187718984.jpeg?fit=fill&fm=webp&h=480&w=782&q=72,%20https://images.ctfassets.net/rt5zmd3ipxai/3Ug2KAjZyv0NydshuqUd1u/89525f52917f217ca0500ed2dfc056f9/AdobeStock_187718984.jpeg?fit=fill&fm=webp&h=960&w=1564&q=72",
  },
  {
    title: "Positive Training",
    image:
      "https://images.unsplash.com/photo-1558788353-f76d92427f16",
  },
  {
    title: "Health Support",
    image:
      "https://tse1.mm.bing.net/th/id/OIP.Q3tk-Dox6psXBXOyrdTomwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

export default function CardsSection() {
  return (
    <section id="services" className="py-24 bg-gray-100">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6"
      >
        {cards.map((card, index) => (
          <motion.div
            key={index}
            variants={fadeUp}
            whileHover={{ y: -10 }}
            className="relative h-[340px] overflow-hidden shadow-lg"
          >
            <img
              src={card.image}
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/55 flex items-end p-6">
              <h3 className="text-white text-xl font-bold">
                {card.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
