import { redirect } from "next/navigation"
import { PERMISSIONS } from "@/lib/constants"
import { ClothingDashboard } from "@/components/clothing/clothing-dashboard"
import { hasPermission } from "@/lib/auth-utils";
import { getSession } from "@/lib/auth";







export default async function ClothingDashboardPage() {


  
  
  console.log("ClothingDashboardPage loaded");
  
  const session = await getSession()

   // Redirect if not logged in
   if (!session) {
    console.log("Redirecting to login... from the page.tsx !session");

    redirect("/login");
  }
  
  const isAllowed = hasPermission(session, PERMISSIONS.REGISTRATION_PHASE_FOUR_CLOTHING);
  if (!isAllowed) {
    redirect("/"); 
  }





  return <ClothingDashboard />
}
