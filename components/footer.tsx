import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logos */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-4 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-p7qzf63oDapZxLBQ3OGOUMpVl3ZLIr.png"
                alt="Spokane Zephyr FC & Spokane Velocity FC"
                width={150}
                height={60}
                className="object-contain"
                unoptimized
              />
            </div>
            <p className="text-sm text-primary-foreground/60">
              USL Spokane
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center">
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col items-center gap-2">
              <Link href="#featured" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Featured Activations
              </Link>
              <Link href="#activations" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                All Activations
              </Link>
              <Link href="#timeline" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Project Timeline
              </Link>
              <Link href="#sources" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Sources
              </Link>
              <Link href="#team" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                Team
              </Link>
            </nav>
          </div>

          {/* GSCG */}
          <div className="flex flex-col items-center md:items-end">
            <Image
              src="/logos/gscg-logo.png"
              alt="Gonzaga Sport Consulting Group"
              width={100}
              height={50}
              className="object-contain brightness-0 invert mb-4"
            />
            <p className="text-sm text-primary-foreground/60 text-center md:text-right">
              Gonzaga Sport Consulting Group
              <br />
              Spring 2026
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <p className="text-center text-xs text-primary-foreground/40">
            This website was created to showcase the work of the Gonzaga Sport Consulting Group for USL Spokane. 
            All activations and strategies are for educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}
