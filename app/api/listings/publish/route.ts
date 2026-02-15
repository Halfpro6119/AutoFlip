import { NextRequest, NextResponse } from "next/server"
import { getAdapter } from "@/adapters"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { itemId, platforms, listingData } = body
    
    // TODO: Get userId from session/auth
    const userId = "mock-user-id"
    
    const results = []
    
    for (const platform of platforms) {
      const adapter = getAdapter(platform)
      
      try {
        const response = await adapter.createListing({
          title: listingData.title,
          description: listingData.description,
          price: listingData.price,
          photos: listingData.photos,
          category: listingData.category,
          condition: listingData.condition,
          shippingMode: listingData.shippingMode || "collection",
          shippingCost: listingData.shippingCost,
        })
        
        // Save to database
        const listing = await prisma.listing.create({
          data: {
            itemId,
            platform,
            platformListingId: response.platformListingId,
            price: listingData.price,
            shippingMode: listingData.shippingMode || "collection",
            status: response.status,
            postedAt: new Date(),
          },
        })
        
        results.push({
          platform,
          success: true,
          listingId: listing.id,
          platformListingId: response.platformListingId,
          url: response.url,
        })
      } catch (error) {
        console.error(`Error publishing to ${platform}:`, error)
        results.push({
          platform,
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        })
      }
    }
    
    return NextResponse.json({ results })
  } catch (error) {
    console.error("Error publishing listings:", error)
    return NextResponse.json(
      { error: "Failed to publish listings" },
      { status: 500 }
    )
  }
}
