"use client"

import { useState } from "react"
import { Search, Building2 } from "lucide-react"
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
import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { pharmacies } from "@/lib/mock-data"

export default function SalesPharmaciesPage() {
  const [searchQuery, setSearchQuery] = useState("")

  // Only show active pharmacies to sales users
  const activePharmacies = pharmacies.filter(p => p.status === "Active")

  const filteredPharmacies = activePharmacies.filter(pharmacy => {
    return (
      pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pharmacy.licenseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pharmacy.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Pharmacies"
        description="View pharmacies available for sales."
        breadcrumbs={[
          { label: "Sales", href: "/sales" },
          { label: "Pharmacies" },
        ]}
      />

      {/* Search */}
      <div className="flex items-center justify-between">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search pharmacies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {filteredPharmacies.length} active pharmacies
        </p>
      </div>

      {/* Pharmacies Table */}
      <Card>
        <CardContent className="p-0">
          {filteredPharmacies.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Building2 className="size-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No pharmacies found.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pharmacy Name</TableHead>
                  <TableHead>License Number</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPharmacies.map((pharmacy) => (
                  <TableRow key={pharmacy.id}>
                    <TableCell className="font-medium">{pharmacy.name}</TableCell>
                    <TableCell className="font-mono text-xs">{pharmacy.licenseNumber}</TableCell>
                    <TableCell>{pharmacy.contactPerson}</TableCell>
                    <TableCell>{pharmacy.phone}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{pharmacy.address}</TableCell>
                    <TableCell>
                      <StatusBadge status={pharmacy.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
