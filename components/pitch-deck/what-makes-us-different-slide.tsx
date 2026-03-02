"use client"

import { motion } from "framer-motion"

export function WhatMakesUsDifferentSlide() {
  return (
    <section className="w-full min-h-screen md:aspect-video md:min-h-0 flex items-center px-8 md:px-16 lg:px-24 py-12 md:py-8 lg:py-12 overflow-hidden">
      <div className="max-w-3xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-4 md:mb-5 lg:mb-8"
        >
          What Makes Us Different
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-light text-foreground mb-6 md:mb-7 lg:mb-10 tracking-tight leading-snug"
        >
          Vermont has four seasons. Together, we&apos;ll tell all of them.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-muted-foreground leading-relaxed text-sm md:text-base lg:text-lg max-w-2xl"
        >
          Most content captures what a property looks like. We capture why people keep coming back.
          As your year-round partner, we build a living library of story-driven content across all four seasons, prepped for every platform, ready for your team to deploy whenever they need it.
        </motion.p>
      </div>
    </section>
  )
}
