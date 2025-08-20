'use server';

import { generateHeadline as generateHeadlineFlow } from '@/ai/flows/generate-headline';
import { z } from 'zod';

const formSchema = z.object({
  newsContent: z.string().min(20, 'O conteúdo deve ter pelo menos 20 caracteres.'),
});

export type FormState = {
  headline?: string;
  error?: string;
  message?: string;
};

export async function generateHeadlineAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    newsContent: formData.get('newsContent'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.newsContent?.[0],
    };
  }
  
  try {
    const result = await generateHeadlineFlow({ newsContent: validatedFields.data.newsContent });
    if (result?.headline) {
      return { headline: result.headline, message: 'Título gerado com sucesso!' };
    } else {
      return { error: 'Falha ao gerar o título. A resposta da IA estava vazia.' };
    }
  } catch (e) {
    console.error(e);
    return { error: 'Ocorreu um erro inesperado ao contactar o serviço de IA.' };
  }
}
