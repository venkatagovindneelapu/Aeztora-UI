export type Outage = { week: number; minutes: number }

export type Comparison = {
  id: string
  value: string
  label: string
  context: string
  /** Two bars on one scale, so the number has something to stand next to. */
  bars: { label: string; amount: number; text: string }[]
}

export type Report = {
  year: string
  days: number
  outages: Outage[]
  story: string
  comparisons: Comparison[]
}

export const reports: Report[] = [
  {
    year: "2023",
    days: 365,
    outages: [
      { week: 3, minutes: 38 },
      { week: 8, minutes: 21 },
      { week: 19, minutes: 14 },
      { week: 34, minutes: 47 },
      { week: 44, minutes: 122 },
      { week: 49, minutes: 32 },
    ],
    story:
      "The storm of 1 November took the mast at Kilbeg down for two hours. It now has a second one.",
    comparisons: [
      {
        id: "speed",
        value: "871 Mb/s",
        label: "Typical download",
        context: "We sell it as 1,000. Slowest on Sunday evenings.",
        bars: [
          { label: "Measured", amount: 871, text: "871" },
          { label: "Sold as", amount: 1000, text: "1,000" },
        ],
      },
      {
        id: "phone",
        value: "58 s",
        label: "To answer the phone",
        context: "A person in Ardmore, never a menu.",
        bars: [
          { label: "2023", amount: 58, text: "58 s" },
          { label: "2022", amount: 71, text: "71 s" },
        ],
      },
      {
        id: "price",
        value: "£34",
        label: "A month, all in",
        context: "The router is yours to keep.",
        bars: [
          { label: "Skein", amount: 34, text: "£34" },
          { label: "UK average", amount: 36, text: "£36" },
        ],
      },
    ],
  },
  {
    year: "2024",
    days: 366,
    outages: [
      { week: 6, minutes: 24 },
      { week: 15, minutes: 9 },
      { week: 22, minutes: 71 },
      { week: 37, minutes: 18 },
      { week: 47, minutes: 39 },
    ],
    story:
      "The longest was our own doing: an update on 29 May that we should have tried on one village first.",
    comparisons: [
      {
        id: "speed",
        value: "912 Mb/s",
        label: "Typical download",
        context: "We sell it as 1,000. Up after the new line to Dunmore.",
        bars: [
          { label: "Measured", amount: 912, text: "912" },
          { label: "Sold as", amount: 1000, text: "1,000" },
        ],
      },
      {
        id: "phone",
        value: "44 s",
        label: "To answer the phone",
        context: "Two more people joined the desk in March.",
        bars: [
          { label: "2024", amount: 44, text: "44 s" },
          { label: "2023", amount: 58, text: "58 s" },
        ],
      },
      {
        id: "price",
        value: "£34",
        label: "A month, all in",
        context: "Not changed since 2022.",
        bars: [
          { label: "Skein", amount: 34, text: "£34" },
          { label: "UK average", amount: 39, text: "£39" },
        ],
      },
    ],
  },
  {
    year: "2025",
    days: 365,
    outages: [
      { week: 7, minutes: 52 },
      { week: 20, minutes: 11 },
      { week: 31, minutes: 6 },
      { week: 46, minutes: 26 },
    ],
    story:
      "More than half of it was 12 February, when a digger went through the cable outside Ardmore.",
    comparisons: [
      {
        id: "speed",
        value: "940 Mb/s",
        label: "Typical download",
        context: "We sell it as 1,000. Nobody measured under 610.",
        bars: [
          { label: "Measured", amount: 940, text: "940" },
          { label: "Sold as", amount: 1000, text: "1,000" },
        ],
      },
      {
        id: "phone",
        value: "31 s",
        label: "To answer the phone",
        context: "And 8 in 10 problems solved in that same call.",
        bars: [
          { label: "2025", amount: 31, text: "31 s" },
          { label: "2024", amount: 44, text: "44 s" },
        ],
      },
      {
        id: "price",
        value: "£34",
        label: "A month, all in",
        context: "Not changed since 2022. Members voted on it.",
        bars: [
          { label: "Skein", amount: 34, text: "£34" },
          { label: "UK average", amount: 41, text: "£41" },
        ],
      },
    ],
  },
]

export function offline(report: Report) {
  return report.outages.reduce((sum, outage) => sum + outage.minutes, 0)
}

export function uptime(report: Report) {
  return (100 - (offline(report) / (report.days * 1440)) * 100).toFixed(3)
}

export function inWords(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return [
    hours && `${hours} ${hours === 1 ? "hour" : "hours"}`,
    rest && `${rest} minutes`,
  ]
    .filter(Boolean)
    .join(" ")
}
