import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = ["Income Tax Filing", "GST Services", "Project Reports", "Bookkeeping"];

export function AimSiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1.2fr] lg:gap-10 lg:py-16">
        <div className="max-w-sm">
          <a
            href="#home"
            className="inline-flex flex-col leading-none"
            aria-label="AIM Tax Office home"
          >
            <span className="font-display text-[30px] text-primary-foreground">AIM</span>
            <span className="mt-1 text-[9px] font-bold tracking-[0.12em] text-secondary">
              TAX OFFICE
            </span>
          </a>
          <p className="mt-5 text-sm leading-7 text-primary-foreground/80">
            Tax, GST, and Accounting in Tiruchengode.
          </p>
        </div>

        <div>
          <h2 className="text-m font-semibold text-secondary">Explore</h2>
          <ul className="mt-4 space-y-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  className="text-sm text-primary-foreground/80 transition-colors hover:text-secondary"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-m font-semibold text-secondary">Services</h2>
          <ul className="mt-4 space-y-3">
            {services.map((service) => (
              <li key={service}>
                <a
                  className="text-sm text-primary-foreground/80 transition-colors hover:text-secondary"
                  href="#services"
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-m font-semibold text-secondary">Get in touch</h2>
          <ul className="mt-4 space-y-4">
            <li className="flex items-start gap-3 text-sm leading-6 text-primary-foreground/80">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-secondary" />
              <span>Periya Marri Amman Kovil Street, Tiruchengode - 637211, Tamil Nadu</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
              <Phone aria-hidden="true" className="size-4 shrink-0 text-secondary" />
              <a href="tel:9787943444">97879 43444</a>
            </li>
            <li className="flex items-center gap-3 text-sm text-primary-foreground/80">
              <Mail aria-hidden="true" className="size-4 shrink-0 text-secondary" />
              <a className="break-all" href="mailto:aimtaxoffice@gmail.com">
                aimtaxoffice@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Periya%20Marri%20Amman%20Kovil%20Street%2C%20Tiruchengode%20-%20637211%2C%20Tamil%20Nadu%2C%20India"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline"
              >
                Open map
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-primary-foreground/70 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AIM Tax Office. All rights reserved.</p>
          <p>Tiruchengode, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
