import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type StatusVariant = 
  | "active" 
  | "inactive" 
  | "draft" 
  | "waiting" 
  | "sold-out" 
  | "frozen"
  | "scheduled"
  | "completed"
  | "cancelled"
  | "pending"
  | "submitted"
  | "approved"
  | "rejected"
  | "closed"

interface StatusBadgeProps {
  status: string
  className?: string
}

function getVariant(status: string): StatusVariant {
  const normalizedStatus = status.toLowerCase().replace(/\s+/g, '-')
  
  switch (normalizedStatus) {
    case 'active':
      return 'active'
    case 'inactive':
      return 'inactive'
    case 'draft':
      return 'draft'
    case 'waiting-for-sales-day':
    case 'waiting':
      return 'waiting'
    case 'sold-out':
      return 'sold-out'
    case 'frozen':
      return 'frozen'
    case 'scheduled':
      return 'scheduled'
    case 'completed':
      return 'completed'
    case 'cancelled':
      return 'cancelled'
    case 'pending-approval':
    case 'pending':
      return 'pending'
    case 'submitted':
      return 'submitted'
    case 'approved':
      return 'approved'
    case 'rejected':
      return 'rejected'
    case 'closed':
      return 'closed'
    default:
      return 'draft'
  }
}

const variantStyles: Record<StatusVariant, string> = {
  active: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  inactive: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
  draft: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
  waiting: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  "sold-out": "bg-red-500/15 text-red-400 border-red-500/30",
  frozen: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  scheduled: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  completed: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-400 border-red-500/30",
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  submitted: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  approved: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  rejected: "bg-red-500/15 text-red-400 border-red-500/30",
  closed: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant = getVariant(status)
  
  return (
    <Badge 
      variant="outline" 
      className={cn(
        "font-medium border",
        variantStyles[variant],
        className
      )}
    >
      {status}
    </Badge>
  )
}
