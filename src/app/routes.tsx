import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { ESign } from "./pages/ESign";
import { EStamp } from "./pages/EStamp";
import { ESBTR } from "./pages/ESBTR";
import { KYC } from "./pages/KYC";
import { NOI } from "./pages/NOI";
import { APISuite } from "./pages/APISuite";
import { Pricing } from "./pages/Pricing";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Resources } from "./pages/Resources";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "esign", Component: ESign },
      { path: "estamp", Component: EStamp },
      { path: "esbtr", Component: ESBTR },
      { path: "kyc", Component: KYC },
      { path: "noi", Component: NOI },
      { path: "api-suite", Component: APISuite },
      { path: "pricing", Component: Pricing },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "resources", Component: Resources },
      { path: "*", Component: NotFound },
    ],
  },
]);
