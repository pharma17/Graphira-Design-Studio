import { Link } from "wouter";
import { FaWhatsapp, FaFacebook, FaXTwitter, FaBehance, FaYoutube, FaEnvelope } from "react-icons/fa6";

export function Footer() {
  const socialLinks = [
    { icon: <FaFacebook size={20} />, href: "https://facebook.com/hany.younis", label: "Facebook" },
    { icon: <FaXTwitter size={20} />, href: "https://x.com/hanyyounis21", label: "X / Twitter" },
    { icon: <FaBehance size={20} />, href: "https://behance.net/hanyyounis21", label: "Behance" },
    { icon: <FaYoutube size={20} />, href: "https://youtube.com/@graphira", label: "YouTube" },
  ];

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3" data-testid="footer-link-logo">
              <img src="/graphira-logo.png" alt="Graphira Design" className="h-12 w-auto object-contain" />
              <span className="font-bold text-2xl text-foreground">Graphira Design</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              حلول تصميم احترافية للشركات في السعودية ودول الخليج. نصنع هويات بصرية لا تُنسى.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  aria-label={social.label}
                  data-testid={`footer-social-${social.label.toLowerCase()}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-foreground mb-2">روابط سريعة</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/logo-identity" className="text-muted-foreground hover:text-primary transition-colors">شعار وهوية بصرية</Link></li>
              <li><Link href="/social-media" className="text-muted-foreground hover:text-primary transition-colors">تصميمات سوشيال ميديا</Link></li>
              <li><Link href="/motion" className="text-muted-foreground hover:text-primary transition-colors">موشن جرافيك</Link></li>
              <li><Link href="/branding" className="text-muted-foreground hover:text-primary transition-colors">خدمات البراندنج</Link></li>
              <li><Link href="/web-design" className="text-muted-foreground hover:text-primary transition-colors">تصميم المواقع</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-bold text-foreground mb-2">تواصل معنا</h3>
            <div className="flex flex-col gap-4">
              <a href="https://wa.me/00966506769798" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group">
                <FaWhatsapp size={20} className="text-accent group-hover:scale-110 transition-transform" />
                <span dir="ltr">+966 50 676 9798</span>
                <span className="text-xs bg-muted px-2 py-1 rounded">السعودية</span>
              </a>
              <a href="https://wa.me/00201093168551" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group">
                <FaWhatsapp size={20} className="text-accent group-hover:scale-110 transition-transform" />
                <span dir="ltr">+20 10 9316 8551</span>
                <span className="text-xs bg-muted px-2 py-1 rounded">مصر</span>
              </a>
              <a href="mailto:hanyyounis21@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
                <FaEnvelope size={20} className="text-primary group-hover:scale-110 transition-transform" />
                <span>hanyyounis21@gmail.com</span>
              </a>
            </div>
            
            <div className="mt-4 flex gap-3">
              <Link href="/saudi" className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4">خدمات التصميم بالسعودية</Link>
              <span className="text-muted-foreground text-xs">•</span>
              <Link href="/gcc" className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4">خدمات التصميم بالخليج</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm text-center md:text-right">
            Graphira Design © {new Date().getFullYear()}. جميع الحقوق محفوظة.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-1">
            صُنع بشغف بواسطة هاني يونس
          </p>
        </div>
      </div>
    </footer>
  );
}