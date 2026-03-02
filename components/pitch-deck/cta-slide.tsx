"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export function CtaSlide() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  const contentY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"])

  return (
    <section ref={ref} className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center justify-center overflow-hidden">
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-32 -bottom-32"
      >
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Vermont mountains"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/85" />
      </motion.div>

      <motion.div 
        style={{ y: contentY }}
        className="relative z-10 max-w-2xl mx-auto text-center px-8 md:px-16 lg:px-24 py-32"
      >
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-16"
        >
          Get Started
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-4xl font-light text-foreground mb-8 tracking-tight"
        >
          Let&apos;s tell your story.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-muted-foreground text-base max-w-md mx-auto mb-20 leading-relaxed"
        >
          Any production company can show you what a place looks like. We work to show you why it matters. Booking now for Spring 2026. Limited seasonal availability.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div>
            <p className="text-muted-foreground text-sm">studio@coreyhendrickson.com</p>
          </div>

          <div className="w-12 h-px bg-foreground/20 mx-auto" />

          <a 
            href="https://coreyhendrickson.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors"
          >
            <span className="text-xs tracking-[0.3em] uppercase">coreyhendrickson.com</span>
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
