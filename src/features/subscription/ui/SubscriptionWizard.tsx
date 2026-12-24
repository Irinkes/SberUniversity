import { useActionState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";

type WizardState = {
  step: 1 | 2;
  email: string;
  status: "idle" | "error" | "success";
  message: string;
};

const initialState: WizardState = {
  step: 1,
  email: "",
  status: "idle",
  message: "",
};

const steps = ["Email", "Подтверждение"];

const subscriptionAction = async (
  prevState: WizardState,
  formData: FormData,
): Promise<WizardState> => {
  const step = formData.get("step");

  if (step === "1") {
    const email = String(formData.get("email") ?? "").trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      return {
        ...prevState,
        email,
        status: "error",
        message: "Введите корректный email",
      };
    }

    return {
      step: 2,
      email,
      status: "idle",
      message: "",
    };
  }

  const email = String(formData.get("email") ?? "");

  if (formData.get("confirm") !== "on") {
    return {
      ...prevState,
      status: "error",
      message: "Необходимо подтвердить подписку",
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    step: 2,
    email,
    status: "success",
    message: `Вы успешно подписались на рассылку: ${email}`,
  };
};

export const SubscriptionWizard = () => {
  const [state, formAction, isPending] = useActionState(
    subscriptionAction,
    initialState,
  );

  if (state.status === "success") {
    return (
      <Card sx={{ maxWidth: 500, mx: "auto", mt: 4 }}>
        <CardContent>
          <Stack spacing={2} alignItems="center">
            <Alert severity="success" sx={{ width: "100%" }}>
              Подписка успешно оформлена!
            </Alert>

            <Typography variant="body1" textAlign="center">
              {state.message}
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ maxWidth: 500, mx: "auto", mt: 4 }}>
      <CardContent sx={{ p: 4 }}>
        <Stack spacing={3}>
          <Typography variant="h5" fontWeight={600}>
            Подписка на рассылку
          </Typography>

          <Stepper activeStep={state.step - 1}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <form action={formAction}>
            <Stack spacing={3}>
              {state.step === 1 && (
                <>
                  <input type="hidden" name="step" value="1" />

                  <TextField
                    fullWidth
                    name="email"
                    label="Email"
                    type="email"
                    placeholder="example@mail.com"
                    defaultValue={state.email}
                    disabled={isPending}
                    required
                    error={state.status === "error"}
                    helperText={
                      state.status === "error"
                        ? state.message
                        : "Укажите email для подписки"
                    }
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isPending}
                  >
                    {isPending ? "Проверяем..." : "Продолжить"}
                  </Button>
                </>
              )}

              {state.step === 2 && (
                <>
                  <input type="hidden" name="step" value="2" />

                  <input type="hidden" name="email" value={state.email} />

                  <Typography variant="body1">Вы указали email:</Typography>

                  <Typography fontWeight={600}>{state.email}</Typography>

                  <FormControlLabel
                    control={<Checkbox name="confirm" disabled={isPending} />}
                    label="Подтверждаю подписку на рассылку"
                  />

                  {state.status === "error" && (
                    <Alert severity="error">{state.message}</Alert>
                  )}

                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isPending}
                  >
                    {isPending ? "Подписываем..." : "Подтвердить подписку"}
                  </Button>
                </>
              )}

              {isPending && (
                <Box>
                  <Alert severity="info">Пожалуйста, подождите...</Alert>
                </Box>
              )}
            </Stack>
          </form>
        </Stack>
      </CardContent>
    </Card>
  );
};
