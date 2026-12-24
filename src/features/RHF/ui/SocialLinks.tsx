import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";

import { Box, Button, IconButton, TextField } from "@mui/material";

import { Controller, useFieldArray, useFormContext } from "react-hook-form";

import type { FormValues } from "../model";

export const SocialLinks = () => {
  const { control } = useFormContext<FormValues>();

  const { fields, append, remove } = useFieldArray<FormValues>({
    control,
    name: "socialLinks",
  });

  return (
    <>
      {fields.map((field, index) => (
        <Box
          key={field.id}
          sx={{
            display: "flex",
            mb: 2,
            alignItems: "flex-start",
          }}
        >
          <Controller
            name={`socialLinks.${index}.value`}
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label={`Социальная ссылка ${index + 1}`}
                placeholder="https://github.com/username"
                variant="outlined"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />

          <IconButton
            onClick={() => remove(index)}
            sx={{ ml: 2, mt: "12px" }}
            color="error"
            size="small"
            aria-label="Удалить ссылку"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ))}

      <Button
        onClick={() => append({ value: "" })}
        color="primary"
        sx={{ mb: 4 }}
        startIcon={<AddIcon />}
      >
        Добавить ссылку
      </Button>
    </>
  );
};
