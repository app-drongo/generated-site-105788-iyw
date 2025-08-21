// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-21T18:31:33.723Z
// Section: page-header
// Category: page-header
// Template ID: page-header-l002
// Page: Contact
// Component: PageHeaderContact

import { ChevronRight, Home } from "lucide-react"
import Link from "next/link"

export default function ContactPageHeader() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact" }
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/10">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-12 sm:py-16 lg:py-20">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center flex-wrap gap-2 text-sm">
              {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1
                const isFirst = index === 0

                return (
                  <li key={index} className="flex items-center gap-2">
                    {/* Separator */}
                    {index > 0 && (
                      <ChevronRight className="size-4 text-muted-foreground/50" />
                    )}

                    {/* Breadcrumb Item */}
                    {isLast ? (
                      <span className="font-medium text-foreground">
                        {isFirst && (
                          <span className="flex items-center gap-1.5">
                            <Home className="size-4" />
                            {item.label}
                          </span>
                        )}
                        {!isFirst && item.label}
                      </span>
                    ) : (
                      <Link
                        href={item.href || '#'}
                        className="text-muted-foreground hover:text-foreground transition-colors duration-200 hover:underline underline-offset-4"
                      >
                        {isFirst && (
                          <span className="flex items-center gap-1.5">
                            <Home className="size-4" />
                            {item.label}
                          </span>
                        )}
                        {!isFirst && item.label}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ol>
          </nav>

          {/* Header Content */}
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4">
              Contact InvoiceFlow
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              Get in touch with our team to learn more about how InvoiceFlow can help
              streamline your invoicing and financial management processes.
            </p>
          </div>

          {/* Decorative Line */}
          <div className="mt-12 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
      </div>
    </section>
  )
}