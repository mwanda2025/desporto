import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Instagram, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { Input } from '../ui/input';

const navLinks = [
    { href: '/team', label: 'Equipa' },
    { href: '/matches', label: 'Jogos' },
    { href: '/news', label: 'Notícias' },
    { href: '/gallery', label: 'Galeria' },
    { href: '/store', label: 'Loja' },
];


export default function Footer() {
  return (
    <footer className="bg-primary/10 text-foreground">
      <div className="container mx-auto px-4 md:px-6">

        <Separator />

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
          {/* Club Info */}
          <div className="flex flex-col gap-4">
             <Link href="/" className="flex items-center space-x-2">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <span className="font-bold sm:inline-block font-headline text-lg">
                    Luanda Clube da Ilha
                </span>
            </Link>
            <p className="text-sm text-muted-foreground">Força, Garra e Paixão. Juntos pela vitória, desde sempre e para sempre.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-primary">Links Rápidos</h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-primary">Contacto</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 text-primary/70"/>
                <span>Estádio da Cidadela<br/>Luanda, Angola</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary/70"/>
                <Link href="mailto:info@luandaclube.com" className="hover:text-primary transition-colors">info@luandaclube.com</Link>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary/70"/>
                <span>+244 123 456 789</span>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-primary">Subscrever Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Receba as últimas notícias e ofertas exclusivas diretamente no seu email.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="O seu email" className="bg-background"/>
              <Button type="submit" className="bg-accent hover:bg-accent/90">Subscrever</Button>
            </form>
          </div>
        </div>

        <Separator />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-center text-center gap-4">
           <div className="sm:absolute sm:left-6">
             <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#" aria-label="Facebook">
                    <Facebook className="h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#" aria-label="Twitter">
                    <Twitter className="h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="#" aria-label="Instagram">
                    <Instagram className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Luanda Clube da Ilha. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}