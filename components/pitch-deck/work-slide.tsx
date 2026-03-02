"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Play } from "lucide-react"

export function WorkSlideCopy() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <section ref={ref} className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-32 -bottom-32"
      >
        <Image
          src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1920&q=80"
          alt="Resort architecture"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/95" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-16"
        >
          Case Study
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl font-light text-foreground mb-6 tracking-tight"
        >
          The Woodstock Inn & Resort
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-muted-foreground text-base max-w-2xl leading-relaxed space-y-6"
        >
          <p>The Woodstock Inn &amp; Resort has spent decades earning what most brands can&apos;t buy: the feeling that luxury and Vermont authenticity aren&apos;t in tension. They&apos;re the same thing. Our job was to make sure the film and photography felt the same way. That meant moving across wildly different environments (alpine ski resort, spa, fine dining, nordic center) without letting the content feel like a catalog. The real challenge wasn&apos;t visual consistency. It was emotional consistency. Every frame needed to carry the same quiet confidence the Inn itself carries.</p>
          <p>We worked with professional models and local talent alike, and in both cases the approach was the same: slow down, create an atmosphere where people stop performing and start being. Authenticity at this level isn&apos;t accidental. It&apos;s earned on set, one moment at a time. The result isn&apos;t a content library that shows what the Woodstock Inn offers. It&apos;s one that shows why people fall in love with it.</p>
        </motion.div>
      </div>
    </section>
  )
}

export function WorkSlideVideo() {
  return (
    <section className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden bg-background">
      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-8"
        >
          Sample Work
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative aspect-[16/9] group cursor-pointer overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
            alt="Resort exterior"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-300" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 border border-white/60 flex items-center justify-center bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-colors duration-300">
              <Play className="w-5 h-5 text-white ml-0.5" />
            </div>
          </div>
          <p className="absolute bottom-6 left-6 text-xs tracking-[0.3em] uppercase text-white/80">
            Hero Video
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export function WorkSlidePhotos() {
  return (
    <section className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden bg-[#767676]">
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-white/60 mb-8"
        >
          Photography
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-5 gap-1"
        >
          {[
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80",
            "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600&q=80",
            "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80",
            "https://images.unsplash.com/photo-1455587734955-081b22074882?w=600&q=80",
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
            "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&q=80",
            "https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?w=600&q=80",
            "https://images.unsplash.com/photo-1549294413-26f195200c16?w=600&q=80",
            "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?w=600&q=80",
            "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=600&q=80",
            "https://images.unsplash.com/photo-1584132869994-873f9363a562?w=600&q=80",
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80",
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
            "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=600&q=80",
          ].map((src, idx) => (
            <div
              key={idx}
              className="relative aspect-[3/2] overflow-hidden group cursor-pointer"
            >
              <Image
                src={src}
                alt={`Resort still ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Keep default export for backwards compatibility
export function WorkSlide() {
  return (
    <>
      <WorkSlideCopy />
      <WorkSlideVideo />
      <WorkSlidePhotos />
    </>
  )
}
