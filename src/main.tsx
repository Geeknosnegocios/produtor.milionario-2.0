import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { guardarOrigem } from "@/lib/checkout";
import { trackPageViewServer } from "@/lib/tracking";

guardarOrigem();
trackPageViewServer();

createRoot(document.getElementById("root")!).render(<App />);
