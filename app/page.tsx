import Link from "next/link"
import { Shield, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8">
        {/* Logo and Title */}
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-foreground text-background">
              <span className="text-2xl font-bold">F</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Formosa</h1>
          <p className="text-muted-foreground">
            Medical Cannabis Management System
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/admin" className="block">
            <Card className="h-full transition-colors hover:bg-muted/50 cursor-pointer">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <Shield className="size-6" />
                  </div>
                </div>
                <CardTitle>Admin Portal</CardTitle>
                <CardDescription>
                  Manage batches, inventory, sales calendar, pharmacies, and sales users.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button className="w-full">
                  Enter Admin
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link href="/sales" className="block">
            <Card className="h-full transition-colors hover:bg-muted/50 cursor-pointer">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                    <ShoppingCart className="size-6" />
                  </div>
                </div>
                <CardTitle>Sales Portal</CardTitle>
                <CardDescription>
                  Record sales, view sales days, and track your sales history.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button variant="outline" className="w-full">
                  Enter Sales
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-muted-foreground">
          Professional medical cannabis warehouse and sales management
        </p>
      </div>
    </div>
  )
}
