import { createBrowserRouter } from "react-router";
import { App } from "app/App";
import { RHFPage } from "pages/RHF";
import { TaskPage } from "pages/tasks";
import { SubscriptionPage } from "pages/subscription";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "tasks",
        element: <TaskPage />,
      },
      {
        path: "rhf",
        element: <RHFPage />,
      },
      {
        path: "/subscription",
        element: <SubscriptionPage />,
      },
    ],
  },
]);
