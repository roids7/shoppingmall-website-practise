import Image from "next/image"

export function CultureSection() {
  return (
    <section id="culture" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden lg:order-1">
            <Image
              src="/images/team.jpg"
              alt="MAISON 팀 문화"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:order-2">
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
              Our Culture
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-foreground md:text-5xl text-balance">
              {"함께 만들어가는"}
              <br />
              {"패션의 미래"}
            </h2>
            <p className="mt-8 text-base leading-relaxed text-muted-foreground">
              {"MAISON의 팀은 다양한 배경을 가진 창의적인 인재들로 구성되어 있습니다. 열린 소통과 상호 존중을 바탕으로, 패션의 새로운 가능성을 탐구합니다."}
            </p>

            <div className="mt-12 space-y-6">
              {[
                {
                  title: "창의적 자율성",
                  description: "자유로운 아이디어 발상과 실험을 장려하는 문화",
                },
                {
                  title: "글로벌 협업",
                  description: "서울, 도쿄, 파리를 잇는 국제적 디자인 네트워크",
                },
                {
                  title: "성장 지향",
                  description: "개인의 성장이 곧 브랜드의 성장이라는 신념",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border-l-2 border-foreground/20 pl-6"
                >
                  <h3 className="text-base font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
