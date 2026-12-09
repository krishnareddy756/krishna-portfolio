import { useEffect, useState } from "react";

function formatClock(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString();
  }
}

export function useISTClock(
  timeZone = "Asia/Kolkata",
  fallback = "IST"
): string {
  const [time, setTime] = useState<string>(() => {
    if (typeof window === "undefined") return fallback;
    return formatClock(timeZone);
  });

  useEffect(() => {
    setTime(formatClock(timeZone));
    const timer = window.setInterval(() => {
      setTime(formatClock(timeZone));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  return time || fallback;
}
