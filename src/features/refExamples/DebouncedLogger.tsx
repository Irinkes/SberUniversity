import { Box, TextField } from "@mui/material";
import { useState, useEffect } from "react";
import { useDebounce } from "shared/lib/useDebounce";

export const DebouncedLogger = () => {
  const [value, setValue] = useState("");

  const debouncedValue = useDebounce(value, 1000);

  useEffect(() => {
    if (debouncedValue) {
      console.log(debouncedValue);
    }
  }, [debouncedValue]);

  return (
    <Box>
      <TextField
        label="Текст"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </Box>
  );
};
