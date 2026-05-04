import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Users } from "lucide-react"

const teamMembers = [
  {
    name: "Nate Galit",
    role: "Project Manager",
    email: "ngalit@zagmail.gonzaga.edu",
  },
  {
    name: "Emily Staley",
    role: "Consultant",
  },
  {
    name: "Mateo Sandoval",
    role: "Consultant",
  },
  {
    name: "Nicole Pumpalov",
    role: "Consultant",
  },
  {
    name: "Brady Hippler",
    role: "Consultant",
  },
]

const clientContacts = [
  {
    name: "Tim Loucks",
    email: "TimL@uslspokane.com",
    organization: "USL Spokane",
  },
  {
    name: "Jack Krauel",
    email: "Jack@uslspokane.com",
    organization: "USL Spokane",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">The People</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-balance" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Our Team
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Meet the Gonzaga Sport Consulting Group team behind this project.
          </p>
        </div>

        {/* GSCG Team */}
        <div className="mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Users className="h-5 w-5 text-accent" />
            <h3 className="text-xl font-semibold">GSCG Team</h3>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-2xl font-bold text-muted-foreground">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h4 className="font-semibold">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                  {member.email && (
                    <a 
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-1 text-xs text-accent hover:underline mt-2"
                    >
                      <Mail className="h-3 w-3" />
                      Contact
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Client Contacts */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-8">
            <Users className="h-5 w-5 text-accent" />
            <h3 className="text-xl font-semibold">Client Contacts</h3>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto">
            {clientContacts.map((contact) => (
              <Card key={contact.name} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-foreground/10 flex items-center justify-center">
                    <span className="text-2xl font-bold text-foreground/60">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h4 className="font-semibold">{contact.name}</h4>
                  <p className="text-sm text-muted-foreground">{contact.organization}</p>
                  <a 
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1 text-xs text-accent hover:underline mt-2"
                  >
                    <Mail className="h-3 w-3" />
                    {contact.email}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-16 p-6 bg-muted/50 rounded-lg border border-border">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            <strong>Disclaimer:</strong> The Gonzaga Sport Consulting Group (GSCG) is a student run club. All work products of the GSCG are for educational purposes only. 
            Members of the GSCG are not acting as employees of the university and are not working in an official capacity on behalf of Gonzaga University. 
            Gonzaga University is not responsible or liable for any warranties or representations made orally or in writing by any member of the GSCG. 
            Furthermore, the GSCG itself makes no oral or written warranties or representations regarding any work product and is not liable for any issues that arise from their work.
          </p>
        </div>
      </div>
    </section>
  )
}
