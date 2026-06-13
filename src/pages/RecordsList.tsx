import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Mail,
  ClipboardList,
  Plus,
  Search,
  Paperclip,
  Printer,
  SlidersHorizontal,
} from "lucide-react";
import { PageHeader } from "../components/common/PageHeader";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { SearchableSelect } from "../components/ui/SearchableSelect";
import { StatusBadge } from "../components/ui/StatusBadge";
import { EmptyState } from "../components/ui/EmptyState";
import { useData } from "../store/DataStore";
import { useAuth } from "../store/AuthContext";
import { useCan } from "../store/RbacContext";
import { effectiveStatus, overdueDays } from "../lib/status";
import { STATUS_META } from "../lib/constants";
import { formatNumber, formatShortDate, relativeDeadline } from "../lib/format";
import { canUserViewRecordInList } from "../lib/actionHelpers";
import { cn } from "../lib/cn";
import { usePagination, PAGE_SIZE_RECORDS } from "../hooks/usePagination";
import { Pagination } from "../components/ui/Pagination";
import type { RecordKind, Status } from "../lib/types";

export function RecordsList({ kind }: { kind: RecordKind }) {
  const { records, branches, departments, entities } = useData();
  const { user } = useAuth();
  const can = useCan();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "all">("all");
  const [branchFilter, setBranchFilter] = useState("all");
  const [deptFilter, setDeptFilter] = useState("all");

  const base = kind === "correspondence" ? "/correspondence" : "/assignments";
  const title = kind === "correspondence" ? "المكاتبات" : "التكليفات";

  const statusOptions = useMemo(
    () => [
      { value: "all", label: "كل الحالات" },
      ...(Object.keys(STATUS_META) as Status[]).map((s) => ({
        value: s,
        label: STATUS_META[s].label,
      })),
    ],
    [],
  );
  const branchOptions = useMemo(
    () => [
      { value: "all", label: "كل مقار المصانع" },
      ...branches.map((b) => ({ value: b.id, label: b.name })),
    ],
    [branches],
  );
  const deptOptions = useMemo(
    () => [
      { value: "all", label: "كل الأدارات / الفروع" },
      ...departments.map((d) => ({ value: d.id, label: d.name })),
    ],
    [departments],
  );

  const filtered = useMemo(() => {
    return records
      .filter((r) => r.kind === kind)
      .filter((r) => canUserViewRecordInList(user, r))
      .filter((r) => {
        const entity = entities.find((e) => e.id === r.entityId)?.name || "";
        const q = search.trim().toLowerCase();
        const matchSearch =
          !q ||
          r.regNumber.toLowerCase().includes(q) ||
          r.outNumber.toLowerCase().includes(q) ||
          entity.toLowerCase().includes(q) ||
          r.subject.toLowerCase().includes(q);
        const matchStatus =
          statusFilter === "all" || effectiveStatus(r) === statusFilter;
        const matchBranch = branchFilter === "all" || r.branchId === branchFilter;
        const matchDept = deptFilter === "all" || r.departmentId === deptFilter;
        return matchSearch && matchStatus && matchBranch && matchDept;
      })
      .sort(
        (a, b) =>
          new Date(b.arrivalDate).getTime() - new Date(a.arrivalDate).getTime(),
      );
  }, [records, kind, search, statusFilter, branchFilter, deptFilter, user, entities]);

  const {
    paginated: pageRows,
    page,
    setPage,
    totalPages,
    total,
    rangeStart,
    rangeEnd,
  } = usePagination(filtered, PAGE_SIZE_RECORDS, [
    kind,
    search,
    statusFilter,
    branchFilter,
    deptFilter,
  ]);

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={`${formatNumber(filtered.length)} سجل — تسجيل ومتابعة`}
        icon={
          kind === "correspondence" ? (
            <Mail className="h-6 w-6" />
          ) : (
            <ClipboardList className="h-6 w-6" />
          )
        }
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => window.print()} className="no-print">
              <Printer className="h-4 w-4" />
              طباعة
            </Button>
            {can.manageRecords(user?.role) && (
              <Button onClick={() => navigate(`${base}/new`)}>
                <Plus className="h-4 w-4" />
                {kind === "correspondence" ? "تسجيل مكاتبة" : "تسجيل تكليف"}
              </Button>
            )}
          </div>
        }
      />

      <Card className="mb-4 p-4 no-print">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="بحث برقم الخطاب أو الجهة أو الموضوع..."
              className="pr-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-steel-400" />
            <SearchableSelect
              value={statusFilter}
              onChange={(v) => setStatusFilter(v as Status | "all")}
              options={statusOptions}
              className="w-44"
              searchPlaceholder="بحث في الحالات..."
            />
            <SearchableSelect
              value={branchFilter}
              onChange={setBranchFilter}
              options={branchOptions}
              className="w-44"
              searchPlaceholder="بحث في المقار..."
            />
            <SearchableSelect
              value={deptFilter}
              onChange={setDeptFilter}
              options={deptOptions}
              className="w-48"
              searchPlaceholder="بحث في الأدارات..."
            />
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            title="لا توجد سجلات مطابقة"
            subtitle="جرّب تعديل البحث أو الفلاتر"
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-b border-steel-100 bg-steel-50 text-xs text-steel-500 dark:border-steel-800 dark:bg-steel-800/40">
                  <th className="px-4 py-3 font-bold">رقم القيد</th>
                  <th className="px-4 py-3 font-bold">الجهة المرسلة</th>
                  <th className="px-4 py-3 font-bold">الموضوع</th>
                  <th className="px-4 py-3 font-bold">مقر المصنع</th>
                  <th className="px-4 py-3 font-bold">الأدارات / الفروع</th>
                  <th className="px-4 py-3 font-bold">المسؤول</th>
                  <th className="px-4 py-3 font-bold">الموعد</th>
                  <th className="px-4 py-3 font-bold">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((r) => {
                  const entity = entities.find((e) => e.id === r.entityId);
                  const branch = branches.find((b) => b.id === r.branchId);
                  const dept = departments.find((d) => d.id === r.departmentId);
                  const status = effectiveStatus(r);
                  const od = overdueDays(r);
                  return (
                    <tr
                      key={r.id}
                      onClick={() => navigate(`${base}/${r.id}`)}
                      className="cursor-pointer border-b border-steel-50 transition-colors hover:bg-brand-500/5 dark:border-steel-800/60"
                    >
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="font-mono font-bold text-brand-600 dark:text-brand-400">
                          {r.regNumber}
                        </span>
                        {r.attachments.length > 0 && (
                          <Paperclip className="mr-1 inline h-3.5 w-3.5 text-steel-400" />
                        )}
                      </td>
                      <td className="px-4 py-3 text-steel-600 dark:text-steel-300">{entity?.name}</td>
                      <td className="max-w-[260px] truncate px-4 py-3 font-medium text-steel-700 dark:text-steel-200">{r.subject}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-steel-600 dark:text-steel-300">{branch?.name}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-steel-600 dark:text-steel-300">{dept?.name}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-steel-600 dark:text-steel-300">{r.assignee}</td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span className="text-steel-600 dark:text-steel-300">{formatShortDate(r.deadline)}</span>
                        <span
                          className={cn(
                            "mt-0.5 block text-xs",
                            status === "overdue"
                              ? "font-bold text-red-500"
                              : "text-steel-400",
                          )}
                        >
                          {status === "overdue"
                            ? `${formatNumber(od)} أيام`
                            : relativeDeadline(r.deadline)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length > 0 && (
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
