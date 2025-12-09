'use client';

import { useState } from 'react';
import { initialItems, initialMovements } from '@/lib/data';
import type { Item, StockMovement } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Plus, PackageSearch, History } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import InventoryTable from './inventory-table';
import ManageItemDialog from './manage-item-dialog';
import StockMovementDialog from './stock-movement-dialog';
import DeleteItemAlert from './delete-item-alert';
import MovementHistoryTable from './movement-history-table';

export default function InventoryDashboard() {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [movements, setMovements] = useState<StockMovement[]>(initialMovements);
  const { toast } = useToast();

  const [isManageItemOpen, setManageItemOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);
  const [stockMovement, setStockMovement] = useState<{ item: Item; type: 'in' | 'out' } | null>(null);
  const [deletingItem, setDeletingItem] = useState<Item | null>(null);

  const handleOpenAddItem = () => {
    setEditingItem(null);
    setManageItemOpen(true);
  };

  const handleOpenEditItem = (item: Item) => {
    setEditingItem(item);
    setManageItemOpen(true);
  };

  const handleSaveItem = (itemData: Omit<Item, 'id'> & { id?: string }) => {
    if (itemData.id) {
      setItems(items.map((item) => (item.id === itemData.id ? { ...item, ...itemData } : item)));
      toast({ title: 'Barang Diperbarui', description: `Data untuk ${itemData.name} telah berhasil diperbarui.` });
    } else {
      const newItem: Item = { ...itemData, id: Date.now().toString() };
      setItems([...items, newItem]);
      toast({ title: 'Barang Ditambahkan', description: `${newItem.name} telah berhasil ditambahkan ke inventaris.` });
    }
    setManageItemOpen(false);
  };

  const handleStockChange = (item: Item, quantity: number, type: 'in' | 'out', notes?: string) => {
    let newStock = 0;
    setItems(
      items.map((i) => {
        if (i.id === item.id) {
          newStock = type === 'in' ? i.stock + quantity : i.stock - quantity;
          return { ...i, stock: newStock < 0 ? 0 : newStock };
        }
        return i;
      })
    );

    const newMovement: StockMovement = {
      id: `m${Date.now()}`,
      itemId: item.id,
      itemName: item.name,
      type,
      quantity,
      date: new Date().toISOString(),
      notes,
    };
    setMovements([newMovement, ...movements]);

    toast({
      title: `Stok Diperbarui`,
      description: `Stok untuk ${item.name} telah diperbarui menjadi ${newStock < 0 ? 0 : newStock}.`,
    });
    setStockMovement(null);
  };

  const handleDeleteItem = (item: Item) => {
    setItems(items.filter((i) => i.id !== item.id));
    toast({
      title: 'Barang Dihapus',
      description: `${item.name} telah dihapus dari inventaris.`,
      variant: 'destructive',
    });
    setDeletingItem(null);
  };

  return (
    <>
      <Tabs defaultValue="inventory" className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <TabsList>
            <TabsTrigger value="inventory">
              <PackageSearch className="mr-2" />
              Daftar Barang
            </TabsTrigger>
            <TabsTrigger value="history">
              <History className="mr-2" />
              Riwayat Transaksi
            </TabsTrigger>
          </TabsList>
          <Button onClick={handleOpenAddItem}>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Barang
          </Button>
        </div>

        <TabsContent value="inventory">
          {items.length > 0 ? (
            <Card className="shadow-md">
              <InventoryTable
                items={items}
                onEditItem={handleOpenEditItem}
                onDeleteItem={setDeletingItem}
                onStockIn={(item) => setStockMovement({ item, type: 'in' })}
                onStockOut={(item) => setStockMovement({ item, type: 'out' })}
              />
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-20 text-center">
              <PackageSearch className="h-16 w-16 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">Tidak Ada Barang</h3>
              <p className="mt-1 text-sm text-muted-foreground">Mulai tambahkan barang untuk melihatnya di sini.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="history">
          <Card className="shadow-md">
            <MovementHistoryTable movements={movements} />
          </Card>
        </TabsContent>
      </Tabs>

      <ManageItemDialog
        isOpen={isManageItemOpen}
        onOpenChange={(open) => {
          if (!open) setEditingItem(null);
          setManageItemOpen(open);
        }}
        onSubmit={handleSaveItem}
        item={editingItem}
      />

      {stockMovement && (
        <StockMovementDialog
          isOpen={!!stockMovement}
          onOpenChange={() => setStockMovement(null)}
          onSubmit={handleStockChange}
          item={stockMovement.item}
          type={stockMovement.type}
        />
      )}

      {deletingItem && (
        <DeleteItemAlert
          isOpen={!!deletingItem}
          onOpenChange={() => setDeletingItem(null)}
          onConfirm={() => handleDeleteItem(deletingItem)}
          itemName={deletingItem.name}
        />
      )}
    </>
  );
}
