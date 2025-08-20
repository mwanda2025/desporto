import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { Users } from 'lucide-react';

const teamMembers = [
  { name: 'Beto', number: 1, position: 'Guarda-Redes', stats: '15 Jogos, 8 Jogos sem Sofrer Golos', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Kapita', number: 4, position: 'Defesa Central', stats: '20 Jogos, 2 Golos', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Mingo', number: 5, position: 'Defesa Central', stats: '18 Jogos, 1 Golo', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Dala', number: 2, position: 'Lateral Direito', stats: '22 Jogos, 5 Assistências', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Gito', number: 3, position: 'Lateral Esquerdo', stats: '19 Jogos, 3 Assistências', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Show', number: 6, position: 'Médio Defensivo', stats: '25 Jogos, 90% Passe Certo', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Fredy', number: 8, position: 'Médio Centro', stats: '23 Jogos, 6 Golos, 8 Assistências', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Zine', number: 10, position: 'Médio Ofensivo', stats: '24 Jogos, 10 Golos, 12 Assistências', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Mabululu', number: 9, position: 'Avançado', stats: '25 Jogos, 18 Golos', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Gelson Dala', number: 7, position: 'Extremo Direito', stats: '22 Jogos, 9 Golos, 7 Assistências', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
  { name: 'Ary Papel', number: 11, position: 'Extremo Esquerdo', stats: '20 Jogos, 8 Golos, 10 Assistências', imageUrl: 'https://placehold.co/400x400.png', hint: 'soccer player portrait' },
];

export default function TeamPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <Users className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">A Nossa Equipa</h1>
      </div>
      <p className="text-lg text-muted-foreground mb-12">Conheça os jogadores que defendem as nossas cores com garra e paixão em cada jogo.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {teamMembers.map((player) => (
          <Card key={player.number} className="text-center overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
            <div className="relative h-64 w-full">
              <Image
                src={player.imageUrl}
                alt={`Foto de ${player.name}`}
                data-ai-hint={player.hint}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
               <div className="absolute top-2 right-2 bg-primary/80 text-primary-foreground rounded-full h-12 w-12 flex items-center justify-center text-2xl font-bold">
                {player.number}
              </div>
            </div>
            <CardHeader className="pt-4">
              <CardTitle className="text-2xl font-headline">{player.name}</CardTitle>
              <CardDescription className="text-md text-primary">{player.position}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{player.stats}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
