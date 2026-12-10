/* eslint-disable prettier/prettier */
import { useState, type PointerEvent as ReactPointerEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Calculator,
  ClipboardList,
  FileCheck2,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Receipt,
  RefreshCcw,
  ShieldCheck,
  Star,
  UsersRound,
} from "lucide-react";

import { AimContactForm } from "@/components/aim-contact-form";
import { AimSiteFooter } from "@/components/aim-site-footer";
import { AimSiteHeader } from "@/components/aim-site-header";
import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/logo.png";
import heroCutout from "@/assets/aim-hero-cutout.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AIM Tax Office | Professional Tax & Accounting in Tiruchengode" },
      {
        name: "description",
        content:
          "Income tax filing, GST support, project reports, and bookkeeping from AIM Tax Office in Tiruchengode, Tamil Nadu.",
      },
      { property: "og:title", content: "AIM Tax Office | Tax & Accounting in Tiruchengode" },
      {
        property: "og:description",
        content:
          "Income tax filing, GST support, project reports, and bookkeeping from AIM Tax Office in Tiruchengode, Tamil Nadu.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AccountingService",
          name: "AIM Tax Office",
          telephone: "+919787943444",
          email: "aimtaxoffice@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Periya Marri Amman Kovil Street",
            addressLocality: "Tiruchengode",
            addressRegion: "Tamil Nadu",
            postalCode: "637211",
            addressCountry: "IN",
          },
          areaServed: "Tiruchengode, Tamil Nadu",
          knowsAbout: [
            "Income tax filing",
            "GST registration and filing",
            "GST refunds",
            "Project reports",
            "Firm registration",
            "Financial statements",
            "Bookkeeping",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const services = [
  {
    title: "Income Tax Filing",
    description: "Preparation and filing assistance for individual and business income tax returns.",
    icon: Calculator,
  },
  {
    title: "GST Registration",
    description: "Guidance through GST registration documentation and application.",
    icon: FileText,
  },
  {
    title: "GST Monthly Filing",
    description: "Support with preparing and filing monthly GST returns.",
    icon: Receipt,
  },
  {
    title: "GST Refund",
    description: "Assistance with the documents and process for GST refund claims.",
    icon: RefreshCcw,
  },
  {
    title: "Project Reports",
    description: "Clear project report preparation for business plans and applications.",
    icon: ClipboardList,
  },
  {
    title: "Firm Registration",
    description: "Support with paperwork for setting up the right business entity.",
    icon: Building2,
  },
  {
    title: "Projected & Estimated Financial Statements",
    description: "Forward-looking financial statements for planning and assessments.",
    icon: Receipt,
  },
  {
    title: "Bookkeeping",
    description: "Organized recording of business income, expenses, and accounts.",
    icon: BookOpen,
  },
];

const testimonials = [
  {
    name: "Surya",
    role: "GB Surya Jewellery Owner, Tiruchengode",
    quote:
      "AIM Tax Office made my GST filing simple. Every document was explained clearly and the return was filed on time.",
  },
];

const officeAddress = "Periya Marri Amman Kovil Street, Tiruchengode - 637211, Tamil Nadu, India";
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`;
const whatsappMessage = "Hello AIM Tax Office, I would like to enquire about your services.";
const whatsappLink = `https://wa.me/919787943444?text=${encodeURIComponent(whatsappMessage)}`;
const emailLink =
  "mailto:aimtaxoffice@gmail.com?subject=Enquiry%20About%20Tax%20%26%20Accounting%20Services&body=Hello%20AIM%20Tax%20Office%2C%0A%0AI%20would%20like%20to%20enquire%20about%20your%20tax%20and%20accounting%20services.%0A%0AThank%20you.";

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl leading-tight text-primary sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

const floatingChips = [
  { label: "Auditing", icon: Calculator, pos: "left-[4%] top-[16%]", z: 120, delay: "0s" },
  { label: "GST Filing", icon: Receipt, pos: "right-[4%] top-[48%]", z: 150, delay: "-1.6s" },
  { label: "Income Tax", icon: FileCheck2, pos: "left-[10%] bottom-[14%]", z: 130, delay: "-3.2s" },
];

function Hero3D() {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 16, y: px * 18, active: true });
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[560px] select-none"
      style={{ perspective: "1400px" }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0, active: false })}
    >
      <style>{`
        @keyframes aim-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-12px) } }
        @keyframes aim-sway { 0%,100% { transform: rotateY(-9deg) rotateX(3deg) } 50% { transform: rotateY(9deg) rotateX(-2deg) } }
        .aim-float { animation: aim-float 6s ease-in-out infinite; }
        .aim-sway { animation: aim-sway 9s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .aim-float, .aim-sway { animation: none; } }
      `}</style>

      {/* idle sway runs until the pointer takes over */}
      <div className={tilt.active ? "" : "aim-sway"} style={{ transformStyle: "preserve-3d" }}>
        <div
          className="relative aspect-[1/1.02] w-full"
          style={{
            transformStyle: "preserve-3d",
            transform: tilt.active ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : undefined,
            transition: tilt.active ? "transform 120ms ease-out" : "transform 600ms ease-out",
          }}
        >
          {/* floor shadow */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[8%] bottom-[-3%] h-[9%] rounded-[50%] bg-primary/40 blur-2xl"
            style={{ transform: "translateZ(-80px) rotateX(70deg)" }}
          />

          {/* back slab (primary) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[4%] bottom-0 top-[14%] rounded-[2rem] bg-gradient-to-br from-primary to-primary/80"
            style={{
              transform: "translateZ(-70px)",
              boxShadow: "0 40px 70px -20px rgb(0 0 0 / 0.35), inset 0 1px 0 rgb(255 255 255 / 0.18)",
            }}
          >
            <div className="absolute -right-6 -top-6 size-24 rounded-full bg-accent/90" />
            <div className="absolute bottom-6 left-6 size-3 rounded-full bg-accent" />
          </div>

          {/* mid slab (accent edge) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[10%] bottom-[4%] top-[24%] rounded-[2rem] border border-border/60 bg-background/70 backdrop-blur-sm"
            style={{
              transform: "translateZ(-25px)",
              boxShadow: "0 24px 50px -18px rgb(0 0 0 / 0.3)",
            }}
          />

          {/* the man, background removed */}
          <img
            src={heroCutout}
            alt="AIM Tax Office consultant working on a laptop"
            width={628}
            height={624}
            fetchPriority="high"
            draggable={false}
            className="absolute inset-x-[-4%] bottom-[1%] w-[108%] max-w-none"
            style={{
              transform: "translateZ(60px)",
              filter: "drop-shadow(0 28px 22px rgb(0 0 0 / 0.38))",
            }}
          />

          {/* floating glass chips */}
          {floatingChips.map((chip) => {
            const Icon = chip.icon;
            return (
              <div
                key={chip.label}
                className={`absolute ${chip.pos}`}
                style={{ transform: `translateZ(${chip.z}px)` }}
              >
                <div
                  className="aim-float flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3.5 py-2.5 text-xs font-bold text-primary backdrop-blur-md sm:text-sm"
                  style={{
                    animationDelay: chip.delay,
                    boxShadow: "0 18px 30px -12px rgb(0 0 0 / 0.35)",
                  }}
                >
                  <span className="flex size-7 items-center justify-center rounded-md bg-accent text-accent-foreground">
                    <Icon aria-hidden="true" className="size-4" strokeWidth={2} />
                  </span>
                  {chip.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Index() {
  const [selectedService, setSelectedService] = useState("");
  const [showAllServices, setShowAllServices] = useState(false);

  const enquireAbout = (service: string) => {
    setSelectedService(service);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#main-content">
        Skip to content
      </a>
      <AimSiteHeader />
      <main id="main-content">
        <section
          id="home"
          className="overflow-hidden bg-secondary px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pt-20"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-y-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-6 lg:gap-y-0">
            {/* 1. Badge + heading (mobile: top, desktop: left column, upper half) */}
            <div className="soft-rise mx-auto max-w-2xl text-center lg:col-start-1 lg:row-start-1 lg:mx-0 lg:self-end lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-primary sm:text-xs">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                Your trusted tax &amp; accounting partner
              </span>
              <h1 className="mt-7 font-display text-4xl leading-[1.15] text-primary sm:text-5xl lg:text-6xl">
                Tax &amp; Accounting Services for Your Business
              </h1>
            </div>

            {/* 2. 3D scene (mobile: between heading and text, desktop: right column spanning both rows) */}
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              <Hero3D />
            </div>

            {/* 3. Paragraph, buttons, tags (mobile: bottom, desktop: left column, lower half) */}
            <div className="mx-auto max-w-2xl text-center lg:col-start-1 lg:row-start-2 lg:mx-0 lg:self-start lg:text-left">
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8 lg:mt-6 lg:max-w-lg">
                From income tax filing to GST registration and business accounting, AIM Tax Office
                helps individuals and businesses manage their financial responsibilities with
                confidence.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <a
                    href="#services"
                    // onClick={(event) => {
                    //   event.preventDefault();
                    //   document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                    // }}
                  >
                    Explore Our Services
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <a href="#contact">Contact Us</a>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-semibold uppercase tracking-[0.08em] text-primary sm:text-sm lg:justify-start">
                <span>Income tax</span>
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>GST support</span>
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                <span>Business accounts</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="What we do"
              title="Our Professional Services"
              description="Complete tax, GST, and accounting solutions to support your financial and business needs."
            />
            

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className={`${
                  index >= 4 && !showAllServices
                    ? "hidden sm:flex"
                    : "flex"
                } group min-h-[245px] flex-col rounded-md border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:soft-shadow`}
              >
                <div className="flex size-11 items-center justify-center rounded-md bg-secondary text-primary transition-colors group-hover:bg-accent">
                  <Icon
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold leading-6 text-primary">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {service.description}
                </p>

                <Button
                  type="button"
                  variant="link"
                  className="mt-auto h-auto justify-start px-0 pt-5 text-primary"
                  onClick={() => enquireAbout(service.title)}
                >
                  Enquire Now
                  <ArrowRight aria-hidden="true" />
                </Button>
              </article>
            );
          })}
        </div>

        {/* Read More / Read Less - Mobile Only */}
        {services.length > 4 && (
          <div className="mt-6 flex justify-center sm:hidden">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowAllServices((prev) => !prev)}
            >
              {showAllServices ? "Read Less" : "Read More"}
              <ArrowRight
                aria-hidden="true"
                className={`transition-transform ${
                  showAllServices ? "rotate-[-90deg]" : "rotate-90"
                }`}
              />
            </Button>
          </div>
        )}

          </div>
        </section>

        <section id="about" className="bg-secondary px-5 py-5 sm:px-8 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
            <div className="overflow-hidden rounded-lg bg-transparent">
              <img
                src={aboutImage}
                alt="AIM Tax Office logo"
                width={300}
                height={300}
                loading="lazy"
                className="block w-full h-auto object-contain bg-transparent"
              />
            </div>
            <div>
              <SectionHeading
                eyebrow="About the office"
                title="About AIM Tax Office"
                description="AIM Tax Office provides professional tax, GST, and accounting services to individuals and businesses. Our aim is to simplify financial processes and help clients manage their tax and business documentation efficiently."
                align="left"
              />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="border-l-2 border-accent pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    Office
                  </p>
                  <p className="mt-1 font-semibold text-primary">AIM Tax Office</p>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    Name
                  </p>
                  <p className="mt-1 font-semibold text-primary">Ashok E · SITPA</p>
                </div>
                <div className="border-l-2 border-accent pl-4 sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                    Location
                  </p>
                  <p className="mt-1 font-semibold text-primary">Tiruchengode, Tamil Nadu</p>
                </div>
              </div>
              <Button asChild className="mt-8">
                <a href={mapLink} target="_blank" rel="noreferrer">
                  See on Google Maps
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

      <section id="testimonials" className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Client feedback"
            title="What Our Clients Say"
            description="Hear from individuals and business owners who trust AIM Tax Office with their tax and accounting work."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16">
            {testimonials.map((t, i) => (
              <figure
                key={i}
                className="group relative flex flex-col rounded-lg border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:soft-shadow sm:p-8"
              >
                <Quote
                  aria-hidden="true"
                  className="absolute right-6 top-6 size-8 text-accent/60"
                  strokeWidth={1.5}
                />
                <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} aria-hidden="true" className="size-4 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-sm leading-7 text-muted-foreground sm:text-base">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-primary">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

        <section id="contact" className="bg-secondary px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Get in touch"
              title="Need Help With Your Tax or GST?"
              description="Get in touch with AIM Tax Office for professional assistance with your tax and accounting requirements."
            />

            <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-primary">
                    <MapPin aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-primary">Visit the office</h3>
                    <p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">
                      Periya Marri Amman Kovil Street,
                      <br />
                      Tiruchengode - 637211,
                      <br />
                      Tamil Nadu, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-primary">
                    <Phone aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-primary">Call AIM Tax Office</h3>
                    <a
                      className="mt-1 inline-block text-sm text-muted-foreground hover:text-primary"
                      href="tel:9787943444"
                    >
                      97879 43444
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-background text-primary">
                    <Mail aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-primary">Write to us</h3>
                    <a
                      className="mt-1 inline-block break-all text-sm text-muted-foreground hover:text-primary"
                      href="mailto:aimtaxoffice@gmail.com"
                    >
                      aimtaxoffice@gmail.com
                    </a>
                  </div>
                </div>

                <div className="grid gap-3 pt-1 sm:grid-cols-2">
                  <Button asChild className="justify-start">
                    <a href="tel:9787943444">
                      <Phone aria-hidden="true" />
                      Call Now
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="justify-start">
                    <a href={whatsappLink} target="_blank" rel="noreferrer">
                      <MessageCircle aria-hidden="true" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="justify-start">
                    <a href={emailLink}>
                      <Mail aria-hidden="true" />
                      Email Us
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="justify-start">
                    <a href={mapLink} target="_blank" rel="noreferrer">
                      <MapPin aria-hidden="true" />
                      Google Maps
                    </a>
                  </Button>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-background p-5 soft-shadow sm:p-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl text-primary">Send an enquiry</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Share a few details and the office can follow up with you.
                    </p>
                  </div>
                  <span className="hidden size-11 shrink-0 items-center justify-center rounded-md bg-secondary text-primary sm:flex">
                    <FileText aria-hidden="true" className="size-5" />
                  </span>
                </div>
                <AimContactForm
                  serviceRequired={selectedService}
                  onServiceChange={setSelectedService}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <AimSiteFooter />
    </>
  );
}