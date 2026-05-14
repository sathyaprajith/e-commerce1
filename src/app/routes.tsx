import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { PDP } from "./components/PDP";
import { Shop } from "./components/Shop";
import { Collections } from "./components/Collections";
import { Heritage } from "./components/Heritage";
import { Profile } from "./components/Profile";
import { Cart } from "./components/Cart";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "shop", Component: Shop },
      { path: "collections", Component: Collections },
      { path: "heritage", Component: Heritage },
      { path: "profile", Component: Profile },
      { path: "cart", Component: Cart },
      { path: "product/:id", Component: PDP },
    ],
  },
]);