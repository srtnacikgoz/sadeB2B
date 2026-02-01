"use client"

import { Heading } from "@medusajs/ui"
import { useStore } from "@lib/context/store-context"
import { useTranslations } from "next-intl"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  const { name: storeName } = useStore()
  const t = useTranslations("hero")

  return (
    <div className="h-[75vh] w-full border-b border-ui-border-base relative bg-ui-bg-subtle">
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-6">
        <span>
          <Heading
            level="h1"
            className="text-3xl leading-10 text-ui-fg-base font-normal"
          >
            {storeName}
          </Heading>
          <Heading
            level="h2"
            className="text-3xl leading-10 text-ui-fg-subtle font-normal"
          >
            {t("subtitle")}
          </Heading>
        </span>
        <LocalizedClientLink
          href="/store"
          className="bg-ui-bg-base text-ui-fg-base px-6 py-3 rounded-full hover:bg-ui-bg-base-hover transition-colors"
        >
          {t("cta")}
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default Hero
