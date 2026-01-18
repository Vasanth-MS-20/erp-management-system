import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Link } from "react-router-dom"

export default function Homepage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="border-b">
        <div className="flex h-14 items-center justify-between px-6">
          {/* Left */}
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-semibold">ERP</h1>

            <Link
              to="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Home
            </Link>
          </div>

          {/* Right */}
          <Link to="/sign-in"><Button size="sm">Sign In</Button></Link>
          
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Page Heading */}
        <div>
          <h2 className="text-2xl font-semibold">Dashboard</h2>
          <p className="text-muted-foreground">
            We make your business activities Like:
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>Total Orders</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-bold">
              128
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pending Orders</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-bold">
              24
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Suppliers</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-bold">
              12
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Low Stock Items</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-bold text-destructive">
              5
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button variant="outline">Create Order</Button>
              <Button variant="outline">Add Supplier</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Order #1023 marked as received</p>
              <p>• New supplier added</p>
              <p>• Stock updated for Product A</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}



{/* <Link to="/sign-up">Sign Up</Link> */}