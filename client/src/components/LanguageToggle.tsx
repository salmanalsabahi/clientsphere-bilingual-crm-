// ClientSphere Executive Ledger: compact locale control keeps the working context available across languages.
import { Languages } from "lucide-react";
import { Link } from "wouter";

export default function LanguageToggle({ locale }: { locale: "ar" | "en" }) {
  const to = locale === "ar" ? "/en" : "/";
  const label = locale === "ar" ? "English" : "العربية";
  return (
    <Link href={to} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-600 transition hover:border-sky-300 hover:bg-sky-50 hover:text-[#12609E]" aria-label={locale === "ar" ? "Switch to English" : "التبديل إلى العربية"}>
      <Languages className="h-3.5 w-3.5" />
      <span>{label}</span>
    </Link>
  );
}
