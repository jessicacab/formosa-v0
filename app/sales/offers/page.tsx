"use client"

import { useState } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/admin/page-header"
import { DataTable, Column } from "@/components/admin/data-table"
import { StatusBadge } from "@/components/admin/status-badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { saleRecords, pharmacies } from "@/lib/mock-data"
import type { SaleRecord } from "@/lib/types"
import { Search, MoreHorizontal, Eye, Edit, Trash2, ShoppingCart, FileText } from "lucide-react"
import { toast } from "sonner"

// Mock current user
const currentUserId = "su-1"

// Filter only offers (visitOnly = true) for current user
const myOffers = saleRecords.filter(
  (record) => record.salesUserId === currentUserId && record.visitOnly === true
)

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
  }).format(amount)
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export default function MyOffersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [pharmacyFilter, setPharmacyFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedOffer, setSelectedOffer] = useState<SaleRecord | null>(null)
  const [showViewDialog, setShowViewDialog] = useState(false)

  // Get unique pharmacies from offers
  const uniquePharmacies = Array.from(
    new Set(myOffers.map((offer) => offer.pharmacyId))
  ).map((pharmacyId) => {
    const pharmacy = pharmacies.find((p) => p.id === pharmacyId)
    return { id: pharmacyId, name: pharmacy?.name || "Unknown" }
  })

  // Filter offers
  const filteredOffers = myOffers.filter((offer) => {
    const matchesSearch =
      searchQuery === "" ||
      offer.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.pharmacyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.batchNumber.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesPharmacy =
      pharmacyFilter === "all" || offer.pharmacyId === pharmacyFilter

    const matchesStatus =
      statusFilter === "all" || offer.status === statusFilter

    return matchesSearch && matchesPharmacy && matchesStatus
  })

  const handleConvertToSale = (offer: SaleRecord) => {
    toast.success(`Offer for ${offer.pharmacyName} converted to sale`)
  }

  const handleDeleteOffer = (offer: SaleRecord) => {
    toast.success(`Offer deleted`)
  }

  const columns: Column<SaleRecord>[] = [
    {
      key: "salesDate",
      header: "Date",
      cell: (offer) => formatDate(offer.salesDate),
    },
    {
      key: "pharmacyName",
      header: "Pharmacy",
      cell: (offer) => (
        <span className="font-medium">{offer.pharmacyName}</span>
      ),
    },
    {
      key: "productName",
      header: "Product",
      cell: (offer) => (
        <div>
          <div className="font-medium">{offer.productName}</div>
          <div className="text-xs text-muted-foreground">{offer.batchNumber}</div>
        </div>
      ),
    },
    {
      key: "quantitySold",
      header: "Qty",
      cell: (offer) => offer.quantitySold,
    },
    {
      key: "actualSalePrice",
      header: "Price",
      cell: (offer) => (
        <div>
          <div>{formatCurrency(offer.actualSalePrice)}</div>
          {offer.priceDifference !== 0 && (
            <div className={`text-xs ${offer.priceDifference < 0 ? "text-amber-600" : "text-green-600"}`}>
              {offer.priceDifference > 0 ? "+" : ""}{formatCurrency(offer.priceDifference)} from YARPA
            </div>
          )}
        </div>
      ),
    },
    {
      key: "total",
      header: "Total",
      cell: (offer) => (
        <span className="font-medium">{formatCurrency(offer.total)}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (offer) => <StatusBadge status={offer.status} />,
    },
    {
      key: "actions",
      header: "",
      cell: (offer) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8">
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => {
              setSelectedOffer(offer)
              setShowViewDialog(true)
            }}>
              <Eye className="mr-2 size-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Edit className="mr-2 size-4" />
              Edit Offer
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleConvertToSale(offer)}>
              <ShoppingCart className="mr-2 size-4" />
              Convert to Sale
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-red-600"
              onClick={() => handleDeleteOffer(offer)}
            >
              <Trash2 className="mr-2 size-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ]

  // Stats
  const totalOffers = filteredOffers.length
  const totalValue = filteredOffers.reduce((sum, offer) => sum + offer.total, 0)
  const totalUnits = filteredOffers.reduce((sum, offer) => sum + offer.quantitySold, 0)

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="My Offers"
        description="View and manage your saved offers from visits."
        breadcrumbs={[
          { label: "Sales", href: "/sales" },
          { label: "My Offers" },
        ]}
        actions={
          <Button asChild>
            <Link href="/sales/new">New Sale / Offer</Link>
          </Button>
        }
      />

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOffers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Units</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUnits}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1 space-y-2">
          <Label htmlFor="search">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search by product, pharmacy, or batch..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>
        <div className="w-full sm:w-[200px] space-y-2">
          <Label>Pharmacy</Label>
          <Select value={pharmacyFilter} onValueChange={setPharmacyFilter}>
            <SelectTrigger>
              <SelectValue placeholder="All Pharmacies" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Pharmacies</SelectItem>
              {uniquePharmacies.map((pharmacy) => (
                <SelectItem key={pharmacy.id} value={pharmacy.id}>
                  {pharmacy.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-full sm:w-[160px] space-y-2">
          <Label>Status</Label>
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

      {/* Offers Table */}
      {filteredOffers.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="size-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium">No offers found</h3>
            <p className="text-muted-foreground text-sm mt-1">
              {myOffers.length === 0
                ? "You haven't saved any offers yet. Create a new offer by selecting 'Visit Only' when recording a sale."
                : "Try adjusting your filters."}
            </p>
            <Button asChild className="mt-4">
              <Link href="/sales/new">Create New Offer</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <DataTable columns={columns} data={filteredOffers} />
      )}

      {/* View Offer Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Offer Details</DialogTitle>
            <DialogDescription>
              View the full details of this offer.
            </DialogDescription>
          </DialogHeader>
          {selectedOffer && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Date:</span>{" "}
                  <span className="font-medium">{formatDate(selectedOffer.salesDate)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>{" "}
                  <StatusBadge status={selectedOffer.status} />
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Pharmacy:</span>{" "}
                  <span className="font-medium">{selectedOffer.pharmacyName}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Product:</span>{" "}
                  <span className="font-medium">{selectedOffer.productName}</span>
                  <span className="text-muted-foreground ml-2">({selectedOffer.batchNumber})</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Quantity:</span>{" "}
                  <span className="font-medium">{selectedOffer.quantitySold} units</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Bonus:</span>{" "}
                  <span className="font-medium">{selectedOffer.bonus} units</span>
                </div>
                <div>
                  <span className="text-muted-foreground">YARPA Price:</span>{" "}
                  <span className="font-medium">{formatCurrency(selectedOffer.yarpaPrice)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Offered Price:</span>{" "}
                  <span className="font-medium">{formatCurrency(selectedOffer.actualSalePrice)}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Total Value:</span>{" "}
                  <span className="font-bold text-lg">{formatCurrency(selectedOffer.total)}</span>
                </div>
                {selectedOffer.notes && (
                  <div className="col-span-2">
                    <span className="text-muted-foreground">Notes:</span>
                    <p className="mt-1 p-3 bg-muted rounded-lg text-sm">{selectedOffer.notes}</p>
                  </div>
                )}
              </div>
              <div className="flex gap-2 pt-4">
                <Button 
                  className="flex-1"
                  onClick={() => {
                    handleConvertToSale(selectedOffer)
                    setShowViewDialog(false)
                  }}
                >
                  <ShoppingCart className="mr-2 size-4" />
                  Convert to Sale
                </Button>
                <Button variant="outline" onClick={() => setShowViewDialog(false)}>
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
