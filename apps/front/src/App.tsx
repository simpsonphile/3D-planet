import Game from "@game/Game";

import { useEffect, useRef } from "react";
import { defaultTheme } from "./UI/theme/defaultTheme.css";
import "./UI/styles/index.css.ts";

import clsx from "clsx";
import Layout from "./UI/Layout/index.tsx";
import Sidebar from "./UI/Sidebar/index.tsx";

import { initStoreRegistry } from "./stores/storeRegistry.ts";

function App() {
  const hasStarted = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initStoreRegistry();
  }, []);

  useEffect(() => {
    if (!ref.current || hasStarted.current) return;
    hasStarted.current = true;
    const game = new Game(ref.current);
    return () => game.dispose();
  }, []);

  return (
    <div className={clsx(defaultTheme)}>
      <Layout sidebar={<Sidebar />}>
        <div ref={ref}></div>
      </Layout>
    </div>
  );
}

export default App;
