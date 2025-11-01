"use client";

import App from "@/src/pages/Main";
import { store } from "@/src/store/store";
import { Provider } from "react-redux";

export default function Home() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}
