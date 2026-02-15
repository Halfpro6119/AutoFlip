"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDateTime } from "@/lib/utils"
import { MessageSquare, Clock } from "lucide-react"

// Mock data - replace with real data from API
const mockThreads = [
  {
    id: "1",
    itemTitle: "Vintage Leather Jacket",
    platform: "eBay",
    lastMessage: "Is this still available?",
    lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    unreadCount: 2,
    hasOffer: false,
  },
  {
    id: "2",
    itemTitle: "iPhone 12 Pro",
    platform: "Vinted",
    lastMessage: "Would you accept £400?",
    lastMessageTime: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    unreadCount: 1,
    hasOffer: true,
  },
  {
    id: "3",
    itemTitle: "Designer Handbag",
    platform: "Facebook Marketplace",
    lastMessage: "When can I collect?",
    lastMessageTime: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    unreadCount: 0,
    hasOffer: false,
  },
]

export function UnifiedInbox() {
  const [selectedThread, setSelectedThread] = useState<string | null>(null)

  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Inbox</h1>
        <p className="text-muted-foreground mt-1">All your messages in one place</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Threads List */}
        <div className="md:col-span-1 space-y-2">
          {mockThreads.map((thread) => (
            <Card
              key={thread.id}
              className={`cursor-pointer hover:shadow-md transition-shadow ${
                selectedThread === thread.id ? "ring-2 ring-primary" : ""
              } ${thread.unreadCount > 0 ? "border-primary" : ""}`}
              onClick={() => setSelectedThread(thread.id)}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm line-clamp-1">
                      {thread.itemTitle}
                    </h3>
                    <p className="text-xs text-muted-foreground capitalize">
                      {thread.platform}
                    </p>
                  </div>
                  {thread.unreadCount > 0 && (
                    <span className="bg-primary text-primary-foreground rounded-full px-2 py-1 text-xs font-semibold">
                      {thread.unreadCount}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {thread.lastMessage}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {formatDateTime(thread.lastMessageTime)}
                  </div>
                  {thread.hasOffer && (
                    <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
                      Offer
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Message View */}
        <div className="md:col-span-2">
          {selectedThread ? (
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-center text-muted-foreground py-8">
                    <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                    <p>Message thread view coming soon</p>
                    <p className="text-sm mt-2">
                      AI reply suggestions and appointment scheduling will be here
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-6">
                <div className="text-center text-muted-foreground py-12">
                  <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Select a conversation to view messages</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
