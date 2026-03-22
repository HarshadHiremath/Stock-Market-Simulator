import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Portfolio from "./pages/Portfolio";
import Transaction from "./pages/Transaction";
import Account from "./pages/Account";
function App() {

    const isLoggedIn = () => localStorage.getItem("user");

    return <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={isLoggedIn() ? <Navigate to="/home" /> : <SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route path="/home" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </BrowserRouter>
    </>;
}

export default App;
