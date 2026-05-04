"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp, FileText, ExternalLink } from "lucide-react"
import Image from "next/image"

const teamMembers = [
  { name: "Mateo", role: "Consultant" },
  { name: "Emily", role: "Consultant" },
  { name: "Brady", role: "Consultant" },
  { name: "Nicole", role: "Consultant" },
]

interface WorkItem {
  title: string
  type: "document" | "image" | "data"
  preview?: string
  description?: string
}

interface WeekData {
  week: number
  title: string
  mateoWork: WorkItem[]
}

const mateoWeeklyWork: WeekData[] = [
  {
    week: 1,
    title: "Project Kickoff & Scope Definition",
    mateoWork: [
      {
        title: "Project Scope Document",
        type: "document",
        description: "Defined sponsorship activation strategies scope for Velocity FC and Zephyr FC",
      },
    ],
  },
  {
    week: 2,
    title: "Sponsor Research & Market Analysis",
    mateoWork: [
      {
        title: "Week 2 Sponsor Research",
        type: "document",
        description: "Comprehensive analysis of potential sponsors across categories",
      },
    ],
  },
  {
    week: 3,
    title: "Activation Strategy Development",
    mateoWork: [
      {
        title: "GSCG Work Document",
        type: "document",
        description: "Initial activation concepts across all 5 categories",
      },
    ],
  },
  {
    week: 4,
    title: "Concept Refinement & Validation",
    mateoWork: [
      {
        title: "Week 4 Refinement",
        type: "document",
        description: "Refined activations based on USL Spokane feedback",
      },
    ],
  },
  {
    week: 5,
    title: "Data Analysis & Playbook Creation",
    mateoWork: [
      {
        title: "Activation & Outreach Playbook",
        type: "document",
        description: "Comprehensive playbook with activation strategies and outreach templates",
      },
      {
        title: "USL1 Instagram Benchmark Data",
        type: "data",
        description: "Comparative social media analysis across all USL1 teams",
      },
      {
        title: "Event Attendance Analysis",
        type: "data",
        description: "Theme night impact: sponsor-linked nights average +5.5% lift",
      },
    ],
  },
  {
    week: 6,
    title: "Partnership Concept Documents",
    mateoWork: [
      {
        title: "Chick-fil-A Partnership Concept",
        type: "document",
        description: "Set Piece = 8 Piece + Youth Club Family Night",
      },
      {
        title: "Dave's Hot Chicken Partnership Concept",
        type: "document",
        description: "Heat Check + 509 Syndicate content integration",
      },
      {
        title: "Houston TX Hot Chicken Partnership Concept",
        type: "document",
        description: "Spokane Spirit Nights with 20% giveback model",
      },
      {
        title: "Swinerton Partnership Concept",
        type: "document",
        description: "Build the Future platform + Training Kit sponsorship",
      },
    ],
  },
  {
    week: 7,
    title: "Sponsor Pitch Decks",
    mateoWork: [
      {
        title: "USL Spokane x Chick-fil-A Deck",
        type: "document",
        description: "Family-first soccer platform pitch deck",
      },
      {
        title: "USL Spokane x Dave's Hot Chicken Deck",
        type: "document",
        description: "Heat Check activation pitch deck",
      },
      {
        title: "USL Spokane x Houston TX Deck",
        type: "document",
        description: "Spirit Nights community calendar pitch deck",
      },
      {
        title: "USL Spokane x Swinerton Deck",
        type: "document",
        description: "Build the Future construction partnership deck",
      },
    ],
  },
  {
    week: 8,
    title: "Final Presentation & Delivery",
    mateoWork: [
      {
        title: "Final Presentation",
        type: "document",
        description: "Comprehensive presentation of all activation strategies",
      },
      {
        title: "Presentation Script",
        type: "document",
        description: "Detailed talking points for each section",
      },
      {
        title: "Deliverable Website",
        type: "document",
        description: "This interactive website showcasing all work",
      },
    ],
  },
]

// AI-generated visuals for Mateo's section
const mateoVisuals = [
  {
    week: "Chick-fil-A Concepts",
    images: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/set%20piece%20better-XBegqJI2PfzaCF4GQmO6n6RJIm3bp1.png",
        title: "Set Piece = 8 Piece",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/community%20kitchce-WKvOuwhKfMmqohBjEM9ZmdAbw1p4XN.png",
        title: "Community Kitchen",
      },
    ],
  },
  {
    week: "Dave's Hot Chicken Concepts",
    images: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/heat%20check-HOuFXpZ0yjDAE1olAk2RRfchKgZREk.png",
        title: "Heat Check",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/daves%20syndicate-iphIuL0dl0bPKbTIgEBaS2kC4oOVc7.png",
        title: "509 Syndicate Partnership",
      },
    ],
  },
  {
    week: "Houston TX Hot Chicken Concepts",
    images: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/houstonbetter-jSGpVSgbEPokeQuH4wVgjv2Su0XgCh.png",
        title: "Spirit Nights Calendar",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Top%20ins%20for%20free%20wings%20houston-dMMD9ue6S2MhZxHgk2cUMwBHUJmWgS.png",
        title: "Top Ins for Free Wings",
      },
    ],
  },
  {
    week: "Swinerton Concepts",
    images: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/training%20kits-T6lxs1PZRHK0SvSCw3f8I6FbyZQTuF.png",
        title: "Jersey Sponsorship",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/swinerton%20hard%20hat-VdBHzOAuLVBsePiZ0yxXko8ST0bR4T.png",
        title: "Hard-Hat Player of the Match",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Swinerton%20Building-BmMEsc30sckSFtpUl9VSOCRLx6Vwr8.png",
        title: "Builders Deck",
      },
    ],
  },
  {
    week: "Citywide Activations",
    images: [
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide40-Q0WwIM7JWjzFGIfbfCyZ1rUARJljQb.jpg",
        title: "The Great Cow Caper",
      },
      {
        src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Slide39-z3yRXXLuICnnwiRk6geYznKOUqIgTy.jpg",
        title: "NETFEST 2026",
      },
    ],
  },
]

function WeekCard({ week }: { week: WeekData }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader 
        className="cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
              {week.week}
            </div>
            <div>
              <CardTitle className="text-lg">{week.title}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {week.mateoWork.length} deliverable{week.mateoWork.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
          {expanded ? (
            <ChevronUp className="h-5 w-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
      </CardHeader>
      {expanded && (
        <CardContent className="pt-0">
          <div className="grid gap-3">
            {week.mateoWork.map((item, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border/30"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary shrink-0">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.title}</p>
                  {item.description && (
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  )}
                </div>
                <Badge variant="outline" className="text-xs shrink-0">
                  {item.type}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  )
}

function MateoWorkSection() {
  return (
    <div className="space-y-8">
      {/* Weekly Timeline */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold mb-4">Weekly Deliverables</h3>
        {mateoWeeklyWork.map((week) => (
          <WeekCard key={week.week} week={week} />
        ))}
      </div>

      {/* Visual Work Gallery */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-6">AI-Generated Visuals</h3>
        <div className="space-y-8">
          {mateoVisuals.map((category, idx) => (
            <div key={idx}>
              <h4 className="text-lg font-medium mb-4 text-muted-foreground">{category.week}</h4>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {category.images.map((img, imgIdx) => (
                  <div key={imgIdx} className="group relative overflow-hidden rounded-lg border border-border/50">
                    <div className="relative h-48">
                      <Image
                        src={img.src}
                        alt={img.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <p className="text-white text-sm font-medium">{img.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ComingSoonSection({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center text-3xl font-bold text-muted-foreground mb-4">
        {name[0]}
      </div>
      <h3 className="text-xl font-semibold mb-2">{name}&apos;s Work</h3>
      <p className="text-muted-foreground">Coming soon</p>
    </div>
  )
}

export function WeeklyWorkSection() {
  return (
    <section id="weekly-work" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Project Documentation</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            8 Weeks of Work
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A detailed breakdown of our consulting engagement, from initial research to final delivery.
            Select a team member to see their contributions.
          </p>
        </div>

        {/* Team Member Tabs */}
        <Tabs defaultValue="Mateo" className="w-full max-w-5xl mx-auto">
          <TabsList className="flex flex-wrap justify-center gap-2 bg-transparent h-auto mb-8">
            {teamMembers.map((member) => (
              <TabsTrigger 
                key={member.name}
                value={member.name}
                className="data-[state=active]:bg-foreground data-[state=active]:text-background rounded-full px-6 py-2"
              >
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                    {member.name[0]}
                  </div>
                  {member.name}
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="Mateo">
            <MateoWorkSection />
          </TabsContent>

          <TabsContent value="Emily">
            <ComingSoonSection name="Emily" />
          </TabsContent>

          <TabsContent value="Brady">
            <ComingSoonSection name="Brady" />
          </TabsContent>

          <TabsContent value="Nicole">
            <ComingSoonSection name="Nicole" />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
