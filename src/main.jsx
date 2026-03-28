import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import UserForm from "./components/UserForm.jsx";
import { store } from "./store/store.js";
import { Provider } from "react-redux";
const router = createBrowserRouter([
  {
    path: "/",
    Component: UserForm,
  },
  {
    path: "/userinfo",
    Component: App,
  },
]);
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>,
);
