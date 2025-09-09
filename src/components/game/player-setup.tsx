"use client";

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CasinoChipIcon } from '@/components/icons';
import { DollarSign, User, FilePlus, FolderOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PlayerSetupProps {
  onStart: (name: string, initialBalance: number) => void;
  onLoad: (name: string) => void;
}

const newGameSchema = z.object({
  name: z.string().min(1, 'Player name is required.'),
  balance: z.coerce.number().positive('Balance must be a positive number.'),
});

const loadGameSchema = z.object({
  name: z.string().min(1, 'Player name is required.'),
});

export default function PlayerSetup({ onStart, onLoad }: PlayerSetupProps) {
  const { t } = useTranslation();
  
  const newGameForm = useForm<z.infer<typeof newGameSchema>>({
    resolver: zodResolver(newGameSchema),
    defaultValues: { name: '', balance: 1000 },
  });

  const loadGameForm = useForm<z.infer<typeof loadGameSchema>>({
    resolver: zodResolver(loadGameSchema),
    defaultValues: { name: '' },
  });
  
  const handleNewGameSubmit = (values: z.infer<typeof newGameSchema>) => {
    onStart(values.name, values.balance);
  };

  const handleLoadGameSubmit = (values: z.infer<typeof loadGameSchema>) => {
    onLoad(values.name);
  };

  return (
    <div className="flex flex-col items-center gap-4 text-center">
        <CasinoChipIcon className="h-16 w-16 text-primary" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-accent">{t('playerSetup.title')}</h1>
        <p className="text-muted-foreground max-w-md">{t('playerSetup.description')}</p>
        
        <Card className="w-full max-w-sm mt-6">
            <Tabs defaultValue="new-game" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="new-game"><FilePlus className="mr-2 h-4 w-4"/>{t('playerSetup.newGame')}</TabsTrigger>
                    <TabsTrigger value="load-game"><FolderOpen className="mr-2 h-4 w-4"/>{t('playerSetup.loadGame')}</TabsTrigger>
                </TabsList>
                <TabsContent value="new-game">
                    <Form {...newGameForm}>
                        <form onSubmit={newGameForm.handleSubmit(handleNewGameSubmit)}>
                            <CardHeader>
                                <CardTitle>{t('playerSetup.startFresh.title')}</CardTitle>
                                <CardDescription>{t('playerSetup.startFresh.description')}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <FormField
                                    control={newGameForm.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t('playerSetup.playerName')}</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input placeholder={t('playerSetup.namePlaceholder')} {...field} className="pl-10" />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={newGameForm.control}
                                    name="balance"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t('playerSetup.initialBalance')}</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input type="number" placeholder="1000" {...field} className="pl-10" />
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">{t('playerSetup.startPlaying')}</Button>
                            </CardFooter>
                        </form>
                    </Form>
                </TabsContent>
                <TabsContent value="load-game">
                     <Form {...loadGameForm}>
                        <form onSubmit={loadGameForm.handleSubmit(handleLoadGameSubmit)}>
                            <CardHeader>
                                <CardTitle>{t('playerSetup.loadSession.title')}</CardTitle>
                                <CardDescription>{t('playerSetup.loadSession.description')}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                               <FormField
                                    control={loadGameForm.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t('playerSetup.playerName')}</FormLabel>
                                            <FormControl>
                                                <div className="relative">
                                                     <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                                    <Input placeholder={t('playerSetup.namePlaceholder')} {...field} className="pl-10"/>
                                                </div>
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">{t('playerSetup.loadGame')}</Button>
                            </CardFooter>
                        </form>
                    </Form>
                </TabsContent>
            </Tabs>
        </Card>
    </div>
  );
}
