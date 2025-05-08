import { createBrowserRouter } from "react-router";
import Root from "../pages/Root";
import SubscriptionDetails from "../pages/SubscriptionDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Contact from "../pages/Contact";
import HomeLayout from "../Layouts/HomeLayout";
import AuthLayout from "../Layouts/AuthLayout";
import Profile from "../pages/Profile";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root></Root>,
    children:[
      {
        index:true,
        path:"/",
        element:<HomeLayout></HomeLayout>
      },
      {
        path:'/subscriptionDetails/:id',
        element:<SubscriptionDetails></SubscriptionDetails>
      },
      {
        path:'/contacts',
        element:<Contact></Contact>
      },
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children:[
      {
        path:'/auth/login',
        element:<Login></Login>
      },
      {
        path:'/auth/register',
        element:<Register></Register>
      },
      {
        path:'/auth/profile',
        element:<Profile></Profile>
      },
    ]
  },
  {
    path: "/*",
    element: <h1>Error 404</h1>,
  },
]);

export default router;