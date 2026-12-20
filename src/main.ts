import { PinballArcadeApp } from "./App";

const root = document.getElementById("app");
if (!root) throw new Error("Missing #app mount element");

const app = new PinballArcadeApp(root);
(window as unknown as Record<string, unknown>).__ARCADE_APP__ = app;
