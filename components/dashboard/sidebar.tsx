"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet"
import {
  Calendar,
  Home,
  School,
  Users,
  BookOpen,
  Settings,
  BarChart3,
  MessageSquare,
  GraduationCap,
  Clock,
  X,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Schools", href: "/dashboard/schools", icon: School },
  { name: "Classes", href: "/dashboard/classes", icon: Users },
  { name: "Subjects", href: "/dashboard/subjects", icon: BookOpen },
  { name: "Teachers", href: "/dashboard/teachers", icon: GraduationCap },
  { name: "Lessons", href: "/dashboard/lessons", icon: Clock },
  { name: "Timetables", href: "/dashboard/timetables", icon: Calendar },
  { name: "Constraints", href: "/dashboard/constraints", icon: Settings },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "AI Assistant", href: "/dashboard/chat", icon: MessageSquare },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  const SidebarContent = ({ showCloseButton = false }: { showCloseButton?: boolean }) => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-6">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
            <Calendar className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-sidebar-foreground">Horarium.ai</span>
        </Link>
        {showCloseButton && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="lg:hidden"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                  onClick={onClose}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.name}
                </Button>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* Quick Actions */}
      <div className="border-t border-sidebar-border p-4">
        <Button asChild className="w-full">
          <Link href="/dashboard/school/new">
            <School className="mr-2 h-4 w-4" />
            New School
          </Link>
        </Button>
      </div>
    </div>
  )

  // Desktop sidebar - Fixed positioning
  const DesktopSidebar = () => (
    <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50 bg-sidebar border-r border-sidebar-border">
      <SidebarContent />
    </div>
  )

  // Mobile sidebar
  const MobileSidebar = () => (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-64 p-0 bg-sidebar">
        <SidebarContent showCloseButton={true} />
      </SheetContent>
    </Sheet>
  )

  return (
    <>
      <DesktopSidebar />
      <MobileSidebar />
    </>
  )
}