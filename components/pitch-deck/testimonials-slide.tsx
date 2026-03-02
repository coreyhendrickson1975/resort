"use client"

import { motion } from "framer-motion"

const testimonials = [
  {
    quote: "We've worked together on brand films and photography for a few years now, and what I keep coming back to is how little I have to explain. They arrive already understanding what Woodstock Inn is about: the pace of it, the light, the kind of guest who chooses this place and why. That's not something you can brief someone into. It comes from genuine curiosity and a lot of careful listening over time. The work reflects that. Every film, every image feels considered in a way that's rare, and our guests feel it.",
    author: "Jennifer Vincent",
    title: "The Woodstock Inn & Resort"
  },
]

export function TestimonialsSlide() {
  return (
    <section className="w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden px-8 md:px-16 lg:px-24 bg-muted/30">
      <div className="max-w-4xl mx-auto w-full">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-16"
        >
          Testimonials
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl font-light text-foreground mb-20 tracking-tight"
        >
          What our clients say
        </motion.h2>

        <div className="space-y-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.15 }}
              viewport={{ once: true }}
              className="pl-8 md:pl-12 border-l border-border"
            >
              <blockquote className="font-serif text-lg md:text-xl lg:text-2xl font-light text-foreground/80 mb-8 italic leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div>
                <p className="text-foreground text-sm">{testimonial.author}</p>
                <p className="text-muted-foreground text-sm">{testimonial.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
