"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  LayoutDashboard,
  Boxes,
  Truck,
  Calendar,
  Settings,
  FileText,
  Building2,
  UserCog,
  ChevronDown,
  Package,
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const warehouseSubItems = [
  {
    title: "Overview",
    url: "/admin/warehouse",
    icon: LayoutDashboard,
  },
  {
    title: "Batches",
    url: "/admin/warehouse/batches",
    icon: Boxes,
  },
  {
    title: "Products",
    url: "/admin/warehouse/products",
    icon: Package,
  },
  {
    title: "Distributors",
    url: "/admin/warehouse/distributors",
    icon: Truck,
  },
  {
    title: "Sales Calendar",
    url: "/admin/warehouse/sales-days",
    icon: Calendar,
  },
  {
    title: "Sales Reports",
    url: "/admin/warehouse/sales-reports",
    icon: FileText,
  },
  {
    title: "Pharmacies",
    url: "/admin/warehouse/pharmacies",
    icon: Building2,
  },
  {
    title: "Sales Users",
    url: "/admin/warehouse/sales-users",
    icon: UserCog,
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [warehouseOpen, setWarehouseOpen] = useState(true)

  const isWarehouseActive = pathname.startsWith("/admin/warehouse") || pathname === "/admin"

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-3">
          <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
            <span className="text-sm font-bold">F</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Formosa</span>
            <span className="text-xs text-muted-foreground">Admin Panel</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible
                open={warehouseOpen}
                onOpenChange={setWarehouseOpen}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton isActive={isWarehouseActive}>
                      <Boxes className="size-4" />
                      <span>Warehouse</span>
                      <ChevronDown className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {warehouseSubItems.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={
                              item.url === "/admin/warehouse"
                                ? pathname === "/admin/warehouse" || pathname === "/admin"
                                : pathname.startsWith(item.url)
                            }
                          >
                            <Link href={item.url}>
                              <item.icon className="size-4" />
                              <span>{item.title}</span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === "/admin/settings"}>
              <Link href="/admin/settings">
                <Settings className="size-4" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
