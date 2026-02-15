import { NextRequest, NextResponse } from "next/server"
import { estimatePrice } from "@/ai/services/priceEstimator"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const result = await estimatePrice({
      itemDetails: body.itemDetails,
      platform: body.platform || "ebay",
      platformFees: body.platformFees || 10,
      acquisitionCost: body.acquisitionCost || 0,
      pricingMode: body.pricingMode || "balanced",
    })
    
    return NextResponse.json(result)
  } catch (error) {
    console.error("Error estimating price:", error)
    return NextResponse.json(
      { error: "Failed to estimate price" },
      { status: 500 }
    )
  }
}
