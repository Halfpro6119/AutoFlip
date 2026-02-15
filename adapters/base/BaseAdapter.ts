import type { PlatformAdapter, CreateListingRequest, CreateListingResponse, Message } from "@/types/platform"

export abstract class BaseAdapter implements PlatformAdapter {
  abstract platform: string

  abstract createListing(listing: CreateListingRequest): Promise<CreateListingResponse>
  abstract updatePrice(listingId: string, newPrice: number): Promise<void>
  abstract fetchMessages(listingId?: string): Promise<Message[]>
  abstract sendMessage(threadId: string, message: string): Promise<void>
  abstract markSold(listingId: string): Promise<void>
  abstract delist(listingId: string): Promise<void>

  protected validateListing(listing: CreateListingRequest): void {
    if (!listing.title || listing.title.length < 10) {
      throw new Error("Title must be at least 10 characters")
    }
    if (!listing.description || listing.description.length < 50) {
      throw new Error("Description must be at least 50 characters")
    }
    if (listing.price <= 0) {
      throw new Error("Price must be greater than 0")
    }
    if (!listing.photos || listing.photos.length === 0) {
      throw new Error("At least one photo is required")
    }
  }
}
