import type { Item, StockMovement } from '@/lib/types';

export const initialItems: Item[] = [
  { id: '1', name: 'Buku Tulis Sinar Dunia 38 Lbr', price: 3500, stock: 120 },
  { id: '2', name: 'Pena Pilot G2 0.5mm Hitam', price: 18000, stock: 75 },
  { id: '3', name: 'Penghapus Faber-Castell Dust-Free', price: 4000, stock: 200 },
  { id: '4', name: 'Penggaris Butterfly 30cm', price: 2500, stock: 50 },
  { id: '5', name: 'Kertas HVS A4 70gsm (1 Rim)', price: 45000, stock: 30 },
  { id: '6', name: 'Tipe-X Kertas Joyko', price: 7500, stock: 85 },
];

export const initialMovements: StockMovement[] = [
    { id: 'm1', itemId: '1', itemName: 'Buku Tulis Sinar Dunia 38 Lbr', type: 'in', quantity: 150, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm2', itemId: '2', itemName: 'Pena Pilot G2 0.5mm Hitam', type: 'in', quantity: 100, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm3', itemId: '3', itemName: 'Penghapus Faber-Castell Dust-Free', type: 'in', quantity: 200, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm4', itemId: '1', itemName: 'Buku Tulis Sinar Dunia 38 Lbr', type: 'out', quantity: 30, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Penjualan toko' },
    { id: 'm5', itemId: '2', itemName: 'Pena Pilot G2 0.5mm Hitam', type: 'out', quantity: 25, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Pesanan online #123' },
    { id: 'm6', itemId: '5', itemName: 'Kertas HVS A4 70gsm (1 Rim)', type: 'in', quantity: 30, date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Pengiriman dari Supplier A' },
    { id: 'm7', itemId: '6', itemName: 'Tipe-X Kertas Joyko', type: 'in', quantity: 100, date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Stok awal' },
    { id: 'm8', itemId: '6', itemName: 'Tipe-X Kertas Joyko', type: 'out', quantity: 15, date: new Date().toISOString(), notes: 'Penjualan retail' },
];
