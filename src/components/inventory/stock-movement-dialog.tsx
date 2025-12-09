'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Item } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useEffect } from 'react';

const stockMovementSchema = (max?: number) =>
  z.object({
    quantity: z.coerce
      .number()
      .int({ message: 'Jumlah harus berupa angka bulat.' })
      .positive({ message: 'Jumlah harus lebih dari 0.' })
      .max(max || Infinity, { message: `Jumlah tidak boleh melebihi stok yang ada (${max}).` }),
    notes: z.string().optional(),
  });

type StockMovementFormValues = z.infer<ReturnType<typeof stockMovementSchema>>;

interface StockMovementDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (item: Item, quantity: number, type: 'in' | 'out', notes?: string) => void;
  item: Item;
  type: 'in' | 'out';
}

export default function StockMovementDialog({ isOpen, onOpenChange, onSubmit, item, type }: StockMovementDialogProps) {
  const isStockIn = type === 'in';
  const schema = stockMovementSchema(isStockIn ? undefined : item.stock);
  const form = useForm<StockMovementFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      quantity: 1,
      notes: '',
    },
  });

  useEffect(() => {
    form.reset({ quantity: 1, notes: '' });
  }, [isOpen, form]);
  
  const handleSubmit = (values: StockMovementFormValues) => {
    onSubmit(item, values.quantity, type, values.notes);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isStockIn ? 'Tambah Stok (Barang Masuk)' : 'Kurangi Stok (Barang Keluar)'}</DialogTitle>
          <DialogDescription>
            Masukkan jumlah untuk memperbarui stok <span className="font-semibold">{item.name}</span>.
            Stok saat ini: {item.stock}.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jumlah</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="cth. 10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Catatan (Opsional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="cth. Dari Pemasok A, Pesanan #123" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">{isStockIn ? 'Tambahkan Stok' : 'Kurangi Stok'}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
