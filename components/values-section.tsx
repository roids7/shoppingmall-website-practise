import { Leaf, Diamond, Heart, Sparkles } from "lucide-react"

const values = [
  {
    icon: Diamond,
    number: "01",
    title: "장인 정신",
    description:
      "모든 제품은 숙련된 장인의 손을 거쳐 탄생합니다. 하나하나의 스티치에 담긴 정성이 MAISON의 품질을 보증합니다.",
  },
  {
    icon: Leaf,
    number: "02",
    title: "지속 가능성",
    description:
      "환경을 생각하는 소재 선정부터 윤리적 생산 과정까지, MAISON은 지속 가능한 패션의 미래를 만들어갑니다.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "혁신적 디자인",
    description:
      "전통과 현대의 조화를 이루는 디자인 철학으로, 시대를 초월한 아름다움을 추구합니다.",
  },
  {
    icon: Heart,
    number: "04",
    title: "고객 중심",
    description:
      "개인화된 스타일링 서비스부터 맞춤형 경험까지, 모든 고객에게 특별한 가치를 제공합니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/60">
            Our Values
          </p>
          <h2 className="mt-4 font-serif text-3xl text-primary-foreground md:text-5xl text-balance">
            {"MAISON이 추구하는 가치"}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.number}
              className="group border border-primary-foreground/20 p-8 transition-colors hover:bg-primary-foreground/5 lg:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="font-serif text-5xl text-primary-foreground/20">
                  {value.number}
                </span>
                <value.icon className="h-6 w-6 text-primary-foreground/40 transition-colors group-hover:text-primary-foreground/70" />
              </div>
              <h3 className="mt-6 font-serif text-2xl text-primary-foreground">
                {value.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-primary-foreground/60">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
