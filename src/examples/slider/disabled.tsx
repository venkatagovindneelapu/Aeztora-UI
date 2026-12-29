import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider";

export default function SliderDisabled() {
  return (
    <Slider defaultValue={40} disabled className="max-w-xs">
      <SliderLabel>Brightness</SliderLabel>
      <SliderValue />
    </Slider>
  );
}
