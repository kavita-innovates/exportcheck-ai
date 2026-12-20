import { blankFields, type ExtractedField, type FieldKey, fieldDef } from "./model";

function fill(
  keys: FieldKey[],
  values: Partial<Record<FieldKey, { value: string | null; confidence: ExtractedField["confidence"] }>>,
): ExtractedField[] {
  const base = blankFields(
    keys.includes("unitPrice") && keys.includes("invoiceDate")
      ? "commercial_invoice"
      : keys.includes("grossWeight")
        ? "packing_list"
        : "purchase_order",
    "demo-sample",
  );
  const byKey = new Map(base.map((f) => [f.key, f]));
  return keys.map((key) => {
    const spec = values[key];
    return {
      key,
      label: fieldDef(key).label,
      value: spec?.value ?? null,
      confidence: spec?.confidence ?? "missing",
      source: "demo-sample" as const,
    };
  }).map((field) => {
    void byKey;
    return field;
  });
}

export function demoInvoiceFields(): ExtractedField[] {
  return fill(
    [
      "exporter",
      "buyer",
      "invoiceNumber",
      "invoiceDate",
      "product",
      "quantity",
      "unitPrice",
      "totalValue",
      "packages",
      "grossWeight",
      "netWeight",
    ],
    {
      exporter: { value: "Sahni Textiles Pvt Ltd, Mumbai", confidence: "high" },
      buyer: { value: "North Harbour Ltd, Rotterdam", confidence: "high" },
      invoiceNumber: { value: "INV-2026-0142", confidence: "high" },
      invoiceDate: { value: "12 Mar 2026", confidence: "high" },
      product: { value: "Cotton Shirts", confidence: "high" },
      quantity: { value: "500 cartons", confidence: "high" },
      unitPrice: { value: "USD 24.00", confidence: "high" },
      totalValue: { value: "USD 12,000.00", confidence: "high" },
      packages: { value: "500 cartons", confidence: "high" },
      grossWeight: { value: "2,450 kg", confidence: "high" },
      netWeight: { value: "2,300 kg", confidence: "medium" },
    },
  );
}

export function demoPackingFields(): ExtractedField[] {
  return fill(
    ["exporter", "buyer", "invoiceNumber", "product", "quantity", "packages", "grossWeight", "netWeight"],
    {
      exporter: { value: "Sahni Textiles Pvt Ltd, Mumbai", confidence: "high" },
      buyer: { value: "North Harbour Ltd, Rotterdam", confidence: "high" },
      invoiceNumber: { value: "INV-2026-0142", confidence: "high" },
      product: { value: "Cotton T-Shirts", confidence: "high" },
      quantity: { value: "450 cartons", confidence: "high" },
      packages: { value: "450 cartons", confidence: "high" },
      grossWeight: { value: "2,180 kg", confidence: "high" },
      netWeight: { value: "2,050 kg", confidence: "high" },
    },
  );
}

export function demoIncompleteInvoice(): ExtractedField[] {
  return fill(
    [
      "exporter",
      "buyer",
      "invoiceNumber",
      "invoiceDate",
      "product",
      "quantity",
      "unitPrice",
      "totalValue",
      "packages",
      "grossWeight",
      "netWeight",
    ],
    {
      exporter: { value: "Sahni Textiles Pvt Ltd", confidence: "high" },
      buyer: { value: "North Harbour Ltd", confidence: "medium" },
      invoiceNumber: { value: "INV-2026-0142", confidence: "high" },
      invoiceDate: { value: null, confidence: "unreadable" },
      product: { value: "Cotton Shirts", confidence: "high" },
      quantity: { value: "500 cartons", confidence: "high" },
      unitPrice: { value: "USD 24.00", confidence: "high" },
      totalValue: { value: "USD 12,000.00", confidence: "high" },
      packages: { value: null, confidence: "missing" },
      grossWeight: { value: null, confidence: "missing" },
      netWeight: { value: null, confidence: "unreadable" },
    },
  );
}

export function demoPurchaseOrder(): ExtractedField[] {
  return fill(
    ["exporter", "buyer", "invoiceNumber", "product", "quantity", "unitPrice", "totalValue"],
    {
      exporter: { value: "Sahni Textiles Pvt Ltd", confidence: "high" },
      buyer: { value: "North Harbour Ltd", confidence: "high" },
      invoiceNumber: { value: "PO-8841", confidence: "high" },
      product: { value: "Cotton Shirts", confidence: "high" },
      quantity: { value: null, confidence: "unreadable" },
      unitPrice: { value: "USD 24.00", confidence: "high" },
      totalValue: { value: "USD 12,000.00", confidence: "medium" },
    },
  );
}
