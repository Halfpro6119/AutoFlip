import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    // TODO: Get userId from session/auth
    const userId = "mock-user-id"
    
    const items = await prisma.item.findMany({
      where: { userId },
      include: {
        photos: true,
        listings: true,
      },
      orderBy: { createdAt: "desc" },
    })
    
    return NextResponse.json(items)
  } catch (error) {
    console.error("Error fetching items:", error)
    return NextResponse.json(
      { error: "Failed to fetch items" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // TODO: Get userId from session/auth
    const userId = "mock-user-id"
    
    const item = await prisma.item.create({
      data: {
        userId,
        titleDraft: body.title,
        descriptionDraft: body.description,
        category: body.category,
        brand: body.brand,
        condition: body.condition,
        acquisitionType: body.acquisitionType || "paid",
        acquisitionCost: body.acquisitionCost || 0,
        estimatedSalePriceLow: body.estimatedSalePriceLow,
        estimatedSalePriceHigh: body.estimatedSalePriceHigh,
        status: body.status || "draft",
        storageLocation: body.storageLocation,
      },
    })
    
    return NextResponse.json(item)
  } catch (error) {
    console.error("Error creating item:", error)
    return NextResponse.json(
      { error: "Failed to create item" },
      { status: 500 }
    )
  }
}
