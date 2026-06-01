import type { Product, Batch, Distributor, SalesDay, Pharmacy, SalesUser, SaleRecord } from "./types"

export const products: Product[] = [
  {
    id: "prod-1",
    name: "Green Dream Flower",
    type: "Flower",
    strain: "Green Dream",
    classification: "Hybrid",
    thcPercent: 20,
    cbdPercent: 1,
    description: "Premium hybrid flower with balanced effects. Suitable for daytime and evening use.",
    status: "Active",
    images: [],
    createdAt: "2026-01-15",
  },
  {
    id: "prod-2",
    name: "Calm Night Oil",
    type: "Oil",
    strain: "Calm Night",
    classification: "Indica",
    thcPercent: 18,
    cbdPercent: 2,
    description: "Full-spectrum oil designed for evening use. Promotes relaxation and restful sleep.",
    status: "Active",
    images: [],
    createdAt: "2026-02-01",
  },
  {
    id: "prod-3",
    name: "Morning Boost Pre-rolls",
    type: "Pre-rolls",
    strain: "Morning Boost",
    classification: "Sativa",
    thcPercent: 22,
    cbdPercent: 0.5,
    description: "Energizing pre-rolls for daytime use. Enhances focus and creativity.",
    status: "Active",
    images: [],
    createdAt: "2026-02-20",
  },
  {
    id: "prod-4",
    name: "Balance Hybrid Oil",
    type: "Oil",
    strain: "Balance",
    classification: "Hybrid",
    thcPercent: 15,
    cbdPercent: 5,
    description: "Balanced THC:CBD ratio oil for therapeutic use throughout the day.",
    status: "Inactive",
    images: [],
    createdAt: "2026-03-01",
  },
]

export const distributors: Distributor[] = [
  {
    id: "dist-1",
    name: "Med Distribution Ltd.",
    contactPerson: "David Cohen",
    phone: "03-5555555",
    email: "david@med-distribution.com",
    status: "Active",
    notes: "Primary distributor for Tel Aviv region. Reliable delivery schedules.",
  },
  {
    id: "dist-2",
    name: "Pharma Logistics Ltd.",
    contactPerson: "Sarah Levi",
    phone: "03-6666666",
    email: "sarah@pharmalogistics.com",
    status: "Active",
    notes: "Nationwide coverage. Specialized in cold chain logistics.",
  },
  {
    id: "dist-3",
    name: "Northern Medical Supply",
    contactPerson: "Michael Avraham",
    phone: "04-7777777",
    email: "michael@northernmed.com",
    status: "Active",
    notes: "Coverage for Haifa and northern regions.",
  },
]

export const pharmacies: Pharmacy[] = [
  {
    id: "pharm-1",
    name: "Health Plus Pharmacy",
    licenseNumber: "PH-123456",
    contactPerson: "Dr. Rachel Green",
    phone: "03-1234567",
    email: "rachel@healthplus.co.il",
    address: "123 Rothschild Blvd, Tel Aviv",
    status: "Active",
    notes: "High-volume pharmacy. Preferred partner.",
    createdAt: "2025-06-15",
  },
  {
    id: "pharm-2",
    name: "Green Care Pharmacy",
    licenseNumber: "PH-654321",
    contactPerson: "Dr. Yossi Mizrahi",
    phone: "03-7654321",
    email: "yossi@greencare.co.il",
    address: "45 Dizengoff St, Tel Aviv",
    status: "Active",
    notes: "Specialized in medical cannabis products.",
    createdAt: "2025-07-20",
  },
  {
    id: "pharm-3",
    name: "Central Medical Pharmacy",
    licenseNumber: "PH-789012",
    contactPerson: "Dr. Miriam Levy",
    phone: "02-9876543",
    email: "miriam@centralmed.co.il",
    address: "78 Jaffa Rd, Jerusalem",
    status: "Active",
    notes: "Jerusalem region primary partner.",
    createdAt: "2025-08-10",
  },
  {
    id: "pharm-4",
    name: "Northern Wellness Pharmacy",
    licenseNumber: "PH-345678",
    contactPerson: "Dr. Avi Katz",
    phone: "04-5551234",
    email: "avi@northernwellness.co.il",
    address: "22 Herzl St, Haifa",
    status: "Pending Approval",
    notes: "New partner application in review.",
    createdAt: "2026-04-01",
  },
]

export const salesUsers: SalesUser[] = [
  {
    id: "su-1",
    fullName: "Daniel Cohen",
    email: "daniel@formosa.co.il",
    phone: "050-1234567",
    status: "Active",
    notes: "Senior sales representative. Tel Aviv region.",
    createdAt: "2025-03-15",
    lastLogin: "2026-05-13T08:30:00",
  },
  {
    id: "su-2",
    fullName: "Maya Levi",
    email: "maya@formosa.co.il",
    phone: "050-7654321",
    status: "Active",
    notes: "Sales representative. Central region.",
    createdAt: "2025-06-01",
    lastLogin: "2026-05-13T09:15:00",
  },
  {
    id: "su-3",
    fullName: "Noam Ben-David",
    email: "noam@formosa.co.il",
    phone: "050-9876543",
    status: "Active",
    notes: "Sales representative. Northern region.",
    createdAt: "2025-09-10",
    lastLogin: "2026-05-12T16:45:00",
  },
  {
    id: "su-4",
    fullName: "Tamar Shapiro",
    email: "tamar@formosa.co.il",
    phone: "050-1112222",
    status: "Inactive",
    notes: "On leave. Expected return Q3 2026.",
    createdAt: "2025-04-20",
    lastLogin: "2026-03-15T14:00:00",
  },
]

export const batches: Batch[] = [
  {
    id: "batch-1",
    batchNumber: "BATCH-2026-001",
    productId: "prod-1",
    productName: "Green Dream Flower",
    strain: "Green Dream",
    type: "Flower",
    classification: "Hybrid",
    thcPercent: 20,
    cbdPercent: 1,
    size: "A",
    smell: "Diesel",
    unitsAvailable: 465,
    initialUnits: 500,
    yarpaPrice: 120,
    distributorId: "dist-1",
    distributorName: "Med Distribution Ltd.",
    openingDate: "2026-05-01",
    salesStartDate: "2026-05-20",
    salesEndDate: "2026-05-31",
    status: "Active",
    images: [],
    notes: "First batch of Q2 production.",
  },
  {
    id: "batch-2",
    batchNumber: "BATCH-2026-002",
    productId: "prod-2",
    productName: "Calm Night Oil",
    strain: "Calm Night",
    type: "Oil",
    classification: "Indica",
    thcPercent: 18,
    cbdPercent: 2,
    size: "B",
    smell: "Grass",
    unitsAvailable: 300,
    initialUnits: 300,
    yarpaPrice: 115,
    distributorId: "dist-2",
    distributorName: "Pharma Logistics Ltd.",
    openingDate: "2026-05-10",
    salesStartDate: "2026-05-25",
    salesEndDate: "2026-05-25",
    status: "Scheduled",
    images: [],
    notes: "Promotional batch with adjusted pricing.",
  },
  {
    id: "batch-3",
    batchNumber: "BATCH-2026-003",
    productId: "prod-2",
    productName: "Calm Night Oil",
    strain: "Calm Night",
    type: "Oil",
    classification: "Indica",
    thcPercent: 18,
    cbdPercent: 2,
    size: "A",
    smell: "Diesel",
    unitsAvailable: 700,
    initialUnits: 700,
    yarpaPrice: 118,
    distributorId: "dist-1",
    distributorName: "Med Distribution Ltd.",
    openingDate: "2026-05-15",
    salesStartDate: "2026-06-01",
    salesEndDate: "2026-06-15",
    status: "Draft",
    images: [],
    notes: "Awaiting quality control approval.",
  },
  {
    id: "batch-4",
    batchNumber: "BATCH-2026-004",
    productId: "prod-3",
    productName: "Morning Boost Pre-rolls",
    strain: "Morning Boost",
    type: "Pre-rolls",
    classification: "Sativa",
    thcPercent: 22,
    cbdPercent: 0.5,
    size: "Mini",
    smell: "Grass",
    unitsAvailable: 45,
    initialUnits: 200,
    yarpaPrice: 95,
    distributorId: "dist-3",
    distributorName: "Northern Medical Supply",
    openingDate: "2026-04-01",
    salesStartDate: "2026-05-13",
    salesEndDate: "2026-05-20",
    status: "Active",
    images: [],
    notes: "Low stock - reorder recommended.",
  },
  {
    id: "batch-5",
    batchNumber: "BATCH-2026-005",
    productId: "prod-2",
    productName: "Calm Night Oil",
    strain: "Calm Night",
    type: "Oil",
    classification: "Indica",
    thcPercent: 18,
    cbdPercent: 2,
    size: "B",
    smell: "Diesel",
    unitsAvailable: 0,
    initialUnits: 400,
    yarpaPrice: 120,
    distributorId: "dist-2",
    distributorName: "Pharma Logistics Ltd.",
    openingDate: "2026-03-01",
    salesStartDate: "2026-04-01",
    salesEndDate: "2026-04-30",
    status: "Sold Out",
    images: [],
    notes: "Batch depleted. Restock scheduled for next month.",
  },
]

export const salesDays: SalesDay[] = [
  {
    id: "sd-1",
    date: "2026-05-13",
    startTime: "09:00",
    endTime: "17:00",
    batchIds: ["batch-1", "batch-4"],
    status: "Active",
    notes: "Today - Regular sales day for active batches.",
  },
  {
    id: "sd-2",
    date: "2026-05-14",
    startTime: "10:00",
    endTime: "16:00",
    batchIds: ["batch-1", "batch-4"],
    status: "Scheduled",
    notes: "Tomorrow - Active batches available.",
  },
  {
    id: "sd-3",
    date: "2026-05-20",
    startTime: "09:00",
    endTime: "18:00",
    batchIds: ["batch-1"],
    status: "Scheduled",
    notes: "Flower-only sales day.",
  },
  {
    id: "sd-4",
    date: "2026-05-25",
    startTime: "09:00",
    endTime: "18:00",
    batchIds: ["batch-2"],
    status: "Scheduled",
    notes: "Promotional sales event.",
  },
  {
    id: "sd-5",
    date: "2026-05-12",
    startTime: "09:00",
    endTime: "17:00",
    batchIds: ["batch-1", "batch-4"],
    status: "Completed",
    notes: "Successfully completed. 35 units sold.",
  },
  {
    id: "sd-6",
    date: "2026-05-05",
    startTime: "10:00",
    endTime: "14:00",
    batchIds: ["batch-5"],
    status: "Completed",
    notes: "Final sales day for batch-5.",
  },
]

export const saleRecords: SaleRecord[] = [
  {
    id: "sale-1",
    salesDayId: "sd-5",
    salesDate: "2026-05-12",
    batchId: "batch-1",
    batchNumber: "BATCH-2026-001",
    productName: "Green Dream Flower",
    pharmacyId: "pharm-1",
    pharmacyName: "Health Plus Pharmacy",
    salesUserId: "su-1",
    salesUserName: "Daniel Cohen",
    distributorName: "Med Distribution Ltd.",
    yarpaPrice: 120,
    actualSalePrice: 110,
    quantitySold: 20,
    bonus: 2,
    bonusType: "units",
    total: 2200,
    priceDifference: -10,
    visitOnly: false,
    status: "Submitted",
    notes: "Volume discount applied.",
    createdAt: "2026-05-12T10:30:00",
  },
  {
    id: "sale-2",
    salesDayId: "sd-5",
    salesDate: "2026-05-12",
    batchId: "batch-1",
    batchNumber: "BATCH-2026-001",
    productName: "Green Dream Flower",
    pharmacyId: "pharm-2",
    pharmacyName: "Green Care Pharmacy",
    salesUserId: "su-2",
    salesUserName: "Maya Levi",
    distributorName: "Med Distribution Ltd.",
    yarpaPrice: 120,
    actualSalePrice: 118,
    quantitySold: 15,
    bonus: 0,
    bonusType: "",
    total: 1770,
    priceDifference: -2,
    visitOnly: false,
    status: "Submitted",
    notes: "",
    createdAt: "2026-05-12T11:45:00",
  },
  {
    id: "sale-3",
    salesDayId: "sd-1",
    salesDate: "2026-05-13",
    batchId: "batch-4",
    batchNumber: "BATCH-2026-004",
    productName: "Morning Boost Pre-rolls",
    pharmacyId: "pharm-3",
    pharmacyName: "Central Medical Pharmacy",
    salesUserId: "su-3",
    salesUserName: "Noam Ben-David",
    distributorName: "Northern Medical Supply",
    yarpaPrice: 95,
    actualSalePrice: 95,
    quantitySold: 10,
    bonus: 1,
    bonusType: "units",
    total: 950,
    priceDifference: 0,
    visitOnly: false,
    status: "Submitted",
    notes: "Standard sale at YARPA price.",
    createdAt: "2026-05-13T09:15:00",
  },
  {
    id: "sale-4",
    salesDayId: "sd-1",
    salesDate: "2026-05-13",
    batchId: "batch-1",
    batchNumber: "BATCH-2026-001",
    productName: "Green Dream Flower",
    pharmacyId: "pharm-1",
    pharmacyName: "Health Plus Pharmacy",
    salesUserId: "su-1",
    salesUserName: "Daniel Cohen",
    distributorName: "Med Distribution Ltd.",
    yarpaPrice: 120,
    actualSalePrice: 120,
    quantitySold: 25,
    bonus: 0,
    bonusType: "",
    total: 3000,
    priceDifference: 0,
    visitOnly: false,
    status: "Submitted",
    notes: "",
    createdAt: "2026-05-13T10:00:00",
  },
  {
    id: "sale-5",
    salesDayId: "sd-1",
    salesDate: "2026-05-13",
    batchId: "batch-1",
    batchNumber: "BATCH-2026-001",
    productName: "Green Dream Flower",
    pharmacyId: "pharm-2",
    pharmacyName: "Green Care Pharmacy",
    salesUserId: "su-2",
    salesUserName: "Maya Levi",
    distributorName: "Med Distribution Ltd.",
    yarpaPrice: 120,
    actualSalePrice: 115,
    quantitySold: 8,
    bonus: 0,
    bonusType: "",
    total: 920,
    priceDifference: -5,
    visitOnly: false,
    status: "Draft",
    notes: "Pending submission.",
    createdAt: "2026-05-13T11:30:00",
  },
  {
    id: "offer-1",
    salesDayId: "sd-1",
    salesDate: "2026-05-13",
    batchId: "batch-1",
    batchNumber: "BATCH-2026-001",
    productName: "Green Dream Flower",
    pharmacyId: "pharm-1",
    pharmacyName: "Health Plus Pharmacy",
    salesUserId: "su-1",
    salesUserName: "Daniel Cohen",
    distributorName: "Med Distribution Ltd.",
    yarpaPrice: 120,
    actualSalePrice: 118,
    quantitySold: 50,
    bonus: 5,
    bonusType: "units",
    total: 5900,
    priceDifference: -2,
    visitOnly: true,
    status: "Draft",
    notes: "Pharmacy interested, will confirm next week.",
    createdAt: "2026-05-13T14:00:00",
  },
  {
    id: "offer-2",
    salesDayId: "sd-1",
    salesDate: "2026-05-14",
    batchId: "batch-2",
    batchNumber: "BATCH-2026-002",
    productName: "Calm Night Oil",
    pharmacyId: "pharm-2",
    pharmacyName: "Green Care Pharmacy",
    salesUserId: "su-1",
    salesUserName: "Daniel Cohen",
    distributorName: "GreenLeaf Distributors",
    yarpaPrice: 150,
    actualSalePrice: 145,
    quantitySold: 30,
    bonus: 3,
    bonusType: "units",
    total: 4350,
    priceDifference: -5,
    visitOnly: true,
    status: "Draft",
    notes: "Waiting for budget approval from pharmacy manager.",
    createdAt: "2026-05-14T10:30:00",
  },
  {
    id: "offer-3",
    salesDayId: "sd-2",
    salesDate: "2026-05-15",
    batchId: "batch-3",
    batchNumber: "BATCH-2026-003",
    productName: "Calm Night Oil",
    pharmacyId: "pharm-3",
    pharmacyName: "Central Medical Pharmacy",
    salesUserId: "su-1",
    salesUserName: "Daniel Cohen",
    distributorName: "GreenLeaf Distributors",
    yarpaPrice: 150,
    actualSalePrice: 150,
    quantitySold: 20,
    bonus: 0,
    bonusType: "",
    total: 3000,
    priceDifference: 0,
    visitOnly: true,
    status: "Draft",
    notes: "Follow up scheduled for next Tuesday.",
    createdAt: "2026-05-15T09:00:00",
  },
]

// Helper functions
export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getDistributorById(id: string): Distributor | undefined {
  return distributors.find(d => d.id === id)
}

export function getBatchById(id: string): Batch | undefined {
  return batches.find(b => b.id === id)
}

export function getPharmacyById(id: string): Pharmacy | undefined {
  return pharmacies.find(p => p.id === id)
}

export function getSalesUserById(id: string): SalesUser | undefined {
  return salesUsers.find(s => s.id === id)
}

export function getSalesDayById(id: string): SalesDay | undefined {
  return salesDays.find(sd => sd.id === id)
}

export function getBatchesByProductId(productId: string): Batch[] {
  return batches.filter(b => b.productId === productId)
}

export function getBatchesBySalesDayId(salesDayId: string): Batch[] {
  const salesDay = salesDays.find(sd => sd.id === salesDayId)
  if (!salesDay) return []
  return batches.filter(b => salesDay.batchIds.includes(b.id))
}

export function getSaleRecordsBySalesUserId(salesUserId: string): SaleRecord[] {
  return saleRecords.filter(sr => sr.salesUserId === salesUserId)
}

export function getSaleRecordsByDate(date: string): SaleRecord[] {
  return saleRecords.filter(sr => sr.salesDate === date)
}

export function getSaleRecordsByBatchId(batchId: string): SaleRecord[] {
  return saleRecords.filter(sr => sr.batchId === batchId)
}

export function getLowStockBatches(threshold = 100): Batch[] {
  return batches.filter(b => b.unitsAvailable > 0 && b.unitsAvailable <= threshold && b.status !== "Sold Out")
}

export function getActiveSalesDays(): SalesDay[] {
  return salesDays.filter(sd => sd.status === "Active" || sd.status === "Scheduled")
}

export function getTodaysSalesDays(): SalesDay[] {
  const today = "2026-05-13" // Using fixed date for demo
  return salesDays.filter(sd => sd.date === today)
}

export function getUpcomingSalesDays(): SalesDay[] {
  const today = "2026-05-13"
  return salesDays.filter(sd => sd.date >= today && (sd.status === "Scheduled" || sd.status === "Active"))
}

// Stats calculations
export function getAdminDashboardStats() {
  const today = "2026-05-13"
  const todaySales = saleRecords.filter(sr => sr.salesDate === today)
  const monthSales = saleRecords.filter(sr => sr.salesDate.startsWith("2026-05"))
  
  return {
    activeBatches: batches.filter(b => b.status === "Active").length,
    totalUnitsAvailable: batches.reduce((sum, b) => sum + b.unitsAvailable, 0),
    totalUnitsSoldToday: todaySales.reduce((sum, sr) => sum + sr.quantitySold, 0),
    totalSalesToday: todaySales.reduce((sum, sr) => sum + sr.total, 0),
    totalMonthlySales: monthSales.reduce((sum, sr) => sum + sr.total, 0),
    totalMonthlyUnits: monthSales.reduce((sum, sr) => sum + sr.quantitySold, 0),
    upcomingSalesDays: getUpcomingSalesDays().length,
    activeSalesUsers: salesUsers.filter(su => su.status === "Active").length,
    lowStockBatches: getLowStockBatches().length,
    totalBonusGiven: monthSales.reduce((sum, sr) => sum + sr.bonus, 0),
    avgSalePrice: monthSales.length > 0 ? monthSales.reduce((sum, sr) => sum + sr.actualSalePrice, 0) / monthSales.length : 0,
  }
}

export function getSalesUserDashboardStats(salesUserId: string) {
  const today = "2026-05-13"
  const userSales = saleRecords.filter(sr => sr.salesUserId === salesUserId)
  const todaySales = userSales.filter(sr => sr.salesDate === today)
  const monthSales = userSales.filter(sr => sr.salesDate.startsWith("2026-05"))
  
  return {
    salesToday: todaySales.reduce((sum, sr) => sum + sr.total, 0),
    unitsSoldToday: todaySales.reduce((sum, sr) => sum + sr.quantitySold, 0),
    monthlySales: monthSales.reduce((sum, sr) => sum + sr.total, 0),
    monthlyUnitsSold: monthSales.reduce((sum, sr) => sum + sr.quantitySold, 0),
    activeSalesDays: getActiveSalesDays().length,
    totalBonusGiven: monthSales.reduce((sum, sr) => sum + sr.bonus, 0),
  }
}

// Format currency
export function formatCurrency(amount: number): string {
  return `₪${amount.toLocaleString()}`
}
