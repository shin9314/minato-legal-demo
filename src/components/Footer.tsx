import { Mail, MapPin, PhoneCall } from "lucide-react";
import { navItems, site } from "../data/site";
import AppLink from "./AppLink";
import Button from "./Button";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <AppLink href="/" className="footer-logo" aria-label={`${site.shortName} トップページ`}>
            <span className="brand-mark" aria-hidden="true">
              港
            </span>
            <span>
              <strong>{site.officialName}</strong>
              <small>{site.englishName}</small>
            </span>
          </AppLink>
          <ul className="footer-info">
            <li>
              <MapPin size={17} aria-hidden="true" />
              {site.location}
            </li>
            <li>
              <PhoneCall size={17} aria-hidden="true" />
              TEL：{site.phone}（デモ）
            </li>
            <li>
              <Mail size={17} aria-hidden="true" />
              MAIL：{site.email}
            </li>
          </ul>
          <p>
            対応エリア：{site.area}
            <br />
            相談方法：{site.consultation}
          </p>
        </div>

        <nav className="footer-nav" aria-label="フッターナビゲーション">
          {navItems.map((item) => (
            <AppLink key={item.href} href={item.href}>
              {item.label}
            </AppLink>
          ))}
          <AppLink href="/contact">お問い合わせ</AppLink>
        </nav>

        <div className="footer-cta">
          <p>手続きに関する不安を、まずは一度ご相談ください。</p>
          <Button href="/contact">初回相談を予約する</Button>
        </div>
      </div>
      <div className="footer-bottom">
        <small>© Minato Administrative Legal Office. Portfolio mock website.</small>
        <small>{site.demoNotice}</small>
      </div>
    </footer>
  );
}
