import { EbayAdapter } from "./ebay/EbayAdapter"
import { VintedAdapter } from "./vinted/VintedAdapter"
import { FacebookMarketplaceAdapter } from "./facebook/FacebookMarketplaceAdapter"
import type { PlatformAdapter } from "@/types/platform"

export function getAdapter(platform: string): PlatformAdapter {
  switch (platform) {
    case "ebay":
      return new EbayAdapter()
    case "vinted":
      return new VintedAdapter()
    case "facebook_marketplace":
      return new FacebookMarketplaceAdapter()
    default:
      throw new Error(`Unsupported platform: ${platform}`)
  }
}

export { EbayAdapter, VintedAdapter, FacebookMarketplaceAdapter }
