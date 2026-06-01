"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHeader } from "@/components/admin/page-header"
import { toast } from "sonner"

interface FormData {
  name: string
  type: string
  strain: string
  classification: string
  thcPercent: string
  cbdPercent: string
  description: string
  status: string
}

interface FormErrors {
  name?: string
  type?: string
  strain?: string
  classification?: string
  thcPercent?: string
  status?: string
}

export default function NewProductPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    type: "",
    strain: "",
    classification: "",
    thcPercent: "",
    cbdPercent: "",
    description: "",
    status: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required"
    }
    if (!formData.type) {
      newErrors.type = "Product type is required"
    }
    if (!formData.strain.trim()) {
      newErrors.strain = "Strain is required"
    }
    if (!formData.classification) {
      newErrors.classification = "Classification is required"
    }
    if (!formData.thcPercent || isNaN(Number(formData.thcPercent))) {
      newErrors.thcPercent = "THC percentage is required"
    }
    if (!formData.status) {
      newErrors.status = "Status is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent, asDraft = false) => {
    e.preventDefault()
    
    if (!asDraft && !validateForm()) {
      toast.error("Please fix the validation errors")
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    toast.success(asDraft ? "Product saved as draft" : "Product created successfully")
    router.push("/admin/warehouse/products")
  }

  const handleCancel = () => {
    router.push("/admin/warehouse/products")
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create New Product"
        description="Add a new medical cannabis product to the system."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Warehouse", href: "/admin/warehouse" },
          { label: "Products", href: "/admin/warehouse/products" },
          { label: "New Product" },
        ]}
      />

      <form onSubmit={(e) => handleSubmit(e, false)}>
        <Card>
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
            <CardDescription>
              Enter the details for the new medical cannabis product.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Product Name */}
            <div className="space-y-2">
              <Label htmlFor="name">
                Product Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                placeholder="e.g., Green Dream Flower 20% THC"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>

            {/* Product Type & Classification */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="type">
                  Product Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger className={errors.type ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select product type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Flower">Flower</SelectItem>
                    <SelectItem value="Oil">Oil</SelectItem>
                    <SelectItem value="Pre-rolls">Pre-rolls</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.type && <p className="text-sm text-destructive">{errors.type}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="classification">
                  Classification <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.classification}
                  onValueChange={(value) => setFormData({ ...formData, classification: value })}
                >
                  <SelectTrigger className={errors.classification ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select classification" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Indica">Indica</SelectItem>
                    <SelectItem value="Sativa">Sativa</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
                {errors.classification && <p className="text-sm text-destructive">{errors.classification}</p>}
              </div>
            </div>

            {/* Strain */}
            <div className="space-y-2">
              <Label htmlFor="strain">
                Strain <span className="text-destructive">*</span>
              </Label>
              <Input
                id="strain"
                placeholder="e.g., Green Dream"
                value={formData.strain}
                onChange={(e) => setFormData({ ...formData, strain: e.target.value })}
                className={errors.strain ? "border-destructive" : ""}
              />
              {errors.strain && <p className="text-sm text-destructive">{errors.strain}</p>}
            </div>

            {/* THC & CBD */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="thcPercent">
                  THC % <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="thcPercent"
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  placeholder="e.g., 20"
                  value={formData.thcPercent}
                  onChange={(e) => setFormData({ ...formData, thcPercent: e.target.value })}
                  className={errors.thcPercent ? "border-destructive" : ""}
                />
                {errors.thcPercent && <p className="text-sm text-destructive">{errors.thcPercent}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cbdPercent">CBD %</Label>
                <Input
                  id="cbdPercent"
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  placeholder="e.g., 1"
                  value={formData.cbdPercent}
                  onChange={(e) => setFormData({ ...formData, cbdPercent: e.target.value })}
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Product Description</Label>
              <Textarea
                id="description"
                placeholder="Enter a detailed description of the product..."
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Label htmlFor="status">
                Product Status <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value })}
              >
                <SelectTrigger className={errors.status ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && <p className="text-sm text-destructive">{errors.status}</p>}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-end">
              <Button type="button" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={(e) => handleSubmit(e, true)}
                disabled={isSubmitting}
              >
                Save as Draft
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save Product"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  )
}
