import { createBrowserRouter } from "react-router";

import Home from "./pages/Home";
import About from "./pages/About";
import RootLayout from "./pages/RootLayout";
import Error from "./pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: Error,

    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
    ],
  },
]);

export { router };
