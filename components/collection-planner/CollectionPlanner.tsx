"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, CheckCircle } from "lucide-react"
import { formatDateTime } from "@/lib/utils"

// Mock data - replace with real data from API
const mockPickups = [
  {
    id: "1",
    itemTitle: "Vintage Camera Collection",
    address: "123 Main St, Manchester",
    distance: 2.5,
    scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    notes: "Parking available on street",
    status: "confirmed",
  },
  {
    id: "2",
    itemTitle: "Designer Shoes",
    address: "456 Oak Ave, Salford",
    distance: 5.2,
    scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000), // Tomorrow + 2 hours
    notes: "Gate code: 1234",
    status: "pending",
  },
]

export function CollectionPlanner() {
  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Collection Planner</h1>
        <p className="text-muted-foreground mt-1">
          Plan your weekend pickup route
        </p>
      </div>

      {/* Route Map Placeholder */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Route Map</CardTitle>
          <CardDescription>
            Optimized route for this weekend's collections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center text-muted-foreground">
            Map view would be integrated here
          </div>
        </CardContent>
      </Card>

      {/* Pickup Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Pickup Schedule</CardTitle>
          <CardDescription>
            Your scheduled collections in chronological order
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockPickups.map((pickup, idx) => (
            <div
              key={pickup.id}
              className="flex gap-4 p-4 border rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-primary">{idx + 1}</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-2">{pickup.itemTitle}</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{pickup.address}</span>
                    <span className="text-xs">({pickup.distance} km)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{formatDateTime(pickup.scheduledTime)}</span>
                  </div>
                  {pickup.notes && (
                    <div className="pt-2 text-xs">
                      <strong>Notes:</strong> {pickup.notes}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${
                    pickup.status === "confirmed"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {pickup.status}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2"
                >
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Mark Collected
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
