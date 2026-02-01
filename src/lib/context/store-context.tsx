"use client"

import { createContext, useContext, ReactNode } from "react"

type StoreInfo = {
  name: string
  metadata?: Record<string, unknown>
}

const StoreContext = createContext<StoreInfo>({
  name: "Store",
})

export const useStore = () => useContext(StoreContext)

type StoreProviderProps = {
  children: ReactNode
  storeInfo: StoreInfo | null
}

export const StoreProvider = ({ children, storeInfo }: StoreProviderProps) => {
  return (
    <StoreContext.Provider value={storeInfo || { name: "Store" }}>
      {children}
    </StoreContext.Provider>
  )
}
