import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Wand2 } from "lucide-react";
import HeadlineForm from "./headline-form";

export default function HeadlineGeneratorPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6 flex justify-center">
      <div className="w-full max-w-2xl">
        <div className="flex items-center gap-4 mb-8">
          <Wand2 className="h-10 w-10 text-primary" />
          <h1 className="text-4xl font-bold font-headline">Gerador de Títulos AI</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-8">
          Crie títulos curtos e cativantes para as notícias do clube e atualizações de jogos. Cole o conteúdo da notícia abaixo e deixe a nossa IA fazer a magia.
        </p>
        <Card>
          <CardHeader>
            <CardTitle>Gerar Título</CardTitle>
            <CardDescription>
              Insira o conteúdo da notícia para gerar um título otimizado.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <HeadlineForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
