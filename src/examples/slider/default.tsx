import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider";

export default function SliderDemo() {
  return (
    <Slider defaultValue={64} className="max-w-xs">
      <SliderLabel>Volume</SliderLabel>
      <SliderValue />
    </Slider>
  );
}
