"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { Upload, X, Image as ImageIcon, Video, Calendar as CalendarIcon } from "lucide-react"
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
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { PageHeader } from "@/components/admin/page-header"
import { products, distributors } from "@/lib/mock-data"
import type { BatchStatus } from "@/lib/types"
import { toast } from "sonner"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface FormData {
  productId: string
  batchNumber: string
  size: string
  smell: string
  description: string
  thcPercent: string
  cbdPercent: string
  unitsQuantity: string
  yarpaPrice: string
  distributorId: string
  openingDate: string
  salesStartDate: Date | undefined
  salesEndDate: Date | undefined
  status: BatchStatus | ""
  notes: string
}

interface FormErrors {
  productId?: string
  batchNumber?: string
  unitsQuantity?: string
  yarpaPrice?: string
  distributorId?: string
  openingDate?: string
  salesDates?: string
  status?: string
}

export default function NewBatchPage() {
  const router = useRouter()
  const today = new Date().toISOString().split('T')[0]
  const imageInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState<FormData>({
    productId: "",
    batchNumber: "",
    size: "",
    smell: "",
    description: "",
    thcPercent: "",
    cbdPercent: "",
    unitsQuantity: "",
    yarpaPrice: "",
    distributorId: "",
    openingDate: today,
    salesStartDate: undefined,
    salesEndDate: undefined,
    status: "",
    notes: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [images, setImages] = useState<{ file: File; preview: string }[]>([])
  const [video, setVideo] = useState<{ file: File; name: string } | null>(null)

  const selectedProduct = products.find(p => p.id === formData.productId)

  const validateForm = (isPublish = false): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.productId) {
      newErrors.productId = "Product is required"
    }
    if (!formData.batchNumber.trim()) {
      newErrors.batchNumber = "Batch number is required"
    }
    if (!formData.unitsQuantity || isNaN(Number(formData.unitsQuantity)) || Number(formData.unitsQuantity) <= 0) {
      newErrors.unitsQuantity = "Valid units quantity is required"
    }
    if (!formData.yarpaPrice || isNaN(Number(formData.yarpaPrice)) || Number(formData.yarpaPrice) <= 0) {
      newErrors.yarpaPrice = "Valid YARPA price is required"
    }
    if (!formData.distributorId) {
      newErrors.distributorId = "Distributor is required"
    }
    if (!formData.openingDate) {
      newErrors.openingDate = "Opening date is required"
    }
    if (isPublish && !formData.salesStartDate) {
      newErrors.salesDates = "At least one sales day is required to publish"
    }
    if (!formData.status) {
      newErrors.status = "Status is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent, action: "save" | "draft" | "publish") => {
    e.preventDefault()
    
    if (action === "publish" && !validateForm(true)) {
      toast.error("Please fix the validation errors")
      return
    }
    
    if (action === "save" && !validateForm(false)) {
      toast.error("Please fix the validation errors")
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const messages = {
      save: "Batch saved successfully",
      draft: "Batch saved as draft",
      publish: "Batch published successfully"
    }
    toast.success(messages[action])
    router.push("/admin/warehouse/batches")
  }

  const handleCancel = () => {
    router.push("/admin/warehouse/batches")
  }

  const generateBatchNumber = () => {
    const year = new Date().getFullYear()
    const random = Math.floor(Math.random() * 900) + 100
    setFormData({ ...formData, batchNumber: `BATCH-${year}-${random}` })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    if (images.length + files.length > 4) {
      toast.error("Maximum 4 images allowed")
      return
    }

    const newImages = Array.from(files).map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }))

    setImages([...images, ...newImages])
  }

  const removeImage = (index: number) => {
    const newImages = [...images]
    URL.revokeObjectURL(newImages[index].preview)
    newImages.splice(index, 1)
    setImages(newImages)
  }

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (video) {
      toast.error("Only one video allowed. Remove the current video first.")
      return
    }

    setVideo({ file, name: file.name })
  }

  const removeVideo = () => {
    setVideo(null)
  }

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Open New Batch"
        description="Create a new inventory batch with product media and sales schedule."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Warehouse", href: "/admin/warehouse" },
          { label: "Batches", href: "/admin/warehouse/batches" },
          { label: "New Batch" },
        ]}
      />

      <form onSubmit={(e) => handleSubmit(e, "save")}>
        <div className="space-y-6">
          {/* Section 1: Batch Information */}
          <Card>
            <CardHeader>
              <CardTitle>1. Batch Information</CardTitle>
              <CardDescription>
                Enter the basic details for the new inventory batch.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Batch Number */}
              <div className="space-y-2">
                <Label htmlFor="batchNumber">
                  Batch Number <span className="text-destructive">*</span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="batchNumber"
                    placeholder="e.g., BATCH-2026-001"
                    value={formData.batchNumber}
                    onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
                    className={errors.batchNumber ? "border-destructive" : ""}
                  />
                  <Button type="button" variant="secondary" onClick={generateBatchNumber}>
                    Generate
                  </Button>
                </div>
                {errors.batchNumber && <p className="text-sm text-destructive">{errors.batchNumber}</p>}
              </div>

              {/* Select Product */}
              <div className="space-y-2">
                <Label htmlFor="productId">
                  Product Name <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.productId}
                  onValueChange={(value) => setFormData({ ...formData, productId: value })}
                >
                  <SelectTrigger className={errors.productId ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select a product" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.filter(p => p.status === "Active").map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name} ({product.type} - {product.classification})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.productId && <p className="text-sm text-destructive">{errors.productId}</p>}
              </div>

              {/* Product Info Display */}
              {selectedProduct && (
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-3">
                  <h4 className="text-sm font-medium text-foreground">Product Reference (Read-Only)</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Name:</span>{" "}
                      <span className="font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>{" "}
                      <span className="font-medium">{selectedProduct.type}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Classification:</span>{" "}
                      <span className="font-medium">{selectedProduct.classification}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Size and Smell */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="size">Size</Label>
                  <Select
                    value={formData.size}
                    onValueChange={(value) => setFormData({ ...formData, size: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="B">B</SelectItem>
                      <SelectItem value="Mini">Mini</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="smell">Smell</Label>
                  <Select
                    value={formData.smell}
                    onValueChange={(value) => setFormData({ ...formData, smell: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select smell" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Diesel">Diesel</SelectItem>
                      <SelectItem value="Grass">Grass</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Product Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Product / Strain Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the product characteristics, effects, recommended use..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* Batch THC and CBD */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Label className="text-base">Batch THC % and CBD %</Label>
                </div>
                <p className="text-xs text-muted-foreground -mt-1">
                  These values belong to the specific batch and may differ between batches of the same product.
                </p>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="thcPercent">
                      Batch THC (%)
                    </Label>
                    <div className="relative">
                      <Input
                        id="thcPercent"
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        placeholder="e.g., 22.5"
                        value={formData.thcPercent}
                        onChange={(e) => setFormData({ ...formData, thcPercent: e.target.value })}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cbdPercent">
                      Batch CBD (%)
                    </Label>
                    <div className="relative">
                      <Input
                        id="cbdPercent"
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        placeholder="e.g., 3.2"
                        value={formData.cbdPercent}
                        onChange={(e) => setFormData({ ...formData, cbdPercent: e.target.value })}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Media */}
          <Card>
            <CardHeader>
              <CardTitle>2. Media</CardTitle>
              <CardDescription>
                Upload product images and video for this batch.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Images */}
              <div className="space-y-2">
                <Label>Upload Images (Max 4)</Label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {images.map((img, index) => (
                    <div key={index} className="relative aspect-square rounded-lg border border-border overflow-hidden bg-muted">
                      <img src={img.preview} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 size-6"
                        onClick={() => removeImage(index)}
                      >
                        <X className="size-3" />
                      </Button>
                    </div>
                  ))}
                  {images.length < 4 && (
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      className="aspect-square rounded-lg border-2 border-dashed border-border hover:border-muted-foreground transition-colors flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
                    >
                      <ImageIcon className="size-8" />
                      <span className="text-xs">Add Image</span>
                    </button>
                  )}
                </div>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <p className="text-xs text-muted-foreground">Supported formats: JPG, PNG, WebP. Max 4 images.</p>
              </div>

              {/* Video */}
              <div className="space-y-2">
                <Label>Upload Video (Max 1)</Label>
                {video ? (
                  <div className="flex items-center gap-3 p-3 rounded-lg border border-border bg-muted/50">
                    <Video className="size-5 text-muted-foreground" />
                    <span className="flex-1 truncate text-sm">{video.name}</span>
                    <Button type="button" variant="ghost" size="icon" onClick={removeVideo}>
                      <X className="size-4" />
                    </Button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => videoInputRef.current?.click()}
                    className="w-full p-4 rounded-lg border-2 border-dashed border-border hover:border-muted-foreground transition-colors flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <Upload className="size-5" />
                    <span>Click to upload video</span>
                  </button>
                )}
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={handleVideoUpload}
                />
                <p className="text-xs text-muted-foreground">Supported formats: MP4, WebM. Max 1 video.</p>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Pricing and Quantity */}
          <Card>
            <CardHeader>
              <CardTitle>3. Pricing and Quantity</CardTitle>
              <CardDescription>
                Set the inventory quantity and official YARPA price.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="unitsQuantity">
                    Quantity of Units <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="unitsQuantity"
                    type="number"
                    min="1"
                    placeholder="e.g., 500"
                    value={formData.unitsQuantity}
                    onChange={(e) => setFormData({ ...formData, unitsQuantity: e.target.value })}
                    className={errors.unitsQuantity ? "border-destructive" : ""}
                  />
                  {errors.unitsQuantity && <p className="text-sm text-destructive">{errors.unitsQuantity}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="yarpaPrice">
                    YARPA Price (₪) <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₪</span>
                    <Input
                      id="yarpaPrice"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="e.g., 120"
                      value={formData.yarpaPrice}
                      onChange={(e) => setFormData({ ...formData, yarpaPrice: e.target.value })}
                      className={`pl-8 ${errors.yarpaPrice ? "border-destructive" : ""}`}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Official YARPA price defined by Admin</p>
                  {errors.yarpaPrice && <p className="text-sm text-destructive">{errors.yarpaPrice}</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Distributor */}
          <Card>
            <CardHeader>
              <CardTitle>4. Distributor</CardTitle>
              <CardDescription>
                Select the distributor for this batch.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="distributorId">
                  Distributor <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.distributorId}
                  onValueChange={(value) => setFormData({ ...formData, distributorId: value })}
                >
                  <SelectTrigger className={errors.distributorId ? "border-destructive" : ""}>
                    <SelectValue placeholder="Select a distributor" />
                  </SelectTrigger>
                  <SelectContent>
                    {distributors.filter(d => d.status === "Active").map((distributor) => (
                      <SelectItem key={distributor.id} value={distributor.id}>
                        {distributor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.distributorId && <p className="text-sm text-destructive">{errors.distributorId}</p>}
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Sales Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>5. Sales Calendar</CardTitle>
              <CardDescription>
                Define when this batch will be available for sale. Select a single day or a date range.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Sales Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !formData.salesStartDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 size-4" />
                        {formData.salesStartDate ? format(formData.salesStartDate, "PPP") : "Select start date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.salesStartDate}
                        onSelect={(date) => setFormData({ ...formData, salesStartDate: date })}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Sales End Date (Optional)</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !formData.salesEndDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 size-4" />
                        {formData.salesEndDate ? format(formData.salesEndDate, "PPP") : "Select end date (or leave for single day)"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={formData.salesEndDate}
                        onSelect={(date) => setFormData({ ...formData, salesEndDate: date })}
                        disabled={(date) => date < (formData.salesStartDate || new Date())}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {formData.salesStartDate && (
                <div className="rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
                  <p className="text-sm text-blue-400">
                    <strong>Selected Sales Period:</strong>{" "}
                    {format(formData.salesStartDate, "PPP")}
                    {formData.salesEndDate && ` to ${format(formData.salesEndDate, "PPP")}`}
                    {!formData.salesEndDate && " (Single day)"}
                  </p>
                </div>
              )}

              {errors.salesDates && <p className="text-sm text-destructive">{errors.salesDates}</p>}
            </CardContent>
          </Card>

          {/* Section 6: Status and Notes */}
          <Card>
            <CardHeader>
              <CardTitle>6. Status and Notes</CardTitle>
              <CardDescription>
                Set the batch status and add any internal notes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="openingDate">
                    Opening Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="openingDate"
                    type="date"
                    value={formData.openingDate}
                    onChange={(e) => setFormData({ ...formData, openingDate: e.target.value })}
                    className={errors.openingDate ? "border-destructive" : ""}
                  />
                  {errors.openingDate && <p className="text-sm text-destructive">{errors.openingDate}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">
                    Batch Status <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: BatchStatus) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger className={errors.status ? "border-destructive" : ""}>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Draft">Draft</SelectItem>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Scheduled">Scheduled</SelectItem>
                      <SelectItem value="Frozen">Frozen</SelectItem>
                      <SelectItem value="Sold Out">Sold Out</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && <p className="text-sm text-destructive">{errors.status}</p>}
                </div>
              </div>

              {/* Internal Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Internal Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Add any internal notes about this batch..."
                  rows={4}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={(e) => handleSubmit(e, "draft")}
              disabled={isSubmitting}
            >
              Save as Draft
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Batch"}
            </Button>
            <Button
              type="button"
              onClick={(e) => handleSubmit(e, "publish")}
              disabled={isSubmitting}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Publish Batch
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
