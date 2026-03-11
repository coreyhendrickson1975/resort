import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
const WistiaPlayer = 'wistia-player' as any

export function WorkSlideCopy() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"])

  return (
    <section ref={ref} className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute -top-32 left-0 right-0 bottom-0"
      >
        <img
          src="/resort/WIR_EXT27.jpg"
          alt="Woodstock Inn exterior"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-background/85" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24 py-20 md:py-0">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6"
        >
          Case Study 01
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl font-light text-foreground mb-3 tracking-tight"
        >
          Luxury, Rooted
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12"
        >
          Woodstock Inn &amp; Resort
        </motion.p>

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
    <section className="relative w-full py-16 md:py-0 md:aspect-video flex items-center overflow-hidden bg-black">
      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-8"
        >
          Sample Work &mdash; The Woodstock Inn &amp; Resort
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <WistiaPlayer media-id="iv3uo4b9vo" aspect="1.7777777777777777" />
        </motion.div>
      </div>
    </section>
  )
}

export function WorkSlidePhotos() {
  return (
    <section className="relative w-full py-16 md:py-0 md:aspect-video flex items-center overflow-hidden bg-[#767676]">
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
            "/resort/WIRD125_0067-Edit.jpg",
            "/resort/WIRD125_0075-Edit.jpg",
            "/resort/WIRD125_0072-Edit-2.jpg",
            "/resort/WIRD125_0079-Edit-Edit.jpg",
            "/resort/WIRD225_0044-Edit-Edit.jpg",
            "/resort/r1.jpg",
            "/resort/r2.jpg",
            "/resort/r3.jpg",
            "/resort/r4.jpg",
            "/resort/r5.jpg",
            "/resort/p3.jpg",
            "/resort/p2.jpg",
            "/resort/p1.jpg",
            "/resort/p4.jpg",
            "/resort/p5.jpg",
            "/resort/PI1.jpg",
            "/resort/PI2.jpg",
            "/resort/PI3.jpg",
            "/resort/PI5.jpg",
            "/resort/PI4.jpg",
          ].map((src, idx) => (
            <div
              key={idx}
              className="relative aspect-[3/2] overflow-hidden group cursor-pointer"
            >
              <img
                src={src}
                alt={`Resort still ${idx + 1}`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function HotelVermontSlide() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"])

  return (
    <section ref={ref} className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute -top-32 left-0 right-0 bottom-0"
      >
        <img
          src="/resort/hotel-vermont-lobby.jpg"
          alt="Hotel Vermont"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24 py-20 md:py-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6"
        >
          Case Study 02
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl font-light text-foreground mb-3 tracking-tight"
        >
          Art That Knows Where It Came From
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12"
        >
          Hotel Vermont
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          viewport={{ once: true }}
          className="text-muted-foreground text-base max-w-2xl leading-relaxed space-y-6"
        >
          <p>Hotel Vermont has always understood something most hotels don&apos;t: that the art on the walls shouldn&apos;t be decoration. It should be a conversation. Unlike the generic, corporate art that furnishes most hotel rooms, safe, interchangeable, chosen to offend no one, every piece at Hotel Vermont was handmade and hand-chosen with intention. An invitation to guests not just to enjoy the amenities, but to connect with the ethos of a place. To understand, even briefly, what Vermont is made of and who makes it.</p>
          <p>Our job was to take guests on a studio tour.</p>
          <p>We filmed three Vermont artists in their studios. Duncan Johnson, whose assembled paintings built from reclaimed Vermont wood carry the quiet weight of the landscape itself. Rich Arentzen and Tove Ohlander of AO Glass, who have been keeping the fires of Scandinavian and Italian glass traditions burning in Burlington&apos;s South End since 2007. And Katie Babic, whose one-of-a-kind tree ring prints are pulled from Vermont&apos;s native hardwoods, each one unrepeatable.</p>
          <p>The challenge wasn&apos;t finding the story. The story was already there. The challenge was filming it in a way that made a guest feel the connection between the object on the wall, the hand that made it, and the place that shaped that hand. What Hotel Vermont has built isn&apos;t an art program. It&apos;s a community you check into. Guests who understand that don&apos;t just stay longer. They come back.</p>
        </motion.div>

      </div>
    </section>
  )
}

export function HotelVermontSlideVideo() {
  return (
    <section className="relative w-full py-16 md:py-0 md:aspect-video flex items-center overflow-hidden bg-black">
      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-8"
        >
          Sample Work &mdash; Hotel Vermont
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <WistiaPlayer media-id="38jvxswabz" aspect="1.7777777777777777" />
        </motion.div>
      </div>
    </section>
  )
}

export function KennebunkportSlide() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"])

  return (
    <section ref={ref} className="relative w-full min-h-screen md:aspect-video md:min-h-0 flex items-center overflow-hidden">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute -top-32 left-0 right-0 bottom-0"
      >
        <img
          src="/resort/earth.jpg"
          alt="Kennebunkport, Maine"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85" />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24 py-20 md:py-16">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-6"
        >
          Case Study 03
        </motion.p>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl font-light text-foreground mb-3 tracking-tight"
        >
          What a Place Puts on a Plate
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12"
        >
          Kennebunkport, Maine
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          viewport={{ once: true }}
          className="text-muted-foreground text-base max-w-2xl leading-relaxed space-y-6"
        >
          <p>Kennebunkport has a food culture as distinct and wide-ranging as any in New England, where a no-frills lobster shack sits alongside serious sushi, Argentine beef slow-cooked over open fire, a proper French village bakery, and farm-to-table fine dining drawn from the ocean and the garden. We were commissioned by Yankee Publishing for the Maine Office of Tourism to tell that story on film. The result aired nationally on PBS as a segment of Weekend With Yankee.</p>
          <p>Five restaurants, each a different chapter of the same place. Nunan&apos;s, unchanged since 1953. Boulangerie, warm from the oven every morning. Rosella, serious sushi with a sustainability conscience. Earth at Hidden Pond, rustic and refined in equal measure. And The Lost Fire, where German Lucarelli brings Argentine roots and a career spanning Buenos Aires, Paris, London, and New York to the Maine coast.</p>
          <p>The brief was food. The story was always place. Place-based storytelling works because people don&apos;t just want to eat well. They want to eat somewhere. Kennebunkport gave us five different answers to the same question: what does it taste like to be here? Our job was to make sure it felt like being there.</p>
        </motion.div>
      </div>
    </section>
  )
}

export function KennebunkportSlideVideo() {
  return (
    <section className="relative w-full py-16 md:py-0 md:aspect-video flex items-center overflow-hidden bg-black">
      <div className="relative z-10 max-w-5xl mx-auto w-full px-8 md:px-16 lg:px-24">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.4em] uppercase text-muted-foreground mb-8"
        >
          Sample Work &mdash; Kennebunkport, Maine
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <WistiaPlayer media-id="n0blaxrei3" aspect="1.7777777777777777" />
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
