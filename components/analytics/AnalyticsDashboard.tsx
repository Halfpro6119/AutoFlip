"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"
import { TrendingUp, Package, Clock, DollarSign } from "lucide-react"

// Mock data - replace with real data from API
const mockStats = {
  thisMonth: {
    revenue: 2450.50,
    profit: 1250.50,
    itemsSold: 18,
    averageTimeToSell: 12, // days
  },
  thisWeek: {
    revenue: 680.75,
    profit: 320.75,
    itemsSold: 5,
  },
  bestCategories: [
    { name: "Electronics", profit: 450.00, itemsSold: 8 },
    { name: "Clothing", profit: 320.50, itemsSold: 12 },
    { name: "Furniture", profit: 280.00, itemsSold: 3 },
  ],
  bestPlatforms: [
    { name: "eBay", profit: 680.00, itemsSold: 10 },
    { name: "Vinted", profit: 420.50, itemsSold: 15 },
    { name: "Facebook", profit: 150.00, itemsSold: 5 },
  ],
}

export function AnalyticsDashboard() {
  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Track your profits, ROI, and performance
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month Profit</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(mockStats.thisMonth.profit)}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(mockStats.thisMonth.revenue)} revenue
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Items Sold</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.thisMonth.itemsSold}
            </div>
            <p className="text-xs text-muted-foreground">
              {mockStats.thisWeek.itemsSold} this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Time to Sell</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.thisMonth.averageTimeToSell} days
            </div>
            <p className="text-xs text-muted-foreground">
              Average listing duration
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ROI</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {Math.round((mockStats.thisMonth.profit / (mockStats.thisMonth.revenue - mockStats.thisMonth.profit)) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">
              Return on investment
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Best Performers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Best Categories</CardTitle>
            <CardDescription>Top performing categories by profit</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockStats.bestCategories.map((category) => (
                <div key={category.name} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">{category.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {category.itemsSold} items sold
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      {formatCurrency(category.profit)}
                    </p>
                    <p className="text-xs text-muted-foreground">Profit</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Best Platforms</CardTitle>
            <CardDescription>Top performing platforms by profit</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockStats.bestPlatforms.map((platform) => (
                <div key={platform.name} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium capitalize">
                      {platform.name.replace("_", " ")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {platform.itemsSold} items sold
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      {formatCurrency(platform.profit)}
                    </p>
                    <p className="text-xs text-muted-foreground">Profit</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
