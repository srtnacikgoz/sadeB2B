import { sdk } from "@lib/config"
import { cache } from "react"
import { HttpTypes } from "@medusajs/types"

export const getStoreInfo = cache(async function () {
  return sdk.client
    .fetch<{ store: HttpTypes.StoreStore }>(`/store/store`, {
      method: "GET",
      cache: "force-cache",
      next: { tags: ["store"] },
    })
    .then(({ store }) => store)
    .catch(() => null)
})
