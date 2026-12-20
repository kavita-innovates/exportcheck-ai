import type { Confidence, ExtractedField } from "@/lib/export/model";
import { StatusBadge } from "./ui";

const CONFIDENCE: Confidence[] = ["high", "medium", "low", "unreadable", "missing"];

export function FieldEditor({
  fields,
  onChange,
  idPrefix = "field",
}: {
  fields: ExtractedField[];
  onChange: (next: ExtractedField[]) => void;
  idPrefix?: string;
}) {
  function patch(index: number, partial: Partial<ExtractedField>) {
    const next = fields.map((field, i) => (i === index ? { ...field, ...partial, source: "manual" as const } : field));
    onChange(next);
  }

  return (
    <ul className="flex flex-col gap-3">
      {fields.map((field, index) => (
        <li key={field.key} className="grid gap-2 rounded-lg border border-line bg-paper p-3 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_9rem] sm:items-center">
          <label className="text-sm font-medium text-navy" htmlFor={`${idPrefix}-${field.key}-value`}>
            {field.label}
          </label>
          <input
            id={`${idPrefix}-${field.key}-value`}
            value={field.value ?? ""}
            placeholder="Leave blank if it is not on the document"
            onChange={(e) => {
              const value = e.target.value;
              patch(index, {
                value: value.trim() === "" ? null : value,
                confidence: value.trim() === "" ? "missing" : field.confidence === "missing" ? "high" : field.confidence,
              });
            }}
            className="min-h-11 rounded-md border border-line bg-card px-3 text-sm text-ink outline-none focus:border-teal"
          />
          <select
            aria-label={`${field.label} confidence`}
            value={field.confidence}
            onChange={(e) => patch(index, { confidence: e.target.value as Confidence })}
            className="min-h-11 rounded-md border border-line bg-card px-2 text-sm text-ink"
          >
            {CONFIDENCE.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="sm:col-span-3">
            <StatusBadge status={field.confidence} />
            {field.value == null ? (
              <span className="ml-2 text-xs text-muted">No value assumed.</span>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
