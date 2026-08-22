"use client";

import { motion } from "framer-motion";
import { Users, Scale, Gavel, Handshake } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "20+",
    label: "Years of Experience",
  },
  {
    icon: Scale,
    value: "4356+",
    label: "Satisfied Clients",
  },
  {
    icon: Gavel,
    value: "98%",
    label: "Success Rate",
  },
  {
    icon: Handshake,
    value: "50+",
    label: "Practice Areas",
  },
];

export default function AboutStats() {
  return (
    <section className="relative w-full bg-[#0a2f2c] text-white py-14 lg:py-16 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`flex flex-col items-center text-center px-6 py-6 lg:py-2 ${
                  index < stats.length - 1
                    ? "lg:border-r lg:border-white/15"
                    : ""
                }`}
              >
                <Icon
                  size={36}
                  strokeWidth={1.4}
                  className="text-[#cda872] mb-4"
                />
                <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-white/80 font-light">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
