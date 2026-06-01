"use client"

import { useState } from "react"
import { Plus, CalendarDays, List, ChevronLeft, ChevronRight } from "lucide-react"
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/admin/page-header"
import { StatusBadge } from "@/components/admin/status-badge"
import { DataTable, Column } from "@/components/admin/data-table"
import { salesDays, batches } from "@/lib/mock-data"
import type { SalesDay } from "@/lib/types"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const columns: Column<SalesDay>[] = [
  {
    key: "date",
    header: "Sales Date",
    cell: (sd) => (
      <span className="font-medium">
        {new Date(sd.date).toLocaleDateString("en-US", { 
          weekday: "short", 
          year: "numeric",
          month: "short", 
          day: "numeric" 
        })}
      </span>
    ),
  },
  {
    key: "startTime",
    header: "Start Time",
    cell: (sd) => sd.startTime,
  },
  {
    key: "endTime",
    header: "End Time",
    cell: (sd) => sd.endTime,
  },
  {
    key: "batches",
    header: "Related Batches",
    cell: (sd) => (
      <div className="flex gap-1 flex-wrap">
        {sd.batchIds.map((id) => {
          const batch = batches.find(b => b.id === id)
          return batch ? (
            <span key={id} className="text-xs bg-muted px-2 py-0.5 rounded">
              {batch.batchNumber}
            </span>
          ) : null
        })}
      </div>
    ),
  },
  {
    key: "status",
    header: "Status",
    cell: (sd) => <StatusBadge status={sd.status} />,
  },
  {
    key: "notes",
    header: "Notes",
    cell: (sd) => (
      <span className="text-muted-foreground text-sm line-clamp-1">
        {sd.notes || "—"}
      </span>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    cell: (sd) => (
      <div className="flex gap-2">
        <Button variant="ghost" size="sm">View</Button>
        <Button variant="ghost" size="sm">Edit</Button>
        {sd.status === "Scheduled" && (
          <Button variant="ghost" size="sm" className="text-red-400">Cancel</Button>
        )}
        {sd.status === "Active" && (
          <Button variant="ghost" size="sm" className="text-emerald-400">Complete</Button>
        )}
      </div>
    ),
  },
]

interface FormData {
  date: string
  startTime: string
  endTime: string
  batchIds: string[]
  status: string
  notes: string
}

// Calendar Component
function CalendarView({ salesDays, currentMonth, onMonthChange }: { 
  salesDays: SalesDay[]
  currentMonth: Date
  onMonthChange: (date: Date) => void 
}) {
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDay = firstDay.getDay()
  
  const days = []
  for (let i = 0; i < startingDay; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }
  
  const getSalesDaysForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return salesDays.filter(sd => sd.date === dateStr)
  }

  const prevMonth = () => {
    onMonthChange(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    onMonthChange(new Date(year, month + 1, 1))
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </CardTitle>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={prevMonth}>
              <ChevronLeft className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={nextMonth}>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="p-2 text-center text-xs font-medium text-muted-foreground">
              {day}
            </div>
          ))}
          {days.map((day, index) => {
            const daySalesDays = day ? getSalesDaysForDate(day) : []
            const today = new Date()
            const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
            
            return (
              <div
                key={index}
                className={cn(
                  "min-h-[80px] rounded-lg border border-border p-1",
                  day ? "bg-card" : "bg-transparent border-transparent",
                  isToday && "ring-1 ring-foreground"
                )}
              >
                {day && (
                  <>
                    <div className="text-sm text-muted-foreground mb-1">{day}</div>
                    <div className="space-y-1">
                      {daySalesDays.map((sd) => (
                        <div
                          key={sd.id}
                          className={cn(
                            "text-xs px-1 py-0.5 rounded truncate",
                            sd.status === "Scheduled" && "bg-blue-500/20 text-blue-400",
                            sd.status === "Active" && "bg-emerald-500/20 text-emerald-400",
                            sd.status === "Completed" && "bg-zinc-500/20 text-zinc-400",
                            sd.status === "Cancelled" && "bg-red-500/20 text-red-400"
                          )}
                        >
                          {sd.startTime}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

export default function SalesDaysPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4, 1)) // May 2026
  const [formData, setFormData] = useState<FormData>({
    date: "",
    startTime: "09:00",
    endTime: "17:00",
    batchIds: [],
    status: "Scheduled",
    notes: "",
  })

  const availableBatches = batches.filter(b => 
    b.status === "Active" || b.status === "Waiting for Sales Day"
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.date || !formData.startTime || !formData.endTime || formData.batchIds.length === 0) {
      toast.error("Please fill in all required fields and select at least one batch")
      return
    }

    toast.success("Sales day created successfully")
    setIsDialogOpen(false)
    setFormData({
      date: "",
      startTime: "09:00",
      endTime: "17:00",
      batchIds: [],
      status: "Scheduled",
      notes: "",
    })
  }

  const toggleBatch = (batchId: string) => {
    setFormData(prev => ({
      ...prev,
      batchIds: prev.batchIds.includes(batchId)
        ? prev.batchIds.filter(id => id !== batchId)
        : [...prev.batchIds, batchId]
    }))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Days Calendar"
        description="Schedule and manage specific sales days for selected batches."
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Warehouse", href: "/admin/warehouse" },
          { label: "Sales Days" },
        ]}
        actions={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-1 size-4" />
                Add Sales Day
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <form onSubmit={handleSubmit}>
                <DialogHeader>
                  <DialogTitle>Add New Sales Day</DialogTitle>
                  <DialogDescription>
                    Schedule a new sales day and assign batches that will be available.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">
                      Sales Date <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="startTime">
                        Start Time <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="startTime"
                        type="time"
                        value={formData.startTime}
                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endTime">
                        End Time <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="endTime"
                        type="time"
                        value={formData.endTime}
                        onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>
                      Select Related Batches <span className="text-destructive">*</span>
                    </Label>
                    <div className="max-h-[200px] overflow-auto rounded-lg border border-border p-2 space-y-2">
                      {availableBatches.length === 0 ? (
                        <p className="text-sm text-muted-foreground p-2">No available batches</p>
                      ) : (
                        availableBatches.map((batch) => (
                          <label
                            key={batch.id}
                            className={cn(
                              "flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors",
                              formData.batchIds.includes(batch.id) 
                                ? "bg-accent" 
                                : "hover:bg-muted"
                            )}
                          >
                            <input
                              type="checkbox"
                              checked={formData.batchIds.includes(batch.id)}
                              onChange={() => toggleBatch(batch.id)}
                              className="size-4"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-sm">{batch.batchNumber}</div>
                              <div className="text-xs text-muted-foreground truncate">
                                {batch.productName} • {batch.unitsAvailable} units
                              </div>
                            </div>
                            <StatusBadge status={batch.status} />
                          </label>
                        ))
                      )}
                    </div>
                    {formData.batchIds.length > 0 && (
                      <p className="text-xs text-muted-foreground">
                        {formData.batchIds.length} batch{formData.batchIds.length > 1 ? "es" : ""} selected
                      </p>
                    )}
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
                        <SelectItem value="Scheduled">Scheduled</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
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
                  <Button type="submit">Add Sales Day</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <Tabs defaultValue="calendar" className="w-full">
        <TabsList>
          <TabsTrigger value="calendar" className="gap-2">
            <CalendarDays className="size-4" />
            Calendar View
          </TabsTrigger>
          <TabsTrigger value="list" className="gap-2">
            <List className="size-4" />
            List View
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="calendar" className="mt-4">
          <CalendarView 
            salesDays={salesDays} 
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
          />
        </TabsContent>
        
        <TabsContent value="list" className="mt-4">
          <DataTable
            columns={columns}
            data={salesDays}
            emptyMessage="No sales days scheduled."
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
