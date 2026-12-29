import { Box, Typography } from "@mui/material";
import { ClickTimer } from "features/refExamples";

export const ClickTimerPage = () => {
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
        Компонент ClickTimer{" "}
      </Typography>

      <ClickTimer />

      <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
        Результаты смотрите в консоли разработчика
      </Typography>
    </Box>
  );
};
