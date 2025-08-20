import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { Newspaper } from 'lucide-react';

const newsArticles = [
  { title: 'Vitória Dramática no Último Minuto', date: '2 dias atrás', summary: 'Um golo de cabeça de Kapita nos descontos garante três pontos cruciais para o clube na luta pelo título.', imageUrl: 'https://placehold.co/600x400.png', hint: 'soccer celebration' },
  { title: 'Clube Anuncia Nova Contratação', date: '5 dias atrás', summary: 'O jovem promissor Zé Kilamba junta-se ao plantel para reforçar o meio-campo. O jogador assinou um contrato de 3 anos.', imageUrl: 'https://placehold.co/600x400.png', hint: 'soccer player signing' },
  { title: 'Análise Tática: A Estratégia para o Próximo Jogo', date: '1 semana atrás', summary: 'O nosso treinador detalha a preparação da equipa para o confronto decisivo contra os Dragões FC.', imageUrl: 'https://placehold.co/600x400.png', hint: 'soccer coach strategy' },
  { title: 'Dia de Treino Aberto aos Adeptos', date: '10 dias atrás', summary: 'Centenas de adeptos compareceram ao estádio para apoiar a equipa no treino aberto, criando uma atmosfera fantástica.', imageUrl: 'https://placehold.co/600x400.png', hint: 'soccer training fans' },
  { title: 'Iniciativa Comunitária Lançada pelo Clube', date: '2 semanas atrás', summary: 'O clube lançou um novo programa para apoiar jovens atletas locais, reforçando o seu compromisso com a comunidade.', imageUrl: 'https://placehold.co/600x400.png', hint: 'community sports' },
];

export default function NewsPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <Newspaper className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">Notícias do Clube</h1>
      </div>
      <p className="text-lg text-muted-foreground mb-12">Mantenha-se informado sobre tudo o que acontece no Luanda Clube da Ilha, dentro e fora de campo.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsArticles.map((article, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <Link href="#" className="block h-full">
              <div className="relative h-56 w-full">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  data-ai-hint={article.hint}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <CardHeader className="p-0">
                  <CardTitle className="text-xl mb-2 font-headline">{article.title}</CardTitle>
                  <CardDescription>{article.date}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 mt-4 flex-grow">
                  <p className="text-muted-foreground">{article.summary}</p>
                </CardContent>
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
