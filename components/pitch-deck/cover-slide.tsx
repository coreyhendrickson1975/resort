"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export function CoverSlide() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex flex-col items-center justify-center overflow-hidden">
      {/* Parallax Background Video */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-20 -bottom-20"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://videos.pexels.com/video-files/4763824/4763824-uhd_2560_1440_24fps.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-background/80" />
      </motion.div>

      {/* Content with different parallax speed */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-10 w-full text-center px-8 md:px-16 lg:px-24"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-12"
        >
          Vermont Based Production Company
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-10 leading-tight tracking-tight md:whitespace-nowrap uppercase [font-family:var(--font-jost)]"
        >
          Corey Hendrickson Productions
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="w-12 h-px bg-foreground/20 mx-auto mb-10"
        />
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-base md:text-lg text-muted-foreground font-light leading-relaxed"
        >
          Guests don&apos;t book a resort. They book the story they want to live inside.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        style={{ opacity }}
        className="absolute bottom-16 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-foreground/20"
        />
      </motion.div>
    </section>
  )
}
