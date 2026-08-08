"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useContent } from "@/context/content-context";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

export const HeroContent = () => {
  const { content } = useContent();
  const { hero, profile } = content;

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-row items-center justify-center px-20 mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            {hero.badgeText || "Fullstack Developer Portfolio"}
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-6xl font-bold text-white max-w-[600px] w-auto h-auto"
        >
          <span>
            {hero.titlePrefix || "Providing"}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {hero.titleGradient || "the best"}
            </span>{" "}
            {hero.titleSuffix || "project experience."}
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-lg text-gray-400 my-5 max-w-[600px]"
        >
          {hero.description ||
            `I'm ${profile.name || "B.indhu"}, a ${profile.title || "Full Stack Software Engineer"} with experience in Website, Mobile, and Software development. Check out my projects and skills.`}
        </motion.p>

        <motion.div variants={slideInFromLeft(1)}>
          <Link
            href={hero.buttonLink || "#projects"}
            className="inline-block py-2.5 px-6 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px] hover:scale-105 transition"
          >
            {hero.buttonText || "Learn more"}
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center"
      >
        <Image
          src={hero.image || "/hero-bg.svg"}
          alt="work icons"
          height={650}
          width={650}
          draggable={false}
          className="select-none object-contain max-h-[500px]"
          priority
        />
      </motion.div>
    </motion.div>
  );
};
