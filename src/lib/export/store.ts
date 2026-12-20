import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CheckRecord } from "./model";

type ExportState = {
  records: CheckRecord[];
  save: (record: CheckRecord) => void;
  update: (id: string, patch: Partial<CheckRecord>) => void;
};

export const useExportStore = create<ExportState>()(
  persist(
    (set) => ({
      records: [],
      save: (record) => set((s) => ({ records: [record, ...s.records].slice(0, 40) })),
      update: (id, patch) =>
        set((s) => ({
          records: s.records.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        })),
    }),
    { name: "exportcheck-history-v1", skipHydration: true },
  ),
);
