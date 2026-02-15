"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"
import { MapPin, TrendingUp, MessageSquare } from "lucide-react"

// Mock data - replace with real data from API
const mockOpportunities = [
  {
    id: "1",
    title: "Vintage Camera Collection",
    platform: "Facebook Marketplace",
    price: 0,
    estimatedResale: 150,
    estimatedProfit: 150,
    distanceKm: 2.5,
    location: "Manchester",
    photos: [],
  },
  {
    id: "2",
    title: "Designer Shoes Size 8",
    platform: "Vinted",
    price: 15,
    estimatedResale: 60,
    estimatedProfit: 45,
    distanceKm: 5.2,
    location: "Salford",
    photos: [],
  },
  {
    id: "3",
    title: "Gaming Laptop",
    platform: "eBay",
    price: 200,
    estimatedResale: 350,
    estimatedProfit: 150,
    distanceKm: 8.1,
    location: "Bolton",
    photos: [],
  },
]

export function SourcingFeed() {
  const [filter, setFilter] = useState("all") // all, free, paid

  const filteredOpportunities = mockOpportunities.filter((opp) => {
    if (filter === "free") return opp.price === 0
    if (filter === "paid") return opp.price > 0
    return true
  })

  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Sourcing</h1>
        <p className="text-muted-foreground mt-1">Find profitable items near you</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>
        <Button
          variant={filter === "free" ? "default" : "outline"}
          onClick={() => setFilter("free")}
        >
          Free Only
        </Button>
        <Button
          variant={filter === "paid" ? "default" : "outline"}
          onClick={() => setFilter("paid")}
        >
          Paid
        </Button>
      </div>

      {/* Opportunities Feed */}
      <div className="space-y-4">
        {filteredOpportunities.map((opp) => (
          <Card key={opp.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex gap-4">
                {/* Photo placeholder */}
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0" />

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{opp.title}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {opp.platform}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {formatCurrency(opp.estimatedProfit)}
                      </div>
                      <div className="text-xs text-muted-foreground">Profit</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Cost: </span>
                      <span className="font-medium">
                        {opp.price === 0 ? "Free" : formatCurrency(opp.price)}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Est. Resale: </span>
                      <span className="font-medium">{formatCurrency(opp.estimatedResale)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{opp.distanceKm} km away</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span>{Math.round((opp.estimatedProfit / (opp.price || 1)) * 100)}% ROI</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                    <Button className="flex-1">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Auto Message
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
