import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { SchoolConfigurationWizard } from "@/components/school/school-configuration-wizard"

export default async function NewSchoolPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/")
  }

  return (
    <div className="min-h-screen bg-background mb-11">
      <SchoolConfigurationWizard />
    </div>
  )
}
