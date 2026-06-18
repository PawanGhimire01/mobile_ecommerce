"use client";

import dynamic from "next/dynamic";

// react-router runs purely on the client, so disable SSR for the SPA shell.
const App = dynamic(() => import("../_spa/App"), { ssr: false });

export default function Page() {
  return <App />;
}
