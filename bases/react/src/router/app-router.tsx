import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

function Home() {
  return <main><h1>React base</h1><p>Start with a domain block.</p></main>;
}

function NotFound() {
  return <main><h1>Not found</h1><Link to="/">Go home</Link></main>;
}

export function AppRouter() {
  return <BrowserRouter><Routes><Route path="/" element={<Home />} /><Route path="*" element={<NotFound />} /></Routes></BrowserRouter>;
}
