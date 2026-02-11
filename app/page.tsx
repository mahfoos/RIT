"use client"

import AdminDashboard from "@/components/dashboards/admin-dashboard"
import { SAMPLE_USERS } from "@/lib/sample-data"

export default function Page() {
  return <AdminDashboard currentUser={SAMPLE_USERS.admin} onLogout={() => {}} />
}
