import { Box, Typography } from "@mui/material";
import { WebSocketConnection } from "features/refExamples";

export const WebSocketPage = () => {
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
        Компонент WebSocket{" "}
      </Typography>

      <WebSocketConnection />

      <Typography variant="caption" color="text.secondary" sx={{ mt: 2 }}>
        Результаты смотрите в консоли разработчика
      </Typography>
    </Box>
  );
};
