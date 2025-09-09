"use client";

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Bet, BetType } from '@/lib/roulette';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import RouletteBoard from './roulette-board';

interface BettingControlsProps {
    balance: number;
    onSpin: (bet: Bet) => void;
    isSpinning: boolean;
}

const betSchema = z.object({
    amount: z.coerce.number().positive("Bet amount must be positive."),
    type: z.enum(['color', 'parity', 'number']),
    color: z.enum(['red', 'black']).optional(),
    parity: z.enum(['even', 'odd']).optional(),
    number: z.coerce.number().min(0, "Number must be between 0 and 36.").max(36, "Number must be between 0 and 36.").optional(),
}).refine(data => {
    if (data.type === 'color') return !!data.color;
    if (data.type === 'parity') return !!data.parity;
    if (data.type === 'number') return data.number !== undefined && data.number !== null;
    return false;
}, {
    message: 'Please select a value for your bet type.',
    path: ['type'], 
});


export default function BettingControls({ balance, onSpin, isSpinning }: BettingControlsProps) {
    const form = useForm<z.infer<typeof betSchema>>({
        resolver: zodResolver(betSchema),
        defaultValues: { amount: 10, type: 'color', color: 'red' },
    });

    const betType = form.watch('type');
    const quickBets = [10, 50, 500];

    const onSubmit = (values: z.infer<typeof betSchema>) => {
        if (values.amount > balance) {
            form.setError("amount", { type: "manual", message: "Bet can't exceed your balance." });
            return;
        }

        let betValue: any;
        switch (values.type) {
            case 'color': betValue = values.color; break;
            case 'parity': betValue = values.parity; break;
            case 'number': betValue = values.number; break;
        }

        onSpin({
            type: values.type as BetType,
            amount: values.amount,
            value: betValue,
        });
    };
    
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Place Your Bet</CardTitle>
                <CardDescription>Select a bet type and amount.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="amount"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Bet Amount</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="Enter amount" {...field} />
                                    </FormControl>
                                     <div className="flex gap-2 pt-2">
                                        {quickBets.map(val => (
                                            <Button
                                                key={val}
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                className="flex-1"
                                                onClick={() => {
                                                    form.setValue('amount', val, { shouldValidate: true });
                                                    form.clearErrors('amount');
                                                }}
                                            >
                                                ${val}
                                            </Button>
                                        ))}
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Bet Type</FormLabel>
                                    <Select onValueChange={(value) => {
                                        field.onChange(value);
                                        form.setValue('number', undefined);
                                        form.setValue('color', value === 'color' ? 'red' : undefined);
                                        form.setValue('parity', value === 'parity' ? 'even' : undefined);
                                        form.clearErrors('type');
                                    }} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a bet type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="color">Color (Red/Black)</SelectItem>
                                            <SelectItem value="parity">Parity (Even/Odd)</SelectItem>
                                            <SelectItem value="number">Specific Number (0-36)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        
                        {betType === 'color' && (
                             <FormField
                                control={form.control}
                                name="color"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel>Choose a color</FormLabel>
                                        <FormControl>
                                            <RadioGroup
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                            className="flex items-center space-x-4"
                                            >
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl>
                                                        <RadioGroupItem value="red" id="color-red" />
                                                    </FormControl>
                                                    <Label htmlFor="color-red" className="flex items-center gap-2 font-normal">
                                                        <div className="w-4 h-4 rounded-full bg-red-600 border border-white/20"></div> Red
                                                    </Label>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl>
                                                        <RadioGroupItem value="black" id="color-black" />
                                                    </FormControl>
                                                    <Label htmlFor="color-black" className="flex items-center gap-2 font-normal">
                                                        <div className="w-4 h-4 rounded-full bg-gray-800 border border-white/20"></div> Black
                                                    </Label>
                                                </FormItem>
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}
                         {betType === 'parity' && (
                             <FormField
                                control={form.control}
                                name="parity"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel>Choose parity</FormLabel>
                                        <FormControl>
                                            <RadioGroup
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                                className="flex items-center space-x-4"
                                            >
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl><RadioGroupItem value="even" id="parity-even" /></FormControl>
                                                    <Label htmlFor="parity-even" className="font-normal">Even</Label>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-2 space-y-0">
                                                    <FormControl><RadioGroupItem value="odd" id="parity-odd" /></FormControl>
                                                    <Label htmlFor="parity-odd" className="font-normal">Odd</Label>
                                                </FormItem>
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}
                        {betType === 'number' && (
                            <FormField
                                control={form.control}
                                name="number"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Choose a number</FormLabel>
                                        <FormControl>
                                            <Input type="hidden" {...field} />
                                        </FormControl>
                                        <RouletteBoard
                                            selectedNumber={field.value}
                                            onNumberSelect={(number) => {
                                                field.onChange(number);
                                                form.clearErrors('type');
                                            }}
                                        />
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}


                        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isSpinning}>
                            {isSpinning ? 'Spinning...' : 'Place Bet & Spin'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
