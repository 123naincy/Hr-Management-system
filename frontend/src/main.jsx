import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { AuthProviderStore } from "./store/auth.store";
import { RoleProvider } from "./app/RoleProvider";
import ErrorBoundary from "./app/ErrorBoundary";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProviderStore>
        <RoleProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </RoleProvider>
      </AuthProviderStore>
    </ErrorBoundary>
  </React.StrictMode>
);
