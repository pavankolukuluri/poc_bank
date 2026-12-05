import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import { Provider } from "react-redux";
import { store } from "./store/index.ts";
import "./index.css";
import AppLayout from "./components/AppLayout.tsx";
import Login from "./screens/Login.tsx";
import NotFound from "./NotFound.tsx";
import AccountDetails from "./screens/AccountDetails.tsx";
import Beneficiaries from "./screens/Beneficiaries.tsx";
import FundsTransfer from "./screens/FundsTransfer.tsx";
import Home from "./screens/Home.tsx";
import Receipt from "./screens/Receipt.tsx";
import PrivateRoute from "./components/PrivateRoute.tsx";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<PrivateRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/account-details" element={<AccountDetails />} />
            <Route path="/my-beneficiaries" element={<Beneficiaries />} />
            <Route path="/funds-transfer" element={<FundsTransfer />} />
            <Route path="/receipt" element={<Receipt />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </Provider>,
);
