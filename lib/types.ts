// Formosa Medical Cannabis Management System Types

export type ProductType = "Flower" | "Oil" | "Pre-rolls" | "Other"
export type Classification = "Indica" | "Sativa" | "Hybrid"
export type ProductStatus = "Active" | "Inactive"

export type BatchStatus = "Draft" | "Active" | "Scheduled" | "Frozen" | "Sold Out" | "Closed"

export type DistributorStatus = "Active" | "Inactive"

export type SalesDayStatus = "Scheduled" | "Active" | "Completed" | "Cancelled"

export type PharmacyStatus = "Active" | "Inactive" | "Pending Approval"

export type SalesUserStatus = "Active" | "Inactive"

export type SaleRecordStatus = "Draft" | "Submitted" | "Approved" | "Rejected"

export interface Product {
  id: string
  name: string
  type: ProductType
  strain: string
  classification: Classification
  thcPercent: number
  cbdPercent: number
  description: string
  status: ProductStatus
  images: string[]
  videoUrl?: string
  createdAt: string
}

export interface Batch {
  id: string
  batchNumber: string
  productId: string
  productName: string
  strain: string
  type: ProductType
  classification: Classification
  thcPercent: number
  cbdPercent: number
  size: string
  smell: string
  unitsAvailable: number
  initialUnits: number
  yarpaPrice: number
  distributorId: string
  distributorName: string
  openingDate: string
  salesStartDate: string
  salesEndDate: string
  status: BatchStatus
  images: string[]
  videoUrl?: string
  notes: string
}

export interface Distributor {
  id: string
  name: string
  contactPerson: string
  phone: string
  email: string
  status: DistributorStatus
  notes: string
}

export interface Pharmacy {
  id: string
  name: string
  licenseNumber: string
  contactPerson: string
  phone: string
  email: string
  address: string
  status: PharmacyStatus
  notes: string
  createdAt: string
}

export interface SalesUser {
  id: string
  fullName: string
  email: string
  phone: string
  status: SalesUserStatus
  notes: string
  createdAt: string
  lastLogin?: string
}

export interface SalesDay {
  id: string
  date: string
  startTime: string
  endTime: string
  batchIds: string[]
  status: SalesDayStatus
  notes: string
}

export interface SaleRecord {
  id: string
  salesDayId: string
  salesDate: string
  batchId: string
  batchNumber: string
  productName: string
  pharmacyId: string
  pharmacyName: string
  salesUserId: string
  salesUserName: string
  distributorName: string
  yarpaPrice: number
  actualSalePrice: number
  quantitySold: number
  bonus: number
  bonusType: string
  total: number
  priceDifference: number
  visitOnly: boolean
  status: SaleRecordStatus
  notes: string
  createdAt: string
}

// Summary types for dashboards
export interface AdminDashboardStats {
  activeBatches: number
  totalUnitsAvailable: number
  totalUnitsSoldToday: number
  totalMonthlySales: number
  upcomingSalesDays: number
  activeSalesUsers: number
  lowStockBatches: number
}

export interface SalesUserDashboardStats {
  salesToday: number
  unitsSoldToday: number
  monthlySales: number
  monthlyUnitsSold: number
  activeSalesDays: number
  totalBonusGiven: number
}
