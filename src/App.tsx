import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Scale, ScanBarcode, User, Clock } from "lucide-react"

export default function WeighingPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <h1 className="text-xl font-semibold">Fish Weighing System</h1>
        </header>
        
        <div className="flex-1 p-6">
          {/* Employee Input Section */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <User className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-lg font-medium">Employee Information</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="employee-id">Employee ID</Label>
                <div className="flex gap-2">
                  <Input id="employee-id" placeholder="Scan or enter ID" />
                  <Button variant="outline" size="icon">
                    <ScanBarcode className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Employee Name</Label>
                <Input disabled value="John Doe" />
              </div>
            </div>
          </div>

          {/* Weight Display Section */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Scale className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-lg font-medium">Current Weight</h2>
            </div>
            <div className="bg-background border rounded-lg p-6 text-center">
              <p className="text-6xl font-bold tracking-tight">0.00</p>
              <p className="text-muted-foreground">kilograms</p>
              <Button className="mt-6" size="lg">
                Record Weight
              </Button>
            </div>
          </div>

          {/* Recent Weigh-ins */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <h2 className="text-lg font-medium">Recent Weigh-ins</h2>
              </div>
              <Button variant="outline">View All</Button>
            </div>
            <div className="space-y-2">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Employee #{1000 + item}</p>
                    <p className="text-sm text-muted-foreground">
                      {item} hour{item !== 1 ? 's' : ''} ago
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono font-medium">{(item * 12.5).toFixed(2)} kg</p>
                    <p className="text-sm text-muted-foreground">Batch #{100 + item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
