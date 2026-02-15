"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/lib/utils"
import { X } from "lucide-react"

interface ItemDetailModalProps {
  itemId: string
  onClose: () => void
}

// Mock data - replace with real data from API
const mockItemDetail = {
  id: "1",
  title: "Vintage Leather Jacket",
  description: "Genuine leather jacket in excellent condition",
  category: "Clothing",
  brand: "Unknown",
  condition: "Good",
  status: "listed",
  cost: 25,
  expectedPrice: 80,
  storageLocation: "Box A",
  platforms: ["ebay", "vinted"],
  photos: [],
}

export function ItemDetailModal({ itemId, onClose }: ItemDetailModalProps) {
  // In real app, fetch item details by ID
  const item = mockItemDetail

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{item.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Photos */}
          {item.photos.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {item.photos.map((photo, idx) => (
                <div key={idx} className="aspect-square bg-gray-200 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center text-muted-foreground">
              No photos
            </div>
          )}

          {/* Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Category</label>
              <p className="font-medium">{item.category}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Brand</label>
              <p className="font-medium">{item.brand || "Unknown"}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Condition</label>
              <p className="font-medium">{item.condition}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Storage</label>
              <p className="font-medium">{item.storageLocation}</p>
            </div>
          </div>

          {/* Financial */}
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Acquisition Cost</span>
              <span>{formatCurrency(item.cost)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Expected Sale Price</span>
              <span className="font-semibold">{formatCurrency(item.expectedPrice)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t font-semibold text-lg">
              <span>Expected Profit</span>
              <span className="text-green-600">
                {formatCurrency(item.expectedPrice - item.cost)}
              </span>
            </div>
          </div>

          {/* Platforms */}
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Listed On</label>
            <div className="flex gap-2">
              {item.platforms.map((platform) => (
                <span
                  key={platform}
                  className="px-3 py-1 bg-secondary rounded-full text-sm capitalize"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t">
            <Button variant="outline" className="flex-1">
              Edit Item
            </Button>
            <Button variant="outline" className="flex-1">
              View Listings
            </Button>
            <Button className="flex-1" onClick={() => window.location.href = '/listing-studio'}>
              Create Listing
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
