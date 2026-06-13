import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Archive as ArchiveIcon, Search, Printer, Paperclip } from "lucide-react";
import { PageHeader } from "../components/common/PageHeader";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { SearchableSelect } from "../components/ui/SearchableSelect";
import { EmptyState } from "../components/ui/EmptyState";
import { useData } from "../store/DataStore";
import { effectiveStatus } from "../lib/status";
import { formatShortDate } from "../lib/format";
import { usePagination, PAGE_SIZE_RECORDS } from "../hooks/usePagination";
import { Pagination } from "../components/ui/Pagination";

export function Archive() {
  const { records, branches, departments, entities } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [kind, setKind] = useState<"all" | "correspondence" | "assignment">("all");

  const archived = useMemo(
    () =>
      records
        .filter((r) => effectiveStatus(r) === "closed")
        .filter((r) => kind === "all" || r.kind === kind)
        .filter((r) => {
          const q = search.trim().toLowerCase();
          if (!q) return true;
          const entity = entities.find((e) => e.id === r.entityId)?.name || "";
          return (
            r.regNumber.toLowerCase().includes(q) ||
            r.subject.toLowerCase().includes(q) ||
            entity.toLowerCase().includes(q)
          );
        })
        .sort(
          (a, b) =>
            new Date(b.executedDate || b.arrivalDate).getTime() -
            new Date(a.executedDate || a.arrivalDate).getTime(),
        ),
    [records, search, kind, entities],
  );

  const {
    paginated: pageRows,
    page,
    setPage,
    totalPages,
    total,
    rangeStart,
    rangeEnd,
  } = usePagination(archived, PAGE_SIZE_RECORDS, [search, kind]);

  return (
    <div>
      <PageHeader
        title="الأرشيف الإلكتروني"
        subtitle="المكاتبات والتكليفات المغلقة والمؤرشفة"
        icon={<ArchiveIcon className="h-6 w-6" />}
        actions={
          <Button variant="outline" onClick={() => window.print()} className="no-print">
            <Printer className="h-4 w-4" />
            طباعة
          </Button>
        }
      />

      <Card className="mb-4 p-4 no-print">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث في الأرشيف برقم القيد أو الجهة أو الموضوع..."
              className="pr-10"
            />
          </div>
          <SearchableSelect
            value={kind}
            onChange={(v) => setKind(v as typeof kind)}
            className="w-40"
            options={[
              { value: "all", label: "الكل" },
              { value: "correspondence", label: "مكاتبات" },
              { value: "assignment", label: "تكليفات" },
            ]}
            searchPlaceholder="بحث..."
          />
        </div>
      </Card>

      <Card className="overflow-hidden">
        {archived.length === 0 ? (
          <EmptyState title="لا توجد مكاتبات مؤرشفة" subtitle="ستظهر هنا المكاتبات المغلقة" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-y border-steel-100 bg-steel-50 text-xs text-steel-500 dark:border-steel-800 dark:bg-steel-800/40">
                  <th className="px-4 py-3 font-bold">رقم القيد</th>
                  <th className="px-4 py-3 font-bold">النوع</th>
                  <th className="px-4 py-3 font-bold">الجهة المرسلة</th>
                  <th className="px-4 py-3 font-bold">الموضوع</th>
                  <th className="px-4 py-3 font-bold">مقر المصنع</th>
                  <th className="px-4 py-3 font-bold">الأدارات / الفروع</th>
                  <th className="px-4 py-3 font-bold">تاريخ الإغلاق</th>
                  <th className="px-4 py-3 font-bold">المرفقات</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((r) => {
                  const entity = entities.find((e) => e.id === r.entityId);
                  return (
                    <tr
                      key={r.id}
                      onClick={() =>
                        navigate(
                          r.kind === "assignment"
                            ? `/assignments/${r.id}`
                            : `/correspondence/${r.id}`,
                        )
                      }
                      className="cursor-pointer border-b border-steel-50 transition-colors hover:bg-brand-500/5 dark:border-steel-800/60"
                    >
                      <td className="px-4 py-3 font-mono font-bold text-brand-600 dark:text-brand-400">
                        {r.regNumber}
                      </td>
                      <td className="px-4 py-3 text-steel-500">
                        {r.kind === "assignment" ? "تكليف" : "مكاتبة"}
                      </td>
                      <td className="px-4 py-3 text-steel-600 dark:text-steel-300">{entity?.name}</td>
                      <td className="max-w-[260px] truncate px-4 py-3 text-steel-700 dark:text-steel-200">
                        {r.subject}
                      </td>
                      <td className="px-4 py-3 text-steel-600 dark:text-steel-300">
                        {branches.find((b) => b.id === r.branchId)?.name}
                      </td>
                      <td className="px-4 py-3 text-steel-600 dark:text-steel-300">
                        {departments.find((d) => d.id === r.departmentId)?.name}
                      </td>
                      <td className="px-4 py-3 text-steel-600 dark:text-steel-300">
                        {formatShortDate(r.executedDate || r.arrivalDate)}
                      </td>
                      <td className="px-4 py-3 text-steel-500">
                        <span className="inline-flex items-center gap-1">
                          <Paperclip className="h-3.5 w-3.5" />
                          {r.attachments.length}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {archived.length > 0 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            total={total}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
          />
        )}
      </Card>
    </div>
  );
}
