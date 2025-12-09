export type Item = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type StockMovement = {
  id: string;
  itemId: string;
  itemName: string;
  type: 'in' | 'out';
  quantity: number;
  date: string;
  notes?: string;
};
