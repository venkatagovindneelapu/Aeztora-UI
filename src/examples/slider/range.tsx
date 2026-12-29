"use client";

import { Slider, SliderLabel, SliderValue } from "@/components/ui/slider";

const hour = (value: number) => `${String(value).padStart(2, "0")}:00`;

export default function SliderRange() {
  return (
    <Slider
      defaultValue={[9, 17]}
      max={24}
      minStepsBetweenValues={1}
      thumbLabels={["Opens at", "Closes at"]}
      formatValue={hour}
      className="max-w-xs"
    >
      <SliderLabel>Opening hours</SliderLabel>
      <SliderValue>{(_, [open, close]) => `${hour(open)} to ${hour(close)}`}</SliderValue>
    </Slider>
  );
}
