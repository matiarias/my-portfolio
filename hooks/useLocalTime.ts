import { useEffect, useState } from "react";

export const useLocalTime = (locale: string, timeZone = "America/Argentina/San_Juan") => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () => {
      try {
        return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "es-AR", {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
        }).format(new Date());
      } catch {
        return "";
      }
    };
    const update = () => setTime(format());

    update();
    const interval = window.setInterval(update, 30000);
    return () => window.clearInterval(interval);
  }, [locale, timeZone]);

  return time;
};
