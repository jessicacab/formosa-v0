"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  PlusCircle,
  Calendar,
  History,
  Building2,
  Settings,
  LogOut,
  FileText,
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const navItems = [
  {
    title: "My Dashboard",
    url: "/sales",
    icon: LayoutDashboard,
  },
  {
    title: "New Sale",
    url: "/sales/new",
    icon: PlusCircle,
  },
  {
    title: "My Offers",
    url: "/sales/offers",
    icon: FileText,
  },
  {
    title: "Sales Days",
    url: "/sales/sales-days",
    icon: Calendar,
  },
  {
    title: "My Sales History",
    url: "/sales/history",
    icon: History,
  },
  {
    title: "Pharmacies",
    url: "/sales/pharmacies",
    icon: Building2,
  },
]

export function SalesSidebar() {
  const pathname = usePathname()

  // Mock current user - in a real app, this would come from auth context
  const currentUser = {
    name: "Daniel Cohen",
    email: "daniel@formosa.co.il",
    initials: "DC",
  }

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
            <span className="text-sm font-bold">F</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Formosa</span>
            <span className="text-xs text-muted-foreground">Sales Portal</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={
                      item.url === "/sales" 
                        ? pathname === "/sales" 
                        : pathname.startsWith(item.url)
                    }
                  >
                    <Link href={item.url}>
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar className="size-8">
                <AvatarFallback className="bg-muted text-xs">
                  {currentUser.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-sm font-medium truncate">{currentUser.name}</span>
                <span className="text-xs text-muted-foreground truncate">{currentUser.email}</span>
              </div>
            </div>
          </SidebarMenuItem>
          <SidebarSeparator />
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/sales/settings">
                <Settings className="size-4" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/login">
                <LogOut className="size-4" />
                <span>Log Out</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
