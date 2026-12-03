
import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";

// Not Found
function NotFound() {
  return (
    <div className="container section">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/products" element={<Products />} />
        <Route
          path="/products/:slug"
          element={<ProductDetails />}
        />

        <Route path="/projects" element={<Projects />} />
        <Route
          path="/projects/:slug"
          element={<ProjectDetails />}
        />

        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
