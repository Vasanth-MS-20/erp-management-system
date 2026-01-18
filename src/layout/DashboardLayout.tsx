
import { type ReactNode } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import { Home, Users, Settings, Container, Users as UsersIcon, UserPen, BadgeDollarSign, ShoppingCart, NotepadTextDashed, type LucideIcon } from "lucide-react"
import { ThemeToggle } from "@/components/common/ThemeToggle"
import LogoutButton from "@/auth/LogoutButton"
import { NavLink } from "react-router-dom"
import { UserButton } from "@clerk/clerk-react"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"

type Props = {
  children: ReactNode
}

export default function DashboardLayout({ children }: Props) {

  const role = useSelector((state: RootState)=> state.auth?.user?.role)

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        {/* ===== Sidebar Header ===== */}
        <SidebarHeader className="h-16 border-b px-4 flex items-center">
          <span className="font-semibold text-lg">ERP</span>
        </SidebarHeader>

        {/* ===== Sidebar Content ===== */}
        <SidebarContent>
          <SidebarMenu>
            <SidebarItem icon={Home} label="Index" to="/dashboard" />
            <SidebarItem icon={Users} label="Products" to="/products" />
            {(role === 'admin' || role === 'sales') && <SidebarItem icon={UsersIcon} label="Customers" to="/customers" />}
            {(role === 'admin' || role === 'purchase') && <SidebarItem icon={Container} label="Suppliers" to="/suppliers" />}
            {(role === 'admin' || role === 'sales') && <SidebarItem icon={BadgeDollarSign} label="Sales Orders" to="/sales-orders" />}
            {(role === 'admin' || role === 'purchase') && <SidebarItem icon={ShoppingCart} label="Purchase Orders" to="/purchase-orders" />}
            {(role === 'admin' || role === 'purchase' || role === 'inventory') && <SidebarItem icon={Settings} label="GRNS" to="/grns" />}
            {(role === 'admin' || role === 'sales') && <SidebarItem icon={NotepadTextDashed} label="Invoices" to="/invoices" />}
            {(role === 'admin') && <SidebarItem icon={UserPen} label="Users" to="/users" />}
          </SidebarMenu>
        </SidebarContent>

        {/* ===== Sidebar Footer ===== */}
        <SidebarFooter className="border-t p-3">
          <LogoutButton />
        </SidebarFooter>
      </Sidebar>

      {/* ===== Main Content Area ===== */}
      <SidebarInset>
        {/* ===== Header ===== */}
        <header className="flex h-16 items-center gap-5 border-b px-4">
          <SidebarTrigger />
          <h1 className="text-lg font-semibold me-auto">Dashboard</h1>
          <ThemeToggle />
          <UserButton />
        </header>

        {/* ===== Page Content ===== */}
        <main className="p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

/* ===== Sidebar Item ===== */
type SidebarItemProps = {
  icon: LucideIcon
  label: string
  to: string
}

export function SidebarItem({
  icon: Icon,
  label,
  to,
}: SidebarItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild>
        <NavLink
          to={to}
          className={({ isActive }) =>
            `flex items-center gap-2 ${
              isActive ? "bg-muted font-medium" : ""
            }`
          }
        >
          <Icon className="h-4 w-4" />
          <span>{label}</span>
        </NavLink>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}
