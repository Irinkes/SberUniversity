import { TextField } from "@mui/material";

import { useFormContext, useFormState } from "react-hook-form";
import type { FormValues } from "../model";

export const Password = () => {
  const { control, register } = useFormContext<FormValues>();
  const { errors } = useFormState({ control, name: "password", exact: true });
  const { ref, ...field } = register("password");
  const error = errors.password;

  return (
    <TextField
      {...field}
      inputRef={ref}
      sx={{ mb: 2 }}
      fullWidth
      label="Пароль"
      type="password"
      variant="outlined"
      error={!!error}
      helperText={error?.message}
    />
  );
};
