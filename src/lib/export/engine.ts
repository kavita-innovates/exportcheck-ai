import {
  COMPARE_KEYS,
  DOC_LABEL,
  EXPECTED,
  type CheckRecord,
  type CompareRow,
  type Confidence,
  type ExtractedField,
  type FieldKey,
  type StoredDocument,
  fieldDef,
} from "./model";

function normText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function normNumber(value: string) {
  const match = value.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const n = Number(match[0]);
  return Number.isFinite(n) ? String(n) : null;
}

function sameValue(key: FieldKey, a: string, b: string) {
  if (fieldDef(key).numeric) {
    const na = normNumber(a);
    const nb = normNumber(b);
    if (na != null && nb != null) return na === nb;
  }
  return normText(a) === normText(b);
}

function shown(value: string | null) {
  return value == null || value.trim() === "" ? "Not found" : value.trim();
}

export function fieldMap(fields: ExtractedField[]) {
  return new Map(fields.map((f) => [f.key, f]));
}

export function compareDocuments(invoice: StoredDocument, packing: StoredDocument): CompareRow[] {
  const left = fieldMap(invoice.fields);
  const right = fieldMap(packing.fields);
  return COMPARE_KEYS.map((key) => {
    const a = left.get(key);
    const b = right.get(key);
    const aVal = a?.value?.trim() ? a.value.trim() : null;
    const bVal = b?.value?.trim() ? b.value.trim() : null;
    const aConf: Confidence = a?.confidence ?? "missing";
    const bConf: Confidence = b?.confidence ?? "missing";
    const uncertain = (c: Confidence) => c === "low" || c === "unreadable" || c === "missing";
    let status: CompareRow["status"] = "match";
    let explanation = "The same value appears on both documents.";

    if (aVal == null || bVal == null) {
      status = "review";
      const missingSide =
        aVal == null && bVal == null
          ? "neither document"
          : aVal == null
            ? invoice.kind === "commercial_invoice"
              ? "the commercial invoice"
              : "the first document"
            : "the packing list";
      explanation = `No value was found on ${missingSide}. Nothing was filled in automatically.`;
    } else if (!sameValue(key, aVal, bVal)) {
      status = "discrepancy";
      explanation = `Commercial Invoice shows “${aVal}”. Packing List shows “${bVal}”.`;
    } else if (uncertain(aConf) || uncertain(bConf)) {
      status = "review";
      explanation = "The values look alike, but at least one reading is uncertain. Confirm it before you rely on this report.";
    } else if (aConf === "medium" || bConf === "medium") {
      status = "review";
      explanation = "The values match, with medium confidence. A person should still confirm the original document.";
    }

    return {
      key,
      field: fieldDef(key).label,
      status,
      values: [
        { document: "Commercial Invoice", value: aVal, confidence: aConf },
        { document: "Packing List", value: bVal, confidence: bConf },
      ],
      explanation,
    };
  });
}

export function completeness(doc: StoredDocument) {
  const expected = EXPECTED[doc.kind];
  const map = fieldMap(doc.fields);
  const present: ExtractedField[] = [];
  const issues: { field: ExtractedField; reason: string }[] = [];
  for (const key of expected) {
    const field = map.get(key);
    if (!field || field.value == null || field.value.trim() === "" || field.confidence === "missing") {
      issues.push({
        field: field ?? {
          key,
          label: fieldDef(key).label,
          value: null,
          confidence: "missing",
          source: "manual",
        },
        reason: "Commonly expected on this document type, and not found. No value was assumed.",
      });
      continue;
    }
    if (field.confidence === "unreadable") {
      issues.push({
        field,
        reason: "A value may be present, but it could not be read. Leave it blank until someone checks the original.",
      });
      continue;
    }
    if (field.confidence === "low") {
      issues.push({
        field,
        reason: "Read with low confidence. Confirm it against the original before using it.",
      });
      continue;
    }
    present.push(field);
  }
  return { expected: expected.length, present, issues };
}

export function precheckRows(doc: StoredDocument): CompareRow[] {
  const { present, issues } = completeness(doc);
  const document = DOC_LABEL[doc.kind];
  const found: CompareRow[] = present.map((field) => ({
    key: field.key,
    field: field.label,
    status: "match",
    values: [{ document, value: field.value, confidence: field.confidence }],
    explanation: "This expected field is filled in. Still confirm it against the original.",
  }));
  const open: CompareRow[] = issues.map((issue) => ({
    key: issue.field.key,
    field: issue.field.label,
    status: "review",
    values: [{ document, value: issue.field.value, confidence: issue.field.confidence }],
    explanation: issue.reason,
  }));
  return [...open, ...found];
}

export function suggestionsFor(doc: StoredDocument) {
  const { issues } = completeness(doc);
  const tips = new Set<string>();
  for (const issue of issues) {
    if (issue.field.confidence === "unreadable" || issue.field.confidence === "low") {
      tips.add(`Make “${issue.field.label}” readable on the ${doc.fileName || "document"} — do not guess the value.`);
    } else {
      tips.add(`Add “${issue.field.label}” if the shipment really has it. Leave it blank if it does not.`);
    }
  }
  if (tips.size === 0) {
    tips.add("Expected fields are present. This is only a completeness check, not a compliance approval.");
  }
  return [...tips];
}

export function tally(rows: CompareRow[]) {
  return {
    matches: rows.filter((r) => r.status === "match").length,
    discrepancies: rows.filter((r) => r.status === "discrepancy").length,
    review: rows.filter((r) => r.status === "review").length,
  };
}

export function documentCount(records: CheckRecord[]) {
  return records.reduce((n, r) => n + r.documents.length, 0);
}

export function reportText(record: CheckRecord) {
  const lines = [
    "ExportCheck AI — preliminary verification report",
    "This is not customs clearance or legal compliance approval.",
    record.demo ? "DEMO MODE: sample data, not a reading of an uploaded file." : "Built from fields a person entered or confirmed.",
    `Title: ${record.title}`,
    `Created: ${record.createdAt}`,
    "",
  ];
  for (const row of record.rows) {
    lines.push(`${row.status.toUpperCase()} — ${row.field}`);
    for (const v of row.values) lines.push(`  ${v.document}: ${shown(v.value)} (${v.confidence})`);
    lines.push(`  ${row.explanation}`);
    lines.push("");
  }
  if (record.approvedAt) {
    lines.push(`Reviewed by ${record.reviewerName ?? "a person"} at ${record.approvedAt}.`);
    lines.push("Human review recorded. This still does not approve the documents for customs.");
  } else {
    lines.push("Not yet marked as human-reviewed.");
  }
  return lines.join("\n");
}
