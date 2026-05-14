import { useState } from "react";
import Home from "./components/Home";
import AttachmentTool from "./components/AttachmentTool";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      {page === "home" && <Home onNavigate={setPage} />}
      {page === "attachment" && <AttachmentTool onNavigate={setPage} />}
    </div>
  );
}