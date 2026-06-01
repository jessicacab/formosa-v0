"use client"

import Link from "next/link"
import { PlusCircle } from "lucide-react"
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
  getTodaysSalesDays,
  getUpcomingSalesDays,
  getSaleRecordsBySalesUserId,
  getBatchById,
  getSalesUserDashboardStats,
  formatCurrency,
  batches,
} from "@/lib/mock-data"
import { 
  DollarSign, 
  Package, 
  TrendingUp, 
  Calendar,
  Gift,
  ShoppingCart,
} from "lucide-react"

// Mock current user ID - in a real app, this would come from auth context
const CURRENT_USER_ID = "su-1"

export default function SalesDashboardPage() {
  const stats = getSalesUserDashboardStats(CURRENT_USER_ID)
  const todaysSalesDays = getTodaysSalesDays()
  const userSales = getSaleRecordsBySalesUserId(CURRENT_USER_ID)
  const recentSales = userSales.slice(0, 5)

  // Get batches available for sale today
  const availableBatches = todaysSalesDays.flatMap(sd => 
    sd.batchIds.map(batchId => {
      const batch = getBatchById(batchId)
      return batch ? { ...batch, salesDayId: sd.id, salesDayDate: sd.date } : null
    }).filter(Boolean)
  )

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="My Sales Dashboard"
        description="Welcome back! Here's your sales overview."
        breadcrumbs={[
          { label: "Sales", href: "/sales" },
          { label: "Dashboard" },
        ]}
        actions={
          <Button asChild>
            <Link href="/sales/new">
              <PlusCircle className="mr-2 size-4" />
              Record New Sale
            </Link>
          </Button>
        }
      />

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          title="Sales Today"
          value={formatCurrency(stats.salesToday)}
          icon={DollarSign}
        />
        <StatCard
          title="Units Today"
          value={stats.unitsSoldToday.toString()}
          icon={Package}
        />
        <StatCard
          title="Monthly Sales"
          value={formatCurrency(stats.monthlySales)}
          icon={TrendingUp}
        />
        <StatCard
          title="Monthly Units"
          value={stats.monthlyUnitsSold.toString()}
          icon={ShoppingCart}
        />
        <StatCard
          title="Active Sales Days"
          value={stats.activeSalesDays.toString()}
          icon={Calendar}
        />
        <StatCard
          title="Bonus Given"
          value={stats.totalBonusGiven.toString()}
          icon={Gift}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Available Sales */}
        <Card>
          <CardHeader>
            <CardTitle>Available for Sale Today</CardTitle>
            <CardDescription>
              Products you can sell today based on active sales days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {availableBatches.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Calendar className="size-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No sales days active today.</p>
                <p className="text-sm text-muted-foreground">Check the sales calendar for upcoming dates.</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Batch</TableHead>
                    <TableHead className="text-right">Available</TableHead>
                    <TableHead className="text-right">YARPA</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {availableBatches.map((batch) => batch && (
                    <TableRow key={`${batch.id}-${batch.salesDayId}`}>
                      <TableCell className="font-medium">{batch.productName}</TableCell>
                      <TableCell className="font-mono text-xs">{batch.batchNumber}</TableCell>
                      <TableCell className="text-right">{batch.unitsAvailable}</TableCell>
                      <TableCell className="text-right">{formatCurrency(batch.yarpaPrice)}</TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" asChild>
                          <Link href={`/sales/new?batch=${batch.id}&salesDay=${batch.salesDayId}`}>
                            Record Sale
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* My Recent Sales */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Recent Sales</CardTitle>
              <CardDescription>Your latest recorded sales.</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/sales/history">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentSales.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <ShoppingCart className="size-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No sales recorded yet.</p>
                <p className="text-sm text-muted-foreground">Start by recording your first sale.</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Pharmacy</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentSales.map((sale) => (
                    <TableRow key={sale.id}>
                      <TableCell className="whitespace-nowrap">{sale.salesDate}</TableCell>
                      <TableCell className="max-w-[100px] truncate">{sale.productName}</TableCell>
                      <TableCell className="max-w-[100px] truncate">{sale.pharmacyName}</TableCell>
                      <TableCell className="text-right">{sale.quantitySold}</TableCell>
                      <TableCell className="text-right font-medium">{formatCurrency(sale.total)}</TableCell>
                      <TableCell>
                        <StatusBadge status={sale.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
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
          <Button variant="outline" size="sm" asChild>
            <Link href="/sales/sales-days">View Calendar</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Products Available</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {getUpcomingSalesDays().slice(0, 5).map((salesDay) => {
                const dayBatches = salesDay.batchIds
                  .map(id => getBatchById(id))
                  .filter(Boolean)
                
                return (
                  <TableRow key={salesDay.id}>
                    <TableCell className="font-medium">{salesDay.date}</TableCell>
                    <TableCell>{salesDay.startTime} - {salesDay.endTime}</TableCell>
                    <TableCell>
                      {dayBatches.map(b => b?.productName).join(", ")}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={salesDay.status} />
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
