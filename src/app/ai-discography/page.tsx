'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { AuthenticatedPageWrapper } from '@/components/layout/authenticated-page-wrapper';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { handleQuestion } from './actions';
import { ArrowRight, Bot, Loader2, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Message = {
  role: 'user' | 'ai';
  content: string;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="icon">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
    </Button>
  );
}

export default function AiDiscographyPage() {
  const initialState = { message: '', errors: {} };
  const [state, dispatch] = useFormState(handleQuestion, initialState);
  const [messages, setMessages] = useState<Message[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message === 'Success' && state.answer) {
      setMessages((prev) => [...prev, { role: 'ai', content: state.answer! }]);
      formRef.current?.reset();
    } else if (state.message && state.message !== 'Success' && state.message !== 'Invalid question.') {
        setMessages((prev) => [...prev, { role: 'ai', content: state.message! }]);
    }
  }, [state]);
  
  const onFormSubmit = (formData: FormData) => {
    const question = formData.get('question') as string;
    if (question.trim()) {
        setMessages((prev) => [...prev, { role: 'user', content: question }]);
        dispatch(formData);
    }
  }

  return (
    <AuthenticatedPageWrapper>
      <div className="flex h-[calc(100vh-8rem)] flex-col">
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.length === 0 && (
              <div className="text-center text-muted-foreground mt-16">
                <Bot className="mx-auto h-12 w-12" />
                <h2 className="text-xl font-semibold mt-4">Clash AI Expert</h2>
                <p>Ask me anything about The Clash's discography.</p>
                <p className="text-sm mt-2">e.g., "Which album is 'Train in Vain' on?"</p>
              </div>
          )}
          {messages.map((message, index) => (
            <div key={index} className={`flex items-start gap-4 ${message.role === 'user' ? 'justify-end' : ''}`}>
              {message.role === 'ai' && <Bot className="h-8 w-8 text-primary flex-shrink-0 mt-1" />}
              <div className={`rounded-lg p-3 max-w-lg ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card'}`}>
                <p className="text-sm">{message.content}</p>
              </div>
              {message.role === 'user' && <User className="h-8 w-8 text-accent flex-shrink-0 mt-1" />}
            </div>
          ))}
        </div>
        <div className="p-4 border-t">
            <form ref={formRef} action={onFormSubmit} className="flex items-center gap-2">
                <Input
                    name="question"
                    placeholder="Ask a question..."
                    className="flex-1"
                    autoComplete="off"
                />
                <SubmitButton />
            </form>
             {state?.errors?.question && <p className="text-sm text-destructive mt-2">{state.errors.question[0]}</p>}
        </div>
      </div>
    </AuthenticatedPageWrapper>
  );
}
