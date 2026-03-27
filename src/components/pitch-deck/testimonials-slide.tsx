import { motion } from "framer-motion"

const testimonials = [
  {
        quote: "We've had the pleasure of working with Corey Hendrickson and his team over the years to capture the spirit of the Woodstock Inn & Resort. The team has a natural ability to understand not just what we do, but how it feels to be here. They bring a thoughtful, intuitive approach to both photography and film, capturing moments that feel authentic to our guests and true to our brand. That level of understanding comes from genuine curiosity and careful listening over time, and it shows in the work.",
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
                        </motion.p>motion.p>
                        <motion.h2
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.15 }}
                                    viewport={{ once: true }}
                                    className="font-serif text-2xl md:text-3xl font-light text-foreground mb-20 tracking-tight"
                                  >
                                  What our clients say
                        </motion.h2>motion.h2>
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
                                      </blockquote>blockquote>
                                      <div>
                                                      <p className="text-foreground text-sm">{testimonial.author}</p>p>
                                                      <p className="text-muted-foreground text-sm">{testimonial.title}</p>p>
                                      </div>div>
                        </motion.div>motion.div>
                      ))}
                        </div>div>
                </div>div>
          </section>section>
        )
}</section>
