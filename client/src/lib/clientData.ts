// ClientSphere Executive Ledger: shared customer vocabulary supports fast, context-rich account views.
export type ContactStatus = "Active" | "At risk" | "New" | "Onboarding";

export type Contact = {
  id: string;
  name: string;
  company: string;
  initials: string;
  email: string;
  owner: string;
  status: ContactStatus;
  health: number;
  value: string;
  lastTouch: string;
  plan: string;
  location: string;
  about: string;
  tags: string[];
  nextStep: string;
};

export const CONTACTS: Contact[] = [
  {
    id: "northstar",
    name: "Avery Patel",
    company: "Northstar Labs",
    initials: "AP",
    email: "avery@northstarlabs.com",
    owner: "Maya Chen",
    status: "Active",
    health: 92,
    value: "$28,400",
    lastTouch: "Today, 9:42 AM",
    plan: "Scale · Annual",
    location: "Austin, TX",
    about: "Northstar Labs uses ClientSphere to coordinate post-sale operations across its research and commercial teams.",
    tags: ["Expansion", "Executive sponsor", "Q3 review"],
    nextStep: "Confirm Q3 success plan with Avery",
  },
  {
    id: "frame",
    name: "Jordan Kim",
    company: "FrameWorks",
    initials: "JK",
    email: "jordan@frameworks.co",
    owner: "Maya Chen",
    status: "At risk",
    health: 61,
    value: "$18,600",
    lastTouch: "Yesterday",
    plan: "Growth · Monthly",
    location: "Brooklyn, NY",
    about: "FrameWorks is consolidating its customer operations workflows after a recent regional expansion.",
    tags: ["Renewal", "Low adoption", "Product feedback"],
    nextStep: "Share adoption recovery plan",
  },
  {
    id: "terraloom",
    name: "Mina Rhodes",
    company: "TerraLoom",
    initials: "MR",
    email: "mina@terraloom.com",
    owner: "Andre Bell",
    status: "Onboarding",
    health: 78,
    value: "$12,000",
    lastTouch: "Mon, Jun 9",
    plan: "Scale · Annual",
    location: "Portland, OR",
    about: "TerraLoom is rolling ClientSphere out to a newly created customer operations team.",
    tags: ["Implementation", "Training", "New logo"],
    nextStep: "Book admin enablement session",
  },
  {
    id: "morrow",
    name: "Theo Mercer",
    company: "Morrow & Co.",
    initials: "TM",
    email: "theo@morrow.co",
    owner: "Maya Chen",
    status: "Active",
    health: 88,
    value: "$34,200",
    lastTouch: "Fri, Jun 6",
    plan: "Enterprise · Annual",
    location: "Chicago, IL",
    about: "Morrow & Co. is a long-standing strategic account with a multi-team adoption program.",
    tags: ["Strategic", "Advocate", "Expansion"],
    nextStep: "Review multi-team rollout scope",
  },
  {
    id: "calibr",
    name: "Sofia Alvarez",
    company: "Calibr",
    initials: "SA",
    email: "sofia@calibr.ai",
    owner: "Andre Bell",
    status: "New",
    health: 74,
    value: "$9,800",
    lastTouch: "Jun 4, 2026",
    plan: "Growth · Annual",
    location: "Miami, FL",
    about: "Calibr is evaluating ClientSphere for its high-growth customer success practice.",
    tags: ["New logo", "Fast track"],
    nextStep: "Send security review material",
  },
  {
    id: "astrid",
    name: "Noah Brooks",
    company: "Astrid Health",
    initials: "NB",
    email: "noah@astrid.health",
    owner: "Maya Chen",
    status: "At risk",
    health: 57,
    value: "$21,500",
    lastTouch: "May 30, 2026",
    plan: "Enterprise · Annual",
    location: "Seattle, WA",
    about: "Astrid Health runs a complex set of patient-service workflows and needs closer executive alignment.",
    tags: ["Renewal", "Executive review"],
    nextStep: "Resolve integration owner handoff",
  },
];

export const STATUS_STYLES: Record<ContactStatus, { label: string; dot: string; chip: string }> = {
  Active: { label: "Active", dot: "bg-sky-500", chip: "bg-sky-50 text-sky-700 ring-sky-100" },
  "At risk": { label: "At risk", dot: "bg-rose-500", chip: "bg-rose-50 text-rose-700 ring-rose-100" },
  New: { label: "New", dot: "bg-slate-500", chip: "bg-slate-100 text-slate-700 ring-slate-200" },
  Onboarding: { label: "Onboarding", dot: "bg-sky-500", chip: "bg-sky-50 text-sky-700 ring-sky-100" },
};
