import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CardSizes() {
  return (
    <div className="grid w-full max-w-xl items-start gap-4 sm:grid-cols-2">
      {(["default", "sm"] as const).map((size) => (
        <Card key={size} size={size}>
          <CardHeader>
            <CardTitle>Tuesday, 14:00</CardTitle>
            <CardDescription>{size === "sm" ? "Small, 12px inside" : "Default, 16px inside"}</CardDescription>
          </CardHeader>
          <CardContent>Fitting with Ines at the Mill Road shop. Bring the grey jacket.</CardContent>
        </Card>
      ))}
    </div>
  );
}
