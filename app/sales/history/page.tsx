"use client"

import { useState } from "react"
import Link from "next/link"
import { Download, Eye, Pencil, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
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
import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { 
  getSaleRecordsBySalesUserId,
  pharmacies,
  formatCurrency,
} from "@/lib/mock-data"

// Mock current user ID
const CURRENT_USER_ID = "su-1"

export default function SalesHistoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [pharmacyFilter, setPharmacyFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const userSales = getSaleRecordsBySalesUserId(CURRENT_USER_ID)
  const productNames = [...new Set(userSales.map(sr => sr.productName))]

  // Filter sales
  const filteredSales = userSales.filter(sale => {
    const matchesSearch = 
      sale.batchNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sale.pharmacyName.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesPharmacy = pharmacyFilter === "all" || sale.pharmacyId === pharmacyFilter
    const matchesStatus = statusFilter === "all" || sale.status === statusFilter

    return matchesSearch && matchesPharmacy && matchesStatus
  })

  const totalSales = filteredSales.reduce((sum, sr) => sum + sr.total, 0)
  const totalUnits = filteredSales.reduce((sum, sr) => sum + sr.quantitySold, 0)

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="My Sales History"
        description="View and manage your recorded sales."
        breadcrumbs={[
          { label: "Sales", href: "/sales" },
          { label: "History" },
        ]}
        actions={
          <Button variant="outline" size="sm">
            <Download className="mr-2 size-4" />
            Export
          </Button>
        }
      />

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search sales..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={pharmacyFilter} onValueChange={setPharmacyFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Pharmacies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Pharmacies</SelectItem>
              {pharmacies.filter(p => p.status === "Active").map((pharmacy) => (
                <SelectItem key={pharmacy.id} value={pharmacy.id}>
                  {pharmacy.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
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
        <div className="text-sm text-muted-foreground">
          {filteredSales.length} records | Total: {formatCurrency(totalSales)} | Units: {totalUnits}
        </div>
      </div>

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
                <TableHead className="text-right">YARPA</TableHead>
                <TableHead className="text-right">Sale Price</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Bonus</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSales.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={11} className="h-24 text-center">
                    No sales records found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredSales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="whitespace-nowrap">{sale.salesDate}</TableCell>
                    <TableCell className="max-w-[120px] truncate">{sale.productName}</TableCell>
                    <TableCell className="font-mono text-xs">{sale.batchNumber}</TableCell>
                    <TableCell className="max-w-[120px] truncate">{sale.pharmacyName}</TableCell>
                    <TableCell className="text-right">{formatCurrency(sale.yarpaPrice)}</TableCell>
                    <TableCell className={`text-right ${sale.priceDifference < 0 ? "text-amber-400" : ""}`}>
                      {formatCurrency(sale.actualSalePrice)}
                    </TableCell>
                    <TableCell className="text-right">{sale.quantitySold}</TableCell>
                    <TableCell className="text-right">
                      {sale.bonus > 0 ? `${sale.bonus} ${sale.bonusType}` : "-"}
                    </TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(sale.total)}</TableCell>
                    <TableCell>
                      <StatusBadge status={sale.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon">
                          <Eye className="size-4" />
                        </Button>
                        {sale.status === "Draft" && (
                          <Button variant="ghost" size="icon">
                            <Pencil className="size-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
