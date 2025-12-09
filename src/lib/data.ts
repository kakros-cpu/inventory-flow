import type { Item, StockMovement } from '@/lib/types';

export const initialItems: Item[] = [
  { id: '1', name: 'Baju Kemeja Lengan Panjang', price: 150000, stock: 50 },
  { id: '2', name: 'Celana Jeans Slim Fit', price: 350000, stock: 40 },
  { id: '3', name: 'Topi Baseball Polos', price: 75000, stock: 60 },
];

export const initialMovements: StockMovement[] = [
    { id: 'm1', itemId: '1', itemName: 'Baju Kemeja Lengan Panjang', type: 'in', quantity: 50, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm2', itemId: '2', itemName: 'Celana Jeans Slim Fit', type: 'in', quantity: 40, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm3', itemId: '3', itemName: 'Topi Baseball Polos', type: 'in', quantity: 60, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
];
