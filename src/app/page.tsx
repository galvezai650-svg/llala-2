'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import Image from 'next/image'

function getPageUrl(): string {
  return atob('aHR0cHM6Ly9wcmV2aWV3LWNoYXQtOWFjZDdlOWMtNzg4OS00NmQ0LWFhZDYtNmY5NDgzMDQ3N2E2LnNwYWNlLXouYWkv')
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const handleLoad = useCallback(() => {
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.src = getPageUrl()
    }
  }, [])

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {isLoading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black transition-opacity duration-500">
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-24 h-24 animate-pulse">
              <Image
                src="https://www.image2url.com/r2/default/images/1779495714425-4dfa54cb-7696-48f4-9a8b-4543984365e8.png"
                alt="LCF"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            <p className="text-white/50 text-xs font-medium tracking-[0.3em] uppercase">
              Cargando
            </p>
          </div>
        </div>
      )}

      <iframe
        ref={iframeRef}
        className="absolute inset-0 w-full h-full border-0"
        onLoad={handleLoad}
        allow="fullscreen; autoplay; clipboard-write; encrypted-media"
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-modals allow-downloads"
      />
    </div>
  )
}
