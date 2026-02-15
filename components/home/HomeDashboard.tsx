"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"
import { Package, TrendingUp, Clock, AlertCircle } from "lucide-react"

// Mock data - replace with real data from API
const mockData = {
  todayTasks: [
    { type: "collect", count: 3, label: "Collections" },
    { type: "list", count: 5, label: "To List" },
    { type: "meet", count: 2, label: "Meetups" },
    { type: "ship", count: 1, label: "To Ship" },
  ],
  alerts: [
    { type: "stale", message: "5 items haven't sold in 30+ days", count: 5 },
    { type: "hot", message: "3 hot deals nearby", count: 3 },
    { type: "messages", message: "8 unread messages", count: 8 },
  ],
  profitSnapshot: {
    thisMonth: 1250.50,
    thisWeek: 320.75,
    pending: 450.00,
  },
}

export function HomeDashboard() {
  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Today's Tasks */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Today's Tasks</CardTitle>
          <CardDescription>What needs your attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {mockData.todayTasks.map((task) => (
              <div
                key={task.type}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
              >
                <div>
                  <p className="text-sm text-muted-foreground">{task.label}</p>
                  <p className="text-2xl font-bold">{task.count}</p>
                </div>
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {mockData.alerts.map((alert, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 border rounded-lg"
            >
              <p className="text-sm">{alert.message}</p>
              <span className="bg-primary text-primary-foreground rounded-full px-2 py-1 text-xs font-semibold">
                {alert.count}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Profit Snapshot */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Profit Snapshot
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">This Month</span>
              <span className="text-2xl font-bold text-green-600">
                {formatCurrency(mockData.profitSnapshot.thisMonth)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">This Week</span>
              <span className="text-xl font-semibold text-green-600">
                {formatCurrency(mockData.profitSnapshot.thisWeek)}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t">
              <span className="text-muted-foreground">Pending Sales</span>
              <span className="text-lg font-semibold">
                {formatCurrency(mockData.profitSnapshot.pending)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
