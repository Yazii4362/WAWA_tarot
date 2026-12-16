import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Reading } from "./pages/Reading";
import { Category } from "./pages/Category";
import { About } from "./pages/About";
import { Guide } from "./pages/Guide";
import { Privacy } from "./pages/Privacy";
import { Terms } from "./pages/Terms";
import { Contact } from "./pages/Contact";
import { useSeo } from "./utils/seo";
import "./styles.css";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="c/:categoryId" element={<Category />} />
          <Route path="reading" element={<Reading />} />
          <Route path="reading/:spreadId" element={<Reading />} />
          <Route path="guide" element={<Guide />} />
          <Route path="about" element={<About />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

function NotFound() {
  useSeo({
    title: "존재하지 않는 페이지 · 와와타로",
    description:
      "찾으시는 페이지가 없습니다. 와와타로 홈으로 돌아가 타로 리딩을 다시 시작해 보세요.",
    path: "/",
    noindex: true,
  });

  return (
    <div className="not-found">
      <span className="not-found__emoji" aria-hidden="true">
        🐕
      </span>
      <h2>존재하지 않는 페이지입니다</h2>
      <p>홈으로 돌아가 다시 시작해 보세요.</p>
      <Link to="/" className="btn btn-primary">
        홈으로 돌아가기
      </Link>
    </div>
  );
}

export default App;
