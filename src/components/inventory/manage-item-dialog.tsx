'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Item } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

const itemSchema = z.object({
  name: z.string().min(3, { message: 'Nama barang minimal 3 karakter.' }),
  price: z.coerce.number().min(0, { message: 'Harga harus positif.' }),
  stock: z.coerce.number().int({ message: 'Stok harus berupa angka bulat.' }).min(0, { message: 'Stok harus positif.' }),
});

type ItemFormValues = z.infer<typeof itemSchema>;

interface ManageItemDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: Omit<Item, 'id'> & { id?: string }) => void;
  item: Item | null;
}

export default function ManageItemDialog({ isOpen, onOpenChange, onSubmit, item }: ManageItemDialogProps) {
  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      name: '',
      price: 0,
      stock: 0,
    },
  });

  useEffect(() => {
    if (item) {
      form.reset({
        name: item.name,
        price: item.price,
        stock: item.stock,
      });
    } else {
      form.reset({
        name: '',
        price: 0,
        stock: 0,
      });
    }
  }, [item, form, isOpen]);

  const handleSubmit = (values: ItemFormValues) => {
    onSubmit({ ...values, id: item?.id });
  };

  const isEditing = !!item;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Barang' : 'Tambah Barang Baru'}</DialogTitle>
          <DialogDescription>
            {isEditing ? 'Perbarui detail barang di bawah ini.' : 'Isi detail untuk barang baru.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Barang</FormLabel>
                  <FormControl>
                    <Input placeholder="cth. Buku Tulis" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Harga Barang (Rp)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="cth. 5000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="stock"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Stok Awal</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="cth. 100" {...field} disabled={isEditing} />
                  </FormControl>
                  {isEditing && (
                     <FormDescription>Stok awal tidak bisa diubah. Gunakan aksi "Tambah/Kurangi Stok" untuk mengubah jumlah stok.</FormDescription>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">{isEditing ? 'Simpan Perubahan' : 'Simpan Barang'}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
