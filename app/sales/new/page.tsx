"use client"

import { useState, useEffect, useRef, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { AlertTriangle, Info, Check, ChevronRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { PageHeader } from "@/components/admin/page-header"
import { 
  getActiveSalesDays,
  getBatchesBySalesDayId,
  pharmacies,
  formatCurrency,
  getBatchById,
  getSalesDayById,
} from "@/lib/mock-data"
import { toast } from "sonner"

function NewSalePageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [salesDayId, setSalesDayId] = useState(searchParams.get("salesDay") || "")
  const [batchId, setBatchId] = useState(searchParams.get("batch") || "")
  const [pharmacyId, setPharmacyId] = useState("")
  const [actualSalePrice, setActualSalePrice] = useState("")
  const [quantitySold, setQuantitySold] = useState("")
  const [bonus, setBonus] = useState("")
  const [visitOnly, setVisitOnly] = useState(false)
  const [notes, setNotes] = useState("")
  const [batchSearch, setBatchSearch] = useState("")
  const [showBatchDropdown, setShowBatchDropdown] = useState(false)
  const batchDropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (batchDropdownRef.current && !batchDropdownRef.current.contains(event.target as Node)) {
        setShowBatchDropdown(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Current step tracking
  const currentStep = !salesDayId ? 1 : !pharmacyId ? 2 : !batchId ? 3 : 4

  const activeSalesDays = getActiveSalesDays()
  const availableBatches = salesDayId ? getBatchesBySalesDayId(salesDayId) : []
  const selectedBatch = batchId ? getBatchById(batchId) : null
  const selectedSalesDay = salesDayId ? getSalesDayById(salesDayId) : null
  const activePharmacies = pharmacies.filter(p => p.status === "Active")
  const selectedPharmacy = pharmacyId ? activePharmacies.find(p => p.id === pharmacyId) : null

  // Filter batches by search term
  const filteredBatches = availableBatches.filter(batch => {
    if (!batchSearch) return true
    const searchLower = batchSearch.toLowerCase()
    return (
      batch.productName.toLowerCase().includes(searchLower) ||
      batch.batchNumber.toLowerCase().includes(searchLower) ||
      batch.distributorName.toLowerCase().includes(searchLower)
    )
  })

  // Calculate totals
  const quantity = parseInt(quantitySold) || 0
  const price = parseFloat(actualSalePrice) || 0
  const total = quantity * price
  const priceDifference = selectedBatch ? price - selectedBatch.yarpaPrice : 0
  const isPriceBelowYarpa = selectedBatch && price > 0 && price < selectedBatch.yarpaPrice

  // Auto-populate price when batch is selected
  useEffect(() => {
    if (selectedBatch && !actualSalePrice) {
      setActualSalePrice(selectedBatch.yarpaPrice.toString())
    }
  }, [selectedBatch, actualSalePrice])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!salesDayId) {
      newErrors.salesDayId = "Please select a sales day"
    }
    if (!batchId) {
      newErrors.batchId = "Please select a product/batch"
    }
    if (!pharmacyId) {
      newErrors.pharmacyId = "Please select a pharmacy"
    }
    if (!actualSalePrice || parseFloat(actualSalePrice) <= 0) {
      newErrors.actualSalePrice = "Please enter a valid sale price"
    }
    if (!quantitySold || parseInt(quantitySold) <= 0) {
      newErrors.quantitySold = "Please enter a valid quantity"
    }
    if (selectedBatch && parseInt(quantitySold) > selectedBatch.unitsAvailable) {
      newErrors.quantitySold = `Cannot exceed available units (${selectedBatch.unitsAvailable})`
    }
    if (visitOnly && !notes.trim()) {
      newErrors.notes = "Internal Sales Notes is required when Visit Only is selected"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setShowConfirmDialog(true)
  }

  const handleConfirmSubmit = () => {
    // In a real app, this would save to the database
    toast.success("Sale recorded successfully!")
    router.push("/sales/history")
  }

  const handleSaveDraft = () => {
    if (!salesDayId || !batchId) {
      toast.error("Please select a sales day and product to save as draft")
      return
    }
    toast.success("Draft saved successfully")
  }

  // Step indicator component
  const StepIndicator = ({ step, label, isComplete, isCurrent }: { step: number; label: string; isComplete: boolean; isCurrent: boolean }) => (
    <div className="flex items-center gap-2">
      <div className={`flex size-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
        isComplete 
          ? "bg-emerald-600 text-white" 
          : isCurrent 
            ? "bg-primary text-primary-foreground" 
            : "bg-muted text-muted-foreground"
      }`}>
        {isComplete ? <Check className="size-4" /> : step}
      </div>
      <span className={`text-sm ${isCurrent ? "font-medium text-foreground" : "text-muted-foreground"}`}>
        {label}
      </span>
    </div>
  )

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader
        title="Record New Sale"
        description="Record a new sale transaction."
        breadcrumbs={[
          { label: "Sales", href: "/sales" },
          { label: "New Sale" },
        ]}
      />

      {/* Steps Progress */}
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-card p-4">
        <StepIndicator step={1} label="Sales Day" isComplete={!!salesDayId} isCurrent={currentStep === 1} />
        <ChevronRight className="size-4 text-muted-foreground" />
        <StepIndicator step={2} label="Pharmacy" isComplete={!!pharmacyId} isCurrent={currentStep === 2} />
        <ChevronRight className="size-4 text-muted-foreground" />
        <StepIndicator step={3} label="Product / Batch" isComplete={!!batchId} isCurrent={currentStep === 3} />
        <ChevronRight className="size-4 text-muted-foreground" />
        <StepIndicator step={4} label="Pricing & Quantity" isComplete={false} isCurrent={currentStep === 4} />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Sales Day Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className={`flex size-6 items-center justify-center rounded-full text-xs font-medium ${
                    salesDayId ? "bg-emerald-600 text-white" : "bg-primary text-primary-foreground"
                  }`}>
                    {salesDayId ? <Check className="size-3" /> : "1"}
                  </span>
                  Sales Day
                </CardTitle>
                <CardDescription>
                  Select a sales day that was defined by the Admin.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="salesDay">Sales Day *</Label>
                  <Select 
                    value={salesDayId} 
                    onValueChange={(value) => {
                      setSalesDayId(value)
                      setBatchId("") // Reset batch when sales day changes
                      setActualSalePrice("") // Reset price
                    }}
                  >
                    <SelectTrigger className={errors.salesDayId ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select a sales day" />
                    </SelectTrigger>
                    <SelectContent>
                      {activeSalesDays.map((sd) => (
                        <SelectItem key={sd.id} value={sd.id}>
                          {sd.date} ({sd.startTime} - {sd.endTime}) - {sd.status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.salesDayId && (
                    <p className="text-xs text-red-500">{errors.salesDayId}</p>
                  )}
                  {selectedSalesDay && (
                    <p className="text-xs text-muted-foreground">
                      Selected: {selectedSalesDay.date} ({selectedSalesDay.startTime} - {selectedSalesDay.endTime})
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Step 2: Pharmacy Selection - Only show after step 1 */}
            {salesDayId && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className={`flex size-6 items-center justify-center rounded-full text-xs font-medium ${
                      pharmacyId ? "bg-emerald-600 text-white" : currentStep >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      {pharmacyId ? <Check className="size-3" /> : "2"}
                    </span>
                    Pharmacy
                  </CardTitle>
                  <CardDescription>
                    Select the pharmacy making this purchase.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Label htmlFor="pharmacy">Pharmacy *</Label>
                    <Select value={pharmacyId} onValueChange={setPharmacyId}>
                      <SelectTrigger className={errors.pharmacyId ? "border-red-500" : ""}>
                        <SelectValue placeholder="Select a pharmacy" />
                      </SelectTrigger>
                      <SelectContent>
                        {activePharmacies.map((pharmacy) => (
                          <SelectItem key={pharmacy.id} value={pharmacy.id}>
                            {pharmacy.name} ({pharmacy.licenseNumber})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.pharmacyId && (
                      <p className="text-xs text-red-500">{errors.pharmacyId}</p>
                    )}
                    {selectedPharmacy && (
                      <p className="text-xs text-muted-foreground">
                        {selectedPharmacy.address}, {selectedPharmacy.city}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Product Selection - Only show after step 2 */}
            {salesDayId && pharmacyId && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className={`flex size-6 items-center justify-center rounded-full text-xs font-medium ${
                      batchId ? "bg-emerald-600 text-white" : currentStep >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      {batchId ? <Check className="size-3" /> : "3"}
                    </span>
                    Product / Batch
                  </CardTitle>
                  <CardDescription>
                    Select the product being sold from available batches.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="batch">Product / Batch *</Label>
                      <div className="relative" ref={batchDropdownRef}>
                        <Search className="absolute left-3 top-3 size-4 text-muted-foreground z-10" />
                        <Input
                          type="text"
                          value={batchSearch}
                          onChange={(e) => {
                            setBatchSearch(e.target.value)
                            setShowBatchDropdown(true)
                          }}
                          onFocus={() => setShowBatchDropdown(true)}
                          placeholder="Search by product name, batch number..."
                          className={`pl-9 ${errors.batchId ? "border-red-500" : ""}`}
                        />
                        {showBatchDropdown && (
                          <div className="absolute z-20 w-full mt-1 bg-background border border-border rounded-md shadow-lg max-h-60 overflow-auto">
                            {filteredBatches.length === 0 ? (
                              <div className="px-3 py-4 text-center text-sm text-muted-foreground">
                                No products found matching your search.
                              </div>
                            ) : (
                              filteredBatches.map((batch) => (
                                <button
                                  key={batch.id}
                                  type="button"
                                  className={`w-full px-3 py-2 text-left text-sm hover:bg-muted transition-colors ${
                                    batchId === batch.id ? "bg-muted font-medium" : ""
                                  }`}
                                  onClick={() => {
                                    setBatchId(batch.id)
                                    setBatchSearch(`${batch.productName} - ${batch.batchNumber}`)
                                    setShowBatchDropdown(false)
                                    setActualSalePrice("")
                                  }}
                                >
                                  <div className="font-medium">{batch.productName} - {batch.batchNumber}</div>
                                  <div className="text-xs text-muted-foreground">
                                    {batch.unitsAvailable} available | {batch.distributorName}
                                  </div>
                                </button>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                      {errors.batchId && (
                        <p className="text-xs text-red-500">{errors.batchId}</p>
                      )}
                    </div>

                    {selectedBatch && (
                      <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Type:</span>{" "}
                            <span className="font-medium">{selectedBatch.type}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Classification:</span>{" "}
                            <span className="font-medium">{selectedBatch.classification}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">THC:</span>{" "}
                            <span className="font-medium">{selectedBatch.thcPercent}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">CBD:</span>{" "}
                            <span className="font-medium">{selectedBatch.cbdPercent}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Size:</span>{" "}
                            <span className="font-medium">{selectedBatch.size}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Smell:</span>{" "}
                            <span className="font-medium">{selectedBatch.smell}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Units Available:</span>{" "}
                            <span className="font-medium">{selectedBatch.unitsAvailable}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Distributor:</span>{" "}
                            <span className="font-medium">{selectedBatch.distributorName}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Pricing and Quantity - Only show after step 3 */}
            {salesDayId && pharmacyId && batchId && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className={`flex size-6 items-center justify-center rounded-full text-xs font-medium ${
                      currentStep === 4 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}>
                      4
                    </span>
                    Pricing and Quantity
                  </CardTitle>
                  <CardDescription>
                    Enter the sale details.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* YARPA Price Display */}
                  {selectedBatch && (
                    <div className="space-y-2">
                      <Label>YARPA Price (Official)</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          value={formatCurrency(selectedBatch.yarpaPrice)}
                          disabled
                          className="bg-muted max-w-[200px]"
                        />
                        <span className="text-sm text-muted-foreground">
                          This is the official YARPA price set by Admin
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="actualSalePrice">Actual Sale Price *</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₪</span>
                        <Input
                          id="actualSalePrice"
                          type="number"
                          value={actualSalePrice}
                          onChange={(e) => setActualSalePrice(e.target.value)}
                          placeholder="0"
                          className={`pl-8 ${errors.actualSalePrice ? "border-red-500" : ""}`}
                          min="0"
                          step="0.01"
                        />
                      </div>
                      {errors.actualSalePrice && (
                        <p className="text-xs text-red-500">{errors.actualSalePrice}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantitySold">Quantity Sold *</Label>
                      <Input
                        id="quantitySold"
                        type="number"
                        value={quantitySold}
                        onChange={(e) => setQuantitySold(e.target.value)}
                        placeholder="0"
                        className={errors.quantitySold ? "border-red-500" : ""}
                        min="1"
                        max={selectedBatch?.unitsAvailable}
                      />
                      {errors.quantitySold && (
                        <p className="text-xs text-red-500">{errors.quantitySold}</p>
                      )}
                      {selectedBatch && (
                        <p className="text-xs text-muted-foreground">
                          Max available: {selectedBatch.unitsAvailable} units
                        </p>
                      )}
                    </div>
                  </div>

                  {isPriceBelowYarpa && (
                    <Alert className="bg-amber-50 border-amber-600">
                      <AlertTriangle className="size-4 text-amber-600" />
                      <AlertTitle className="text-amber-800">Price Below YARPA</AlertTitle>
                      <AlertDescription className="text-amber-700">
                        The actual sale price ({formatCurrency(price)}) is lower than the YARPA price ({formatCurrency(selectedBatch.yarpaPrice)}).
                        Difference: {formatCurrency(priceDifference)}
                      </AlertDescription>
                    </Alert>
                  )}

                  {/* Bonus */}
                  <div className="space-y-2">
                    <Label htmlFor="bonus">Bonus</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="bonus"
                        type="number"
                        value={bonus}
                        onChange={(e) => setBonus(e.target.value)}
                        placeholder="0"
                        className="max-w-[120px]"
                        min="0"
                      />
                      <span className="text-sm text-muted-foreground">Units</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Bonus units given to the pharmacy
                    </p>
                  </div>

                  {/* Visit Only Checkbox */}
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="visitOnly" 
                      checked={visitOnly}
                      onCheckedChange={(checked) => setVisitOnly(checked === true)}
                    />
                    <Label htmlFor="visitOnly" className="cursor-pointer">
                      Visit Only
                    </Label>
                  </div>

                  {/* Notes */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">
                      Internal Sales Notes {visitOnly && <span className="text-red-500">*</span>}
                    </Label>
                    <Textarea
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={visitOnly ? "Required when Visit Only is selected..." : "Optional notes about this sale..."}
                      rows={3}
                      className={errors.notes ? "border-red-500" : ""}
                    />
                    {errors.notes && (
                      <p className="text-xs text-red-500">{errors.notes}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="space-y-6">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Sale Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Show selected items */}
                <div className="space-y-2">
                  {selectedSalesDay && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sales Day</span>
                      <span className="font-medium">{selectedSalesDay.date}</span>
                    </div>
                  )}
                  {selectedPharmacy && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Pharmacy</span>
                      <span className="font-medium">{selectedPharmacy.name}</span>
                    </div>
                  )}
                  {selectedBatch && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Product</span>
                        <span className="font-medium">{selectedBatch.productName}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Batch</span>
                        <span className="font-mono text-xs">{selectedBatch.batchNumber}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">YARPA Price</span>
                        <span>{formatCurrency(selectedBatch.yarpaPrice)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Sale Price</span>
                        <span className={isPriceBelowYarpa ? "text-amber-600" : ""}>
                          {formatCurrency(price)}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Quantity</span>
                        <span>{quantity} units</span>
                      </div>
                      {bonus && parseInt(bonus) > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Bonus</span>
                          <span>{bonus} units</span>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {selectedBatch && quantity > 0 && (
                  <>
                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between">
                        <span className="font-medium">Total</span>
                        <span className="text-xl font-bold">{formatCurrency(total)}</span>
                      </div>
                      {priceDifference !== 0 && (
                        <div className="flex justify-between text-sm mt-1">
                          <span className="text-muted-foreground">YARPA Diff</span>
                          <span className={priceDifference < 0 ? "text-red-500" : "text-emerald-600"}>
                            {priceDifference >= 0 ? "+" : ""}{formatCurrency(priceDifference)}/unit
                          </span>
                        </div>
                      )}
                    </div>

                    <Alert className="bg-blue-50 border-blue-600">
                      <Info className="size-4 text-blue-600" />
                      <AlertDescription className="text-blue-800 text-xs">
                        After submission, the batch quantity will be reduced by {quantity} units.
                      </AlertDescription>
                    </Alert>
                  </>
                )}

                {!selectedBatch && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Complete the steps to see the summary.
                  </p>
                )}

                <div className="flex flex-col gap-2 pt-4">
                  <Button type="submit" disabled={!selectedBatch || !quantity}>
                    {visitOnly ? "Save Offer" : "Submit Sale"}
                  </Button>
                  <Button type="button" variant="outline" onClick={handleSaveDraft} disabled={!salesDayId}>
                    Save as Draft
                  </Button>
                  <Button type="button" variant="ghost" asChild>
                    <Link href="/sales">Cancel</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Sale</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-3">
                <p>Please confirm the following sale details:</p>
                <div className="rounded-lg bg-muted p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Sales Day:</span>
                    <span className="font-medium">{selectedSalesDay?.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pharmacy:</span>
                    <span className="font-medium">{selectedPharmacy?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Product:</span>
                    <span className="font-medium">{selectedBatch?.productName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Batch:</span>
                    <span className="font-mono">{selectedBatch?.batchNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity:</span>
                    <span className="font-medium">{quantity} units</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Unit Price:</span>
                    <span className="font-medium">{formatCurrency(price)}</span>
                  </div>
                  <div className="flex justify-between font-medium text-base border-t border-border pt-2 mt-2">
                    <span>Total:</span>
                    <span>{formatCurrency(total)}</span>
                  </div>
                </div>
                {isPriceBelowYarpa && (
                  <p className="text-amber-600 text-sm">
                    Note: Sale price is below YARPA price
                  </p>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Go Back</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmSubmit}>
              Confirm Sale
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export default function NewSalePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
      <NewSalePageContent />
    </Suspense>
  )
}
