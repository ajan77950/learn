import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#070B14]">
      <DashboardSidebar />
      <div className="lg:pl-[280px] transition-all duration-300">
        <DashboardHeader />
        <main>{children}</main>
      </div>
    </div>
  )
}
