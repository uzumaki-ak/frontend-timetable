"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { SignUpButton, useUser } from "@clerk/nextjs"
import Link from "next/link"

export function CTASection() {
  const { isSignedIn } = useUser()

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-6">
            Ready to Transform Your{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              School's Scheduling?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground text-balance mb-8 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of schools already using Horarium.ai to create perfect timetables. Start your free trial today
            and see the difference AI can make.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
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
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
