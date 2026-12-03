import Image from 'next/image'

// A light browser chrome around a real screenshot, so visitors read it as "a live site", not a picture
export function BrowserFrame({
  src,
  alt,
  domain,
  preload = false,
  sizes = '(max-width: 1024px) 100vw, 600px',
  className = '',
}: {
  src: string
  alt: string
  domain: string
  preload?: boolean
  sizes?: string
  className?: string
}) {
  return (
    <div className={`overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-lift ${className}`}>
      <div className="flex h-9 items-center gap-3 border-b border-black/5 bg-[#F6EEE7] px-4" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E0B9A6]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E0B9A6]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E0B9A6]" />
        </span>
        <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-xs text-[#5A3846]">{domain}</span>
        <span className="w-[42px]" />
      </div>
      <div className="relative aspect-[16/10] bg-[#F6EEE7]">
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
      </div>
    </div>
  )
}
