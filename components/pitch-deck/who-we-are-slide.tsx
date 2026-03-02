"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export function WhoWeAreSlide() {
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
          src="https://images.unsplash.com/photo-1477322524744-0eece9e79640?w=1920&q=80"
          alt="Vermont forest"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/90" />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-8 md:px-16 lg:px-24 py-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6"
        >
          Who We Are
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl lg:text-4xl font-light text-foreground mb-8 leading-snug tracking-tight"
        >
          We&apos;re not visiting Vermont to film your project. We live here. And that&apos;s your advantage.
        </motion.h2>

        <div className="space-y-5 max-w-2xl">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-muted-foreground leading-relaxed text-base"
          >
            Corey Hendrickson Productions is a Vermont-based video and photo production company rooted in the people, places, and rhythms of this state. We know every back road, every season, and exactly what draws people north from Boston and New York year after year.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-muted-foreground leading-relaxed text-base"
          >
            We built our craft working with PBS, HBO, and NBC. We bring that broadcast-quality standard to every project, with the nimbleness and personal attention you&apos;d never get from a larger production house.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            viewport={{ once: true }}
            className="text-muted-foreground leading-relaxed text-base"
          >
            Working directly with us means no agency markup, no account manager in the middle, and no crew glut on set. Just the right people, doing the right work, answering directly to you.
          </motion.p>
        </div>

      </div>
    </section>
  )
}
