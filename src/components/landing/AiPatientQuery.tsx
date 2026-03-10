'use client';

import { useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { aiPatientQueryResponder, AiPatientQueryResponderOutput } from '@/ai/flows/ai-patient-query-responder-flow';
import { useToast } from '@/hooks/use-toast';

export default function AiPatientQuery() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<AiPatientQueryResponderOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const response = await aiPatientQueryResponder({ query });
      setResult(response);
    } catch (error) {
      console.error('AI query failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Gagal mendapatkan jawaban. Silakan coba lagi nanti.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-tool" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            Punya Pertanyaan?
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Gunakan asisten bertenaga AI kami untuk mendapatkan jawaban instan atas pertanyaan umum tentang rumah sakit kami.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Asisten HealthReach
              </CardTitle>
              <CardDescription>
                Ketik pertanyaan Anda di bawah, mis., "Jam berapa jam berkunjung?"
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Ajukan pertanyaan Anda..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  disabled={isLoading}
                  className="flex-1"
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Tanya'}
                </Button>
              </form>

              {isLoading && (
                <div className="mt-4 space-y-2">
                    <div className="h-4 w-1/4 animate-pulse rounded bg-muted"></div>
                    <div className="h-4 w-full animate-pulse rounded bg-muted"></div>
                    <div className="h-4 w-3/4 animate-pulse rounded bg-muted"></div>
                </div>
              )}

              {result && (
                <div className="mt-6 rounded-lg border bg-secondary/50 p-4">
                  <p className="text-foreground">{result.answer}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
