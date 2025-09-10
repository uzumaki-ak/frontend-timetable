"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import Link from "next/link"

export function SchoolSelector() {
  return (
    <div className="flex items-center gap-4">
      <Select defaultValue="no-school">
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Select school" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="no-school">No school selected</SelectItem>
        </SelectContent>
      </Select>
      <Button asChild>
        <Link href="/dashboard/school/new">
          <Plus className="mr-2 h-4 w-4" />
          New School
        </Link>
      </Button>
    </div>
  )
}
