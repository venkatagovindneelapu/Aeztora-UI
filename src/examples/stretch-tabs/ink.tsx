import { StretchTabs, StretchTabsList, StretchTabsPanel, StretchTabsTab } from "@/components/ui/stretch-tabs";

const tides = [
  { day: "Mon", rows: [["04:12", "0.6 m"], ["10:31", "4.1 m"], ["16:40", "0.8 m"], ["22:55", "3.9 m"]] },
  { day: "Tue", rows: [["04:58", "0.5 m"], ["11:15", "4.3 m"], ["17:24", "0.7 m"], ["23:38", "4.0 m"]] },
  { day: "Wed", rows: [["05:41", "0.4 m"], ["11:57", "4.4 m"], ["18:06", "0.6 m"]] },
  { day: "Thu", rows: [["00:20", "4.1 m"], ["06:23", "0.4 m"], ["12:38", "4.4 m"], ["18:47", "0.6 m"]] },
  { day: "Fri", rows: [["01:02", "4.0 m"], ["07:04", "0.5 m"], ["13:19", "4.2 m"], ["19:28", "0.7 m"]] },
];

export default function StretchTabsInk() {
  return (
    <StretchTabs defaultValue="Tue" className="w-72 gap-3">
      <StretchTabsList variant="ink" aria-label="Day" className="justify-between">
        {tides.map((tide) => (
          <StretchTabsTab key={tide.day} value={tide.day}>
            {tide.day}
          </StretchTabsTab>
        ))}
      </StretchTabsList>
      <div className="min-h-40 overflow-hidden border-t">
        {tides.map((tide) => (
          <StretchTabsPanel key={tide.day} value={tide.day}>
            <ul className="divide-y">
              {tide.rows.map(([time, height]) => (
                <li key={time} className="flex items-baseline justify-between px-3 py-2.5 tabular-nums">
                  <span className="font-medium">{time}</span>
                  <span className="text-muted-foreground">
                    {Number.parseFloat(height) > 2 ? "High" : "Low"} <span className="ml-3 inline-block w-12 text-right text-foreground">{height}</span>
                  </span>
                </li>
              ))}
            </ul>
          </StretchTabsPanel>
        ))}
      </div>
    </StretchTabs>
  );
}
