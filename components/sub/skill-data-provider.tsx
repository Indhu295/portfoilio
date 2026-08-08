"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

type SkillDataProviderProps = {
  src: string;
  name: string;
  width: number;
  height: number;
  index: number;
};

export const SkillDataProvider = ({
  src,
  name,
  width,
  height,
  index,
}: SkillDataProviderProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  const animationDelay = 0.05;

  const imageSrc =
    src.startsWith("http") || src.startsWith("data:") || src.startsWith("/")
      ? src
      : `/skills/${src}`;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      variants={imageVariants}
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: Math.min(index * animationDelay, 1) }}
      className="flex items-center justify-center p-2 rounded-xl hover:scale-110 transition-transform duration-200"
      title={name}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        width={width || 70}
        height={height || 70}
        alt={name}
        className="object-contain max-h-16 max-w-16 filter drop-shadow-md"
      />
    </motion.div>
  );
};
