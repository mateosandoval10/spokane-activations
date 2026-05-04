import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, FileText, BarChart3, Users, Trophy } from "lucide-react"

const sourceCategories = [
  {
    title: "Industry Research",
    icon: <BarChart3 className="h-5 w-5" />,
    sources: [
      {
        name: "Forbes",
        description: "Set piece statistics and goal-scoring analysis for activation trigger research",
        url: "https://forbes.com",
      },
      {
        name: "The Analyst",
        description: "Soccer analytics and performance metrics for sponsorship timing insights",
        url: "https://theanalyst.com",
      },
      {
        name: "Soccerment",
        description: "Advanced soccer statistics for in-game reward trigger research",
        url: "https://soccerment.com",
      },
      {
        name: "Stats Perform",
        description: "Player performance data for branded media activation concepts",
        url: "https://statsperform.com",
      },
    ],
  },
  {
    title: "Consumer Insights",
    icon: <Users className="h-5 w-5" />,
    sources: [
      {
        name: "Morning Consult",
        description: "Consumer sentiment and brand perception research for sponsor fit analysis",
        url: "https://morningconsult.com",
      },
      {
        name: "Quartz (QZ)",
        description: "Business and consumer trend analysis for market positioning",
        url: "https://qz.com",
      },
      {
        name: "ResearchGate",
        description: "Academic research on fan engagement and sports marketing",
        url: "https://researchgate.net",
      },
    ],
  },
  {
    title: "Sports Business",
    icon: <Trophy className="h-5 w-5" />,
    sources: [
      {
        name: "Sports Business Journal",
        description: "Industry news and sponsorship deal analysis for benchmarking",
        url: "https://sportsbusinessjournal.com",
      },
      {
        name: "Academia.edu",
        description: "Academic papers on sports sponsorship effectiveness and ROI",
        url: "https://academia.edu",
      },
      {
        name: "MDPI",
        description: "Impact of sport sponsorship research studies",
        url: "https://mdpi.com",
      },
    ],
  },
  {
    title: "Market Data",
    icon: <FileText className="h-5 w-5" />,
    sources: [
      {
        name: "Sports Trading Card Market Trends",
        description: "Market analysis for trading card activation feasibility",
        url: "#",
      },
      {
        name: "USL League Resources",
        description: "League-specific sponsorship data and best practices",
        url: "https://uslsoccer.com",
      },
      {
        name: "Local Market Research",
        description: "Spokane and PNW regional demographic and economic data",
        url: "#",
      },
    ],
  },
]

export function SourcesSection() {
  return (
    <section id="sources" className="py-24 bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Research Foundation</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-balance" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Sources & References
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Our activation strategies are backed by comprehensive research from industry-leading sources.
          </p>
        </div>

        {/* Sources Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {sourceCategories.map((category) => (
            <Card key={category.title}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    {category.icon}
                  </div>
                  <CardTitle>{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {category.sources.map((source) => (
                    <li key={source.name} className="border-b border-border pb-4 last:border-0 last:pb-0">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h4 className="font-medium text-foreground">{source.name}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{source.description}</p>
                        </div>
                        {source.url !== "#" && (
                          <a 
                            href={source.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-accent hover:text-accent/80 transition-colors flex-shrink-0"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 p-6 bg-card rounded-lg border border-border">
          <p className="text-sm text-muted-foreground text-center">
            <strong>Research Disclaimer:</strong> All research and data cited were used for educational purposes as part of the Gonzaga Sport Consulting Group project. 
            Sources were accessed during the Spring 2026 semester and may have been updated since our analysis.
          </p>
        </div>
      </div>
    </section>
  )
}
