import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router";
import "./index.css";
import { StrictMode } from "react";

import { router } from "./routes";
import { ThemeProvider } from "./components/theme-provider";

const root = document.getElementById("root");

ReactDOM.createRoot(root!).render(
  <ThemeProvider>
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  </ThemeProvider>,
);
