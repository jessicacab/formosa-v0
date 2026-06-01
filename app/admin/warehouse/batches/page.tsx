"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, Search, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { DataTable, Column } from "@/components/admin/data-table"
import { batches, products, distributors, salesDays } from "@/lib/mock-data"
import type { Batch } from "@/lib/types"

const columns: Column<Batch>[] = [
  {
    key: "batchNumber",
    header: "Batch Number",
    cell: (batch) => <span className="font-mono text-sm">{batch.batchNumber}</span>,
  },
  {
    key: "productName",
    header: "Product Name",
    cell: (batch) => <span className="font-medium">{batch.productName}</span>,
  },
  {
    key: "strain",
    header: "Strain",
    cell: (batch) => batch.strain,
  },
  {
    key: "unitsAvailable",
    header: "Units Available",
    cell: (batch) => (
      <span className={batch.unitsAvailable <= 100 && batch.unitsAvailable > 0 ? "text-amber-400 font-medium" : ""}>
        {batch.unitsAvailable.toLocaleString()}
      </span>
    ),
  },
  {
    key: "initialUnits",
    header: "Initial Units",
    cell: (batch) => batch.initialUnits.toLocaleString(),
  },
  {
    key: "yarpaPrice",
    header: "YARPA Price",
    cell: (batch) => `₪${batch.yarpaPrice}`,
  },
  {
    key: "distributorName",
    header: "Distributor",
    cell: (batch) => batch.distributorName,
  },
  {
    key: "openingDate",
    header: "Opening Date",
    cell: (batch) => new Date(batch.openingDate).toLocaleDateString(),
  },
  {
    key: "status",
    header: "Status",
    cell: (batch) => <StatusBadge status={batch.status} />,
  },
  {
    key: "actions",
    header: "Actions",
    cell: (batch) => (
      <div className="flex gap-2">
        <Link href={`/admin/warehouse/batches/${batch.id}`}>
          <Button variant="ghost" size="sm">View</Button>
        </Link>
        <Link href={`/admin/warehouse/batches/${batch.id}/edit`}>
          <Button variant="ghost" size="sm">Edit</Button>
        </Link>
        {batch.status === "Active" && (
          <Button variant="ghost" size="sm" className="text-sky-400">
            Freeze
          </Button>
        )}
        {batch.status === "Frozen" && (
          <Button variant="ghost" size="sm" className="text-emerald-400">
            Activate
          </Button>
        )}
      </div>
    ),
  },
]

export default function BatchesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [productFilter, setProductFilter] = useState<string>("all")
  const [distributorFilter, setDistributorFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [salesDayFilter, setSalesDayFilter] = useState<string>("all")

  const filteredBatches = batches.filter((batch) => {
    const matchesSearch = 
      batch.batchNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      batch.strain.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesProduct = productFilter === "all" || batch.productId === productFilter
    const matchesDistributor = distributorFilter === "all" || batch.distributorId === distributorFilter
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter
    
    // Sales day filter
    let matchesSalesDay = true
    if (salesDayFilter !== "all") {
      const salesDay = salesDays.find(sd => sd.id === salesDayFilter)
      matchesSalesDay = salesDay ? salesDay.batchIds.includes(batch.id) : false
    }

    return matchesSearch && matchesProduct && matchesDistributor && matchesStatus && matchesSalesDay
  })

  const lowStockBatches = batches.filter(b => b.unitsAvailable > 0 && b.unitsAvailable <= 100 && b.status !== "Sold Out")

  return (
    <div className="space-y-6">
      <PageHeader
        title="Batches"
        description="Manage inventory batches, quantities, pricing, and distributors."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Warehouse", href: "/admin/warehouse" },
          { label: "Batches" },
        ]}
        actions={
          <Link href="/admin/warehouse/batches/new">
            <Button>
              <Plus className="mr-1 size-4" />
              Create New Batch
            </Button>
          </Link>
        }
      />

      {/* Low Stock Alert */}
      {lowStockBatches.length > 0 && (
        <Alert className="border-amber-600 bg-amber-50">
          <AlertTriangle className="size-4 text-amber-600" />
          <AlertDescription className="text-amber-800">
            <strong>{lowStockBatches.length} batch{lowStockBatches.length > 1 ? "es" : ""}</strong> with low stock (≤100 units). 
            Consider restocking: {lowStockBatches.map(b => b.batchNumber).join(", ")}.
          </AlertDescription>
        </Alert>
      )}

      {/* Info Banner */}
      <div className="rounded-lg border border-border bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Note:</strong> A Product can have multiple Batches. 
          Each batch has its own quantity, price, distributor, and sales days.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by batch number, product name, or strain..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={productFilter} onValueChange={setProductFilter}>
          <SelectTrigger className="w-full lg:w-[180px]">
            <SelectValue placeholder="Product" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Products</SelectItem>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={distributorFilter} onValueChange={setDistributorFilter}>
          <SelectTrigger className="w-full lg:w-[200px]">
            <SelectValue placeholder="Distributor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Distributors</SelectItem>
            {distributors.map((distributor) => (
              <SelectItem key={distributor.id} value={distributor.id}>
                {distributor.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full lg:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Waiting for Sales Day">Waiting for Sales Day</SelectItem>
            <SelectItem value="Sold Out">Sold Out</SelectItem>
            <SelectItem value="Frozen">Frozen</SelectItem>
          </SelectContent>
        </Select>
        <Select value={salesDayFilter} onValueChange={setSalesDayFilter}>
          <SelectTrigger className="w-full lg:w-[180px]">
            <SelectValue placeholder="Sales Day" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sales Days</SelectItem>
            {salesDays.filter(sd => sd.status === "Scheduled").map((sd) => (
              <SelectItem key={sd.id} value={sd.id}>
                {new Date(sd.date).toLocaleDateString()}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Batches Table */}
      <DataTable
        columns={columns}
        data={filteredBatches}
        emptyMessage="No batches found matching your criteria."
      />
    </div>
  )
}
