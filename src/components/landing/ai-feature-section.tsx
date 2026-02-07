'use client';

import { getAIActivityIdeas } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { Sparkles, Bot, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  ageGroup: z.string().min(1, 'Selecione uma faixa etária.'),
  theme: z.string().min(3, 'Digite um tema com pelo menos 3 letras.'),
});

export default function AiFeatureSection() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ageGroup: '',
      theme: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    const response = await getAIActivityIdeas(values);
    if (response.success && response.data) {
      setResult(response.data.activityIdeas);
    } else {
      toast({
        variant: 'destructive',
        title: 'Erro!',
        description: response.error,
      });
    }
    setLoading(false);
  }

  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-12">
           <div className="inline-block rounded-full bg-primary/10 p-3 mb-4">
             <Wand2 className="h-8 w-8 text-primary" />
           </div>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Bônus Exclusivo: Ficou sem ideias?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Com o <span className="font-bold text-primary">Kit Completo</span>, você ganha acesso ao nosso Gerador de Ideias com Inteligência Artificial. Teste abaixo!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <Card className="bg-background">
            <CardHeader>
              <CardTitle>Gerador de Atividades</CardTitle>
              <CardDescription>
                Diga a idade e o tema, e nossa IA cria novas atividades para você.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="ageGroup"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Faixa Etária</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione a idade das crianças" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="4-6">4 a 6 anos</SelectItem>
                            <SelectItem value="7-9">7 a 9 anos</SelectItem>
                            <SelectItem value="10-12">10 a 12 anos</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="theme"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tema Bíblico</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: A Criação, Davi e Golias, ..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading ? 'Gerando...' : 'Gerar Ideias'}
                    <Sparkles className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bot /> Resultado da IA</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 text-sm text-muted-foreground whitespace-pre-line">
                {loading && (
                    <div className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-4/6" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                )}
                {result && <p>{result}</p>}
                {!loading && !result && <p>As ideias geradas pela nossa Inteligência Artificial aparecerão aqui.</p>}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
