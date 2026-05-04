import Image from "next/image"
import { ArrowDown } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-foreground text-primary-foreground overflow-hidden pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Logos Row */}
        <div className="flex items-center justify-center mb-12">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-p7qzf63oDapZxLBQ3OGOUMpVl3ZLIr.png"
            alt="Spokane Zephyr FC & Spokane Velocity FC"
            width={300}
            height={120}
            className="object-contain"
            unoptimized
          />
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
          SPONSORSHIP
          <br />
          ACTIVATION
          <br />
          STRATEGIES
        </h1>

        <p className="text-lg sm:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-8 text-pretty">
          A comprehensive collection of creative sponsorship activations developed by the Gonzaga Sport Consulting Group for USL Spokane.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <div className="flex items-center gap-3 bg-primary-foreground/10 rounded-full px-6 py-3">
            <Image
              src="/logos/gscg-logo.png"
              alt="GSCG"
              width={60}
              height={30}
              className="object-contain brightness-0 invert"
            />
            <span className="text-sm font-medium">Spring 2026</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <Link 
          href="#featured"
          className="inline-flex flex-col items-center gap-2 text-primary-foreground/50 hover:text-primary-foreground/80 transition-colors"
        >
          <span className="text-sm uppercase tracking-widest">Explore</span>
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </Link>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
