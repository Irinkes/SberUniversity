import { Box, Typography } from "@mui/material";
import { useEffect, useRef } from "react";

export const WebSocketConnection = () => {
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = new WebSocket("wss://example.com/chat");

    socketRef.current.onmessage = (event) => {
      console.log("Новое сообщение:", event.data);
    };

    return () => {
      socketRef.current?.close();
    };
  }, []);

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 6 }}>
        Хранение WebSocket-соединения
      </Typography>
    </Box>
  );
};
