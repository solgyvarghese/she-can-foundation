import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import AdminLogin from "./components/AdminLogin.jsx";

import {
BrowserRouter,
Routes,
Route,
Navigate,
} from "react-router-dom";

import "./index.css";

function ProtectedRoute({ children }) {

const token = localStorage.getItem("token");

if (!token) {
return <Navigate to="/login" />;
}

return children;

}

ReactDOM.createRoot(document.getElementById("root")).render(

<React.StrictMode>

<BrowserRouter>

<Routes>

<Route path="/" element={<App />} />

<Route path="/login" element={<AdminLogin />} />

<Route
path="/admin"
element={
<ProtectedRoute>
<AdminDashboard />
</ProtectedRoute>
}
/>

</Routes>

</BrowserRouter>

</React.StrictMode>

);