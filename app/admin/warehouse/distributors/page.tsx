"use client"

import { useState } from "react"
import { Plus, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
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
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { DataTable, Column } from "@/components/admin/data-table"
import { distributors } from "@/lib/mock-data"
import type { Distributor } from "@/lib/types"
import { toast } from "sonner"

const columns: Column<Distributor>[] = [
  {
    key: "name",
    header: "Distributor Name",
    cell: (distributor) => <span className="font-medium">{distributor.name}</span>,
  },
  {
    key: "contactPerson",
    header: "Contact Person",
    cell: (distributor) => distributor.contactPerson,
  },
  {
    key: "phone",
    header: "Phone",
    cell: (distributor) => (
      <span className="font-mono text-sm">{distributor.phone}</span>
    ),
  },
  {
    key: "email",
    header: "Email",
    cell: (distributor) => (
      <a href={`mailto:${distributor.email}`} className="text-blue-400 hover:underline">
        {distributor.email}
      </a>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (distributor) => <StatusBadge status={distributor.status} />,
  },
  {
    key: "notes",
    header: "Notes",
    cell: (distributor) => (
      <span className="text-muted-foreground text-sm line-clamp-1">
        {distributor.notes || "—"}
      </span>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (distributor) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm">View</Button>
        <Button variant="ghost" size="sm">Edit</Button>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          {distributor.status === "Active" ? "Disable" : "Enable"}
        </Button>
      </div>
    ),
  },
]

interface FormData {
  name: string
  contactPerson: string
  phone: string
  email: string
  status: string
  notes: string
}

export default function DistributorsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    status: "Active",
    notes: "",
  })

  const filteredDistributors = distributors.filter((distributor) => {
    return (
      distributor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      distributor.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()) ||
      distributor.email.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.contactPerson || !formData.email) {
      toast.error("Please fill in all required fields")
      return
    }

    toast.success("Distributor added successfully")
    setIsDialogOpen(false)
    setFormData({
      name: "",
      contactPerson: "",
      phone: "",
      email: "",
      status: "Active",
      notes: "",
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Distributors"
        description="Manage the list of approved distributors."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Warehouse", href: "/admin/warehouse" },
          { label: "Distributors" },
        ]}
        actions={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-1 size-4" />
                Add Distributor
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>Add New Distributor</DialogTitle>
                  <DialogDescription>
                    Add a new approved distributor to the system. Distributors can be assigned to batches.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Distributor Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="e.g., Med Distribution Ltd."
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">
                      Contact Person <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="contactPerson"
                      placeholder="e.g., David Cohen"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        placeholder="e.g., 03-5555555"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="e.g., contact@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => setFormData({ ...formData, status: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Internal Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Add any internal notes..."
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Add Distributor</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      {/* Info Banner */}
      <div className="rounded-lg border border-border bg-muted/30 p-4">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Important:</strong> When creating a batch, you must select a distributor from this predefined list. 
          Distributors cannot be entered manually in the batch form.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, contact, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Distributors Table */}
      <DataTable
        columns={columns}
        data={filteredDistributors}
        emptyMessage="No distributors found."
      />
    </div>
  )
}
