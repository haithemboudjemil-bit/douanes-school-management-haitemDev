import { redirect, notFound } from "next/navigation"
import { getSession } from "@/lib/auth";
import { hasPermission } from "@/lib/auth-utils";
import { PERMISSIONS } from "@/lib/constants"
import { ClothingMeasurementForm } from "@/components/clothing/clothing-measurements-form"
import { getInternById } from "@/actions/intern-actions"

export default async function ClothingMeasurementDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await getSession()
  // Check if user is authenticated
  if (!session) {
    redirect("/login")
  }


 // Check if user has the required permission
     if (!hasPermission(session, PERMISSIONS.REGISTRATION_PHASE_FOUR_CLOTHING)) {
       redirect("/");
     }
     if (!hasPermission) {
       // Redirect to unauthorized page or show error
       redirect("/unauthorized")
     }

  const internId = Number.parseInt(params.id)

  // Fetch intern data
  const intern = await getInternById(internId)

  if (!intern) {
    notFound()
  }

  return (
    <div className="container mx-auto py-6">
      <h1 className="text-2xl font-bold mb-6">
        قياسات الملابس - {intern.firstname} {intern.lastname}
      </h1>
      <ClothingMeasurementForm intern={intern} />
    </div>
  )
}
