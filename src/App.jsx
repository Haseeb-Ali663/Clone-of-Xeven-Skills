import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import TopPart from "./Components/TopPart";
import MiddlePart from "./Components/MiddlePart";
import ThirdPart from "./Components/ThirdPart";
import ForthPart from "./Components/ForthPart";
import FifthPart from "./Components/FifthPart";
import Footer from "./Components/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <TopPart />
      <MiddlePart />
      <ThirdPart />
      <ForthPart />
      <FifthPart />
      <Footer />
    </>
  );
}

export default App;
