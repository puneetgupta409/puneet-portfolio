import { useEffect, useRef, useState } from "react";

type CounterProps = {
  end: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
};

export default function Counter({
  end,
  duration = 2000,
  decimals = 0,
  suffix = "",
}: CounterProps) {
  const [value, setValue] = useState(0);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const currentValue = progress * end;

      setValue(currentValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [end, duration]);

  return (
    <>
      {value.toFixed(decimals)}
      {suffix}
    </>
  );
}