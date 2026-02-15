"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

const platforms = [
  { id: "ebay", name: "eBay", enabled: true },
  { id: "vinted", name: "Vinted", enabled: true },
  { id: "facebook_marketplace", name: "Facebook Marketplace", enabled: false },
]

export function MultiPlatformPublisher() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["ebay"])
  const [publishing, setPublishing] = useState(false)

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((id) => id !== platformId)
        : [...prev, platformId]
    )
  }

  const handlePublish = async () => {
    setPublishing(true)
    // TODO: Call API to publish to selected platforms
    setTimeout(() => {
      setPublishing(false)
      alert("Published successfully!")
    }, 2000)
  }

  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Multi-Platform Publisher</h1>
        <p className="text-muted-foreground mt-1">
          Publish your listing to multiple platforms at once
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Select Platforms</CardTitle>
          <CardDescription>
            Choose which platforms to publish your listing to
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedPlatforms.includes(platform.id)
                  ? "border-primary bg-primary/5"
                  : "hover:bg-accent"
              } ${!platform.enabled ? "opacity-50" : ""}`}
              onClick={() => platform.enabled && togglePlatform(platform.id)}
            >
              <div>
                <h3 className="font-semibold capitalize">
                  {platform.name.replace("_", " ")}
                </h3>
                {!platform.enabled && (
                  <p className="text-sm text-muted-foreground">
                    Connection required
                  </p>
                )}
              </div>
              {selectedPlatforms.includes(platform.id) ? (
                <Check className="h-5 w-5 text-primary" />
              ) : (
                <div className="h-5 w-5 border-2 rounded" />
              )}
            </div>
          ))}

          {/* Preview Cards */}
          <div className="pt-4 border-t">
            <h3 className="font-semibold mb-4">Platform Previews</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedPlatforms.map((platformId) => {
                const platform = platforms.find((p) => p.id === platformId)
                return (
                  <Card key={platformId}>
                    <CardHeader>
                      <CardTitle className="text-lg capitalize">
                        {platform?.name.replace("_", " ")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Title: </span>
                          <span>Vintage Leather Jacket - Size M</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Price: </span>
                          <span className="font-semibold">£80</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status: </span>
                          <span className="text-green-600">Ready to publish</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" className="flex-1">
              Save Draft
            </Button>
            <Button
              onClick={handlePublish}
              disabled={publishing || selectedPlatforms.length === 0}
              className="flex-1"
            >
              {publishing ? "Publishing..." : `Publish to ${selectedPlatforms.length} Platform(s)`}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
