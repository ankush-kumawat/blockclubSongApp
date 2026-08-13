import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router";
import router from "./Router/router.jsx";

// Standard Default Imports
import AuthContext from "./context/AuthContext.jsx";
import SongContext from "./context/SongContext.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")).render(
  <AuthContext>
    <SongContext>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={3000} />
    </SongContext>
  </AuthContext>
);