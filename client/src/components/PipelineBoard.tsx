// ClientSphere Executive Ledger: pipeline stages make drag targets tangible and confirm every movement immediately.
import { useState } from "react";
import { BriefcaseBusiness, MoreHorizontal, Plus } from "lucide-react";
import { toast } from "sonner";

type Locale = "ar" | "en";
type Stage = "discovery" | "fit" | "proposal" | "won";
type Deal = { id: number; account: string; contact: string; initials: string; value: string; stage: Stage; signal: Record<Locale, string>; tone: string };

const STAGES: { key: Stage; title: Record<Locale, string>; count: Record<Locale, string>; dot: string }[] = [
  { key: "discovery", title: { ar: "الاكتشاف", en: "Discovery" }, count: { ar: "حسابان", en: "2 accounts" }, dot: "bg-slate-400" },
  { key: "fit", title: { ar: "ملاءمة الحل", en: "Solution fit" }, count: { ar: "3 حسابات", en: "3 accounts" }, dot: "bg-sky-500" },
  { key: "proposal", title: { ar: "العرض", en: "Proposal" }, count: { ar: "حسابان", en: "2 accounts" }, dot: "bg-indigo-500" },
  { key: "won", title: { ar: "مكتسب", en: "Closed won" }, count: { ar: "حساب واحد", en: "1 account" }, dot: "bg-sky-600" },
];

const DEALS: Deal[] = [
  { id: 1, account: "Tandem Studio", contact: "Rina W.", initials: "RW", value: "$18,500", stage: "discovery", signal: { ar: "المكالمة الأولى الجمعة", en: "First call Friday" }, tone: "bg-slate-100 text-slate-700" },
  { id: 2, account: "Ionwell", contact: "Marco L.", initials: "ML", value: "$11,200", stage: "discovery", signal: { ar: "طلب وارد", en: "Inbound" }, tone: "bg-sky-100 text-sky-700" },
  { id: 3, account: "Olive North", contact: "Elliot C.", initials: "EC", value: "$24,000", stage: "fit", signal: { ar: "اكتمل العرض", en: "Demo complete" }, tone: "bg-sky-100 text-sky-700" },
  { id: 4, account: "Morrow & Co.", contact: "Theo M.", initials: "TM", value: "$34,200", stage: "fit", signal: { ar: "راعٍ تنفيذي", en: "Executive sponsor" }, tone: "bg-slate-100 text-slate-700" },
  { id: 5, account: "Calibr", contact: "Sofia A.", initials: "SA", value: "$9,800", stage: "fit", signal: { ar: "مراجعة أمنية", en: "Security review" }, tone: "bg-sky-100 text-sky-700" },
  { id: 6, account: "Northstar Labs", contact: "Avery P.", initials: "AP", value: "$28,400", stage: "proposal", signal: { ar: "مراجعة الأربعاء", en: "Review Wednesday" }, tone: "bg-sky-100 text-sky-700" },
  { id: 7, account: "Astrid Health", contact: "Noah B.", initials: "NB", value: "$21,500", stage: "proposal", signal: { ar: "مراجعة قانونية", en: "Legal review" }, tone: "bg-rose-100 text-rose-700" },
  { id: 8, account: "Terrascope", contact: "Nina Y.", initials: "NY", value: "$16,800", stage: "won", signal: { ar: "تم التوقيع", en: "Signed Jun 8" }, tone: "bg-sky-100 text-sky-700" },
];

export default function PipelineBoard({ locale }: { locale: Locale }) {
  const [deals, setDeals] = useState(DEALS);
  const [dragged, setDragged] = useState<number | null>(null);
  const [over, setOver] = useState<Stage | null>(null);
  const isArabic = locale === "ar";
  const move = (stage: Stage) => {
    if (dragged === null) return;
    const deal = deals.find((item) => item.id === dragged);
    setDeals((current) => current.map((item) => item.id === dragged ? { ...item, stage } : item));
    setOver(null);
    setDragged(null);
    toast.success(isArabic ? `تم نقل ${deal?.account} إلى ${STAGES.find((item) => item.key === stage)?.title.ar}.` : `${deal?.account} moved to ${STAGES.find((item) => item.key === stage)?.title.en}.`);
  };
  return <section id="pipeline" className="scroll-mt-24 mt-8"><div className="mb-4 flex flex-wrap items-end justify-between gap-4"><div><p className="text-[11px] font-bold tracking-[0.12em] text-slate-400">{isArabic ? "حركة الإيرادات" : "REVENUE MOTION"}</p><h2 className="mt-1 font-[Space_Grotesk] text-xl font-semibold tracking-[-0.05em] text-[#102B4E]">{isArabic ? "لوحة خط المبيعات" : "Pipeline board"}</h2></div><span className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-[10px] font-bold text-sky-700">{isArabic ? "اسحب البطاقة إلى مرحلة جديدة لتحديث الحالة" : "Drag cards to update customer stage"}</span></div><div className="overflow-x-auto pb-2"><div className="grid min-w-[980px] grid-cols-4 gap-4">{STAGES.map((stage) => <div key={stage.key} onDragOver={(event) => { event.preventDefault(); setOver(stage.key); }} onDragLeave={() => setOver(null)} onDrop={() => move(stage.key)} className={`min-h-[300px] rounded-lg border p-3 transition duration-150 ${over === stage.key ? "border-sky-400 bg-sky-50 ring-2 ring-sky-200" : "border-slate-200/80 bg-[#EAF0F5]/65"}`}><div className="mb-3 flex items-center justify-between px-1"><div><div className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${stage.dot}`} /><h3 className="text-[13px] font-bold text-[#183A60]">{stage.title[locale]}</h3></div><p className="mt-1 text-[10px] font-medium text-slate-500">{deals.filter((deal) => deal.stage === stage.key).length} {isArabic ? "صفقات" : "deals"}</p></div><button onClick={() => toast.message(isArabic ? `إضافة صفقة إلى ${stage.title.ar}` : `Add a deal to ${stage.title.en}`)} className="rounded-md p-1 text-slate-400 transition hover:bg-white hover:text-[#12609E]"><Plus className="h-4 w-4" /></button></div><div className="space-y-2.5">{deals.filter((deal) => deal.stage === stage.key).map((deal) => <article key={deal.id} draggable onDragStart={() => setDragged(deal.id)} onDragEnd={() => { setDragged(null); setOver(null); }} className={`cursor-grab rounded-md border border-slate-200 bg-white p-3 transition active:cursor-grabbing ${dragged === deal.id ? "scale-[0.98] opacity-50" : "hover:-translate-y-0.5 hover:border-sky-200"}`}><div className="flex items-start justify-between gap-2"><div><h4 dir="ltr" className="text-left text-[13px] font-bold text-[#15395F]">{deal.account}</h4><p dir="ltr" className="mt-1 text-left text-[10px] font-medium text-slate-500">{deal.value} · {deal.contact}</p></div><MoreHorizontal className="h-4 w-4 text-slate-400" /></div><div className="mt-3 flex items-center justify-between"><span className={`rounded-full px-2 py-1 text-[9px] font-bold ${deal.tone}`}>{deal.signal[locale]}</span><span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">{deal.initials}</span></div></article>)}</div></div>)}</div></div><p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500"><BriefcaseBusiness className="h-3.5 w-3.5 text-slate-400" />{isArabic ? "ستظهر المرحلة المستهدفة باللون الأزرق أثناء سحب أي صفقة." : "The target stage turns blue while a deal is being dragged."}</p></section>;
}
