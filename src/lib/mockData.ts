import { BRANCHES, DEPARTMENTS } from "./constants";
import { buildDemoAttachmentSearchText } from "./attachmentSearch";
import type {
  Attachment,
  Category,
  Entity,
  NewsItem,
  RecordItem,
  RecordKind,
  Status,
  User,
} from "./types";

export const ENTITIES: Entity[] = [
  { id: "e1", name: "وزارة الصناعة والتجارة" },
  { id: "e2", name: "الهيئة العامة للاستثمار" },
  { id: "e3", name: "مصلحة الضرائب المصرية" },
  { id: "e4", name: "الهيئة العامة للرقابة على الصادرات والواردات" },
  { id: "e5", name: "شركة الكهرباء القابضة" },
  { id: "e6", name: "البنك الأهلي المصري" },
  { id: "e7", name: "اتحاد الصناعات المصرية" },
  { id: "e8", name: "شركة نقل وتجارة الحديد (مورد)" },
  { id: "e9", name: "هيئة المجتمعات العمرانية" },
  { id: "e10", name: "غرفة التجارة بالقاهرة" },
  { id: "e11", name: "الهيئة العامة لشئون البيئة" },
  { id: "e12", name: "المنطقة الاقتصادية لقناة السويس" },
];

export const USERS: User[] = [
  {
    id: "u1",
    name: "أحمد عبد الرحمن",
    email: "admin@egyptiansteel.com",
    role: "super_admin",
    branchId: "hq",
    newsAdmin: true,
  },
  {
    id: "u2",
    name: "منى السيد",
    email: "planning@egyptiansteel.com",
    role: "planning",
    branchId: "hq",
    departmentId: "admin",
    newsAdmin: true,
  },
  {
    id: "u3",
    name: "خالد فؤاد",
    email: "manager.legal@egyptiansteel.com",
    role: "branch_manager",
    branchId: "hq",
    departmentId: "legal",
  },
  {
    id: "u4",
    name: "ياسمين محمود",
    email: "employee@egyptiansteel.com",
    role: "employee",
    branchId: "sokhna",
    departmentId: "tech",
  },
  {
    id: "u5",
    name: "هدى عماد",
    email: "pr@egyptiansteel.com",
    role: "pr",
    branchId: "hq",
    newsAdmin: true,
  },
  {
    id: "u6",
    name: "م. طارق الجندي",
    email: "executive@egyptiansteel.com",
    role: "executive",
    branchId: "hq",
  },
  {
    id: "u7",
    name: "محمد حسن",
    email: "tech.hq@egyptiansteel.com",
    role: "employee",
    branchId: "hq",
    departmentId: "tech",
  },
  {
    id: "u8",
    name: "سارة إبراهيم",
    email: "finance@egyptiansteel.com",
    role: "branch_manager",
    branchId: "hq",
    departmentId: "finance",
  },
  {
    id: "u9",
    name: "عمر نبيل",
    email: "hr@egyptiansteel.com",
    role: "employee",
    branchId: "hq",
    departmentId: "hr",
  },
  {
    id: "u10",
    name: "ليلى أحمد",
    email: "procure@egyptiansteel.com",
    role: "employee",
    branchId: "hq",
    departmentId: "procure",
  },
  {
    id: "u11",
    name: "كريم سامي",
    email: "tech.sokhna@egyptiansteel.com",
    role: "branch_manager",
    branchId: "sokhna",
    departmentId: "tech",
  },
  {
    id: "u12",
    name: "نور الدين",
    email: "admin.alex@egyptiansteel.com",
    role: "employee",
    branchId: "alex",
    departmentId: "admin",
  },
];

const SUBJECTS = [
  "طلب بيانات الإنتاج السنوي لمصانع الحديد",
  "تجديد ترخيص التشغيل البيئي للمصنع",
  "ملاحظات على إقرار ضريبة القيمة المضافة",
  "دعوة لحضور اجتماع اتحاد الصناعات",
  "طلب عروض أسعار توريد خام الحديد",
  "إخطار بمراجعة عقود التوريد الحالية",
  "تحديث بيانات السجل التجاري للشركة",
  "طلب موافقة على خطة التوسعات الجديدة",
  "شكوى بخصوص تأخير شحنة واردة",
  "تعميم بخصوص إجراءات السلامة المهنية",
  "طلب اعتماد الميزانية التقديرية للربع القادم",
  "مخاطبة بشأن استهلاك الطاقة بمصنع السخنة",
  "طلب تعيينات جديدة بالإدارة الفنية",
  "إخطار بموعد المراجعة المالية الدورية",
  "طلب تسوية مستحقات أحد الموردين",
  "تنبيه بخصوص مواصفات الجودة للمنتجات",
  "دراسة جدوى لخط إنتاج جديد بمصنع الإسكندرية",
  "طلب صيانة عاجلة لمعدات الإنتاج",
  "مخاطبة بشأن تصدير شحنة إلى الخارج",
  "طلب بيان بالعمالة الفنية المدربة",
];

const ASSIGNMENT_SUBJECTS = [
  "إعداد تقرير أداء الإنتاج الشهري",
  "متابعة تنفيذ خطة الصيانة الوقائية",
  "تجهيز عرض تقديمي لمجلس الإدارة",
  "حصر احتياجات المخازن للربع القادم",
  "مراجعة عقود الموردين المنتهية",
  "إعداد خطة تدريب العاملين الجدد",
  "تنفيذ مبادرة ترشيد استهلاك الطاقة",
  "تجهيز مستندات المراجعة المالية",
  "متابعة شكاوى العملاء وإغلاقها",
  "إعداد دراسة عن تكلفة الإنتاج",
];

function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)];
}

function addDays(base: Date, days: number): string {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const sampleAttachment = (
  name: string,
  subject: string,
  notes?: string,
): Attachment => ({
  id: crypto.randomUUID(),
  name,
  size: 180000 + Math.floor(Math.random() * 800000),
  mimeType: "application/pdf",
  searchText: buildDemoAttachmentSearchText(name, subject, notes),
});

function buildRecords(): RecordItem[] {
  const rng = seededRng(20260607);
  const now = new Date();
  const records: RecordItem[] = [];
  const categories: Category[] = ["legal", "technical", "admin", "financial"];

  const make = (kind: RecordKind, idx: number): RecordItem => {
    const subjects = kind === "correspondence" ? SUBJECTS : ASSIGNMENT_SUBJECTS;
    const subject = subjects[idx % subjects.length];
    const branch = pick(BRANCHES, rng);
    const dept = pick(DEPARTMENTS, rng);
    const entity = pick(ENTITIES, rng);
    const assignee = pick(USERS.filter((u) => u.role === "employee" || u.role === "branch_manager"), rng);

    // distribute arrival dates across the current month and previous weeks
    const arrivalOffset = -Math.floor(rng() * 40);
    const arrivalDate = addDays(now, arrivalOffset);
    const letterDate = addDays(new Date(arrivalDate), -Math.floor(rng() * 5) - 1);
    const deadlineOffset = arrivalOffset + 7 + Math.floor(rng() * 18);
    const deadline = addDays(now, deadlineOffset);

    // status distribution
    const roll = rng();
    let status: Status;
    let executedDate: string | undefined;
    let notes = "";
    if (roll < 0.18) {
      status = "new";
    } else if (roll < 0.45) {
      status = "active";
      notes = "تم استلام المهمة وجارٍ العمل على إعداد الرد.";
    } else if (roll < 0.62) {
      status = "done";
      executedDate = addDays(now, Math.min(deadlineOffset - 1, -1));
      notes = "تم الرد ورفع المستندات الدالة، بانتظار اعتماد التخطيط.";
    } else if (roll < 0.74) {
      status = "closed";
      executedDate = addDays(now, Math.min(deadlineOffset - 2, -3));
      notes = "تم الاعتماد وإغلاق القيد نهائياً.";
    } else if (roll < 0.82) {
      status = "info";
      notes = "للاطلاع فقط، لا تتطلب إجراءً تنفيذياً.";
    } else {
      // force overdue: deadline in the past, still active
      status = "active";
      notes = "لم يتم الرد بعد، المكاتبة تخطت الموعد المحدد.";
    }

    // overdue group: override deadline to the past
    if (roll >= 0.82) {
      const overdueDeadline = addDays(now, -1 - Math.floor(rng() * 9));
      return {
        id: crypto.randomUUID(),
        kind,
        regNumber: `${kind === "correspondence" ? "م" : "ت"}-${2026}/${String(idx + 1).padStart(4, "0")}`,
        arrivalDate,
        outNumber: `${1000 + idx}`,
        letterDate,
        entityId: entity.id,
        subject,
        category: dept.category,
        attachments:
          rng() > 0.4
            ? [sampleAttachment(`${subject.slice(0, 18)}.pdf`, subject, notes)]
            : [],
        branchId: branch.id,
        departmentId: dept.id,
        assignee: assignee.name,
        deadline: overdueDeadline,
        status,
        notes,
        priority: rng() > 0.6 ? "critical" : "high",
        createdAt: new Date(arrivalDate).toISOString(),
        log: [
          {
            id: crypto.randomUUID(),
            at: new Date(arrivalDate).toISOString(),
            actor: "التخطيط والمتابعة",
            text: "تم تسجيل المكاتبة وإحالتها للمختص.",
          },
        ],
      };
    }

    return {
      id: crypto.randomUUID(),
      kind,
      regNumber: `${kind === "correspondence" ? "م" : "ت"}-${2026}/${String(idx + 1).padStart(4, "0")}`,
      arrivalDate,
      outNumber: `${1000 + idx}`,
      letterDate,
      entityId: entity.id,
      subject,
      category: pick(categories, rng),
      attachments:
        rng() > 0.5
          ? [sampleAttachment(`${subject.slice(0, 18)}.pdf`, subject, notes)]
          : [],
      branchId: branch.id,
      departmentId: dept.id,
      assignee: assignee.name,
      deadline,
      status,
      notes,
      executedDate,
      priority: rng() > 0.85 ? "high" : "normal",
      createdAt: new Date(arrivalDate).toISOString(),
      log: [
        {
          id: crypto.randomUUID(),
          at: new Date(arrivalDate).toISOString(),
          actor: "التخطيط والمتابعة",
          text: "تم تسجيل المكاتبة وإحالتها للمختص.",
        },
      ],
    };
  };

  for (let i = 0; i < 44; i++) records.push(make("correspondence", i));
  for (let i = 0; i < 18; i++) records.push(make("assignment", i));
  return records;
}

export const SEED_RECORDS: RecordItem[] = buildRecords();

export const SEED_NEWS: NewsItem[] = [
  {
    id: "n1",
    text: "حديد المصريين تحقق أعلى معدلات إنتاج خلال الربع الأول من 2026 بنسبة نمو 18%.",
    category: "goals",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: addDays(new Date(), 30),
    target: { type: "all" },
    createdBy: "العلاقات العامة",
  },
  {
    id: "n2",
    text: "تهنئة لفريق مصنع السخنة لحصوله على شهادة الأيزو للجودة 2026.",
    category: "congrats",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: addDays(new Date(), 15),
    target: { type: "branch", branchId: "sokhna" },
    createdBy: "العلاقات العامة",
  },
  {
    id: "n3",
    text: "تنبيه: بدء تطبيق إجراءات السلامة المهنية الجديدة اعتباراً من الأسبوع القادم.",
    category: "alert",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: addDays(new Date(), 10),
    target: { type: "all" },
    createdBy: "التخطيط والمتابعة",
  },
  {
    id: "n4",
    text: "ارتفاع مبيعات التصدير لمنتجات الحديد بنسبة 12% مقارنة بالعام الماضي.",
    category: "sales",
    startDate: new Date().toISOString().slice(0, 10),
    endDate: addDays(new Date(), 20),
    target: { type: "all" },
    createdBy: "العلاقات العامة",
  },
];
