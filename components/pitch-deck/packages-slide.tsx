"use client"

import { motion } from "framer-motion"

const singleSeasonIncludes = [
  "1 tech scout",
  "2 shoot days",
  "50 curated images",
  "One 60-second edit",
  "One 30-second edit",
  "Two 15-second social edits"
]

const fourSeasonsIncludes = [
  "4 tech scouts",
  "10 shoot days",
  "250 curated images",
  "Four 60-second edits",
  "Four 30-second edits",
  "Ten 15-second social edits"
]

export function PackagesSlide() {
  return (
    <section className="w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden px-8 md:px-16 lg:px-24">
      <div className="max-w-5xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-8"
        >
          Packages
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl font-light text-foreground mb-10 tracking-tight"
        >
          Four seasons. One partner.
        </motion.h2>

        <div className="space-y-4">
          {/* Single Season - horizontal */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-foreground text-background p-8 grid grid-cols-3 gap-8 items-center"
          >
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-2">
                Project-Based
              </p>
              <h3 className="font-serif text-lg md:text-xl font-light text-background mb-3">
                Single Season Story
              </h3>
              <p className="text-background/70 text-sm leading-relaxed">
                A focused engagement built around one season. For resorts ready to discover what authentic Vermont storytelling can do for their brand.
              </p>
            </div>

            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-4">Includes</p>
              <ul className="space-y-2">
                {singleSeasonIncludes.map((item) => (
                  <li key={item} className="text-background/80 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l border-background/20 pl-8">
              <p className="text-xs text-background/50 mb-2">Starting at</p>
              <p className="font-serif text-3xl font-light text-background">$12,500</p>
            </div>
          </motion.div>

          {/* Four Seasons - horizontal */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-foreground text-background p-8 grid grid-cols-3 gap-8 items-center"
          >
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-2">
                Annual Retainer
              </p>
              <h3 className="font-serif text-lg md:text-xl font-light text-background mb-3">
                Four Seasons Partnership
              </h3>
              <p className="text-background/70 text-sm leading-relaxed">
                Our most comprehensive offering. We follow your property across all four seasons, capturing not just what your year looks like, but what it feels like to be there.
              </p>
            </div>

            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-4">Includes</p>
              <ul className="space-y-2">
                {fourSeasonsIncludes.map((item) => (
                  <li key={item} className="text-background/80 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l border-background/20 pl-8">
              <p className="text-xs text-background/50 mb-2">Starting at</p>
              <p className="font-serif text-3xl font-light text-background">$60,000</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
