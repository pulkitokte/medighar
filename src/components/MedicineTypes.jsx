import React from "react";
import { motion } from "framer-motion";
import "./MedicineTypes.css";

const medicineTypes = [
  {
    title: "Ayurveda",
    description: "Healing through balance of body, mind & spirit using herbs.",
    image:
      "https://www.shutterstock.com/image-photo/ayurvedic-herbs-collage-on-wooden-600nw-2518490771.jpg",
  },
  {
    title: "Homeopathy",
    description:
      "Natural remedies based on the principle of ‘like cures like’.",
    image:
      "https://tiimg.tistatic.com/fp/1/005/424/homeopathic-medicine-186.jpg",
  },
  {
    title: "Allopathy",
    description:
      "Modern medicine focused on diagnosis and scientific treatment.",
    image:
      "https://img.freepik.com/free-photo/colorful-pills-with-copyspace_23-2147983137.jpg?semt=ais_incoming&w=740&q=80",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function MedicineTypes() {
  return (
    <section className="med-types">
      <motion.h2
        className="med-heading"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Explore Medication Systems
      </motion.h2>

      <motion.div
        className="med-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {medicineTypes.map((med, i) => (
          <motion.div key={i} className="med-card" variants={cardVariants}>
            <motion.img
              src={med.image}
              alt={med.title}
              className="med-img"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
            <div className="med-info">
              <h3>{med.title}</h3>
              <p>{med.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
