import { useRef } from "react";
import { Button } from "@mui/material";

interface ClickData {
  startTime: number | null;
  clickCount: number;
}

export const ClickTimer = () => {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  });

  const handleClick = () => {
    const currentTime = Date.now();

    clickDataRef.current.clickCount += 1;

    if (clickDataRef.current.startTime === null) {
      clickDataRef.current.startTime = currentTime;
      console.log("Первый клик!");
      return;
    }

    const elapsedTime = currentTime - clickDataRef.current.startTime;

    console.log("Время с момента первого клика:", elapsedTime, "ms");
    console.log("Кликов всего:", clickDataRef.current.clickCount);
  };

  return (
    <Button onClick={handleClick} variant="contained">
      Нажми меня
    </Button>
  );
};
