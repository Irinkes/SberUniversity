import React from "react";
import { useRef } from "react";
import { Box, TextField, Button } from "@mui/material";

export const FocusTracker = () => {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const secondInputRef = useRef<HTMLInputElement>(null);

  const focusCountRef = useRef({
    clickCount: 0,
  });

  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    if (event.relatedTarget) {
      focusCountRef.current!.clickCount += 1;

      console.log("Количество переходов:", focusCountRef.current.clickCount);
    }
  };

  const handleFocusFirst = () => {
    firstInputRef.current?.focus();
  };

  return (
    <Box>
      <TextField
        inputRef={firstInputRef}
        onFocus={handleFocus}
        label="Первое поле"
      />

      <TextField
        inputRef={secondInputRef}
        onFocus={handleFocus}
        label="Второе поле"
        sx={{ ml: 1 }}
      />

      <Button onClick={handleFocusFirst} variant="contained" sx={{ ml: 1 }}>
        Сфокусировать на первом
      </Button>
    </Box>
  );
};
