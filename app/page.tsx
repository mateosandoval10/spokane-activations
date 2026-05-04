"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturedActivations } from "@/components/featured-activations"
import { AllActivations } from "@/components/all-activations"
import { WeeklyWorkSection } from "@/components/weekly-work-section"
import { SourcesSection } from "@/components/sources-section"
import { TeamSection } from "@/components/team-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturedActivations />
      <AllActivations />
      <WeeklyWorkSection />
      <SourcesSection />
      <TeamSection />
      <Footer />
    </main>
  )
}
