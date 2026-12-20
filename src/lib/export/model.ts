export type DocKind = "commercial_invoice" | "packing_list" | "purchase_order";

export type FieldKey =
  | "exporter"
  | "buyer"
  | "invoiceNumber"
  | "invoiceDate"
  | "product"
  | "quantity"
  | "unitPrice"
  | "totalValue"
  | "packages"
  | "grossWeight"
  | "netWeight";

export type Confidence = "high" | "medium" | "low" | "unreadable" | "missing";

export type FieldSource = "demo-sample" | "manual";

export type ExtractedField = {
  key: FieldKey;
  label: string;
  value: string | null;
  confidence: Confidence;
  source: FieldSource;
};

export type CheckMode = "precheck" | "compare";

export type RowStatus = "match" | "discrepancy" | "review";

export type CompareRow = {
  field: string;
  key: FieldKey;
  status: RowStatus;
  values: { document: string; value: string | null; confidence: Confidence }[];
  explanation: string;
};

export type StoredDocument = {
  kind: DocKind;
  fileName: string;
  fileSize: number | null;
  fields: ExtractedField[];
  demo: boolean;
};

export type CheckRecord = {
  id: string;
  createdAt: string;
  mode: CheckMode;
  demo: boolean;
  title: string;
  status: "needs-review" | "approved";
  documents: StoredDocument[];
  rows: CompareRow[];
  suggestions: string[];
  reviewerName?: string;
  approvedAt?: string;
};

export const DOC_LABEL: Record<DocKind, string> = {
  commercial_invoice: "Commercial Invoice",
  packing_list: "Packing List",
  purchase_order: "Purchase Order",
};

export const FIELD_DEFS: { key: FieldKey; label: string; numeric: boolean }[] = [
  { key: "exporter", label: "Exporter", numeric: false },
  { key: "buyer", label: "Buyer", numeric: false },
  { key: "invoiceNumber", label: "Invoice / reference number", numeric: false },
  { key: "invoiceDate", label: "Invoice date", numeric: false },
  { key: "product", label: "Product description", numeric: false },
  { key: "quantity", label: "Quantity", numeric: true },
  { key: "unitPrice", label: "Unit price", numeric: true },
  { key: "totalValue", label: "Total value", numeric: true },
  { key: "packages", label: "Number of packages", numeric: true },
  { key: "grossWeight", label: "Gross weight", numeric: true },
  { key: "netWeight", label: "Net weight", numeric: true },
];

export const EXPECTED: Record<DocKind, FieldKey[]> = {
  commercial_invoice: [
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
  packing_list: [
    "exporter",
    "buyer",
    "invoiceNumber",
    "product",
    "quantity",
    "packages",
    "grossWeight",
    "netWeight",
  ],
  purchase_order: ["exporter", "buyer", "invoiceNumber", "product", "quantity", "unitPrice", "totalValue"],
};

export const COMPARE_KEYS: FieldKey[] = [
  "exporter",
  "buyer",
  "invoiceNumber",
  "product",
  "quantity",
  "totalValue",
  "packages",
  "grossWeight",
  "netWeight",
];

export function fieldDef(key: FieldKey) {
  const found = FIELD_DEFS.find((f) => f.key === key);
  if (!found) throw new Error(`Unknown field ${key}`);
  return found;
}

export function blankFields(kind: DocKind, source: FieldSource = "manual"): ExtractedField[] {
  return EXPECTED[kind].map((key) => ({
    key,
    label: fieldDef(key).label,
    value: null,
    confidence: "missing",
    source,
  }));
}
