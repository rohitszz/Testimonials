import React from "react";
import ReactDOM from "react-dom/client";
import App3 from "./App3";
import "./index.css";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <div>
   <App3/>
   <ToastContainer autoClose={2000} />

  </div>
);
