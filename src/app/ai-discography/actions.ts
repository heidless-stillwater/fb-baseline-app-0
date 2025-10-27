'use server';

import { askDiscographyAI } from '@/ai/flows/interactive-discography-ai';
import { z } from 'zod';

const QuestionSchema = z.object({
  question: z.string().min(1, 'Question cannot be empty.'),
});

type FormState = {
  answer?: string | null;
  errors?: {
    question?: string[];
  };
  message?: string;
};

export async function handleQuestion(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = QuestionSchema.safeParse({
    question: formData.get('question'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Invalid question.',
    };
  }

  try {
    const result = await askDiscographyAI({ question: validatedFields.data.question });
    return { answer: result.answer, errors: {}, message: 'Success' };
  } catch (error) {
    console.error(error);
    return {
      errors: {},
      message: 'Failed to get an answer from the AI. Please try again.',
      answer: null,
    };
  }
}
