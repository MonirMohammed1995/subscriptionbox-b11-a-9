import { createBrowserRouter } from "react-router";
import Root from "../pages/Root";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
  },
  {
    path: "/auth",
    element: <h1>Authentication layout</h1>,
  },
  {
    path: "/*",
    element: <h1>Error 404</h1>,
  },
]);

export default router;