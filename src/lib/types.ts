export type RecordKind = "correspondence" | "assignment";

export type Status =
  | "new" // وارد جديد
  | "active" // قيد التنفيذ
  | "done" // منجزة / تم التنفيذ
  | "closed" // مغلقة
  | "overdue" // متأخرة
  | "info"; // للعلم فقط

/** معرّف تصنيف الإدارة / الشأن — قابل للتوسعة من إدارة القوائم */
export type Category = string;

export interface CategoryItem {
  id: string;
  name: string;
}

export type RoleId =
  | "super_admin"
  | "planning"
  | "branch_manager"
  | "employee"
  | "pr"
  | "executive";

/** Built-in role ids are known; custom roles use arbitrary string ids. */
export type AnyRoleId = RoleId | string;

export interface Role {
  id: AnyRoleId;
  name: string;
  description: string;
  custom?: boolean;
}

export type PermissionKey =
  | "dashboard"
  | "manageRecords"
  | "execute"
  | "close"
  | "urgent"
  | "news"
  | "settings";

export interface User {
  id: string;
  name: string;
  email: string;
  role: AnyRoleId;
  branchId?: string;
  departmentId?: string;
  newsAdmin?: boolean;
  active?: boolean;
}

export interface Branch {
  id: string;
  name: string;
}

export interface Department {
  id: string;
  name: string;
  category: Category;
}

export interface Entity {
  id: string;
  name: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  /** data URL (for in-app preview in the demo) */
  dataUrl?: string;
  mimeType?: string;
  /** نص مستخرج من PDF أو OCR للبحث داخل المرفق */
  searchText?: string;
}

export interface LogEntry {
  id: string;
  at: string; // ISO
  actor: string;
  text: string;
}

/** إجراء يضيفه الموظف/المسؤول مع مرفقات اختيارية */
export interface ActionEntry {
  id: string;
  at: string;
  actorId?: string;
  actorName: string;
  /** مثل: موظف / مسؤول تنفيذ — أو مدير الإدارة */
  actorTitle: string;
  text: string;
  attachments: Attachment[];
}

export type NotificationType = "assignment" | "deadline" | "overdue" | "escalation";

export interface AppNotification {
  id: string;
  /** المستخدم المستهدف بالإشعار */
  userId: string;
  recordId: string;
  kind: RecordKind;
  type: NotificationType;
  title: string;
  detail: string;
  createdAt: string;
  read: boolean;
}

export interface RecordItem {
  id: string;
  kind: RecordKind;
  /** رقم القيد الداخلي (auto) */
  regNumber: string;
  /** تاريخ الورود */
  arrivalDate: string;
  /** رقم المكاتبة (الصادر من الجهة) */
  outNumber: string;
  /** تاريخ المكاتبة */
  letterDate: string;
  /** الجهة المرسلة */
  entityId: string;
  /** الشأن / الموضوع */
  subject: string;
  /** التصنيف / الشأن */
  category: Category;
  /** المرفقات */
  attachments: Attachment[];
  /** مقر المصنع */
  branchId: string;
  departmentId: string;
  /** المسؤول بالتحديد */
  assignee: string;
  /** التاريخ المنتظر للتنفيذ (Deadline) */
  deadline: string;
  /** الحالة المحفوظة (overdue تُحسب آلياً) */
  status: Status;
  /** ملاحظات الإجراء المتخذ */
  notes: string;
  /** تاريخ التنفيذ الفعلي */
  executedDate?: string;
  priority?: "normal" | "high" | "critical";
  createdAt: string;
  log: LogEntry[];
  /** إجراءات الموظف/المسؤول (متعددة، كل واحد بمرفقاته) */
  actions?: ActionEntry[];
}

export type NewsCategory = "sales" | "goals" | "congrats" | "alert";

export type NewsTarget =
  | { type: "all" }
  | { type: "branch"; branchId: string };

export interface NewsItem {
  id: string;
  text: string;
  category: NewsCategory;
  startDate: string;
  endDate: string;
  target: NewsTarget;
  createdBy: string;
  /** optional external link opened from the news ticker */
  link?: string;
}
