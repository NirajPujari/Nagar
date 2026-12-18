import { Injectable } from "@nestjs/common";

export interface InventoryItem {
  code: string;
  name: string;
  category: string;
  unit: "piece" | "metre";
  quantity: number;
  reorderThreshold: number;
  ownership: "shop" | "customer_custody";
}

export interface InventoryMovement {
  date: string;
  refItem: string;
  reason: string;
  qtyUnit: string;
  employee: string;
}

@Injectable()
export class InventoryService {
  private readonly items: InventoryItem[] = [
    {
      code: "SR-01",
      name: "Kanjeevaram & handloom sarees",
      category: "Ready-made saree",
      unit: "piece",
      quantity: 24,
      reorderThreshold: 8,
      ownership: "shop",
    },
    {
      code: "BL-02",
      name: "Ivory blouse",
      category: "Ready-made blouse",
      unit: "piece",
      quantity: 2,
      reorderThreshold: 3,
      ownership: "shop",
    },
    {
      code: "SU-03",
      name: "Cotton coordinated suits",
      category: "Ready-made suit",
      unit: "piece",
      quantity: 22,
      reorderThreshold: 6,
      ownership: "shop",
    },
    {
      code: "FB-01",
      name: "Shop silk & cotton fabric bolts",
      category: "Fabric",
      unit: "metre",
      quantity: 44,
      reorderThreshold: 15,
      ownership: "shop",
    },
    {
      code: "CUST-FB",
      name: "Customer-owned fabric (held in custody)",
      category: "Customer material",
      unit: "metre",
      quantity: 6,
      reorderThreshold: 0,
      ownership: "customer_custody",
    },
  ];

  private readonly movements: InventoryMovement[] = [
    {
      date: "22 Oct · 10:20",
      refItem: "MV-203 / SR-01",
      reason: "Supplier receipt",
      qtyUnit: "+6 pieces → 24",
      employee: "Ravi Patel",
    },
    {
      date: "22 Oct · 11:30",
      refItem: "MV-204 / BL-02",
      reason: "Retail sale · B-221",
      qtyUnit: "−1 piece → 2",
      employee: "Pooja Rao",
    },
    {
      date: "22 Oct · 12:15",
      refItem: "MV-205 / FB-01",
      reason: "Issued to J-1041",
      qtyUnit: "−3 metres → 32",
      employee: "Ravi Patel",
    },
  ];

  getSummary() {
    const shopPieces = this.items
      .filter((i) => i.ownership === "shop" && i.unit === "piece")
      .reduce((sum, i) => sum + i.quantity, 0);

    const shopMetres = this.items
      .filter((i) => i.ownership === "shop" && i.unit === "metre")
      .reduce((sum, i) => sum + i.quantity, 0);

    const customerCustodyMetres = this.items
      .filter((i) => i.ownership === "customer_custody")
      .reduce((sum, i) => sum + i.quantity, 0);

    const lowStockAlerts = this.items.filter(
      (i) => i.ownership === "shop" && i.quantity < i.reorderThreshold,
    );

    return {
      shopPieces,
      shopMetres,
      customerCustodyMetres,
      lowStockAlerts,
      items: this.items,
    };
  }

  getMovements(query?: string): InventoryMovement[] {
    const q = query?.trim().toLowerCase();
    if (!q) return this.movements;

    return this.movements.filter((mv) =>
      [mv.refItem, mv.reason, mv.qtyUnit, mv.employee]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }
}
