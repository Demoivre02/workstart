"use client"

import React from "react"

type ComingSoonContextType = {
  show: () => void
}

const ComingSoonContext = React.createContext<ComingSoonContextType | null>(null)

export function useComingSoon() {
  const ctx = React.useContext(ComingSoonContext)
  if (!ctx) {
    throw new Error("useComingSoon must be used within ComingSoonProvider")
  }
  return ctx
}

export function ComingSoonProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const value = React.useMemo(() => ({ show: () => setOpen(true) }), [])

  return (
    <ComingSoonContext.Provider value={value}>
      {children}
      {open && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70" onClick={() => setOpen(false)}>
          <div className="px-8 py-6 bg-white rounded-2xl shadow-xl" role="dialog" aria-label="Coming Soon">
            <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0D2A4A]">Coming Soon</div>
          </div>
        </div>
      )}
    </ComingSoonContext.Provider>
  )
}


