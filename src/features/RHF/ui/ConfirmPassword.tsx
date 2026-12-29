import { TextField } from "@mui/material";

import { useFormContext, useFormState } from "react-hook-form";
import type { FormValues } from "../model";

export const ConfirmPassword = () => {
  const { control, register } = useFormContext<FormValues>();
  const { errors } = useFormState({
    control,
    name: "confirmPassword",
    exact: true,
  });
  const { ref, ...field } = register("confirmPassword");
  const error = errors.confirmPassword;

  return (
    <TextField
      {...field}
      inputRef={ref}
      sx={{ mb: 2 }}
      fullWidth
      label="Подтверждение пароля"
      type="password"
      variant="outlined"
      error={!!error}
      helperText={error?.message}
    />
  );
};
