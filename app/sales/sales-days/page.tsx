"use client"

import Link from "next/link"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { 
  getActiveSalesDays,
  getBatchById,
  formatCurrency,
} from "@/lib/mock-data"

export default function SalesSalesDaysPage() {
  const activeSalesDays = getActiveSalesDays()

  // Group by status
  const todaysDays = activeSalesDays.filter(sd => sd.status === "Active")
  const upcomingDays = activeSalesDays.filter(sd => sd.status === "Scheduled")

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Sales Days"
        description="View available and upcoming sales days."
        breadcrumbs={[
          { label: "Sales", href: "/sales" },
          { label: "Sales Days" },
        ]}
      />

      {/* Today's Sales Days */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500"></span>
            </span>
            Active Today
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todaysDays.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Calendar className="size-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No active sales days today.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {todaysDays.map((salesDay) => {
                const dayBatches = salesDay.batchIds
                  .map(id => getBatchById(id))
                  .filter(Boolean)
                
                return (
                  <Card key={salesDay.id} className="bg-emerald-500/5 border-emerald-500/20">
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-medium">{salesDay.date}</p>
                          <p className="text-sm text-muted-foreground">
                            {salesDay.startTime} - {salesDay.endTime}
                          </p>
                        </div>
                        <StatusBadge status={salesDay.status} />
                      </div>
                      <div className="mt-4">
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
                            {dayBatches.map((batch) => batch && (
                              <TableRow key={batch.id}>
                                <TableCell className="font-medium">{batch.productName}</TableCell>
                                <TableCell className="font-mono text-xs">{batch.batchNumber}</TableCell>
                                <TableCell className="text-right">{batch.unitsAvailable}</TableCell>
                                <TableCell className="text-right">{formatCurrency(batch.yarpaPrice)}</TableCell>
                                <TableCell className="text-right">
                                  <Button size="sm" asChild>
                                    <Link href={`/sales/new?batch=${batch.id}&salesDay=${salesDay.id}`}>
                                      Record Sale
                                    </Link>
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      {salesDay.notes && (
                        <p className="mt-4 text-sm text-muted-foreground">{salesDay.notes}</p>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upcoming Sales Days */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Sales Days</CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingDays.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Calendar className="size-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No upcoming sales days scheduled.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Products</TableHead>
                  <TableHead>Total Units</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingDays.map((salesDay) => {
                  const dayBatches = salesDay.batchIds
                    .map(id => getBatchById(id))
                    .filter(Boolean)
                  const totalUnits = dayBatches.reduce((sum, b) => sum + (b?.unitsAvailable || 0), 0)
                  
                  return (
                    <TableRow key={salesDay.id}>
                      <TableCell className="font-medium">{salesDay.date}</TableCell>
                      <TableCell>{salesDay.startTime} - {salesDay.endTime}</TableCell>
                      <TableCell className="max-w-[200px]">
                        {dayBatches.map(b => b?.productName).join(", ")}
                      </TableCell>
                      <TableCell>{totalUnits} units</TableCell>
                      <TableCell>
                        <StatusBadge status={salesDay.status} />
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
