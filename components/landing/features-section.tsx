import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Clock, Brain, Settings, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Generation",
    description:
      "Advanced algorithms automatically create optimal timetables while respecting all constraints and preferences.",
    color: "bg-chart-1",
  },
  {
    icon: Users,
    title: "Teacher Management",
    description: "Manage teacher availability, working hours, and preferences with intuitive scheduling tools.",
    color: "bg-chart-2",
  },
  {
    icon: BookOpen,
    title: "Subject & Class Organization",
    description:
      "Organize subjects, classes, and divisions with flexible configuration options for any school structure.",
    color: "bg-chart-3",
  },
  {
    icon: Clock,
    title: "Conflict Resolution",
    description: "Automatically detect and resolve scheduling conflicts before they become problems.",
    color: "bg-chart-4",
  },
  {
    icon: Settings,
    title: "Customizable Constraints",
    description: "Set custom rules and constraints that match your school's unique requirements and policies.",
    color: "bg-chart-1",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Get detailed insights into resource utilization, teacher workload, and schedule optimization.",
    color: "bg-chart-2",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
            Everything You Need for{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Perfect Scheduling
            </span>
          </h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
            Comprehensive tools designed specifically for educational institutions to streamline timetable management
            and optimize resource allocation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6 text-background" />
                </div>
                <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">Simple 7-Step Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {["School Configuration", "Add Classes & Subjects", "Manage Teachers", "Generate Timetable"].map(
              (step, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold">
                    {index + 1}
                  </div>
                  <h4 className="font-semibold mb-2">{step}</h4>
                  <p className="text-sm text-muted-foreground">
                    {index === 0 && "Set up your school's basic information and time periods"}
                    {index === 1 && "Configure classes, divisions, and subjects for your curriculum"}
                    {index === 2 && "Add teachers with their availability and preferences"}
                    {index === 3 && "Let AI generate the perfect timetable automatically"}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
