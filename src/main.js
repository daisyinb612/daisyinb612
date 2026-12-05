import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.js?v=20261205-talk";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(React.createElement(App));
