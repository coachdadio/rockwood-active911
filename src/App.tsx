import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Index from "./pages/Index";
import Active911 from "./pages/Active911";
import Active911Signage from "./pages/Active911Signage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/active911" element={<Active911 />} />
        <Route path="/signage" element={<Active911Signage />} />
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
