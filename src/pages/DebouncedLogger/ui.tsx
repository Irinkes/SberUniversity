import { Box, Typography } from "@mui/material";
import { DebouncedLogger } from "features/refExamples";

export const DebouncedLoggerPage = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography variant="h3" sx={{ mb: 6 }}>
        Компонент DebouncedLogger{" "}
      </Typography>

      <DebouncedLogger />

      <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
        Результаты смотрите в консоли разработчика
      </Typography>
    </Box>
  );
};
