"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Search, SlidersHorizontal, X, ChevronDown } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { SiteFooter } from "@/components/site-footer"

// ── 상품 데이터 ─────────────────────────────────────────────
const products = [
  { id: 1, name: "린넨 맥시 드레스",  category: "Women", type: "Dress",  price: 485000, color: "내추럴 베이지", image: "/images/silk-blouse.png",       description: "고급 린넨 소재의 맥시 드레스. 자연스러운 드레이프와 여유로운 실루엣이 봄/여름 시즌에 완벽하게 어울립니다." },
  { id: 2, name: "실크 블라우스",     category: "Women", type: "Top",    price: 325000, color: "아이보리",      image: "/images/wide-linen-pants.png",  description: "천연 실크 소재의 클래식 블라우스. 부드럽고 가벼운 착용감과 세련된 실루엣이 어떤 스타일에도 잘 어울립니다." },
  { id: 3, name: "와이드 린넨 팬츠",  category: "Women", type: "Bottom", price: 295000, color: "오트밀",        image: "/images/linen-maxi-dress.png",  description: "편안한 착용감의 와이드 린넨 팬츠. 하이웨이스트 라인과 넉넉한 핏이 우아하면서도 편안한 스타일을 완성합니다." },
]

const CATEGORIES = ["전체", "Women"]
const PRICE_RANGES = [
  { label: "전체 가격",  min: 0,       max: Infinity },
  { label: "10만원 미만", min: 0,       max: 100000 },
  { label: "10~25만원",  min: 100000,  max: 250000 },
  { label: "25~50만원",  min: 250000,  max: 500000 },
  { label: "50만원 이상", min: 500000, max: Infinity },
]
const SORT_OPTIONS = [
  { label: "기본 정렬",  value: "default" },
  { label: "낮은 가격순", value: "price-asc" },
  { label: "높은 가격순", value: "price-desc" },
  { label: "이름순",     value: "name-asc" },
]

export default function SpringSummer2026Page() {
  const [search, setSearch]           = useState("")
  const [selectedCat, setSelectedCat] = useState("전체")
  const [priceRange, setPriceRange]   = useState(PRICE_RANGES[0])
  const [sortBy, setSortBy]           = useState("default")
  const [filterOpen, setFilterOpen]   = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.color.toLowerCase().includes(search.toLowerCase())
      const matchCat    = selectedCat === "전체" || p.category === selectedCat
      const matchPrice  = p.price >= priceRange.min && p.price < (priceRange.max === Infinity ? 99999999 : priceRange.max + 1)
      return matchSearch && matchCat && matchPrice
    })
    if (sortBy === "price-asc")  list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price)
    if (sortBy === "name-asc")   list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [search, selectedCat, priceRange, sortBy])

  return (
    <>
      <Navigation />

      {/* ── 페이지 헤더 ── */}
      <section className="bg-secondary pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">New Collection</p>
            <h1 className="mt-3 font-serif text-4xl text-foreground md:text-6xl">Spring / Summer 2026</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            새 시즌의 시작을 알리는 MAISON의 2026 봄/여름 컬렉션. 가벼운 린넨과 실크 소재, 자연에서 영감 받은 컬러 팔레트로 구성된 3가지 시즌 핵심 아이템을 만나보세요.
            </p>
          </div>
        </div>
      </section>

      {/* ── 필터 & 검색 바 ── */}
      <div className="sticky top-[65px] z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            {/* 검색 */}
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="상품명, 컬러 검색..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-border bg-transparent py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* 필터 토글 (모바일) */}
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="flex items-center gap-2 border border-border px-4 py-2.5 text-xs uppercase tracking-wider text-foreground transition-colors hover:bg-secondary md:hidden"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                필터
              </button>

              {/* 카테고리 – 데스크탑 */}
              <div className="hidden items-center gap-1 md:flex">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCat(cat)}
                    className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                      selectedCat === cat
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* 가격 필터 – 데스크탑 */}
              <div className="relative hidden md:block">
                <select
                  value={priceRange.label}
                  onChange={(e) => setPriceRange(PRICE_RANGES.find((r) => r.label === e.target.value)!)}
                  className="appearance-none border border-border bg-transparent py-2.5 pl-4 pr-8 text-xs uppercase tracking-wider text-foreground focus:border-foreground focus:outline-none"
                >
                  {PRICE_RANGES.map((r) => (
                    <option key={r.label} value={r.label}>{r.label}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
              </div>

              {/* 정렬 */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none border border-border bg-transparent py-2.5 pl-4 pr-8 text-xs uppercase tracking-wider text-foreground focus:border-foreground focus:outline-none"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* 모바일 필터 패널 */}
          {filterOpen && (
            <div className="mt-4 border-t border-border pt-4 md:hidden">
              <div className="mb-3">
                <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">카테고리</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCat(cat)}
                      className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                        selectedCat === cat
                          ? "bg-foreground text-background"
                          : "border border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">가격대</p>
                <div className="flex flex-wrap gap-2">
                  {PRICE_RANGES.map((r) => (
                    <button
                      key={r.label}
                      onClick={() => setPriceRange(r)}
                      className={`px-4 py-2 text-xs tracking-wide transition-colors ${
                        priceRange.label === r.label
                          ? "bg-foreground text-background"
                          : "border border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── 결과 수 ── */}
      <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
        <p className="text-xs text-muted-foreground">
          {filtered.length}개의 상품
          {search && <span> · &quot;{search}&quot; 검색 결과</span>}
          {selectedCat !== "전체" && <span> · {selectedCat}</span>}
          {priceRange.label !== "전체 가격" && <span> · {priceRange.label}</span>}
        </p>
      </div>

      {/* ── 상품 그리드 ── */}
      <main className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <p className="font-serif text-2xl text-foreground">검색 결과가 없습니다</p>
            <p className="mt-3 text-sm text-muted-foreground">다른 검색어나 필터를 시도해 보세요.</p>
            <button
              onClick={() => { setSearch(""); setSelectedCat("전체"); setPriceRange(PRICE_RANGES[0]); }}
              className="mt-8 border border-foreground px-6 py-2.5 text-xs uppercase tracking-wider text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="group cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                {/* 이미지 */}
                <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
                  {/* 카테고리 뱃지 */}
                  <span className="absolute left-4 top-4 bg-background/90 px-3 py-1 text-xs uppercase tracking-wider text-foreground backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>

                {/* 정보 */}
                <div className="mt-4 space-y-1.5">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.type}</p>
                  <h3 className="font-serif text-lg text-foreground group-hover:underline group-hover:underline-offset-4">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between pt-1">
                    <p className="text-sm text-muted-foreground">{product.color}</p>
                    <p className="text-base font-medium text-foreground">
                      {product.price.toLocaleString("ko-KR")}원
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* ── 상품 상세 모달 ── */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="relative mx-4 flex max-h-[90vh] w-full max-w-3xl overflow-hidden bg-background"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 닫기 */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute right-5 top-5 z-10 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            {/* 이미지 */}
            <div className="relative hidden w-1/2 flex-shrink-0 sm:block">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                className="object-cover"
              />
            </div>

            {/* 내용 */}
            <div className="flex flex-col justify-between overflow-y-auto p-8 sm:w-1/2">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {selectedProduct.category} · {selectedProduct.type}
                </p>
                <h2 className="mt-3 font-serif text-2xl text-foreground md:text-3xl">
                  {selectedProduct.name}
                </h2>
                <p className="mt-6 text-2xl font-medium text-foreground">
                  {selectedProduct.price.toLocaleString("ko-KR")}원
                </p>
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  {selectedProduct.description}
                </p>

                <div className="mt-8 space-y-3 border-t border-border pt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">컬러</span>
                    <span className="text-foreground">{selectedProduct.color}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">컬렉션</span>
                    <span className="text-foreground">Spring / Summer 2026</span>
                  </div>
                </div>
              </div>

              <div className="mt-10 space-y-3">
                <button
                  disabled
                  className="w-full bg-foreground py-3.5 text-sm uppercase tracking-wider text-background opacity-60 cursor-not-allowed"
                >
                  구매하기 (준비 중)
                </button>
                <button
                  disabled
                  className="w-full border border-foreground py-3.5 text-sm uppercase tracking-wider text-foreground opacity-60 cursor-not-allowed"
                >
                  장바구니 담기 (준비 중)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </>
  )
}
