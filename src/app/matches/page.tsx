import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Shield, Trophy } from 'lucide-react';
import Image from 'next/image';

const upcomingMatches = [
  { team1: 'Luanda Clube da Ilha', team2: 'Dragões FC', date: 'Sábado, 25 de Maio', time: '15:00', venue: 'Estádio da Cidadela', competition: 'Campeonato Nacional' },
  { team1: 'Estrela Vermelha', team2: 'Luanda Clube da Ilha', date: 'Domingo, 2 de Junho', time: '16:00', venue: 'Estádio dos Coqueiros', competition: 'Taça de Angola' },
  { team1: 'Luanda Clube da Ilha', team2: 'Águias Reais', date: 'Sábado, 8 de Junho', time: '15:30', venue: 'Estádio da Cidadela', competition: 'Campeonato Nacional' },
];

const pastResults = [
  { team1: 'Leões da Capital', team2: 'Luanda Clube da Ilha', score: '1 - 2', venue: 'Estádio Nacional', competition: 'Campeonato Nacional' },
  { team1: 'Luanda Clube da Ilha', team2: 'Tubarões da Costa', score: '3 - 0', venue: 'Estádio da Cidadela', competition: 'Campeonato Nacional' },
  { team1: 'Unidos do Norte', team2: 'Luanda Clube da Ilha', score: '2 - 2', venue: 'Estádio do Norte', competition: 'Taça de Angola' },
];

const MatchCard = ({ match }: { match: any }) => (
  <Card className="hover:shadow-lg transition-shadow">
    <CardContent className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-4 text-lg font-semibold w-2/5">
        <Image src="https://placehold.co/40x40.png" alt={`${match.team1} logo`} data-ai-hint="soccer logo" width={40} height={40} className="rounded-full"/>
        <span>{match.team1}</span>
      </div>
      <div className="text-center">
        {match.score ? (
          <p className="text-3xl font-bold text-primary">{match.score}</p>
        ) : (
          <p className="text-xl font-bold text-muted-foreground">vs</p>
        )}
      </div>
      <div className="flex items-center gap-4 text-lg font-semibold w-2/5 justify-end">
        <span>{match.team2}</span>
        <Image src="https://placehold.co/40x40.png" alt={`${match.team2} logo`} data-ai-hint="soccer logo" width={40} height={40} className="rounded-full"/>
      </div>
    </CardContent>
    <div className="px-4 pb-3 text-center text-sm text-muted-foreground">
      <p>{match.competition}</p>
      {match.date && match.time ? (
         <p>{match.date} - {match.time} @ {match.venue}</p>
      ) : (
        <p>{match.venue}</p>
      )}
    </div>
  </Card>
);

export default function MatchesPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="flex items-center gap-4 mb-8">
        <Calendar className="h-10 w-10 text-primary" />
        <h1 className="text-4xl font-bold font-headline">Calendário de Jogos</h1>
      </div>
      <p className="text-lg text-muted-foreground mb-12">Fique a par dos próximos jogos e reveja os resultados das partidas anteriores.</p>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upcoming"><Shield className="mr-2 h-4 w-4" />Próximos Jogos</TabsTrigger>
          <TabsTrigger value="results"><Trophy className="mr-2 h-4 w-4" />Resultados</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming">
          <div className="space-y-6 mt-6">
            {upcomingMatches.map((match, index) => (
              <MatchCard key={index} match={match} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="results">
           <div className="space-y-6 mt-6">
            {pastResults.map((match, index) => (
              <MatchCard key={index} match={match} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
