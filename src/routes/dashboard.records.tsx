import { createFileRoute } from "@tanstack/react-router";
import { FileText, Upload, Search, Download, Share2, Filter, FolderOpen, ImageIcon, FileHeart, Stethoscope } from "lucide-react";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/dashboard/records")({
  component: RecordsPage,
});

const records = [
  { name: "Lipid Panel Report", type: "Lab", date: "Aug 24, 2025", size: "1.2 MB", tag: "Cardio", icon: FileHeart, tint: "text-primary" },
  { name: "Chest X-Ray", type: "Imaging", date: "Aug 12, 2025", size: "8.4 MB", tag: "Pulmonary", icon: ImageIcon, tint: "text-secondary" },
  { name: "Consult — Dr. Iyer", type: "Note", date: "Aug 05, 2025", size: "220 KB", tag: "Cardio", icon: Stethoscope, tint: "text-success" },
  { name: "Complete Blood Count", type: "Lab", date: "Jul 30, 2025", size: "980 KB", tag: "General", icon: FileText, tint: "text-warning" },
  { name: "MRI Knee", type: "Imaging", date: "Jul 12, 2025", size: "22.7 MB", tag: "Ortho", icon: ImageIcon, tint: "text-accent" },
  { name: "Prescription — Metformin", type: "Rx", date: "Jul 02, 2025", size: "140 KB", tag: "Metabolic", icon: FileText, tint: "text-primary" },
];

const folders = [
  { name: "Cardiology", count: 8 },
  { name: "Lab Reports", count: 24 },
  { name: "Imaging", count: 11 },
  { name: "Prescriptions", count: 17 },
];

function RecordsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Encrypted end-to-end · 60 files</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Medical Vault</h1>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-elegant">
          <Upload className="h-4 w-4" /> Upload record
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-4">
        {folders.map((f) => (
          <div key={f.name} className="hover-lift rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                <FolderOpen className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">{f.name}</div>
                <div className="text-xs text-muted-foreground">{f.count} files</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search records..." className="rounded-full pl-9 bg-muted/60 border-transparent focus-visible:border-border" />
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm hover:bg-accent/40 transition">
            <Filter className="h-4 w-4" /> Filter
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-medium">File</th>
                <th className="px-4 py-3 text-left font-medium">Type</th>
                <th className="hidden px-4 py-3 text-left font-medium md:table-cell">Tag</th>
                <th className="hidden px-4 py-3 text-left font-medium md:table-cell">Date</th>
                <th className="hidden px-4 py-3 text-left font-medium sm:table-cell">Size</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.name} className="border-t border-border/60 transition hover:bg-muted/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`grid h-9 w-9 place-items-center rounded-xl bg-muted ${r.tint}`}>
                        <r.icon className="h-4 w-4" />
                      </div>
                      <div className="font-medium">{r.name}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{r.type}</td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{r.tag}</span>
                  </td>
                  <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">{r.date}</td>
                  <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{r.size}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button aria-label="Download" className="grid h-8 w-8 place-items-center rounded-full hover:bg-accent/40 transition"><Download className="h-4 w-4" /></button>
                      <button aria-label="Share" className="grid h-8 w-8 place-items-center rounded-full hover:bg-accent/40 transition"><Share2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
