import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";

import App from "./App";
import { AuthProviderStore } from "./store/auth.store";
import { RoleProvider } from "./app/RoleProvider";
import { ThemeProvider } from "./app/ThemeProvider";
import ErrorBoundary from "./app/ErrorBoundary";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProviderStore>
        <RoleProvider>
          <ThemeProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ThemeProvider>
        </RoleProvider>
      </AuthProviderStore>
    </ErrorBoundary>
  </React.StrictMode>
);
