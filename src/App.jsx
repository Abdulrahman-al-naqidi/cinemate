import { Route, Routes } from "react-router";
import NavBar from "./components/NavBar";
import SiteFooter from "./components/SiteFooter";
import Popular from "./pages/Popular";
import Details from "./pages/Details";
import Missing from "./pages/Missing";

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Popular />} />
        <Route path="/movies/:id" element={<Details />} />
        <Route path="*" element={<Missing />} />
      </Routes>
      <SiteFooter />
    </>
  );
}
