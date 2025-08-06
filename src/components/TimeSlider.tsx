//TimeSlider.tsx
import React from "react";
import * as Slider from "@radix-ui/react-slider";

interface TimeSliderProps {
  min: number;
  max: number;
  range: number[];
  onChange: (value: number[]) => void;
  labels: string[];
}

const TimeSlider: React.FC<TimeSliderProps> = ({ min, max, range, onChange, labels }) => {
  return (
    <div className="w-full px-4 py-6">
      <Slider.Root
        className="relative flex items-center select-none touch-none w-full h-6"
        min={min}
        max={max}
        step={1}
        value={range}
        onValueChange={onChange}
      >
        <Slider.Track className="bg-gray-300 relative grow rounded-full h-1">
          <Slider.Range className="absolute bg-blue-500 rounded-full h-1" />
        </Slider.Track>
        <Slider.Thumb
          className="block w-5 h-5 bg-white border-2 border-blue-500 rounded-full shadow hover:bg-blue-100 focus:outline-none"
          aria-label="Start Time"
        />
        <Slider.Thumb
          className="block w-5 h-5 bg-white border-2 border-blue-500 rounded-full shadow hover:bg-blue-100 focus:outline-none"
          aria-label="End Time"
        />
      </Slider.Root>
      <div className="flex justify-between text-xs text-gray-600 mt-2">
        {range.map((i) => (
          <span key={i}>{labels[i]}</span>
        ))}
      </div>
    </div>
  );
};

export default TimeSlider;
