import type { Takeaway } from "@/types";

// Distilled summary points, each with a confidence rating (high/medium/low)
// and optional source citations.
export const takeaways: Takeaway[] = [
  {
    id: "t1",
    n: 1,
    title: "Capacity was built far ahead of demonstrated demand",
    confidence: "high",
    body: "The single clearest bubble signal: committed compute grew much faster than any identifiable workload, setting the stage for an inevitable re-pricing.",
    cite: ["S1", "S3"],
  },
  {
    id: "t2",
    n: 2,
    title: "Valuations detached from revenue",
    confidence: "high",
    body: "Forward multiples stretched to 12–15× while demonstrated revenue grew at a fraction of that rate. That gap, not a single bad quarter, was the true cause.",
    cite: ["S4"],
  },
  {
    id: "t3",
    n: 3,
    title: "One miss revealed a sector-wide problem",
    confidence: "medium",
    body: "VektorAI's earnings miss was the trigger, but the subsequent cascade of capex cuts showed the weakness was systemic, not company-specific.",
    cite: ["S1", "S3"],
  },
  {
    id: "t4",
    n: 4,
    title: "The unwind is about debt and concrete, not models",
    confidence: "medium",
    body: "The models remained capable; what failed was the financing and the physical overbuild. That distinction drives the two different endings.",
    cite: ["S5"],
  },
  {
    id: "t5",
    n: 5,
    title: "A smaller, healthier core survives",
    confidence: "low",
    body: "History suggests the shakeout leaves fewer but more profitable players. Whether that is a soft landing or a scarred crash depends on how the debt resolves.",
    cite: ["S1", "S5"],
  },
];
