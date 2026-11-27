import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BedDouble, Compass, Heart, Hotel, Map as MapIcon, Menu, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroSlideshow, HERO_PHOTOS } from "@/components/hero-slideshow";
import { PhotoLightbox, type LightboxPhoto } from "@/components/photo-lightbox";
import { ConsultPanel } from "@/components/consult-panel";
import { MobileConsultButton } from "@/components/mobile-consult-button";
import mauiImage from "@/assets/maui.jpg";
import amalfiImage from "@/assets/amalfi.jpg";
import cancunImage from "@/assets/cancun.jpg";
import turksImage from "@/assets/turks-caicos.jpg";
import moodFormalImage from "@/assets/mood-formal.jpg";
import jetsetHeroImage from "@/assets/jetset-hero.jpg";
import { DepartureBoard } from "@/components/departure-board";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Luxury Travel Advisor & Luxury Vacation Planning | Jet Set Travel Co." },
      { name: "description", content: "Luxury travel advisor offering personalized vacation planning, European vacation planning, honeymoon travel planning, and luxury hotel bookings, with no planning fees." },
      { property: "og:title", content: "Luxury Travel Advisor & Luxury Vacation Planning | Jet Set Travel Co." },
      { property: "og:description", content: "Luxury travel advisor offering personalized vacation planning, European vacation planning, honeymoon travel planning, and luxury hotel bookings, with no planning fees." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CONSULT_LABEL = "START PLANNING";

const navItems = [
  ["Specialties", "#services"],
  ["No planning fees", "#no-fees"],
  ["Why Jet Set", "#perks"],
  ["How it works", "#how-it-works"],
  ["About", "#about"],
  ["Reviews", "#reviews"],
] as const;

const occasions = [
  { to: "/couples-getaways", name: "Couples & getaways", detail: "Anniversaries, proposals & honeymoons", image: amalfiImage },
  { to: "/milestone-trips", name: "Milestone trips", detail: "Big birthdays, graduations & reunions", image: moodFormalImage },
  { to: "/first-big-trip", name: "Your first big trip", detail: "Overwhelmed by options? Start here", image: jetsetHeroImage },
] as const;

const destinations = [
  { name: "Maui", detail: "Hawaii", image: mauiImage },
  { name: "Amalfi Coast", detail: "Italy", image: amalfiImage },
  { name: "Cancun", detail: "Mexico", image: cancunImage },
  { name: "Turks & Caicos", detail: "Caribbean", image: turksImage },
];

const tripPhotos: LightboxPhoto[] = destinations.map((destination) => ({
  src: destination.image,
  alt: `${destination.name} luxury travel destination`,
  name: destination.name,
  region: destination.detail,
}));

const specialties = [
  { Icon: BedDouble, title: "Luxury Escapes", copy: "Personalized luxury getaways with beautiful resorts, exceptional hotels, and unforgettable experiences." },
  { Icon: MapIcon, title: "European Vacations", copy: "Personalized European itineraries, from iconic cities to hidden gems." },
  { Icon: Heart, title: "Honeymoons & Celebrations", copy: "Thoughtfully planned couples' vacations, honeymoons, anniversaries, and milestone celebrations." },
  { Icon: Hotel, title: "Resort & Hotel Bookings", copy: "Luxury hotel bookings and resort stays chosen for how you want to feel when you arrive." },
  { Icon: Compass, title: "Personalized Vacation Planning", copy: "I research, compare, coordinate, and book your vacation around you, without a planning fee." },
];

const advisorValues = [
  ["01", "Personalized vacation planning", "Every trip starts with you: your destination ideas, your preferences, your budget, and how you want to spend your time."],
  ["02", "Recommendations that fit you", "I narrow down hotels, destinations, and travel options to recommendations based on what matters to you, not a generic checklist."],
  ["03", "A clearer way through the options", "From choosing a resort to shaping a European itinerary, I help you compare the possibilities and make confident decisions."],
  ["04", "Support throughout the planning process", "You work with me directly from our first conversation through planning and booking, with personal help whenever questions come up."],
];

const steps = [
  ["Step 1", "Let's Connect", "We discuss your destination ideas, travel preferences, budget, and what you want from your vacation."],
  ["Step 2", "I'll Handle the Planning", "I research options, recommend hotels and resorts, coordinate details, and help organize your trip."],
  ["Step 3", "Enjoy Your Vacation", "Once everything is arranged, you can travel with confidence knowing you have someone to help coordinate your experience."],
];

const reviews = [
  ["Ascha W.", "Joey made the entire travel planning process so easy and stress-free. He was incredibly responsive and made sure every detail was taken care of."],
  ["Jennifer S.", "Such a great experience from start to finish. Joey was professional, friendly, and helped us find exactly what we were looking for."],
  ["Brian K.", "Joey went above and beyond to make our trip special. Everything was organized perfectly, and we felt taken care of throughout the process."],
  ["Taylor D.", "Joey was knowledgeable, attentive, and made booking our trip incredibly simple. I couldn't have asked for a better experience."],
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ photos: LightboxPhoto[]; index: number } | null>(null);

  const openConsult = () => {
    setMenuOpen(false);
    setConsultOpen(true);
  };

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/10 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <a href="#top" aria-label="Jet Set Travel Co. home" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-primary text-secondary shadow-md"><Send className="size-5" /></span>
            <span className="font-serif text-[18px] font-semibold uppercase leading-[0.9] tracking-[0.18em]">Jet Set<span className="mt-1 block font-sans text-[8px] font-medium tracking-[0.35em] text-accent">Travel Co.</span></span>
          </a>
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map(([label, href]) => <a key={href} href={href} className="text-sm text-foreground/75 transition-colors hover:text-foreground">{label}</a>)}
          </nav>
          <Button onClick={openConsult} className="hidden h-11 rounded-sm px-5 lg:inline-flex">Start Planning</Button>
          <Button variant="outline" size="icon" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="size-11 bg-transparent lg:hidden">{menuOpen ? <X /> : <Menu />}</Button>
        </div>
        {menuOpen && <nav aria-label="Mobile navigation" className="border-t border-primary/10 bg-background px-5 py-5 lg:hidden">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-primary/10 py-3 text-sm">{label}</a>)}<Button onClick={openConsult} className="mt-5 h-11 w-full rounded-sm">Start Planning</Button></nav>}
      </header>

      <section id="top" className="relative min-h-[820px] pt-[76px] text-primary-foreground lg:min-h-[800px]">
        <HeroSlideshow onOpen={(i) => setLightbox({ photos: HERO_PHOTOS, index: i })} />
        <div className="pointer-events-none absolute inset-0 bg-primary/55" />
        <div className="pointer-events-none relative mx-auto flex min-h-[744px] max-w-7xl flex-col justify-end px-5 pb-10 lg:min-h-[724px] lg:flex-row lg:items-end lg:justify-between lg:gap-14 lg:px-10 lg:pb-12">
          <div className="w-full max-w-3xl">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary-foreground/35 bg-primary/25 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em]"><span className="size-1.5 shrink-0 rounded-full bg-secondary" />Boutique luxury travel planning</p>
            <h1 className="mt-6 max-w-3xl text-5xl font-medium leading-[0.98] sm:text-6xl lg:text-7xl">Luxury Travel, <em className="font-normal">Thoughtfully Planned.</em></h1>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-primary-foreground/85 sm:text-base sm:leading-7">From finding the perfect destination to coordinating your hotels, resorts, and vacation details, I take care of the planning so you can focus on enjoying the experience. Personalized vacation planning without planning fees.</p>
            <div className="pointer-events-auto mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={openConsult} className="h-auto min-h-13 w-full whitespace-normal rounded-sm bg-background px-6 py-3 text-xs font-semibold tracking-wide text-foreground shadow-none hover:bg-background/90 sm:w-auto">{CONSULT_LABEL}</Button>
              <Button asChild size="lg" variant="outline" className="h-13 rounded-sm border-primary-foreground/55 bg-transparent px-7 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/find-your-trip">Build your dream trip</Link></Button>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-sm border border-accent/60 bg-accent/15 px-4 py-2.5 text-sm font-semibold tracking-wide text-secondary"><span className="size-1.5 shrink-0 rounded-full bg-secondary" />Let's plan your next getaway. No planning fees.</p>

            <div className="mt-12 grid max-w-2xl grid-cols-3 border-t border-primary-foreground/25 pt-6">
              {[["Personal", "Planning around you"], ["Direct", "One advisor throughout"], ["$0", "Planning fees"]].map(([big, small]) => <div key={small}><div className="font-serif text-xl sm:text-2xl">{big}</div><div className="mt-1 pr-3 text-[9px] uppercase leading-4 tracking-[0.14em] text-primary-foreground/70 sm:text-[10px]">{small}</div></div>)}
            </div>
          </div>
          <DepartureBoard className="mt-10 w-full max-w-md shrink-0 lg:mb-1 lg:mt-0 lg:w-[390px] lg:max-w-none" />
        </div>
      </section>

      <section id="services" className="scroll-mt-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-5 pt-16 text-center"><p className="text-xs uppercase tracking-[0.2em] text-secondary">Specialties</p><h2 className="mt-3 text-3xl sm:text-4xl">Luxury vacation planning, personally handled.</h2><p className="mt-4 text-sm leading-6 text-primary-foreground/70">I help you research, compare, coordinate, and book your vacation, with personal attention at every step and no planning fee.</p></div>
        <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-5">
          {specialties.map(({ Icon, title, copy }) => <article key={title} className="group relative border-b border-primary-foreground/10 px-6 py-12 text-center transition-colors duration-300 last:border-b-0 hover:bg-primary-foreground/5 lg:border-b-0 lg:border-r lg:last:border-r-0"><span className="mx-auto grid size-12 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110"><Icon className="size-5" /></span><h3 className="mt-5 text-xl">{title}</h3><p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-primary-foreground/65">{copy}</p><span aria-hidden="true" className="absolute inset-x-8 bottom-0 h-px origin-left scale-x-0 bg-secondary transition-transform duration-500 group-hover:scale-x-100" /></article>)}
        </div>
      </section>

      <section id="no-fees" className="scroll-mt-20 bg-secondary px-5 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">The Jet Set difference</p>
            <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">Exceptional Travel Planning. <em className="font-normal">No Planning Fees.</em></h2>
            <Button size="lg" onClick={openConsult} className="mt-8 h-auto min-h-13 w-full whitespace-normal rounded-sm px-6 py-3 text-xs font-semibold tracking-wide sm:w-auto">Let's Plan Your Next Getaway<ArrowRight /></Button>
          </div>
          <div className="border-l-2 border-primary/30 pl-6 sm:pl-8">
            <p className="text-lg leading-8">Planning your next vacation shouldn't come with an additional planning fee. I help you discover destinations, compare hotels and resorts, coordinate your travel arrangements, and book your vacation, all without charging a planning fee.</p>
            <p className="mt-5 text-base leading-7 text-foreground/75">My goal is to make the entire experience seamless, personalized, and stress-free, from the first conversation to your return home.</p>
          </div>
        </div>
      </section>

      <section id="perks" className="scroll-mt-20 px-5 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="font-serif text-sm font-semibold italic text-accent">Personal planning, thoughtful recommendations</p>
          <div className="mt-4 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <h2 className="max-w-xl text-4xl leading-[1.08] sm:text-5xl">Why work with Jet Set Travel Co.?</h2>
            <p className="max-w-xl self-end text-base leading-7 text-muted-foreground">A luxury trip should feel exciting from the beginning. I bring clarity to the choices, shape the details around you, and stay personally involved throughout the planning process.</p>
          </div>
          <div className="mt-16 grid gap-x-14 md:grid-cols-2">
            {advisorValues.map(([number, title, copy]) => <article key={number} className="group border-t border-border py-8 transition-[padding] duration-300 hover:pl-3"><span className="inline-block text-xs font-semibold text-accent transition-transform duration-300 group-hover:-translate-y-0.5">{number}</span><h3 className="mt-5 text-xl transition-colors duration-300 group-hover:text-accent">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-card px-5 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">How it works</p>
            <h2 className="mt-3 text-4xl leading-[1.08] sm:text-5xl">From our first call to your vacation.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">There is no planning fee at any step of the process.</p>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map(([number, title, copy]) => <li key={number} className="border-t border-primary/20 pt-7"><span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{number}</span><h3 className="mt-6 text-2xl">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p></li>)}
          </ol>
          <Button size="lg" onClick={openConsult} className="mt-12 h-auto min-h-13 w-full whitespace-normal rounded-sm px-6 py-3 text-xs font-semibold tracking-wide sm:w-auto">{CONSULT_LABEL}<ArrowRight /></Button>
        </div>
      </section>

      <section id="occasions" className="scroll-mt-20 border-b border-border bg-card px-5 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">Trips by occasion</p>
              <h2 className="mt-3 text-4xl sm:text-5xl">Whatever you're planning, there's a page for it.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">Three of the trips I plan most, each with its own ideas and starting points.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {occasions.map((occasion) => (
              <Link key={occasion.to} to={occasion.to} className="group relative block overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent">
                <img src={occasion.image} alt={`${occasion.name} travel inspiration`} loading="lazy" width={1200} height={912} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                  <div className="font-serif text-2xl">{occasion.name}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-primary-foreground/75">{occasion.detail}</div>
                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                    Explore <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="trips" className="scroll-mt-20 bg-primary px-5 py-24 text-primary-foreground lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs uppercase tracking-[0.2em] text-secondary">Recent trips</p><h2 className="mt-3 text-4xl sm:text-5xl">A few places clients have landed.</h2></div><p className="max-w-sm text-sm leading-6 text-primary-foreground/60">Vetted stays, thoughtful routes, and the right details waiting at check-in.</p></div>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{destinations.map((destination, index) => <figure key={destination.name} className={`group relative overflow-hidden ${index % 2 ? "lg:mt-12" : ""}`}><button type="button" aria-label={`Look closer at ${destination.name}`} onClick={() => setLightbox({ photos: tripPhotos, index })} className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-secondary"><img src={destination.image} alt={`${destination.name} luxury travel destination`} loading="lazy" width={1200} height={912} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></button><div className="pointer-events-none absolute inset-0 bg-primary/25" /><figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-6"><div className="font-serif text-2xl">{destination.name}</div><div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-primary-foreground/75">{destination.detail}</div></figcaption></figure>)}</div>
          <div className="mt-4 grid gap-8 border-t border-primary-foreground/15 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-secondary">Trip story No. 1 · Maui, first-hand</p>
              <h3 className="mt-3 max-w-md text-3xl leading-[1.08] sm:text-4xl">Planning a Maui trip? I know the island.</h3>
            </div>
            <div>
              <p className="max-w-2xl text-sm leading-7 text-primary-foreground/70">I stayed at the Sheraton in Maui myself. It was relaxing, with service that truly stood out. It's exactly the kind of stay I recommend for honeymooners and getaways. Tell me what your trip should feel like, and I'll match you to the right beach, hotel, and room, with perks like upgrades and resort credit where they're available. Your vacation planning and booking come without a planning fee. I'll help you find the right destinations, hotels, and experiences, and coordinate the details along the way.</p>
              <Button variant="outline" size="lg" onClick={openConsult} className="mt-6 h-auto min-h-13 whitespace-normal rounded-sm border-primary-foreground/55 bg-transparent px-6 py-3 text-left text-xs font-semibold tracking-wide text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">{CONSULT_LABEL}<ArrowRight /></Button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 px-5 py-24 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.72fr_1.28fr] md:items-center lg:gap-20">
          {/* Replace this branded monogram with Joey's genuine professional photo when supplied. */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden border border-primary/15 bg-card shadow-md">
            <div className="absolute inset-5 border border-accent/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-primary text-secondary"><Send className="size-5" /></span>
              <p className="mt-8 font-serif text-7xl text-accent">JW</p>
              <p className="mt-5 font-serif text-2xl">Joey Wajsberg</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Your personal travel advisor</p>
            </div>
            <p className="absolute inset-x-0 bottom-8 text-center font-serif text-xs uppercase tracking-[0.22em] text-accent">Jet Set Travel Co.</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">About Jet Set Travel Co.</p>
            <h2 className="mt-4 max-w-xl text-4xl leading-[1.08] sm:text-5xl">A personal approach to your next trip.</h2>
            <p className="mt-6 text-lg leading-8">I'm Joey Wajsberg, the advisor behind Jet Set Travel Co. When you plan with me, you work with me directly. I take time to understand what you're looking forward to, what matters most, and how you want the trip to feel.</p>
            <p className="mt-5 text-base leading-7 text-muted-foreground">From personalized luxury getaways and couples' vacations to milestone celebrations and European travel, I help you sort through the options and shape a trip around your preferences. You can come to me with a clear destination in mind or simply an idea of the experience you want.</p>
            <p className="mt-5 text-base leading-7 text-muted-foreground">I genuinely love helping people experience the world. I pay attention to the small details that make a trip feel effortless, and I stay personally involved so you always know who to call. My role is to make planning feel clear, personal, and enjoyable.</p>
            <Button size="lg" onClick={openConsult} className="mt-8 h-auto min-h-13 w-full whitespace-normal rounded-sm px-6 py-3 text-xs font-semibold tracking-wide sm:w-auto">{CONSULT_LABEL}<ArrowRight /></Button>
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-20 border-y border-border bg-card px-5 py-24 lg:px-10 lg:py-32"><div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[0.2em] text-accent">Client reviews</p><h2 className="mt-3 text-4xl sm:text-5xl">What it’s like to work with Joey.</h2><div className="mt-14 grid gap-px bg-border md:grid-cols-2">{reviews.map(([name, quote]) => <article key={name} className="bg-background p-7 sm:p-10"><div className="text-sm tracking-[0.2em] text-accent" aria-label="Five stars">★★★★★</div><blockquote className="mt-6 text-xl leading-8">“{quote}”</blockquote><p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em]">{name}</p></article>)}</div></div></section>

      <section className="border-b border-border bg-card px-5 py-24 lg:px-10"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24"><div><p className="text-xs uppercase tracking-[0.2em] text-accent">Good to know</p><h2 className="mt-3 text-4xl sm:text-5xl">Frequently asked questions</h2></div><Accordion type="single" collapsible className="w-full">
        <AccordionItem value="cost"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">Do you charge a planning fee?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">No. I provide personalized vacation planning without charging a planning fee. I help research, coordinate, and book your vacation without an additional planning fee.</AccordionContent></AccordionItem>
        <AccordionItem value="consultation"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">Is the initial consultation free?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">Absolutely. There is no charge to discuss your travel plans, and there is no planning fee for the vacation-planning service.</AccordionContent></AccordionItem>
        <AccordionItem value="flights"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">Can you coordinate flights and cruises too?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">Yes. I can help with cruises as part of your vacation planning, and I can assist with flight arrangements. A separate flight-booking processing fee may apply, and I will always explain any applicable fee before proceeding.</AccordionContent></AccordionItem>
        <AccordionItem value="advisor-cost"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">Does it cost more to book through an advisor?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">I don't add a planning fee on top of your vacation. You pay for the travel itself. Your vacation planning and booking come without a planning fee. I'll help you find the right destinations, hotels, and experiences, and coordinate the details along the way. A separate flight-booking processing fee may apply, and I will always explain any applicable fee before proceeding.</AccordionContent></AccordionItem>
        <AccordionItem value="process"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">How does advisor booking work?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">Choose a time in my calendar for a 30-minute call. We talk through your destination ideas, preferences, and budget. I then research and recommend options, and once you're happy with them, I coordinate and book the details with you. Any flight-booking processing fee is explained before we proceed.</AccordionContent></AccordionItem>
        <AccordionItem value="types"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">What types of vacations do you plan?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">I specialize in luxury escapes, European vacations, honeymoons, celebrations, and personalized hotel and resort bookings.</AccordionContent></AccordionItem>
        <AccordionItem value="obligation"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">Am I obligated to book after our initial conversation?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">Not at all. Our first conversation is an opportunity to discuss your travel plans and determine whether I can help.</AccordionContent></AccordionItem>
        <AccordionItem value="perks"><AccordionTrigger className="py-6 text-base no-underline hover:no-underline">What perks can I receive?</AccordionTrigger><AccordionContent className="max-w-2xl pb-6 leading-6 text-muted-foreground">Depending on the property, benefits may include room upgrades, daily breakfast, resort credits, welcome amenities, and flexible arrival or departure times. These benefits are not guaranteed for every booking.</AccordionContent></AccordionItem>
      </Accordion></div></section>

      <section id="contact" className="scroll-mt-20 bg-secondary px-5 py-24 lg:px-10 lg:py-28"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center"><div><p className="text-xs uppercase tracking-[0.2em]">Let’s plan something</p><h2 className="mt-4 max-w-2xl text-5xl leading-[1.05] sm:text-6xl">Your next extraordinary trip starts with a conversation.</h2><p className="mt-6 max-w-xl text-base leading-7 text-foreground/70">Your vacation planning and booking come without a planning fee. I'll help you find the right destinations, hotels, and experiences, and coordinate the details along the way.</p><p className="mt-5 max-w-xl text-sm font-semibold text-foreground/85">And you won't wait on me. I reply to every message personally, usually within 24 hours.</p></div><div className="border border-primary/20 bg-background p-7 sm:p-10"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Plan your next vacation</p><h3 className="mt-4 text-3xl">Let's Plan Your Next Getaway</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">Use my calendar to schedule your call directly. We'll talk through your destination, preferences, budget, and travel goals.</p><Button size="lg" onClick={openConsult} className="mt-8 h-auto min-h-13 w-full whitespace-normal rounded-sm px-5 py-3 text-xs font-semibold tracking-wide">{CONSULT_LABEL}<ArrowRight /></Button><p className="mt-4 text-center text-[11px] text-muted-foreground">Private, personal, and no spam, ever.</p></div></div></section>

      <footer className="bg-primary px-5 py-14 text-primary-foreground lg:px-10"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-10 sm:flex-row"><div><div className="font-serif text-2xl uppercase tracking-[0.16em]">Jet Set<span className="block font-sans text-[9px] tracking-[0.34em] text-secondary">Travel Co.</span></div><p className="mt-5 max-w-xs text-sm leading-6 text-primary-foreground/60">Luxury escapes, European vacations, and celebrations, thoughtfully planned.</p><p className="mt-3 text-xs text-primary-foreground/55">Independent travel advisor of Fora Travel</p></div><div className="flex flex-col gap-3 text-sm"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">Trips by occasion</p><Link to="/couples-getaways" className="hover:text-secondary">Couples & getaways</Link><Link to="/milestone-trips" className="hover:text-secondary">Milestone trips</Link><Link to="/first-big-trip" className="hover:text-secondary">Your first big trip</Link></div><div className="flex flex-col gap-3 text-sm"><a href="mailto:jetsettravelco1@gmail.com" className="hover:text-secondary">jetsettravelco1@gmail.com</a><a href="https://www.instagram.com/jetsettravelco_/" target="_blank" rel="noreferrer" className="hover:text-secondary">Instagram @jetsettravelco_</a></div></div></div></footer>
      <PhotoLightbox
        photos={lightbox?.photos ?? HERO_PHOTOS}
        index={lightbox?.index ?? null}
        onClose={() => setLightbox(null)}
        onNavigate={(i) => setLightbox((current) => (current ? { ...current, index: i } : current))}
      />
      <MobileConsultButton onClick={openConsult} hidden={menuOpen || consultOpen} />
      <ConsultPanel open={consultOpen} onClose={() => setConsultOpen(false)} />
    </main>
  );
}
