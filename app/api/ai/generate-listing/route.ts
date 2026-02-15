import { NextRequest, NextResponse } from "next/server"
import { generateListing } from "@/ai/services/listingWriter"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const result = await generateListing({
      photos: body.photos || [],
      note: body.note || "",
      condition: body.condition,
      dimensions: body.dimensions,
      platform: body.platform || "ebay",
    })
    
    return NextResponse.json(result)
  } catch (error) {
    console.error("Error generating listing:", error)
    return NextResponse.json(
      { error: "Failed to generate listing" },
      { status: 500 }
    )
  }
}
