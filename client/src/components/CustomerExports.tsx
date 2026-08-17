// ClientSphere Executive Ledger: browser-native exports preserve Arabic text with UTF-8 BOM and a print-ready RTL document.
import { Download, FileDown } from "lucide-react";
import { toast } from "sonner";
import { STATUS_STYLES, type Contact } from "@/lib/clientData";

type Locale = "ar" | "en";

const statusLabels = {
  ar: { Active: "نشط", "At risk": "بحاجة إلى اهتمام", New: "جديد", Onboarding: "قيد الإعداد" },
  en: { Active: "Active", "At risk": "At risk", New: "New", Onboarding: "Onboarding" },
} as const;

function csvCell(value: string | number) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

export default function CustomerExports({ contacts, locale }: { contacts: Contact[]; locale: Locale }) {
  const isArabic = locale === "ar";
  const headers = isArabic ? ["الاسم", "الشركة", "البريد الإلكتروني", "الحالة", "درجة الصحة", "قيمة الخطة", "المسؤول", "آخر تواصل"] : ["Name", "Company", "Email", "Status", "Health", "Plan value", "Owner", "Last touch"];

  const rows = contacts.map((contact) => [contact.name, contact.company, contact.email, statusLabels[locale][contact.status], contact.health, contact.value, contact.owner, contact.lastTouch]);

  const exportCsv = () => {
    const csv = `\ufeff${[headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = isArabic ? "clientsphere-customers-ar.csv" : "clientsphere-customers-en.csv";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    toast.success(isArabic ? "تم تصدير قائمة العملاء بصيغة CSV." : "Customer list exported as CSV.");
  };

  const exportPdf = () => {
    const tableRows = contacts.map((contact) => `<tr><td>${contact.name}</td><td>${contact.company}</td><td>${contact.email}</td><td>${statusLabels[locale][contact.status]}</td><td dir="ltr">${contact.health}</td><td dir="ltr">${contact.value}</td><td>${contact.owner}</td><td>${contact.lastTouch}</td></tr>`).join("");
    const popup = window.open("", "ClientSphereCustomerExport", "noopener,noreferrer,width=1100,height=760");
    if (!popup) {
      toast.error(isArabic ? "تعذر فتح نافذة التصدير. يرجى السماح بالنوافذ المنبثقة." : "Unable to open the export window. Please allow pop-ups.");
      return;
    }
    popup.document.write(`<!doctype html><html lang="${locale}" dir="${isArabic ? "rtl" : "ltr"}"><head><meta charset="utf-8"><title>${isArabic ? "قائمة عملاء ClientSphere" : "ClientSphere customer directory"}</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet"><style>body{font-family:${isArabic ? "'IBM Plex Sans Arabic'" : "'DM Sans'"},sans-serif;margin:40px;color:#102B4E}header{border-bottom:3px solid #102B4E;padding-bottom:18px;margin-bottom:22px}h1{font-size:26px;margin:0 0 6px}p{color:#607287;font-size:12px;margin:0}table{width:100%;border-collapse:collapse;font-size:12px}th{background:#102B4E;color:white;font-weight:700}th,td{padding:11px 10px;border:1px solid #DCE4EC;text-align:${isArabic ? "right" : "left"};vertical-align:top}tr:nth-child(even){background:#F6F9FC}.brand{color:#2696E8;font-weight:700;letter-spacing:.08em;text-transform:uppercase}@media print{body{margin:20px}button{display:none}}</style></head><body><header><div class="brand">ClientSphere</div><h1>${isArabic ? "دليل العملاء" : "Customer directory"}</h1><p>${isArabic ? `تم التصدير في ${new Intl.DateTimeFormat("ar", { dateStyle: "long" }).format(new Date())} · ${contacts.length} حسابات` : `Exported ${new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date())} · ${contacts.length} accounts`}</p></header><table><thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead><tbody>${tableRows}</tbody></table></body></html>`);
    popup.document.close();
    popup.focus();
    window.setTimeout(() => popup.print(), 350);
    toast.message(isArabic ? "فُتحت نسخة جاهزة للحفظ بصيغة PDF." : "A print-ready PDF view has opened.");
  };

  return <div className="flex items-center gap-2"><button onClick={exportCsv} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition hover:border-sky-300 hover:bg-sky-50 hover:text-[#12609E]"><Download className="h-3.5 w-3.5" />CSV</button><button onClick={exportPdf} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition hover:border-sky-300 hover:bg-sky-50 hover:text-[#12609E]"><FileDown className="h-3.5 w-3.5" />PDF</button></div>;
}
