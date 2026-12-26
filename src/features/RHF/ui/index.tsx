import { zodResolver } from "@hookform/resolvers/zod";

import { Box, Button, Container, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { parseErrorWithZod } from "shared/lib";
import { formHandler } from "shared/lib/forms";
import {
  validationSchema,
  createInitialsValues,
  type FormValues,
} from "../model/index";
import { UserName } from "./UserName";
import { Email } from "./Email";
import { Password } from "./Password";
import { ConfirmPassword } from "./ConfirmPassword";
import { SocialLinks } from "./SocialLinks";

export const RHFForm = () => {
  const navigate = useNavigate();

  const initialValues = createInitialsValues();

  const form = useForm<FormValues>({
    defaultValues: initialValues,
    mode: "onChange",
    resolver: zodResolver(validationSchema),
  });

  const { handleSubmit, formState } = form;

  const submitHandler = async (values: FormValues) => {
    try {
      await formHandler(values);

      toast.success("Форма успешно отправлена");

      navigate("/rhf");
    } catch (error) {
      toast.error(parseErrorWithZod(error).message);
    }
  };

  return (
    <FormProvider {...form}>
      <Box
        component="form"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexFlow: "column",
        }}
        onSubmit={handleSubmit(submitHandler)}
      >
        <Typography variant="h4" sx={{ mb: 4 }}>
          RHF form
        </Typography>
        <Container maxWidth="sm" sx={{ width: "100%" }}>
          <UserName />
          <Email />
          <Password />
          <ConfirmPassword />
          <SocialLinks />
          <Box
            sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 2 }}
          >
            <Button
              loading={formState.isSubmitting}
              disabled={!formState.isValid || formState.isSubmitting}
              variant="contained"
              type="submit"
            >
              Отправить
            </Button>
          </Box>
        </Container>
      </Box>
    </FormProvider>
  );
};
