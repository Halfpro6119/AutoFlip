export type Platform = "ebay" | "vinted" | "facebook_marketplace" | "gumtree"

export interface PlatformAdapter {
  platform: Platform
  createListing(listing: CreateListingRequest): Promise<CreateListingResponse>
  updatePrice(listingId: string, newPrice: number): Promise<void>
  fetchMessages(listingId?: string): Promise<Message[]>
  sendMessage(threadId: string, message: string): Promise<void>
  markSold(listingId: string): Promise<void>
  delist(listingId: string): Promise<void>
}

export interface CreateListingRequest {
  title: string
  description: string
  price: number
  photos: string[]
  category: string
  condition: string
  shippingMode: "ship" | "collection"
  shippingCost?: number
}

export interface CreateListingResponse {
  platformListingId: string
  url: string
  status: "draft" | "active"
}

export interface Message {
  id: string
  threadId: string
  senderType: "buyer" | "seller" | "system"
  messageText: string
  createdAt: Date
}
