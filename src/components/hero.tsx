"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { hackathon } from "@/lib/data";
import { Button, CoinBadge } from "./ui";

/** ecell-style hero: left-aligned Bebas title + paragraph + Know More, emblem coin on the right. */
export function Hero() {
  return (
    <section className="on-dark relative isolate flex min-h-svh items-center overflow-hidden bg-black pt-[86px]">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,black,transparent_85%)]" />
      <div aria-hidden className="absolute top-1/3 right-[5%] -z-10 size-[700px] rounded-full bg-[radial-gradient(circle,rgba(242,225,76,.14),transparent_62%)]" />
      <div aria-hidden className="absolute -bottom-48 -left-24 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(59,212,72,.12),transparent_65%)]" />

      <div className="shell grid items-center gap-10 py-10 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="heading text-[44px] md:text-[64px] lg:text-[76px]"
          >
            Innovation Club <span className="text-green">CMRIT</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="mt-4 max-w-[560px] text-base leading-[1.6] text-white md:mt-6 md:text-xl"
          >
            The Innovation Club of CMR Institute of Technology, Bengaluru, turns bright ideas into working solutions,
            and hosts {hackathon.name}, a national-level 24-hour hackathon where 1000+ teams compete to build technology for social impact.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-8 flex flex-wrap gap-4 md:mt-10">
            <Button href="/about">Know More</Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="mx-auto w-full max-w-[210px] sm:max-w-[300px] lg:max-w-[380px]"
        >
          <CoinBadge className="animate-float" />
        </motion.div>
      </div>

      <a href="#what" aria-label="Scroll down" className="animate-bounce-down absolute bottom-6 left-1/2 -translate-x-1/2 text-accent">
        <ArrowDown size={44} strokeWidth={1.2} />
      </a>
    </section>
  );
}
