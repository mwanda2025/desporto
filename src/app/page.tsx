import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Newspaper, Shirt } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] flex items-center justify-center text-white">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Club stadium"
          data-ai-hint="soccer stadium"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative text-center p-4 z-10">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight font-headline">Luanda Clube da Ilha</h1>
          <p className="mt-4 text-lg md:text-2xl max-w-2xl text-primary-foreground/80">
            Força, Garra e Paixão. Juntos pela vitória.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/store">Visite a Loja</Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto py-12 px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-6 font-headline">Últimas Notícias</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <Link href="/news">
                  <Image
                    src="https://placehold.co/600x400.png"
                    alt="News article"
                    data-ai-hint="soccer action"
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                  />
                  <CardHeader>
                    <CardTitle>Vitória Dramática no Último Minuto</CardTitle>
                    <CardDescription>2 dias atrás</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>Um golo de cabeça de Kapita nos descontos garante três pontos cruciais para o clube.</p>
                  </CardContent>
                </Link>
              </Card>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <Link href="/news">
                  <Image
                    src="https://placehold.co/600x400.png"
                    alt="New player signing"
                    data-ai-hint="soccer player signing"
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                  />
                  <CardHeader>
                    <CardTitle>Clube Anuncia Nova Contratação</CardTitle>
                    <CardDescription>5 dias atrás</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>O jovem promissor Zé Kilamba junta-se ao plantel para reforçar o meio-campo.</p>
                  </CardContent>
                </Link>
              </Card>
            </div>
            <Button asChild variant="link" className="mt-4 text-primary">
              <Link href="/news">
                <Newspaper className="mr-2 h-4 w-4" /> Ver Todas as Notícias
              </Link>
            </Button>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6 font-headline">Próximo Jogo</h2>
            <Card className="bg-primary text-primary-foreground">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl">vs. Dragões FC</CardTitle>
                <CardDescription className="text-primary-foreground/80">Campeonato Nacional</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-4xl font-bold text-accent">Sábado</p>
                <p className="text-lg">15:00</p>
                <p className="text-sm text-primary-foreground/80">Estádio da Cidadela</p>
                <Button asChild variant="secondary" className="mt-4">
                  <Link href="/matches">
                    <Calendar className="mr-2 h-4 w-4" /> Ver Calendário
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <h2 className="text-3xl font-bold mb-6 mt-8 font-headline">Loja do Clube</h2>
             <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <Link href="/store">
                  <Image
                    src="https://placehold.co/600x400.png"
                    alt="Team jersey"
                    data-ai-hint="soccer jersey"
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                  />
                  <CardContent className="p-4 text-center">
                    <h3 className="text-lg font-semibold">Equipamento Oficial 24/25</h3>
                    <p className="text-muted-foreground">Disponível agora!</p>
                     <Button asChild className="mt-4">
                      <Link href="/store">
                        <Shirt className="mr-2 h-4 w-4" /> Comprar Agora
                      </Link>
                    </Button>
                  </CardContent>
                </Link>
              </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
