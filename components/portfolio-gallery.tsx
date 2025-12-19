import Image from "next/image"

const portfolioItems = [
  {
    src: "/beautiful-bride-natural-makeup-soft-glam-wedding-d.jpg",
    alt: "Bridal portrait 1",
  },
  {
    src: "/quincea-era-makeup-elegant-young-woman-celebration.jpg",
    alt: "Quinceañera look",
  },
  {
    src: "/bride-getting-ready-wedding-morning-makeup-artist.jpg",
    alt: "Bride getting ready",
  },
  {
    src: "/placeholder.svg?height=450&width=350",
    alt: "Radiant bride",
  },
  {
    src: "/placeholder.svg?height=450&width=350",
    alt: "Romantic bridal look",
  },
  {
    src: "/placeholder.svg?height=450&width=350",
    alt: "Behind the scenes",
  },
]

export function PortfolioGallery() {
  return (
    <section className="py-16 md:py-24 bg-[#f5f2f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {portfolioItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
