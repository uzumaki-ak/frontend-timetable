"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Users, BookOpen } from "lucide-react"
import { SignUpButton, useUser } from "@clerk/nextjs"
import Link from "next/link"

export function HeroSection() {
  const { isSignedIn } = useUser()

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-20 h-20 bg-chart-1 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-chart-2 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-chart-3 rounded-full opacity-20 animate-pulse delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground mb-8">
            <Calendar className="mr-2 h-4 w-4" />
            AI-Powered Timetable Generation
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6">
            Optimize Your School's{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Schedule</span> with
            Horarium.ai
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform your school's timetable management with intelligent automation. Generate conflict-free schedules,
            manage teachers and classes, and optimize resource allocation in minutes, not hours.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {isSignedIn ? (
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <SignUpButton mode="modal">
                <Button size="lg" className="text-lg px-8 py-6">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </SignUpButton>
            )}
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-chart-1 rounded-lg mx-auto mb-3">
                <Calendar className="h-6 w-6 text-chart-1-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">95%</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-chart-2 rounded-lg mx-auto mb-3">
                <Users className="h-6 w-6 text-chart-2-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">500+</div>
              <div className="text-sm text-muted-foreground">Schools Trust Us</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-chart-3 rounded-lg mx-auto mb-3">
                <BookOpen className="h-6 w-6 text-chart-3-foreground" />
              </div>
              <div className="text-2xl font-bold text-foreground">Zero</div>
              <div className="text-sm text-muted-foreground">Scheduling Conflicts</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
