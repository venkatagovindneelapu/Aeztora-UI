import { StockMeter } from "@/components/ui/stock-meter";

export default function StockMeterRestock() {
  return (
    <div className="grid w-full max-w-sm gap-7">
      <StockMeter left={0} total={16} note="60 more on 14 March" />
      <StockMeter left={168} total={240} marks={48} label="Ships today" note="168 in Rotterdam" />
    </div>
  );
}
