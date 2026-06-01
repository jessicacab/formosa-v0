"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, Search, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { DataTable, Column } from "@/components/admin/data-table"
import { products } from "@/lib/mock-data"
import type { Product } from "@/lib/types"

const columns: Column<Product>[] = [
  {
    key: "name",
    header: "Product Name",
    cell: (product) => <span className="font-medium">{product.name}</span>,
  },
  {
    key: "type",
    header: "Product Type",
    cell: (product) => product.type,
  },
  {
    key: "strain",
    header: "Strain",
    cell: (product) => product.strain,
  },
  {
    key: "classification",
    header: "Classification",
    cell: (product) => (
      <span className="text-sm bg-muted px-2 py-0.5 rounded">
        {product.classification}
      </span>
    ),
  },
  {
    key: "thc",
    header: "THC %",
    cell: (product) => `${product.thcPercent}%`,
  },
  {
    key: "cbd",
    header: "CBD %",
    cell: (product) => `${product.cbdPercent}%`,
  },
  {
    key: "status",
    header: "Status",
    cell: (product) => <StatusBadge status={product.status} />,
  },
  {
    key: "createdAt",
    header: "Created Date",
    cell: (product) => new Date(product.createdAt).toLocaleDateString(),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (product) => (
      <div className="flex gap-2">
        <Link href={`/admin/warehouse/products/${product.id}`}>
          <Button variant="ghost" size="sm">View</Button>
        </Link>
        <Link href={`/admin/warehouse/products/${product.id}/edit`}>
          <Button variant="ghost" size="sm">Edit</Button>
        </Link>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          {product.status === "Active" ? "Disable" : "Enable"}
        </Button>
      </div>
    ),
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [classificationFilter, setClassificationFilter] = useState<string>("all")

  const filteredProducts = products.filter((product) => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.strain.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesType = typeFilter === "all" || product.type === typeFilter
    const matchesStatus = statusFilter === "all" || product.status === statusFilter
    const matchesClassification = classificationFilter === "all" || product.classification === classificationFilter

    return matchesSearch && matchesType && matchesStatus && matchesClassification
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Manage medical cannabis products and product definitions."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Warehouse", href: "/admin/warehouse" },
          { label: "Products" },
        ]}
        actions={
          <Link href="/admin/warehouse/products/new">
            <Button>
              <Plus className="mr-1 size-4" />
              Create New Product
            </Button>
          </Link>
        }
      />

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by product name or strain..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="Product Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Flower">Flower</SelectItem>
            <SelectItem value="Oil">Oil</SelectItem>
            <SelectItem value="Pre-rolls">Pre-rolls</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
        <Select value={classificationFilter} onValueChange={setClassificationFilter}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="Classification" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Classifications</SelectItem>
            <SelectItem value="Indica">Indica</SelectItem>
            <SelectItem value="Sativa">Sativa</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Table */}
      <DataTable
        columns={columns}
        data={filteredProducts}
        emptyMessage="No products found matching your criteria."
      />
    </div>
  )
}
