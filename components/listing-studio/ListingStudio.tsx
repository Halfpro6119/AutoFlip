"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Sparkles, Check } from "lucide-react"

export function ListingStudio() {
  const [photos, setPhotos] = useState<File[]>([])
  const [note, setNote] = useState("")
  const [condition, setCondition] = useState("")
  const [generated, setGenerated] = useState(false)
  const [loading, setLoading] = useState(false)

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPhotos(Array.from(e.target.files))
    }
  }

  const handleGenerate = async () => {
    setLoading(true)
    // Simulate AI generation
    setTimeout(() => {
      setGenerated(true)
      setLoading(false)
    }, 2000)
  }

  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">AI Listing Studio</h1>
        <p className="text-muted-foreground mt-1">
          Generate optimized listings with AI assistance
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle>Input</CardTitle>
            <CardDescription>Add photos and details about your item</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Photo Upload */}
            <div>
              <label className="text-sm font-medium mb-2 block">Photos</label>
              <div className="border-2 border-dashed rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="cursor-pointer text-sm text-primary hover:underline"
                >
                  Click to upload photos
                </label>
                {photos.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {photos.length} photo(s) selected
                  </p>
                )}
              </div>
            </div>

            {/* Quick Note */}
            <div>
              <label className="text-sm font-medium mb-2 block">Quick Note</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Vintage leather jacket, excellent condition, size M..."
                className="w-full min-h-[100px] p-3 border rounded-lg resize-none"
              />
            </div>

            {/* Condition */}
            <div>
              <label className="text-sm font-medium mb-2 block">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full p-3 border rounded-lg"
              >
                <option value="">Select condition</option>
                <option value="new">New</option>
                <option value="like_new">Like New</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>

            {/* Dimensions (Optional) */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Dimensions (Optional)
              </label>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  placeholder="Length"
                  className="p-2 border rounded-lg"
                />
                <input
                  type="number"
                  placeholder="Width"
                  className="p-2 border rounded-lg"
                />
                <input
                  type="number"
                  placeholder="Height"
                  className="p-2 border rounded-lg"
                />
              </div>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={loading || photos.length === 0 || !condition}
              className="w-full"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              {loading ? "Generating..." : "Generate Listing"}
            </Button>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card>
          <CardHeader>
            <CardTitle>AI Generated Listing</CardTitle>
            <CardDescription>
              Review and edit the generated content before publishing
            </CardDescription>
          </CardHeader>
          <CardContent>
            {generated ? (
              <div className="space-y-4">
                {/* Title */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Title</label>
                  <input
                    type="text"
                    defaultValue="Vintage Genuine Leather Jacket - Size M - Excellent Condition"
                    className="w-full p-3 border rounded-lg"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Description</label>
                  <textarea
                    defaultValue="Beautiful vintage genuine leather jacket in excellent condition. This classic piece features a timeless design that never goes out of style. Perfect for adding a touch of sophistication to any outfit.

Key Features:
• Genuine leather construction
• Size M (fits true to size)
• Excellent condition - no rips, tears, or significant wear
• Classic design that pairs with anything
• Timeless style

Perfect for collectors or anyone looking for a quality leather jacket at a fraction of the retail price."
                    className="w-full min-h-[200px] p-3 border rounded-lg resize-none"
                  />
                </div>

                {/* Category & Keywords */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <input
                      type="text"
                      defaultValue="Clothing > Jackets & Coats"
                      className="w-full p-3 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Keywords</label>
                    <input
                      type="text"
                      defaultValue="leather, jacket, vintage, mens"
                      className="w-full p-3 border rounded-lg"
                    />
                  </div>
                </div>

                {/* Pricing Suggestions */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Pricing Suggestions</label>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-3 border rounded-lg text-center">
                      <div className="text-xs text-muted-foreground">Quick Sale</div>
                      <div className="font-semibold">£65</div>
                    </div>
                    <div className="p-3 border rounded-lg text-center bg-green-50">
                      <div className="text-xs text-muted-foreground">Recommended</div>
                      <div className="font-semibold text-green-600">£80</div>
                    </div>
                    <div className="p-3 border rounded-lg text-center">
                      <div className="text-xs text-muted-foreground">Max Profit</div>
                      <div className="font-semibold">£95</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1">
                    Edit
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => window.location.href = '/publisher'}
                  >
                    <Check className="h-4 w-4 mr-2" />
                    Approve & Publish
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-12">
                <Sparkles className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p>Upload photos and generate your listing</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
