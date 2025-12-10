import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "YouTube", icon: Youtube, href: "#" },
  ]

  const footerLinks = [
    { name: "Ayuda", href: "#" },
    { name: "Contacto", href: "#" },
    { name: "Política de privacidad", href: "#" },
  ]

  return (
    <footer className="border-t border-border bg-[oklch(0.22_0_0)] text-muted-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Footer links */}
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-[oklch(0.65_0_0)] transition-colors hover:text-[oklch(0.85_0_0)]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social media */}
          <div className="flex gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-[oklch(0.55_0_0)] transition-colors hover:text-[oklch(0.75_0_0)]"
                >
                  <span className="sr-only">{social.name}</span>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </Link>
              )
            })}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-border/40 pt-8 text-center">
          <p className="text-xs text-[oklch(0.55_0_0)]">
            &copy; {new Date().getFullYear()} SuperFood. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
