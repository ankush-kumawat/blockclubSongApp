import { createBrowserRouter, RouterProvider } from "react-router";
import Mainlayout from "../layouts/Mainlayout";
import Home from "../Pages/Home";
import Favroutie from "../Pages/Favroutie";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import ArtistDashBord from "../Pages/ArtistDashBord";
import ProtectedRoute from "../Components/ProtectedRoute";

const router = createBrowserRouter([
    {
        path:"/",
        element:<Mainlayout/>,
        children:[
            {
                index:true,
                element:<Home/>,
            },
            {
                path:"favroutie",
                element:<Favroutie/>
            },
            {
                path:"login",
                element:<Login/>
            },
            {
                path:"register",
                element:<Register/>
            },
              {
                path:"artistdashboard",
                element:<ProtectedRoute role ="artist">
                    <ArtistDashBord/>
                </ProtectedRoute>
            },
        ]
    },
])

export default router