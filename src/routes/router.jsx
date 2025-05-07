import { createBrowserRouter } from "react-router";
import Root from "../pages/Root";
import Home from "../pages/Home";
import SubscriptionDetails from "../pages/SubscriptionDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Contact from "../pages/Contact";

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
      {
        path:'/subscriptionDetails/:id',
        element:<SubscriptionDetails></SubscriptionDetails>
      },
      {
        path:'/login',
        element:<Login></Login>
      },
      {
        path:'/register',
        element:<Register></Register>
      },
      {
        path:'/contacts',
        element:<Contact></Contact>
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