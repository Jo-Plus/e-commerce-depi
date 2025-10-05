import { createContext } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { products } from "./assets/frontend_assets/assets";
import Login2 from "./pages/Login2";
import { QueryClientProvider, QueryClient } from "react-query";
import Footer from "./components/Footer";
import { ShopContextType } from "./types";

export const shop = createContext<ShopContextType | undefined>(undefined);

// new queryClient
// provider  => client

// useQuery

const client = new QueryClient({});



function App(): React.JSX.Element {
  const currency = "$";
  const value: ShopContextType = {
    products,
    currency,
  };

  return (
    <>
      <QueryClientProvider client={client}>
        <shop.Provider value={value}>
          <BrowserRouter>
            <Navbar />

            <div className="sm:px-24 sm:py-6 pt-20">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collection" element={<Collection />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login2 />} />
              </Routes>
            </div>
            <Footer />
          </BrowserRouter>
        </shop.Provider>
      </QueryClientProvider>
    </>
  );
}

export default App;
