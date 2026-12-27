import { Box, Typography } from "@mui/material";
import { PreviousValue } from "features/refExamples";

export const PreviousInputPage = () => {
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
        Компонент PreviousInput{" "}
      </Typography>
      <Typography variant="h5" align="center" sx={{ mb: 6 }}>
        Хранение предыдущего значения
      </Typography>
      <PreviousValue />
    </Box>
  );
};
