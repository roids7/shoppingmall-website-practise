import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    title: "Women",
    subtitle: "우아함과 세련됨의 조화",
    image: "/images/category-women.jpg",
  },
  {
    title: "Men",
    subtitle: "절제된 감각의 현대적 스타일",
    image: "/images/category-men.jpg",
  },
  {
    title: "Accessories",
    subtitle: "완벽한 스타일링의 완성",
    image: "/images/category-accessories.jpg",
  },
]

export function CategoriesSection() {
  return (
    <section id="collection" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Collection
            </p>
            <h2 className="mt-4 font-serif text-3xl text-foreground md:text-5xl text-balance">
              {"카테고리별 컬렉션"}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {"각 카테고리마다 MAISON만의 철학이 담긴 제품을 만나보세요."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((category) => (
            <a
              key={category.title}
              href="#"
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={category.image}
                alt={`${category.title} 카테고리`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/30 transition-colors group-hover:bg-foreground/40" />
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-3xl text-background">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm text-background/70">
                      {category.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-6 w-6 text-background/70 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-background" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
