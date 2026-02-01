"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { setLocale } from "@/i18n/actions"
import { Locale, locales } from "@/i18n/request"
import { clx } from "@medusajs/ui"

const localeNames: Record<Locale, string> = {
  en: "English",
  tr: "Turkce",
}

type LocaleSwitcherProps = {
  currentLocale: Locale
}

export default function LocaleSwitcher({ currentLocale }: LocaleSwitcherProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleChange = (locale: Locale) => {
    startTransition(async () => {
      await setLocale(locale)
      router.refresh()
    })
  }

  return (
    <div className="flex gap-2">
      {locales.map((locale) => (
        <button
          key={locale}
          onClick={() => handleChange(locale)}
          disabled={isPending}
          className={clx(
            "text-sm px-2 py-1 rounded transition-colors",
            currentLocale === locale
              ? "bg-ui-bg-base text-ui-fg-base font-semibold"
              : "text-ui-fg-subtle hover:text-ui-fg-base"
          )}
        >
          {localeNames[locale]}
        </button>
      ))}
    </div>
  )
}
