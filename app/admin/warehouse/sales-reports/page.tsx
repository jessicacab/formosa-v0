"use client"

import { useState } from "react"
import Link from "next/link"
import { Download, Eye, Filter, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/admin/page-header"
import { StatCard } from "@/components/admin/stat-card"
import { StatusBadge } from "@/components/admin/status-badge"
import { 
  saleRecords, 
  batches, 
  salesUsers, 
  pharmacies, 
  distributors,
  getAdminDashboardStats,
  formatCurrency 
} from "@/lib/mock-data"
import { 
  DollarSign, 
  Package, 
  TrendingUp, 
  Gift,
  ArrowDownRight,
  BarChart3,
} from "lucide-react"

export default function SalesReportsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [productFilter, setProductFilter] = useState("all")
  const [salesUserFilter, setSalesUserFilter] = useState("all")
  const [pharmacyFilter, setPharmacyFilter] = useState("all")
  const [distributorFilter, setDistributorFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})

  const stats = getAdminDashboardStats()

  // Get unique product names
  const productNames = [...new Set(saleRecords.map(sr => sr.productName))]

  // Filter sale records
  const filteredRecords = saleRecords.filter(record => {
    const matchesSearch = 
      record.batchNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.pharmacyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.salesUserName.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesProduct = productFilter === "all" || record.productName === productFilter
    const matchesSalesUser = salesUserFilter === "all" || record.salesUserId === salesUserFilter
    const matchesPharmacy = pharmacyFilter === "all" || record.pharmacyId === pharmacyFilter
    const matchesDistributor = distributorFilter === "all" || record.distributorName === distributorFilter
    const matchesStatus = statusFilter === "all" || record.status === statusFilter

    return matchesSearch && matchesProduct && matchesSalesUser && matchesPharmacy && matchesDistributor && matchesStatus
  })

  // Calculate filtered totals
  const filteredTotal = filteredRecords.reduce((sum, sr) => sum + sr.total, 0)
  const filteredUnits = filteredRecords.reduce((sum, sr) => sum + sr.quantitySold, 0)
  const filteredBonus = filteredRecords.reduce((sum, sr) => sum + sr.bonus, 0)
  const avgPriceDiff = filteredRecords.length > 0 
    ? filteredRecords.reduce((sum, sr) => sum + sr.priceDifference, 0) / filteredRecords.length 
    : 0

  const clearFilters = () => {
    setSearchQuery("")
    setProductFilter("all")
    setSalesUserFilter("all")
    setPharmacyFilter("all")
    setDistributorFilter("all")
    setStatusFilter("all")
    setDateRange({})
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Sales Reports"
        description="View and analyze all sales data across the system."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Sales Reports" },
        ]}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 size-4" />
              Export CSV
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 size-4" />
              Export PDF
            </Button>
          </div>
        }
      />

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        <StatCard
          title="Today Sales"
          value={formatCurrency(stats.totalSalesToday)}
          icon={DollarSign}
        />
        <StatCard
          title="Units Today"
          value={stats.totalUnitsSoldToday.toString()}
          icon={Package}
        />
        <StatCard
          title="Monthly Sales"
          value={formatCurrency(stats.totalMonthlySales)}
          icon={TrendingUp}
        />
        <StatCard
          title="Monthly Units"
          value={stats.totalMonthlyUnits.toString()}
          icon={Package}
        />
        <StatCard
          title="Total Bonus"
          value={stats.totalBonusGiven.toString()}
          icon={Gift}
        />
        <StatCard
          title="Avg Sale Price"
          value={formatCurrency(Math.round(stats.avgSalePrice))}
          icon={BarChart3}
        />
        <StatCard
          title="YARPA Diff Avg"
          value={`${avgPriceDiff >= 0 ? "+" : ""}${avgPriceDiff.toFixed(1)}`}
          icon={ArrowDownRight}
        />
      </div>

      {/* View Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Sales</TabsTrigger>
          <TabsTrigger value="daily">Daily View</TabsTrigger>
          <TabsTrigger value="by-product">By Product</TabsTrigger>
          <TabsTrigger value="by-user">By Sales User</TabsTrigger>
          <TabsTrigger value="by-pharmacy">By Pharmacy</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {/* Filters */}
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Filter className="size-4" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Search</label>
                  <Input
                    placeholder="Search records..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Product</label>
                  <Select value={productFilter} onValueChange={setProductFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Products" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Products</SelectItem>
                      {productNames.map(name => (
                        <SelectItem key={name} value={name}>{name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Sales User</label>
                  <Select value={salesUserFilter} onValueChange={setSalesUserFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Users" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      {salesUsers.map(user => (
                        <SelectItem key={user.id} value={user.id}>{user.fullName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Pharmacy</label>
                  <Select value={pharmacyFilter} onValueChange={setPharmacyFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Pharmacies" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Pharmacies</SelectItem>
                      {pharmacies.map(pharm => (
                        <SelectItem key={pharm.id} value={pharm.id}>{pharm.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Distributor</label>
                  <Select value={distributorFilter} onValueChange={setDistributorFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Distributors" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Distributors</SelectItem>
                      {distributors.map(dist => (
                        <SelectItem key={dist.id} value={dist.name}>{dist.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-muted-foreground">Status</label>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Submitted">Submitted</SelectItem>
                      <SelectItem value="Approved">Approved</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredRecords.length} of {saleRecords.length} records
                  {" | "}Total: {formatCurrency(filteredTotal)} | Units: {filteredUnits}
                </p>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Sales Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Batch</TableHead>
                    <TableHead>Pharmacy</TableHead>
                    <TableHead>Sales User</TableHead>
                    <TableHead className="text-right">Qty</TableHead>
                    <TableHead className="text-right">Bonus</TableHead>
                    <TableHead className="text-right">YARPA</TableHead>
                    <TableHead className="text-right">Sale Price</TableHead>
                    <TableHead className="text-right">Diff</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={13} className="h-24 text-center">
                        No sales records found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredRecords.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="whitespace-nowrap">{record.salesDate}</TableCell>
                        <TableCell className="max-w-[150px] truncate">{record.productName}</TableCell>
                        <TableCell className="font-mono text-xs">{record.batchNumber}</TableCell>
                        <TableCell className="max-w-[120px] truncate">{record.pharmacyName}</TableCell>
                        <TableCell>{record.salesUserName}</TableCell>
                        <TableCell className="text-right">{record.quantitySold}</TableCell>
                        <TableCell className="text-right">
                          {record.bonus > 0 ? `${record.bonus} ${record.bonusType}` : "-"}
                        </TableCell>
                        <TableCell className="text-right">{formatCurrency(record.yarpaPrice)}</TableCell>
                        <TableCell className="text-right">{formatCurrency(record.actualSalePrice)}</TableCell>
                        <TableCell className={`text-right ${record.priceDifference < 0 ? "text-red-400" : record.priceDifference > 0 ? "text-emerald-400" : ""}`}>
                          {record.priceDifference >= 0 ? "+" : ""}{record.priceDifference}
                        </TableCell>
                        <TableCell className="text-right font-medium">{formatCurrency(record.total)}</TableCell>
                        <TableCell>
                          <StatusBadge status={record.status} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" asChild>
                            <Link href={`/admin/sales-reports/${record.id}`}>
                              <Eye className="size-4" />
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="daily" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Daily Sales Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Total Sales</TableHead>
                    <TableHead className="text-right">Units Sold</TableHead>
                    <TableHead className="text-right">Transactions</TableHead>
                    <TableHead className="text-right">Bonus Given</TableHead>
                    <TableHead className="text-right">Avg Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {["2026-05-13", "2026-05-12"].map(date => {
                    const daySales = saleRecords.filter(sr => sr.salesDate === date)
                    const total = daySales.reduce((sum, sr) => sum + sr.total, 0)
                    const units = daySales.reduce((sum, sr) => sum + sr.quantitySold, 0)
                    const bonus = daySales.reduce((sum, sr) => sum + sr.bonus, 0)
                    const avgPrice = daySales.length > 0 ? total / units : 0
                    return (
                      <TableRow key={date}>
                        <TableCell className="font-medium">{date}</TableCell>
                        <TableCell className="text-right">{formatCurrency(total)}</TableCell>
                        <TableCell className="text-right">{units}</TableCell>
                        <TableCell className="text-right">{daySales.length}</TableCell>
                        <TableCell className="text-right">{bonus}</TableCell>
                        <TableCell className="text-right">{formatCurrency(Math.round(avgPrice))}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="by-product" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Sales by Product</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-right">Total Sales</TableHead>
                    <TableHead className="text-right">Units Sold</TableHead>
                    <TableHead className="text-right">Transactions</TableHead>
                    <TableHead className="text-right">Avg Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productNames.map(product => {
                    const productSales = saleRecords.filter(sr => sr.productName === product)
                    const total = productSales.reduce((sum, sr) => sum + sr.total, 0)
                    const units = productSales.reduce((sum, sr) => sum + sr.quantitySold, 0)
                    const avgPrice = units > 0 ? total / units : 0
                    return (
                      <TableRow key={product}>
                        <TableCell className="font-medium">{product}</TableCell>
                        <TableCell className="text-right">{formatCurrency(total)}</TableCell>
                        <TableCell className="text-right">{units}</TableCell>
                        <TableCell className="text-right">{productSales.length}</TableCell>
                        <TableCell className="text-right">{formatCurrency(Math.round(avgPrice))}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="by-user" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Sales by Sales User</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sales User</TableHead>
                    <TableHead className="text-right">Total Sales</TableHead>
                    <TableHead className="text-right">Units Sold</TableHead>
                    <TableHead className="text-right">Transactions</TableHead>
                    <TableHead className="text-right">Bonus Given</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesUsers.filter(u => u.status === "Active").map(user => {
                    const userSales = saleRecords.filter(sr => sr.salesUserId === user.id)
                    const total = userSales.reduce((sum, sr) => sum + sr.total, 0)
                    const units = userSales.reduce((sum, sr) => sum + sr.quantitySold, 0)
                    const bonus = userSales.reduce((sum, sr) => sum + sr.bonus, 0)
                    return (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.fullName}</TableCell>
                        <TableCell className="text-right">{formatCurrency(total)}</TableCell>
                        <TableCell className="text-right">{units}</TableCell>
                        <TableCell className="text-right">{userSales.length}</TableCell>
                        <TableCell className="text-right">{bonus}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="by-pharmacy" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Sales by Pharmacy</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pharmacy</TableHead>
                    <TableHead className="text-right">Total Sales</TableHead>
                    <TableHead className="text-right">Units Sold</TableHead>
                    <TableHead className="text-right">Transactions</TableHead>
                    <TableHead className="text-right">Avg Order</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pharmacies.filter(p => p.status === "Active").map(pharmacy => {
                    const pharmacySales = saleRecords.filter(sr => sr.pharmacyId === pharmacy.id)
                    const total = pharmacySales.reduce((sum, sr) => sum + sr.total, 0)
                    const units = pharmacySales.reduce((sum, sr) => sum + sr.quantitySold, 0)
                    const avgOrder = pharmacySales.length > 0 ? total / pharmacySales.length : 0
                    return (
                      <TableRow key={pharmacy.id}>
                        <TableCell className="font-medium">{pharmacy.name}</TableCell>
                        <TableCell className="text-right">{formatCurrency(total)}</TableCell>
                        <TableCell className="text-right">{units}</TableCell>
                        <TableCell className="text-right">{pharmacySales.length}</TableCell>
                        <TableCell className="text-right">{formatCurrency(Math.round(avgOrder))}</TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
