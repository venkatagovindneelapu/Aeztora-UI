import { Pattern } from "@/components/ui/pattern";

const hours = ["9", "10", "11", "12", "1", "2", "3", "4"];

// Each booking is [first hour, number of hours].
const rooms = [
  { name: "Harbour", bookings: [[1, 2], [6, 1]] },
  { name: "Attic", bookings: [[0, 1], [3, 2]] },
  { name: "Workshop", bookings: [[2, 1], [5, 3]] },
];

export default function PatternHatching() {
  return (
    <div className="w-full max-w-xl text-sm">
      <div className="ml-20 flex text-xs text-muted-foreground tabular-nums">
        {hours.map((hour) => (
          <span key={hour} className="flex-1">
            {hour}
          </span>
        ))}
      </div>
      <div className="mt-1.5 flex flex-col gap-1.5">
        {rooms.map((room) => (
          <div key={room.name} className="flex items-center">
            <span className="w-20 shrink-0 font-medium">{room.name}</span>
            <div className="relative h-9 flex-1 overflow-hidden rounded-lg border">
              <div aria-hidden className="absolute inset-0 grid grid-cols-8 divide-x">
                {hours.map((hour) => (
                  <span key={hour} />
                ))}
              </div>
              {room.bookings.map(([start, length]) => (
                <div
                  key={start}
                  className="absolute inset-y-0 border-x bg-muted"
                  style={{ left: `${start * 12.5}%`, width: `${length * 12.5}%` }}
                >
                  <Pattern variant="diagonal" size={6} className="text-foreground/20" />
                  <span className="sr-only">
                    Booked from {hours[start]} for {length} h
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 ml-20 flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-3.5 rounded-xs border" />
          Free
        </span>
        <span className="flex items-center gap-1.5">
          <span className="relative size-3.5 rounded-xs border bg-muted">
            <Pattern variant="diagonal" size={4} className="text-foreground/30" />
          </span>
          Booked
        </span>
      </div>
    </div>
  );
}
