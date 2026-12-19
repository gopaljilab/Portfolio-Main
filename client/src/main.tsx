import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Portfolio } from "./paper/Portfolio";

const root = createRoot(document.getElementById("root")!);
if (location.pathname === "/") {
  flushSync(() => root.render(<Portfolio />));
  void import("./paper/interactions");
} else {
  void Promise.all([import("./pages/not-found"), import("./index.css")]).then(
    ([{ default: NotFound }]) => root.render(<NotFound />),
  );
}
