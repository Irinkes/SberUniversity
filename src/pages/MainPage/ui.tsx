import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { Link } from "react-router";

const pages = [
  { title: "Tasks. Уроки 2, 3", path: "/tasks" },
  { title: "React Hook Form. Урок 4", path: "/rhf" },
  { title: "Subscription Wizard. Урок 4", path: "/subscription" },
  { title: "Click Timer. Урок 5", path: "/clicktimer" },
  { title: "Previous Input. Урок 5", path: "/previousinput" },
  { title: "Focus Tracker. Урок 5", path: "/focustracker" },
  { title: "Debounced Logger. Урок 5", path: "/debouncedlogger" },
  { title: "WebSocket Logger. Урок 5", path: "/websocket" },
];

export const MainPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Курс по React. Ссылки на дз
      </Typography>

      <List>
        {pages.map((page) => (
          <ListItem key={page.path} disablePadding>
            <ListItemButton component={Link} to={page.path}>
              <ListItemText primary={page.title} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
