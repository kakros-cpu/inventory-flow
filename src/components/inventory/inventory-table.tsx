'use client';

import type { Item } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, MinusCircle, Pencil, Trash2 } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface InventoryTableProps {
  items: Item[];
  onEditItem: (item: Item) => void;
  onDeleteItem: (item: Item) => void;
  onStockIn: (item: Item) => void;
  onStockOut: (item: Item) => void;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function InventoryTable({
  items,
  onEditItem,
  onDeleteItem,
  onStockIn,
  onStockOut,
}: InventoryTableProps) {
  return (
    <div className="rounded-lg border">
      <TooltipProvider>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40%]">Nama Barang</TableHead>
              <TableHead className="text-right">Harga Satuan</TableHead>
              <TableHead className="text-center w-[200px]" colSpan={2}>Ubah Stok</TableHead>
              <TableHead className="text-right">Stok Saat Ini</TableHead>
              <TableHead className="w-[50px] text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className="text-right">{formatCurrency(item.price)}</TableCell>
                <TableCell className="text-center">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => onStockIn(item)} className="text-green-600 border-green-600 hover:bg-green-50 hover:text-green-700">
                        <PlusCircle className="h-4 w-4" />
                        <span className="ml-2 hidden sm:inline">Tambah</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Tambah Stok (Barang Masuk)</p>
                    </TooltipContent>
                  </Tooltip>
                </TableCell>
                <TableCell className="text-center">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => onStockOut(item)} disabled={item.stock === 0} className="text-red-600 border-red-600 hover:bg-red-50 hover:text-red-700 disabled:text-muted-foreground disabled:border-muted-foreground/50 disabled:bg-transparent">
                        <MinusCircle className="h-4 w-4" />
                        <span className="ml-2 hidden sm:inline">Kurangi</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Kurangi Stok (Barang Keluar)</p>
                    </TooltipContent>
                  </Tooltip>
                </TableCell>
                <TableCell className="text-right font-semibold">{item.stock}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Buka menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEditItem(item)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        <span>Edit Barang</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => onDeleteItem(item)}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Hapus Barang</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TooltipProvider>
    </div>
  );
}
