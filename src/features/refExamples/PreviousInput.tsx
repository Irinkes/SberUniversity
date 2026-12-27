import { Box, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { usePrevValue } from "shared/lib/usePrevValue";

export const PreviousValue = () => {
  const [value, setValue] = useState("");

  const prevValue = usePrevValue(value);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
        <TextField
          onChange={(e) => setValue(e.target.value)}
          id="outlined-basic"
          value={value}
          label="Текст 1"
          variant="outlined"
        />
      </Box>
      <Typography variant="body2" align="center" sx={{ mb: 6 }}>
        Предыдущее состояние: {prevValue}
      </Typography>
    </Box>
  );
};
