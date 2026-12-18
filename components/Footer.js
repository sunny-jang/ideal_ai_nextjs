import Link from 'next/link'
import Image from 'next/image'

const links = {
  서비스: [
    { label: 'AI Product Development', href: '/services' },
    { label: 'AI Automation', href: '/services' },
    { label: 'Data & AI Engineering', href: '/services' },
    { label: 'AI Consulting', href: '/services' },
    { label: '기업·기관 AI 구축 패키지', href: '/ai-package' },
  ],
  회사: [
    { label: 'About Us', href: '/about' },
    { label: 'Case Studies', href: '/cases' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Blog', href: '/blog' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <Image src="/assets/logo_white.png" alt="Ideal AI" height={248} width={1208} style={{ height: '28px', width: 'auto' }} />
          </Link>
          <p className="footer-desc">
            RAG, LLM, AI Agent, 업무 자동화.<br />
            기획부터 배포까지 평균 8주.<br />
            한양대 AI 석사 연구진이 만드는<br />
            엔터프라이즈 AI 솔루션.
          </p>
          <a href="mailto:eunseon@ideal-tech.co.kr" className="footer-email">
            eunseon@ideal-tech.co.kr
          </a>
          <a href="tel:+821076529798" className="footer-email" style={{marginTop: 6}}>
            010-7652-9798
          </a>
        </div>

        <nav className="footer-nav">
          {Object.entries(links).map(([group, items]) => (
            <div key={group} className="footer-nav-group">
              <p className="footer-nav-title">{group}</p>
              <ul>
                {items.map(item => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Ideal Tech. All rights reserved.</span>
        <div className="footer-biz">
          <span>상호 아이디얼테크 · 대표 장은선 · 사업자등록번호 597-02-03830</span>
          <span>eunseon@ideal-tech.co.kr · 010-7652-9798</span>
        </div>
      </div>
    </footer>
  )
}
