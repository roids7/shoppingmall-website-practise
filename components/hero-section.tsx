import Image from "next/image"
import { ArrowDown, ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Fashion editorial runway"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/50" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-background/80">
          Premium Fashion Brand
        </p>
        <h1 className="font-serif text-4xl leading-tight text-background md:text-6xl lg:text-7xl text-balance">
          {"시간을 초월하는 스타일,"}
          <br />
          {"당신만의 패션을 완성하세요"}
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-background/80 md:text-lg">
          {"MAISON은 현대적인 감각과 클래식한 우아함을 결합하여,"}
          <br className="hidden md:block" />
          {"일상 속에서 특별한 스타일을 제안합니다."}
        </p>

        {/* Spring/Summer 2026 CTA */}
        <div className="mt-12 inline-flex flex-col items-center gap-4 border border-background/30 bg-background/10 px-10 py-8 backdrop-blur-sm">
          <p className="text-xs uppercase tracking-[0.4em] text-background/60">New Collection</p>
          <p className="font-serif text-2xl text-background md:text-3xl">Spring / Summer 2026</p>
          <Link
            href="/collection/spring-summer-2026"
            className="mt-2 inline-flex items-center gap-2 border border-background/60 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-background transition-all hover:bg-background hover:text-foreground"
          >
            자세히 보기
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <a
          href="#about"
          className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-wider text-background/80 transition-colors hover:text-background"
        >
          Discover More
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
