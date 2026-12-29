"use client";

import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider";

const steps = [
  { value: 0, label: "Off" },
  { value: 1, label: "Low" },
  { value: 2, label: "Medium" },
  { value: 3, label: "High" },
];

export default function SliderMarks() {
  return (
    <div className="grid w-full max-w-xs gap-7">
      <Slider defaultValue={2} max={3} marks={steps} formatValue={(value) => steps[value].label}>
        <SliderLabel>Noise reduction</SliderLabel>
      </Slider>
      <Slider defaultValue={30} max={60} step={5} marks>
        <SliderLabel>Session length</SliderLabel>
        <SliderValue>{(_, [minutes]) => `${minutes} min`}</SliderValue>
      </Slider>
    </div>
  );
}
