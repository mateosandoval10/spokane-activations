"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Gift, Trophy, Tv, ShoppingBag, Building2, Star, Plus } from "lucide-react"
import Image from "next/image"

interface Activation {
  id: number
  sponsor: string
  brandCategory: string
  name: string
  description: string
  featured: boolean
  image?: string
}

interface PlaceholderActivation {
  id: string
  placeholder: true
}

interface CategoryData {
  icon: React.ReactNode
  description: string
  activations: (Activation | PlaceholderActivation)[]
}

const allActivations: Record<string, CategoryData> = {
  "In-Game Rewards": {
    icon: <Gift className="h-5 w-5" />,
    description: "Promotions triggered by in-game events that reward fans with coupons, discounts, or free items.",
    activations: [
      {
        id: 1,
        sponsor: "Chick-Fil-A",
        brandCategory: "Chicken",
        name: "Set Piece = 8 Piece",
        description: "When Velocity or Zephyr scores from a set piece, fans receive a free 8-piece nugget coupon.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/set%20piece%20better-XBegqJI2PfzaCF4GQmO6n6RJIm3bp1.png",
      },
      {
        id: 2,
        sponsor: "Thomas Hammer",
        brandCategory: "Coffee",
        name: "Coffee Coupon",
        description: "Goal-triggered coffee promotions where fans receive discount coupons for Thomas Hammer coffee.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide14-TaplwLP7ISBs62DDZpvYUT95Os9ghv.jpg",
      },
      {
        id: 6,
        sponsor: "Houston TX Hot Chicken",
        brandCategory: "Chicken",
        name: "Top Ins for Free Wings",
        description: "Group Attendance Challenge: Attend with a group, Velocity scores 4+, get selected in lucky rows = free wings!",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Top%20ins%20for%20free%20wings%20houston-dMMD9ue6S2MhZxHgk2cUMwBHUJmWgS.png",
      },
      { id: "placeholder-igr-1", placeholder: true },
      { id: "placeholder-igr-2", placeholder: true },
    ],
  },
  "Stadium Experiences": {
    icon: <Trophy className="h-5 w-5" />,
    description: "Interactive activations and themed experiences that enhance the matchday atmosphere.",
    activations: [
      {
        id: 7,
        sponsor: "Home Depot & Ziggy's",
        brandCategory: "Home Improvement",
        name: "Soccer Hunt",
        description: "Interactive scavenger hunt throughout the stadium with home improvement themed prizes.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide17-rOPvNcCn8k5Qtjz26g2RJ3fSbjgTt8.jpg",
      },
      {
        id: 8,
        sponsor: "Nerf",
        brandCategory: "Toys",
        name: "Fight Night",
        description: "Pre-game and halftime Nerf battle zones for kids and families.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide19-LBVtCejnZLc6PbEACV42f0NtHfX6kj.jpg",
      },
      {
        id: 9,
        sponsor: "Schweitzer Mountain Resort",
        brandCategory: "Ski Resort",
        name: "Theme Night",
        description: "Dedicated theme night featuring ski resort giveaways and snow-themed activities.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide21-hkKrzilIJWEik5NAgtGvVmTBZg7jvk.jpg",
      },
      {
        id: 10,
        sponsor: "Liquid I.V.",
        brandCategory: "Beverage",
        name: "Shot for a Shot",
        description: "Interactive hydration zone where fans can take shots on goal to win prizes.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide24-7s1ATmZIPXd8UOkrpBeXjEtUgpUF1h.jpg",
      },
      {
        id: 11,
        sponsor: "Houston TX Hot Chicken",
        brandCategory: "Chicken",
        name: "Spirit Nights",
        description: "Four nights, four causes, one community. 20% giveback to local organizations.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide22-6mtqAtofOvFXcA4qj7giCcyWvCxs8U.jpg",
      },
      {
        id: 35,
        sponsor: "Swinerton",
        brandCategory: "Construction",
        name: "Builders Deck & Street Courts",
        description: "Built for Spokane. Built by Swinerton. Premium viewing deck and community street soccer courts.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Swinerton%20Building-BmMEsc30sckSFtpUl9VSOCRLx6Vwr8.png",
      },
      {
        id: 36,
        sponsor: "Dave's Hot Chicken",
        brandCategory: "Chicken",
        name: "509 Syndicate Partnership",
        description: "Fueling the March. Dave's partners with 509 Syndicate supporter group with food truck presence.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/daves%20syndicate-iphIuL0dl0bPKbTIgEBaS2kC4oOVc7.png",
      },
      { id: "placeholder-se-1", placeholder: true },
    ],
  },
  "Branded Media": {
    icon: <Tv className="h-5 w-5" />,
    description: "Sponsored content segments, digital activations, and broadcast integrations.",
    activations: [
      {
        id: 15,
        sponsor: "Dave's Hot Chicken",
        brandCategory: "Chicken",
        name: "Heat Check",
        description: "Branded segment tracking yellow/red cards with a spice-level thermometer graphic.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/heat%20check-HOuFXpZ0yjDAE1olAk2RRfchKgZREk.png",
      },
      {
        id: 16,
        sponsor: "VPI & Marlin Windows",
        brandCategory: "Home Improvement",
        name: "Clear View Player of the Game",
        description: "Post-match player spotlight segment sponsored by local window companies.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide28-RJegJF7xuc95Ro7AkiDN7oaB3NjzT7.jpg",
      },
      {
        id: 17,
        sponsor: "Swinerton",
        brandCategory: "Construction",
        name: "Jersey Sponsorship",
        description: "Primary jersey sponsorship opportunity with the construction company.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/training%20kits-T6lxs1PZRHK0SvSCw3f8I6FbyZQTuF.png",
      },
      {
        id: 37,
        sponsor: "Swinerton",
        brandCategory: "Construction",
        name: "Hard-Hat Player of the Match",
        description: "Post-match award where top performers receive a branded hard hat trophy.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/swinerton%20hard%20hat-VdBHzOAuLVBsePiZ0yxXko8ST0bR4T.png",
      },
      { id: "placeholder-bm-1", placeholder: true },
      { id: "placeholder-bm-2", placeholder: true },
    ],
  },
  "Tangible Take-homes": {
    icon: <ShoppingBag className="h-5 w-5" />,
    description: "Physical items and collectibles that fans can take home as memorable keepsakes.",
    activations: [
      {
        id: 22,
        sponsor: "Spokane Humane Society",
        brandCategory: "Non-Profit",
        name: "Trading Cards",
        description: "Collectible trading cards featuring players and adoptable pets.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide33-t9B6UlwzGLovhHb4dT0eTL5qQliAUW.jpg",
      },
      {
        id: 23,
        sponsor: "Alaska/Hawaiian Airlines",
        brandCategory: "Airlines",
        name: "Mileage Connection",
        description: "Fan loyalty program integration where attendance earns airline miles.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide35-KPXILou9JEtfcSfFknzNfPap8gd1PI.jpg",
      },
      {
        id: 24,
        sponsor: "Lukins & Annis",
        brandCategory: "Legal",
        name: "Laws of the Game",
        description: "Educational content series explaining soccer rules with branded materials.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide37-9zipy3SP1K3g17pxtZaie8NXs2f84P.jpg",
      },
      { id: "placeholder-tt-1", placeholder: true },
      { id: "placeholder-tt-2", placeholder: true },
    ],
  },
  "Citywide Activations": {
    icon: <Building2 className="h-5 w-5" />,
    description: "Community-wide promotions and partnerships that extend beyond the stadium.",
    activations: [
      {
        id: 29,
        sponsor: "Chick-Fil-A",
        brandCategory: "Chicken",
        name: "The Great Cow Caper",
        description: "City-wide scavenger hunt with hidden golden cows across Spokane.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide40-Q0WwIM7JWjzFGIfbfCyZ1rUARJljQb.jpg",
      },
      {
        id: 30,
        sponsor: "Liquid I.V.",
        brandCategory: "Beverage",
        name: "NETFEST 2026",
        description: "3v3 street soccer tournament at Riverfront Park with hydration zones.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide39-z3yRXXLuICnnwiRk6geYznKOUqIgTy.jpg",
      },
      {
        id: 31,
        sponsor: "Community Partners",
        brandCategory: "Non-Profit",
        name: "Spokane Spirit Nights",
        description: "Four nights, four causes, one community. Partnership with local non-profits.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/spiritnightsbetter-XyKkqzQW48aeJ2OcVPllXlWfCCud2k.png",
      },
      {
        id: 38,
        sponsor: "Chick-Fil-A",
        brandCategory: "Chicken",
        name: "Community Kitchen Mobile Unit",
        description: "We Score. Spokane Wins. Mobile food truck serves local schools and nonprofits based on team goals.",
        featured: true,
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/community%20kitchce-WKvOuwhKfMmqohBjEM9ZmdAbw1p4XN.png",
      },
      { id: "placeholder-ca-1", placeholder: true },
    ],
  },
}

function isPlaceholder(activation: Activation | PlaceholderActivation): activation is PlaceholderActivation {
  return 'placeholder' in activation && activation.placeholder === true
}

export function AllActivations() {
  return (
    <section id="activations" className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Complete Collection</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-balance" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            All Activation Strategies
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Browse our complete collection of sponsorship activation strategies organized by the 5 activation types.
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="In-Game Rewards" className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto mb-8">
            {Object.entries(allActivations).map(([category, data]) => (
              <TabsTrigger 
                key={category} 
                value={category}
                className="data-[state=active]:bg-foreground data-[state=active]:text-background rounded-full px-4 py-2 flex items-center gap-2"
              >
                {data.icon}
                <span className="hidden sm:inline">{category}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(allActivations).map(([category, data]) => (
            <TabsContent key={category} value={category} className="mt-0">
              <div className="mb-8 text-center">
                <p className="text-muted-foreground">{data.description}</p>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.activations.map((activation) => {
                  if (isPlaceholder(activation)) {
                    return (
                      <Card 
                        key={activation.id} 
                        className="border-dashed border-2 bg-muted/30"
                      >
                        <CardHeader>
                          <div className="flex items-center justify-center h-full min-h-[120px]">
                            <div className="text-center text-muted-foreground">
                              <Plus className="h-8 w-8 mx-auto mb-2 opacity-50" />
                              <p className="text-sm">Additional Strategy</p>
                              <p className="text-xs">Coming Soon</p>
                            </div>
                          </div>
                        </CardHeader>
                      </Card>
                    )
                  }

                  return (
                    <Card 
                      key={activation.id} 
                      className="group hover:shadow-lg transition-shadow overflow-hidden"
                    >
                      {activation.image && (
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={activation.image}
                            alt={activation.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <Badge variant="secondary">
                            {activation.brandCategory}
                          </Badge>
                          {activation.featured && (
                            <Badge className="bg-accent text-accent-foreground flex items-center gap-1">
                              <Star className="h-3 w-3" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg">{activation.sponsor}</CardTitle>
                        <CardDescription className="text-base font-medium text-foreground/80">
                          {activation.name}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-muted-foreground text-sm">
                          {activation.description}
                        </p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
