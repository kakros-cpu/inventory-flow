import type { Item, StockMovement } from '@/lib/types';

export const initialItems: Item[] = [
  { id: '1', name: 'Baju Kemeja Lengan Panjang', price: 150000, stock: 50 },
  { id: '2', name: 'Celana Jeans Slim Fit', price: 350000, stock: 40 },
  { id: '3', name: 'Topi Baseball Polos', price: 75000, stock: 60 },
  { id: '4', name: 'Kaos Oblong Katun', price: 90000, stock: 80 },
  { id: '5', name: 'Celana Chino', price: 250000, stock: 45 },
  { id: '6', name: 'Ikat Pinggang Kulit', price: 120000, stock: 30 },
];

export const initialMovements: StockMovement[] = [
    { id: 'm1', itemId: '1', itemName: 'Baju Kemeja Lengan Panjang', type: 'in', quantity: 50, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm2', itemId: '2', itemName: 'Celana Jeans Slim Fit', type: 'in', quantity: 40, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm3', itemId: '3', itemName: 'Topi Baseball Polos', type: 'in', quantity: 60, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm4', itemId: '1', itemName: 'Baju Kemeja Lengan Panjang', type: 'out', quantity: 10, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Penjualan toko' },
    { id: 'm5', itemId: '2', itemName: 'Celana Jeans Slim Fit', type: 'out', quantity: 5, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Pesanan online #123' },
    { id: 'm6', itemId: '4', itemName: 'Kaos Oblong Katun', type: 'in', quantity: 80, date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Pengiriman dari Supplier A' },
    { id: 'm7', itemId: '5', itemName: 'Celana Chino', type: 'in', quantity: 45, date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm8', itemId: '6', itemName: 'Ikat Pinggang Kulit', type: 'out', quantity: 15, date: new Date().toISOString(), notes: 'Penjualan retail' },
];
