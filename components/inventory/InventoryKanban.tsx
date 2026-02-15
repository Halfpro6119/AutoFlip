"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { KanbanColumn } from "./KanbanColumn"
import { ItemDetailModal } from "./ItemDetailModal"

const statuses = [
  { id: "draft", label: "Draft", color: "bg-gray-200" },
  { id: "sourcing", label: "Sourcing", color: "bg-blue-200" },
  { id: "collected", label: "Collected", color: "bg-yellow-200" },
  { id: "cleaned", label: "Cleaned/Photos", color: "bg-purple-200" },
  { id: "listed", label: "Listed", color: "bg-green-200" },
  { id: "in_negotiation", label: "In Negotiation", color: "bg-orange-200" },
  { id: "sold", label: "Sold", color: "bg-emerald-200" },
  { id: "completed", label: "Completed", color: "bg-gray-300" },
]

// Mock data - replace with real data from API
const mockItems = [
  { id: "1", title: "Vintage Leather Jacket", status: "listed", cost: 25, expectedPrice: 80 },
  { id: "2", title: "iPhone 12 Pro", status: "in_negotiation", cost: 300, expectedPrice: 450 },
  { id: "3", title: "Designer Handbag", status: "collected", cost: 0, expectedPrice: 120 },
  { id: "4", title: "Gaming Console", status: "draft", cost: 50, expectedPrice: 100 },
]

export function InventoryKanban() {
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [items] = useState(mockItems)

  const getItemsByStatus = (status: string) => {
    return items.filter((item) => item.status === status)
  }

  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Inventory</h1>
          <p className="text-muted-foreground mt-1">Track your items from source to sale</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Item
        </Button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {statuses.map((status) => (
          <KanbanColumn
            key={status.id}
            status={status}
            items={getItemsByStatus(status.id)}
            onItemClick={(itemId) => setSelectedItem(itemId)}
          />
        ))}
      </div>

      {selectedItem && (
        <ItemDetailModal
          itemId={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  )
}
