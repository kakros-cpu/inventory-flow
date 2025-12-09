'use client';

import type { StockMovement } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, ArrowUp, History } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '@/lib/utils';

interface MovementHistoryTableProps {
  movements: StockMovement[];
}

export default function MovementHistoryTable({ movements }: MovementHistoryTableProps) {
  if (movements.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-20 text-center">
        <History className="h-16 w-16 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">Tidak Ada Riwayat Transaksi</h3>
        <p className="mt-1 text-sm text-muted-foreground">Setiap perubahan stok akan tercatat di sini.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[180px]">Tanggal</TableHead>
            <TableHead>Nama Barang</TableHead>
            <TableHead className="text-center">Tipe</TableHead>
            <TableHead className="text-right">Jumlah</TableHead>
            <TableHead>Catatan</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movements.map((movement) => (
            <TableRow key={movement.id}>
              <TableCell className="text-muted-foreground">
                {format(new Date(movement.date), "d MMM yyyy, HH:mm", { locale: id })}
              </TableCell>
              <TableCell className="font-medium">{movement.itemName}</TableCell>
              <TableCell className="text-center">
                <Badge
                  variant="outline"
                  className={cn(
                    "font-semibold w-24 justify-center",
                    movement.type === 'in'
                      ? 'text-[hsl(var(--accent))] border-[hsl(var(--accent))]'
                      : 'text-destructive border-destructive'
                  )}
                >
                  {movement.type === 'in' ? (
                    <ArrowUp className="mr-1 h-3.5 w-3.5" />
                  ) : (
                    <ArrowDown className="mr-1 h-3.5 w-3.5" />
                  )}
                  {movement.type === 'in' ? 'Masuk' : 'Keluar'}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-semibold">{movement.quantity}</TableCell>
              <TableCell className="text-muted-foreground">{movement.notes || 'N/A'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
