"use client"

import Link from "next/link"
import { Plus, Package, Boxes, Calendar, Users, TrendingDown, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/admin/page-header"
import { StatCard } from "@/components/admin/stat-card"
import { StatusBadge } from "@/components/admin/status-badge"
import { 
  batches, 
  salesDays, 
  salesUsers,
  saleRecords,
  getLowStockBatches, 
  getUpcomingSalesDays,
  getAdminDashboardStats,
  formatCurrency,
} from "@/lib/mock-data"

export default function WarehouseDashboardPage() {
  const stats = getAdminDashboardStats()
  const lowStockBatches = getLowStockBatches()
  const upcomingSalesDays = getUpcomingSalesDays()
  
  // Get active batches
  const activeBatches = batches.filter(b => b.status === "Active" || b.status === "Scheduled")
  
  // Get today's sales
  const todaySales = saleRecords.filter(sr => sr.salesDate === "2026-05-13")

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Warehouse Overview"
        description="Overview of inventory, batches, sales, and upcoming events."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Warehouse" },
        ]}
        actions={
          <div className="flex gap-2">
            <Link href="/admin/warehouse/batches/new">
              <Button>
                <Plus className="mr-1 size-4" />
                Open New Batch
              </Button>
            </Link>
            <Link href="/admin/warehouse/sales-days">
              <Button variant="outline">
                <Calendar className="mr-1 size-4" />
                Manage Sales Calendar
              </Button>
            </Link>
            <Link href="/admin/sales-reports">
              <Button variant="outline">
                View Sales Reports
              </Button>
            </Link>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Active Batches"
          value={stats.activeBatches.toString()}
          icon={Boxes}
        />
        <StatCard
          title="Units Available"
          value={stats.totalUnitsAvailable.toLocaleString()}
          icon={Package}
        />
        <StatCard
          title="Monthly Sales"
          value={formatCurrency(stats.totalMonthlySales)}
          icon={DollarSign}
        />
        <StatCard
          title="Active Sales Users"
          value={stats.activeSalesUsers.toString()}
          icon={Users}
        />
        <StatCard
          title="Low Stock Batches"
          value={stats.lowStockBatches.toString()}
          icon={TrendingDown}
          className={stats.lowStockBatches > 0 ? "border-amber-500/30" : ""}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Active Batches Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Active Batches</CardTitle>
              <CardDescription>Currently available batches for sale.</CardDescription>
            </div>
            <Link href="/admin/warehouse/batches">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Available</TableHead>
                  <TableHead className="text-right">YARPA</TableHead>
                  <TableHead>Distributor</TableHead>
                  <TableHead>Sales Dates</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeBatches.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No active batches.
                    </TableCell>
                  </TableRow>
                ) : (
                  activeBatches.slice(0, 5).map((batch) => (
                    <TableRow key={batch.id}>
                      <TableCell className="font-mono text-xs">{batch.batchNumber}</TableCell>
                      <TableCell className="max-w-[100px] truncate">{batch.productName}</TableCell>
                      <TableCell className={`text-right ${batch.unitsAvailable <= 100 ? "text-amber-400" : ""}`}>
                        {batch.unitsAvailable}
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(batch.yarpaPrice)}</TableCell>
                      <TableCell className="max-w-[100px] truncate">{batch.distributorName}</TableCell>
                      <TableCell className="text-xs">
                        {batch.salesStartDate}
                        {batch.salesEndDate !== batch.salesStartDate && ` - ${batch.salesEndDate}`}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={batch.status} />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Sales Today Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Sales Today</CardTitle>
              <CardDescription>Recorded sales for today.</CardDescription>
            </div>
            <Link href="/admin/sales-reports">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Pharmacy</TableHead>
                  <TableHead>Sales User</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todaySales.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No sales recorded today.
                    </TableCell>
                  </TableRow>
                ) : (
                  todaySales.map((sale) => (
                    <TableRow key={sale.id}>
                      <TableCell className="whitespace-nowrap">
                        {new Date(sale.createdAt).toLocaleTimeString("en-IL", { 
                          hour: "2-digit", 
                          minute: "2-digit" 
                        })}
                      </TableCell>
                      <TableCell className="max-w-[100px] truncate">{sale.productName}</TableCell>
                      <TableCell className="max-w-[100px] truncate">{sale.pharmacyName}</TableCell>
                      <TableCell>{sale.salesUserName}</TableCell>
                      <TableCell className="text-right">{sale.quantitySold}</TableCell>
                      <TableCell className="text-right font-medium">{formatCurrency(sale.total)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Sales Days */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Upcoming Sales Days</CardTitle>
            <CardDescription>Scheduled sales days in the coming weeks.</CardDescription>
          </div>
          <Link href="/admin/warehouse/sales-days">
            <Button variant="outline" size="sm">Manage Calendar</Button>
          </Link>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Related Batches</TableHead>
                <TableHead>Total Units</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {upcomingSalesDays.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No upcoming sales days scheduled.
                  </TableCell>
                </TableRow>
              ) : (
                upcomingSalesDays.slice(0, 5).map((sd) => {
                  const sdBatches = sd.batchIds.map(id => batches.find(b => b.id === id)).filter(Boolean)
                  const totalUnits = sdBatches.reduce((sum, b) => sum + (b?.unitsAvailable || 0), 0)
                  
                  return (
                    <TableRow key={sd.id}>
                      <TableCell className="font-medium">{sd.date}</TableCell>
                      <TableCell>{sd.startTime} - {sd.endTime}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap">
                          {sdBatches.slice(0, 2).map((batch) => batch && (
                            <span key={batch.id} className="text-xs bg-muted px-2 py-0.5 rounded">
                              {batch.productName}
                            </span>
                          ))}
                          {sdBatches.length > 2 && (
                            <span className="text-xs text-muted-foreground">+{sdBatches.length - 2} more</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{totalUnits} units</TableCell>
                      <TableCell>
                        <StatusBadge status={sd.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin/warehouse/sales-days`}>View</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Low Stock Alert */}
      {lowStockBatches.length > 0 && (
        <Card className="border-amber-500/30 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-400">
              <TrendingDown className="size-5" />
              Low Stock Alert
            </CardTitle>
            <CardDescription>
              The following batches have low inventory and may need restocking.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Batch</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead className="text-right">Units Left</TableHead>
                  <TableHead className="text-right">Initial Units</TableHead>
                  <TableHead>Distributor</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lowStockBatches.map((batch) => (
                  <TableRow key={batch.id}>
                    <TableCell className="font-mono text-xs">{batch.batchNumber}</TableCell>
                    <TableCell>{batch.productName}</TableCell>
                    <TableCell className="text-right text-amber-400 font-medium">
                      {batch.unitsAvailable}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {batch.initialUnits}
                    </TableCell>
                    <TableCell>{batch.distributorName}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" asChild>
                        <Link href="/admin/warehouse/batches/new">Restock</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
