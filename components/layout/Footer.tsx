import Link from "next/link";
import { Building2, Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants/nav";
import { AREAS } from "@/lib/constants/areas";
import { WORKSPACE_TYPES } from "@/lib/constants/workspace-types";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-muted/30">
      <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container relative py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand text-white">
                <Building2 className="h-5 w-5" />
              </span>
              <span>{SITE.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold">Company</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin/login" className="transition-colors hover:text-primary">
                  Partner Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold">Workspace Types</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {WORKSPACE_TYPES.slice(0, 5).map((type) => (
                <li key={type.slug}>
                  <Link href={`/workspace-solutions#${type.slug}`} className="transition-colors hover:text-primary">
                    {type.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold">Areas We Serve</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {AREAS.slice(0, 5).map((area) => (
                <li key={area.slug}>
                  <Link href={`/areas/${area.slug}`} className="transition-colors hover:text-primary">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-4 rounded-2xl border border-border/60 bg-background/40 p-6 sm:grid-cols-3">
          <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm">
            <Phone className="h-4 w-4 text-primary" /> {SITE.phone}
          </a>
          <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-sm">
            <Mail className="h-4 w-4 text-primary" /> {SITE.email}
          </a>
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="h-4 w-4 shrink-0 text-primary" /> {SITE.address}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>An independent workspace consulting platform — not affiliated with any single coworking operator.</p>
        </div>
      </div>
    </footer>
  );
}
