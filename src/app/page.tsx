import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Cake,
  CalendarHeart,
  Camera,
  ChefHat,
  ConciergeBell,
  Building2,
  Download,
  Heart,
  HeartHandshake,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Quote,
  Gem,
  Sparkles,
  Tent,
  Users,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import Header from "@/components/Header";
import MenuTabs from "@/components/MenuTabs";
import BookingForm from "@/components/BookingForm";
import Reveal from "@/components/Reveal";

const strengths: {
  title: string;
  copy: string;
  image: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Catering",
    copy: "Full-service setups for gatherings of every scale.",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80",
    Icon: ConciergeBell,
  },
  {
    title: "Dinner",
    copy: "Thoughtful multi-course dinners with warm service.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
    Icon: Wine,
  },
  {
    title: "Wedding",
    copy: "Feasts that honor tradition and delight every guest.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
    Icon: Heart,
  },
  {
    title: "Birthday",
    copy: "Menus and moments tailored to your celebration.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
    Icon: Cake,
  },
];

const services: {
  title: string;
  image: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Theme Party Catering",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
    Icon: Sparkles,
  },
  {
    title: "Dinner Party Catering",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80",
    Icon: Wine,
  },
  {
    title: "Corporate Event Catering",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
    Icon: Building2,
  },
  {
    title: "Anniversary Catering",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
    Icon: HeartHandshake,
  },
  {
    title: "Birthday Party Catering",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
    Icon: Cake,
  },
  {
    title: "Engagement Catering",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    Icon: Gem,
  },
  {
    title: "Outdoor Catering",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
    Icon: Tent,
  },
  {
    title: "Private Party Catering",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    Icon: Users,
  },
];

const aboutHighlights: { label: string; Icon: LucideIcon }[] = [
  { label: "Rooted in taste", Icon: Leaf },
  { label: "Family feasts", Icon: Users },
  { label: "Chef-crafted menus", Icon: ChefHat },
];

const gallery = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1000&q=80",
];

const testimonials = [
  {
    quote:
      "I was hesitant at first, wondering how the food would taste — but Purna Caterers delivered hygienic, flavourful dishes and lovely service throughout.",
    name: "Anusha Y",
  },
  {
    quote:
      "We celebrated Satyanarayana Swamy puja at home. Lunch arrived on time, the service was excellent, and the portions were generous for every guest.",
    name: "Samatha Nallaganti",
  },
  {
    quote:
      "We ordered sattvik bhojan and everything was exactly as requested. Guests loved the food. Extremely professional team.",
    name: "Aashish Choyal",
  },
];

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* Hero — full-bleed, brand-first */}
        <section
          id="home"
          className="relative flex min-h-svh items-end overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=2000&q=80"
            alt="Festive catering spread with grilled and plated dishes"
            fill
            priority
            className="animate-hero-image object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-leaf via-leaf/55 to-leaf/25" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(232,163,23,0.18),transparent_50%)]" />

          <div className="section-pad relative z-10 mx-auto w-full max-w-7xl pb-16 pt-32 md:pb-24">
            <p className="animate-fade-up inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-marigold">
              <ChefHat className="h-4 w-4" strokeWidth={2} />
              Catering · Hyderabad
            </p>
            <p className="animate-fade-up-delay-1 mt-3 font-[family-name:var(--font-fraunces)] text-5xl leading-none tracking-tight text-cream-text sm:text-6xl md:text-7xl lg:text-8xl">
              Purna Caterers
            </p>
            <h1 className="animate-fade-up-delay-2 mt-5 max-w-xl font-[family-name:var(--font-fraunces)] text-2xl font-light text-cream-text/95 md:text-3xl">
              Complete hospitality. Unforgettable taste.
            </h1>
            <p className="animate-fade-up-delay-3 mt-4 max-w-md text-base text-cream-text/75 md:text-lg">
              Hyderabad&apos;s trusted partners for weddings, pujas, and
              celebrations — rooted in quality, served with care.
            </p>
            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="btn-lift animate-soft-pulse inline-flex cursor-pointer items-center gap-2 rounded-sm bg-marigold px-6 py-3 text-sm font-semibold text-leaf hover:bg-marigold-bright"
              >
                <CalendarHeart className="h-4 w-4" strokeWidth={2} />
                Book Your Tasting
              </a>
              <a
                href="#menu"
                className="btn-lift inline-flex cursor-pointer items-center gap-2 rounded-sm border border-cream-text/40 px-6 py-3 text-sm font-semibold text-cream-text hover:border-cream-text hover:bg-cream-text/10"
              >
                <UtensilsCrossed className="h-4 w-4" strokeWidth={2} />
                View Menus
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section-pad py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-leaf-soft">
                <Leaf className="h-4 w-4" strokeWidth={2} />
                About us
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-ink md:text-5xl">
                About Purna Caterers
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                At Purna Caterers, we stay connected to our roots while growing
                with every celebration we serve. Loyal guests across Hyderabad
                trust us because we listen, improve, and never compromise on
                taste.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Our foundation is exceptional food and honest hospitality. From
                intimate home pujas to grand wedding feasts, we take pride in
                being among the finest caterers in Boduppal and beyond.
              </p>
              <ul className="mt-8 flex flex-wrap gap-4">
                {aboutHighlights.map(({ label, Icon }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink"
                  >
                    <span className="flex h-9 w-9 items-center justify-center bg-mist-deep text-leaf-soft transition-transform duration-300 hover:scale-110">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delayClass="reveal-delay-2" className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80"
                alt="Chef preparing fresh dishes in the kitchen"
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </Reveal>
          </div>
        </section>

        {/* Strengths */}
        <section className="bg-leaf section-pad py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-marigold">
                <Sparkles className="h-4 w-4 animate-float-icon" strokeWidth={2} />
                What we do best
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-cream-text md:text-5xl">
                Our Strengths
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {strengths.map((item, i) => (
                <Reveal
                  key={item.title}
                  delayClass={`reveal-delay-${(i % 4) + 1}`}
                >
                  <article
                    className={`card-lift group ${i % 2 === 1 ? "animate-drift" : ""}`}
                    style={
                      i % 2 === 1
                        ? { animationDelay: `${i * 0.4}s` }
                        : undefined
                    }
                  >
                    <div className="relative mb-5 aspect-[3/4] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 25vw"
                      />
                      <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center bg-leaf/90 text-marigold backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        <item.Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                    </div>
                    <h3 className="flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-2xl text-cream-text">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-cream-text/65">{item.copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA strip */}
        <section className="relative overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1800&q=80"
            alt="Elegant plated meal ready to serve"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-leaf/80" />
          <div className="section-pad relative py-20 text-center md:py-24">
            <Reveal>
              <CalendarHeart
                className="mx-auto h-10 w-10 animate-float-icon text-marigold"
                strokeWidth={1.5}
              />
              <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl text-cream-text md:text-4xl">
                Book Your Tasting Session
              </h2>
              <p className="mx-auto mt-3 max-w-md text-cream-text/70">
                Sample our flavours and plan your menu with our team.
              </p>
              <a
                href="tel:+918121686943"
                className="btn-lift mt-8 inline-flex cursor-pointer items-center gap-3 font-[family-name:var(--font-fraunces)] text-3xl text-marigold-bright hover:text-marigold md:text-4xl"
              >
                <Phone className="h-7 w-7 md:h-8 md:w-8" strokeWidth={1.75} />
                +91-8121686943
              </a>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section-pad py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-leaf-soft">
                <ConciergeBell className="h-4 w-4" strokeWidth={2} />
                Featured services
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-ink md:text-5xl">
                Celebrations we cater
              </h2>
              <p className="mt-4 max-w-xl text-muted">
                From theme parties to sacred home gatherings — one team, complete
                care.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, i) => (
                <Reveal
                  key={service.title}
                  delayClass={`reveal-delay-${(i % 4) + 1}`}
                >
                  <article className="card-lift group cursor-default">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 25vw"
                      />
                      <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-mist/95 text-leaf-soft shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <service.Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                    </div>
                    <h3 className="mt-4 flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-xl text-ink">
                      <service.Icon
                        className="h-4 w-4 shrink-0 text-leaf-soft"
                        strokeWidth={2}
                      />
                      {service.title}
                    </h3>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Menu */}
        <section id="menu" className="bg-mist-deep section-pad py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-leaf-soft">
                <UtensilsCrossed className="h-4 w-4" strokeWidth={2} />
                Our menus
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-ink md:text-5xl">
                Check our food items
              </h2>
              <p className="mt-4 max-w-xl text-muted">
                Choose a package as a starting point — we customize every spread
                to your guests and occasion.
              </p>
            </Reveal>
            <Reveal delayClass="reveal-delay-2" className="mt-10">
              <MenuTabs />
            </Reveal>
            <Reveal delayClass="reveal-delay-3">
              <a
                href="#contact"
                className="link-ease mt-10 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-leaf-soft underline decoration-marigold decoration-2 underline-offset-4 hover:gap-3 hover:text-leaf"
              >
                <Download className="h-4 w-4" strokeWidth={2} />
                Download or enquire about full menu
                <ArrowRight className="h-4 w-4 transition-transform duration-300" strokeWidth={2} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="section-pad py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-leaf-soft">
                <Camera className="h-4 w-4" strokeWidth={2} />
                Gallery
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-ink md:text-5xl">
                Our food gallery
              </h2>
            </Reveal>
            <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
              {gallery.map((src, i) => (
                <Reveal
                  key={src}
                  delayClass={`reveal-delay-${(i % 4) + 1}`}
                  className={`relative mb-4 overflow-hidden break-inside-avoid ${
                    i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`Purna Caterers dish ${i + 1}`}
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-leaf section-pad py-20 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-marigold">
                <Quote className="h-4 w-4" strokeWidth={2} />
                Kind words
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-cream-text md:text-5xl">
                Client&apos;s feedback
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal key={t.name} delayClass={`reveal-delay-${i + 1}`}>
                  <blockquote className="card-lift border-t border-marigold/40 pt-6">
                    <Quote
                      className="mb-4 h-8 w-8 text-marigold/50 transition-transform duration-500 hover:scale-110"
                      strokeWidth={1.5}
                    />
                    <p className="leading-relaxed text-cream-text/80">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <footer className="mt-6 flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-xl text-marigold-bright">
                      <HeartHandshake className="h-4 w-4" strokeWidth={2} />
                      {t.name}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-pad py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-leaf-soft">
                <CalendarHeart className="h-4 w-4" strokeWidth={2} />
                Book a service
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-ink md:text-5xl">
                Let&apos;s plan your feast
              </h2>
              <dl className="mt-10 space-y-8">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-mist-deep text-leaf-soft transition-transform duration-300 hover:scale-110">
                    <MapPin className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-wider text-muted">
                      Our location
                    </dt>
                    <dd className="mt-2 text-lg text-ink">
                      Near Ayyappa Temple Road, Dwaraka Nagar, Surya Hills,
                      Boduppal, Hyderabad, Telangana 500039
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-mist-deep text-leaf-soft transition-transform duration-300 hover:scale-110">
                    <Phone className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-wider text-muted">
                      Phone
                    </dt>
                    <dd className="mt-2">
                      <a
                        href="tel:+918121686943"
                        className="link-ease cursor-pointer text-lg text-ink hover:text-leaf-soft"
                      >
                        +91-8121686943
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-mist-deep text-leaf-soft transition-transform duration-300 hover:scale-110">
                    <Mail className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-wider text-muted">
                      Email
                    </dt>
                    <dd className="mt-2">
                      <a
                        href="mailto:hello@purnacaterers.com"
                        className="link-ease cursor-pointer text-lg text-ink hover:text-leaf-soft"
                      >
                        hello@purnacaterers.com
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>
            <Reveal delayClass="reveal-delay-2">
              <BookingForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-ink section-pad py-14 text-cream-text">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-2xl">
              <ChefHat className="h-6 w-6 text-marigold" strokeWidth={1.75} />
              Purna Caterers
            </p>
            <p className="mt-4 max-w-sm text-cream-text/60">
              We don&apos;t make false claims — only honest advice, excellent
              taste, and fair prices.
            </p>
          </div>
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-marigold">
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
              Useful links
            </p>
            <ul className="mt-4 space-y-2 text-cream-text/70">
              <li>
                <a href="#home" className="link-ease cursor-pointer hover:text-cream-text">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="link-ease cursor-pointer hover:text-cream-text">
                  About us
                </a>
              </li>
              <li>
                <a href="#menu" className="link-ease cursor-pointer hover:text-cream-text">
                  Menu
                </a>
              </li>
              <li>
                <a href="#contact" className="link-ease cursor-pointer hover:text-cream-text">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-marigold">
              <Phone className="h-3.5 w-3.5" strokeWidth={2} />
              Contact us
            </p>
            <p className="mt-4 flex gap-2 text-cream-text/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-marigold/80" strokeWidth={2} />
              Sai Bhavani Nagar, Ayyappa Swami Temple Road, beside Boduppal
              electric substation
            </p>
            <p className="mt-3 flex items-center gap-2 text-cream-text/70">
              <Phone className="h-4 w-4 text-marigold/80" strokeWidth={2} />
              <a href="tel:+918121686943" className="link-ease cursor-pointer hover:text-cream-text">
                +91-8121686943
              </a>
            </p>
            <p className="mt-1 flex items-center gap-2 text-cream-text/70">
              <Mail className="h-4 w-4 text-marigold/80" strokeWidth={2} />
              <a href="mailto:hello@purnacaterers.com" className="link-ease cursor-pointer hover:text-cream-text">
                hello@purnacaterers.com
              </a>
            </p>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl border-t border-cream-text/10 pt-8 text-sm text-cream-text/45">
          Copyright {new Date().getFullYear()} — All rights reserved by Purna
          Caterers.
        </p>
      </footer>
    </>
  );
}
