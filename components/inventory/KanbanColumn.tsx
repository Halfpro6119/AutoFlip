"use client"

import { Card, CardContent } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"

interface Item {
  id: string
  title: string
  status: string
  cost: number
  expectedPrice: number
}

interface KanbanColumnProps {
  status: { id: string; label: string; color: string }
  items: Item[]
  onItemClick: (itemId: string) => void
}

export function KanbanColumn({ status, items, onItemClick }: KanbanColumnProps) {
  return (
    <div className="flex-shrink-0 w-64">
      <div className={`${status.color} p-3 rounded-t-lg`}>
        <h3 className="font-semibold">{status.label}</h3>
        <span className="text-sm text-gray-600">{items.length} items</span>
      </div>
      <div className="border border-t-0 rounded-b-lg p-3 bg-gray-50 min-h-[400px] space-y-3">
        {items.map((item) => (
          <Card
            key={item.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onItemClick(item.id)}
          >
            <CardContent className="p-4">
              <h4 className="font-medium mb-2 line-clamp-2">{item.title}</h4>
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost:</span>
                  <span>{formatCurrency(item.cost)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Expected:</span>
                  <span className="font-semibold text-green-600">
                    {formatCurrency(item.expectedPrice)}
                  </span>
                </div>
                <div className="flex justify-between pt-1 border-t">
                  <span className="text-muted-foreground">Profit:</span>
                  <span className="font-semibold">
                    {formatCurrency(item.expectedPrice - item.cost)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && (
          <div className="text-center text-muted-foreground py-8 text-sm">
            No items in this status
          </div>
        )}
      </div>
    </div>
  )
}
