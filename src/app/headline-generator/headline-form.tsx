'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateHeadlineAction, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

const initialState: FormState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'A gerar...' : 'Gerar Título'}
    </Button>
  );
}

export default function HeadlineForm() {
  const [state, formAction] = useFormState(generateHeadlineAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({
        title: "Sucesso!",
        description: state.message,
      });
    }
  }, [state.message, toast]);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Textarea
          name="newsContent"
          placeholder="Ex: O Luanda Clube da Ilha venceu o jogo de hoje com um golo no último minuto..."
          rows={8}
          required
          className="text-base"
        />
        {state.error && <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>}
      </div>
      <SubmitButton />

      {state.headline && (
        <Alert className="mt-6 bg-accent/10 border-accent/50">
          <Terminal className="h-4 w-4 text-accent" />
          <AlertTitle className="text-accent font-bold">Título Gerado</AlertTitle>
          <AlertDescription className="text-lg font-semibold text-foreground">
            {state.headline}
          </AlertDescription>
        </Alert>
      )}
    </form>
  );
}
