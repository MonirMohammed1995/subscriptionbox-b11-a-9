import { createBrowserRouter } from "react-router";
import Root from "../pages/Root";
import Home from "../pages/Home";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    children:[
      {
        index:true,
        path:"/",
        element:<Home></Home>
      },
    ]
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