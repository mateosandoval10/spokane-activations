"use client"

import { useState } from "react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Gift, Trophy, Tv, ShoppingBag, Building2 } from "lucide-react"

const categoryIcons: Record<string, React.ReactNode> = {
  "In-Game Rewards": <Gift className="h-5 w-5" />,
  "Stadium Experiences": <Trophy className="h-5 w-5" />,
  "Branded Media": <Tv className="h-5 w-5" />,
  "Tangible Take-homes": <ShoppingBag className="h-5 w-5" />,
  "Citywide Activations": <Building2 className="h-5 w-5" />,
}

const featuredActivations = [
  // In-Game Rewards
  {
    id: 1,
    sponsor: "Chick-Fil-A",
    brandCategory: "Chicken",
    name: "Set Piece = 8 Piece",
    activationType: "In-Game Rewards",
    description: "When Velocity or Zephyr scores from a set piece, fans receive a free 8-piece nugget coupon redeemable at local Chick-Fil-A locations.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/set%20piece%20better-XBegqJI2PfzaCF4GQmO6n6RJIm3bp1.png",
  },
  {
    id: 2,
    sponsor: "Thomas Hammer",
    brandCategory: "Coffee",
    name: "Coffee Coupon",
    activationType: "In-Game Rewards",
    description: "$10 donated every goal scored. Thomas Hammer Coffee Roasters donates $10 for every goal scored to rotating charities and nonprofits.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide14-TaplwLP7ISBs62DDZpvYUT95Os9ghv.jpg",
  },
  // Stadium Experiences
  {
    id: 3,
    sponsor: "Home Depot & Ziggy's",
    brandCategory: "Home Improvement",
    name: "Soccer Hunt",
    activationType: "Stadium Experiences",
    description: "Interactive scavenger hunt throughout the stadium with QR codes. Collect all 10 for 10% off your next Home Depot purchase.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide17-rOPvNcCn8k5Qtjz26g2RJ3fSbjgTt8.jpg",
  },
  {
    id: 4,
    sponsor: "Nerf",
    brandCategory: "Toys",
    name: "Fight Night",
    activationType: "Stadium Experiences",
    description: "Team up. Gear up. Have fun. Action-packed NERF battle experience with chances to win Nerf products, USL Spokane tickets, and more.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide19-LBVtCejnZLc6PbEACV42f0NtHfX6kj.jpg",
  },
  {
    id: 5,
    sponsor: "Schweitzer Mountain Resort",
    brandCategory: "Ski Resort",
    name: "Theme Night",
    activationType: "Stadium Experiences",
    description: "Post, tag, win! Dedicated theme night with photo booth, ski resort giveaways, and chances to win free ski lift tickets.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide21-hkKrzilIJWEik5NAgtGvVmTBZg7jvk.jpg",
  },
  {
    id: 6,
    sponsor: "Houston Texas Hot Chicken",
    brandCategory: "Chicken",
    name: "Spirit Nights",
    activationType: "Stadium Experiences",
    description: "Season-wide rolling calendar of Spirit Nights supporting Big Brothers Big Sisters, SYSA, The Arc, and Spokane Humane Society.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide22-6mtqAtofOvFXcA4qj7giCcyWvCxs8U.jpg",
  },
  {
    id: 7,
    sponsor: "Liquid I.V.",
    brandCategory: "Beverage",
    name: "Shot for a Shot",
    activationType: "Stadium Experiences",
    description: "Hydration station activation with Liquid I.V. booth. Vote for Player of the Match and stay refreshed throughout the game.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide24-7s1ATmZIPXd8UOkrpBeXjEtUgpUF1h.jpg",
  },
  // Branded Media
  {
    id: 8,
    sponsor: "Dave's Hot Chicken",
    brandCategory: "Chicken",
    name: "Heat Check",
    activationType: "Branded Media",
    description: "Branded scoreboard segment tracking the heat level of the match. The spicier the game, the bigger the discounts.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide26-nPMr0rj6Rf8uBnrw3rq4BnC1hUYuA0.jpg",
  },
  {
    id: 9,
    sponsor: "VPI & Marlin Windows",
    brandCategory: "Home Improvement",
    name: "Clear View Play of the Game",
    activationType: "Branded Media",
    description: "Clear View of the Play of the Game sponsored by VPI Quality Windows. Fans scan QR to vote for best play of the match.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide28-RJegJF7xuc95Ro7AkiDN7oaB3NjzT7.jpg",
  },
  {
    id: 10,
    sponsor: "Swinerton",
    brandCategory: "Construction",
    name: "Jersey Sponsorship",
    activationType: "Branded Media",
    description: "Primary training kit sponsorship with Swinerton. Both Velocity and Zephyr players wear Swinerton-branded training gear.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide30-yso3iodD9NzWOrLlwPcHowHKoPjhDz.jpg",
  },
  // Tangible Take-homes - placeholders for additional strategies
  {
    id: 11,
    sponsor: "Spokane Humane Society",
    brandCategory: "Non-Profit",
    name: "Trading Cards",
    activationType: "Tangible Take-homes",
    description: "Collectible trading cards featuring players and adoptable pets, promoting both the team and local animal adoption.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide33-t9B6UlwzGLovhHb4dT0eTL5qQliAUW.jpg",
  },
  {
    id: 12,
    sponsor: "Alaska/Hawaiian Airlines",
    brandCategory: "Airlines",
    name: "Mileage Connection",
    activationType: "Tangible Take-homes",
    description: "Fan loyalty program integration where attendance and engagement earns airline miles rewards.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide35-KPXILou9JEtfcSfFknzNfPap8gd1PI.jpg",
  },
  {
    id: 13,
    sponsor: "Lukins & Annis",
    brandCategory: "Legal",
    name: "Laws of the Game",
    activationType: "Tangible Take-homes",
    description: "Educational content series explaining soccer rules, sponsored by local law firm with branded materials.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide37-9zipy3SP1K3g17pxtZaie8NXs2f84P.jpg",
  },
  // Citywide Activations
  {
    id: 14,
    sponsor: "Chick-Fil-A",
    brandCategory: "Chicken",
    name: "The Great Cow Caper",
    activationType: "Citywide Activations",
    description: "City-wide scavenger hunt with hidden golden cows across Spokane. Fans solve riddles and search for prizes.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide40-Q0WwIM7JWjzFGIfbfCyZ1rUARJljQb.jpg",
  },
  {
    id: 15,
    sponsor: "Liquid I.V.",
    brandCategory: "Beverage",
    name: "NETFEST 2026",
    activationType: "Citywide Activations",
    description: "3v3 street soccer tournament at Riverfront Park with hydration zones, pop-up pitches, and community engagement.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide39-z3yRXXLuICnnwiRk6geYznKOUqIgTy.jpg",
  },
  {
    id: 16,
    sponsor: "Community Partners",
    brandCategory: "Non-Profit",
    name: "Spokane Spirit Nights",
    activationType: "Citywide Activations",
    description: "Four nights, four causes, one community. Partnership with Big Brothers Big Sisters, SYSA, The Arc, and Spokane Humane Society.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/spiritnightsbetter-XyKkqzQW48aeJ2OcVPllXlWfCCud2k.png",
  },
  {
    id: 17,
    sponsor: "Chick-Fil-A",
    brandCategory: "Chicken",
    name: "Community Kitchen Mobile Unit",
    activationType: "Citywide Activations",
    description: "We Score. Spokane Wins. For every goal scored, we're one step closer to serving our community. Mobile food truck serves local schools and nonprofits.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/community%20kitchce-WKvOuwhKfMmqohBjEM9ZmdAbw1p4XN.png",
  },
  // Additional Branded Media
  {
    id: 18,
    sponsor: "Swinerton",
    brandCategory: "Construction",
    name: "Hard-Hat Player of the Match",
    activationType: "Branded Media",
    description: "Post-match award ceremony where top performers receive a branded hard hat trophy, celebrating the hardest working player.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/swinerton%20hard%20hat-VdBHzOAuLVBsePiZ0yxXko8ST0bR4T.png",
  },
  {
    id: 19,
    sponsor: "Swinerton",
    brandCategory: "Construction",
    name: "Builders Deck & Street Courts",
    activationType: "Stadium Experiences",
    description: "Built for Spokane. Built by Swinerton. Premium viewing deck and community street soccer courts with Swinerton branding.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Swinerton%20Building-BmMEsc30sckSFtpUl9VSOCRLx6Vwr8.png",
  },
  // Additional In-Game Rewards
  {
    id: 20,
    sponsor: "Houston TX Hot Chicken",
    brandCategory: "Chicken",
    name: "Top Ins for Free Wings",
    activationType: "In-Game Rewards",
    description: "Group Attendance Challenge: Attend with a group, Velocity scores 4+, get selected in lucky rows = free wings and ticket price covered!",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Top%20ins%20for%20free%20wings%20houston-dMMD9ue6S2MhZxHgk2cUMwBHUJmWgS.png",
  },
  {
    id: 21,
    sponsor: "Dave's Hot Chicken",
    brandCategory: "Chicken",
    name: "509 Syndicate Partnership",
    activationType: "Stadium Experiences",
    description: "Fueling the March. Dave's Hot Chicken partners with 509 Syndicate supporter group with food truck presence at ONE Spokane Stadium.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/daves%20syndicate-iphIuL0dl0bPKbTIgEBaS2kC4oOVc7.png",
  },
]

const activationTypes = [
  "In-Game Rewards",
  "Stadium Experiences", 
  "Branded Media",
  "Tangible Take-homes",
  "Citywide Activations"
]

export function FeaturedActivations() {
  const [selectedType, setSelectedType] = useState<string | null>(null)

  const filteredActivations = selectedType 
    ? featuredActivations.filter(a => a.activationType === selectedType)
    : featuredActivations

  // Group activations by type for display
  const groupedActivations = activationTypes.reduce((acc, type) => {
    acc[type] = filteredActivations.filter(a => a.activationType === type)
    return acc
  }, {} as Record<string, typeof featuredActivations>)

  return (
    <section id="featured" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Final Presentation</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-balance" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Featured Activations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            These are the sponsorship activation strategies that made it into our final presentation to USL Spokane.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedType(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedType === null
                ? "bg-foreground text-background"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            All
          </button>
          {activationTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                selectedType === type
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {categoryIcons[type]}
              {type}
            </button>
          ))}
        </div>

        {/* Activations by Type */}
        {selectedType === null ? (
          // Show grouped by type
          <div className="space-y-16">
            {activationTypes.map((type) => {
              const typeActivations = groupedActivations[type]
              if (typeActivations.length === 0) return null
              
              return (
                <div key={type}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-muted">
                      {categoryIcons[type]}
                    </div>
                    <h3 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                      {type}
                    </h3>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {typeActivations.map((activation) => (
                      <Card key={activation.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                        {activation.image ? (
                          <div className="relative aspect-video w-full overflow-hidden">
                            <Image
                              src={activation.image}
                              alt={`${activation.sponsor} - ${activation.name}`}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                              unoptimized
                            />
                          </div>
                        ) : (
                          <div className="aspect-video w-full bg-muted flex items-center justify-center">
                            <span className="text-muted-foreground text-sm">Image Coming Soon</span>
                          </div>
                        )}
                        <CardHeader>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">
                              {activation.brandCategory}
                            </Badge>
                          </div>
                          <CardTitle className="text-xl">{activation.sponsor}</CardTitle>
                          <CardDescription className="text-base font-medium text-foreground/80">
                            {activation.name}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground text-sm">
                            {activation.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          // Show filtered view
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredActivations.map((activation) => (
              <Card key={activation.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                {activation.image ? (
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={activation.image}
                      alt={`${activation.sponsor} - ${activation.name}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className="aspect-video w-full bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">Image Coming Soon</span>
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">
                      {activation.brandCategory}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{activation.sponsor}</CardTitle>
                  <CardDescription className="text-base font-medium text-foreground/80">
                    {activation.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">
                    {activation.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
