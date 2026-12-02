import { useState } from "react";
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
  Receipt,
  RefreshCcw,
  ShieldCheck,
  TrendingUp,
  UsersRound,
} from "lucide-react";

import { AimContactForm } from "@/components/aim-contact-form";
import { AimSiteFooter } from "@/components/aim-site-footer";
import { AimSiteHeader } from "@/components/aim-site-header";
import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/aim-tax-office-consultation.png";
import heroImage from "@/assets/aim-tax-office-hero.png";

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
    icon: TrendingUp,
  },
  {
    title: "Bookkeeping",
    description: "Organized recording of business income, expenses, and accounts.",
    icon: BookOpen,
  },
];

const benefits = [
  {
    title: "Professional Assistance",
    description: "Work with a dedicated point of contact for your tax and accounting needs.",
    icon: ShieldCheck,
  },
  {
    title: "Reliable Documentation Support",
    description: "Get help keeping the documents for your filings and business records in order.",
    icon: FileCheck2,
  },
  {
    title: "Convenient Communication",
    description: "Reach the office by phone, email, WhatsApp, or in person in Tiruchengode.",
    icon: MessageCircle,
  },
  {
    title: "Business-Focused Solutions",
    description: "Choose support that fits the financial tasks your business needs to manage.",
    icon: UsersRound,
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

function Index() {
  const [selectedService, setSelectedService] = useState("");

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
        <section id="home" className="bg-secondary px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:pt-24">
          <div className="mx-auto max-w-7xl">
            <div className="soft-rise mx-auto max-w-4xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-primary sm:text-xs">
                <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                Your trusted tax &amp; accounting partner
              </span>
              <h1 className="mx-auto mt-7 max-w-4xl font-display text-4xl leading-[1.15] text-primary sm:text-5xl lg:text-6xl">
                Professional <span className="box-decoration-clone rounded-sm bg-accent px-2 text-accent-foreground">Tax &amp; Accounting Services</span>{" "}
                for Your Business
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                From income tax filing to GST registration and business accounting, AIM Tax Office helps individuals and
                businesses manage their financial responsibilities with confidence.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <a href="#services">
                    Explore Our Services
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <a href="#contact">Contact Us</a>
                </Button>
              </div>
            </div>

            <div className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-lg border border-border bg-background soft-shadow sm:mt-16">
              <img
                src={heroImage}
                alt="An Indian accounting consultant reviewing financial documents at his office desk"
                width={1536}
                height={1024}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover object-[62%_46%] sm:aspect-[16/8] lg:aspect-[16/7]"
              />
            </div>
            <div className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[0.08em] text-primary sm:text-sm">
              <span>Income tax</span>
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>GST support</span>
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>Business accounts</span>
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
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="group flex min-h-[245px] flex-col rounded-md border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:soft-shadow"
                  >
                    <div className="flex size-11 items-center justify-center rounded-md bg-secondary text-primary transition-colors group-hover:bg-accent">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold leading-6 text-primary">{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{service.description}</p>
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
          </div>
        </section>

        <section id="about" className="bg-secondary px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
            <div className="overflow-hidden rounded-lg border border-border bg-background soft-shadow">
              <img
                src={aboutImage}
                alt="A consultant discussing business paperwork with a client at an office desk"
                width={1536}
                height={1024}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-center"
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
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Business</p>
                  <p className="mt-1 font-semibold text-primary">AIM Tax Office</p>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Contact</p>
                  <p className="mt-1 font-semibold text-primary">Ashok E · SITPA</p>
                </div>
                <div className="border-l-2 border-accent pl-4 sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Location</p>
                  <p className="mt-1 font-semibold text-primary">Tiruchengode, Tamil Nadu</p>
                </div>
              </div>
              <Button asChild className="mt-8">
                <a href="#contact">
                  Speak with the office
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

      <section id="why-aim" className="px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Working together"
              title="Why Choose Us"
              description="Clear, practical support for the tax and accounting tasks that matter to your day-to-day business."
            />
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article key={benefit.title} className="border-t border-border pt-5">
                    <Icon aria-hidden="true" className="size-6 text-primary" strokeWidth={1.8} />
                    <h3 className="mt-4 text-lg font-semibold text-primary">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{benefit.description}</p>
                  </article>
                );
              })}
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
                      Periya Marri Amman Kovil Street,<br />
                      Tiruchengode - 637211,<br />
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
                    <a className="mt-1 inline-block text-sm text-muted-foreground hover:text-primary" href="tel:9787943444">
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
                <AimContactForm serviceRequired={selectedService} onServiceChange={setSelectedService} />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-primary px-5 py-10 text-primary-foreground sm:px-8 sm:py-12" aria-label="Office details">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-2xl">AIM Tax Office</p>
              <p className="mt-1 text-sm text-primary-foreground/80">Tax. GST. Accounting. In Tiruchengode.</p>
            </div>
            <Button asChild variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#contact">
                Talk to our office
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <AimSiteFooter />
    </>
  );
}