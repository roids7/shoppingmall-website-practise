import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
            About Us
          </p>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl leading-tight text-foreground md:text-5xl text-balance">
              {"패션을 통해 전하는"}
              <br />
              {"우리의 이야기"}
            </h2>
            <div className="mt-8 space-y-6">
              <p className="text-base leading-relaxed text-muted-foreground">
                {"2010년에 설립된 MAISON은 '본질적인 아름다움'을 추구합니다. 트렌드에 휩쓸리지 않는 시대를 초월한 디자인과 최고급 소재의 만남으로, 고객에게 진정한 가치를 전달합니다."}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {"서울에서 시작해 아시아 전역으로 확장한 MAISON은 지속 가능한 패션을 선도하며, 모든 제품에 장인 정신과 혁신을 담고 있습니다."}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <p className="font-serif text-4xl text-foreground">15+</p>
                <p className="mt-2 text-sm text-muted-foreground">{"Years of Heritage"}</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-foreground">50+</p>
                <p className="mt-2 text-sm text-muted-foreground">{"Global Stores"}</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-foreground">1M+</p>
                <p className="mt-2 text-sm text-muted-foreground">{"Customers"}</p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/about.jpg"
              alt="MAISON 패션 아틀리에 작업실"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
