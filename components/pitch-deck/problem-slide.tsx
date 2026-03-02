"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function ProblemSlide() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  return (
    <section ref={ref} className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden">
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-32 -bottom-32"
      >
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Mountain landscape"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/90" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-8 md:px-16 lg:px-24 py-32">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-16"
        >
          The Problem
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-foreground mb-20 leading-snug tracking-tight text-balance"
        >
          The best vacations don&apos;t just offer beautiful places. They create stories worth telling for the rest of your life.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-muted-foreground leading-relaxed text-base"
          >
            Vermont resorts aren&apos;t just beautiful properties. They&apos;re living, breathing places shaped by the land, the seasons, and the people who have built their lives around them.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-muted-foreground leading-relaxed text-base"
          >
            The place and the people are inseparable. Most resort content treats them as two different things. The result is footage that looks polished but feels hollow.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <p className="text-foreground text-lg font-light">
            Guests can tell the difference. So can you.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
