export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* CTA */}
        <div className="mb-16 text-center">
          <h2 className="font-serif text-3xl text-foreground md:text-4xl text-balance">
            {"함께 이야기를 나눠보세요"}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
            {"제휴, 입점, 채용 등 어떤 문의든 환영합니다. MAISON과 함께할 특별한 기회를 만들어보세요."}
          </p>
          <a
            href="mailto:contact@maison.com"
            className="mt-8 inline-block border border-foreground bg-primary px-8 py-3 text-sm uppercase tracking-wider text-primary-foreground transition-colors hover:bg-transparent hover:text-foreground"
          >
            Contact Us
          </a>
        </div>

        {/* Footer Links */}
        <div className="grid gap-10 border-t border-border pt-12 md:grid-cols-4">
          <div>
            <p className="font-serif text-xl tracking-widest text-foreground">
              MAISON
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {"시간을 초월하는 스타일,"}
              <br />
              {"당신만의 패션을 완성하세요."}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-foreground">
              Navigation
            </p>
            <ul className="mt-4 space-y-3">
              {["About", "Values", "Collection", "Culture"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-foreground">
              Social
            </p>
            <ul className="mt-4 space-y-3">
              {["Instagram", "Facebook", "YouTube", "LinkedIn"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-foreground">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>contact@maison.com</li>
              <li>02-1234-5678</li>
              <li>
                {"서울특별시 강남구"}
                <br />
                {"테헤란로 123"}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            {"2025 MAISON. All rights reserved."}
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {"개인정보처리방침"}
            </a>
            <a
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {"이용약관"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
