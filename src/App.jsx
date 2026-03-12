import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import TrendingCoins from "./pages/TrendingPage"
import CoinDetail from "./pages/CoinDetails"
import Search from "./pages/SearchPage"
import Footer from "./components/Footer"


const App = () => {

  return (

    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<TrendingCoins />} />
          <Route path="/coin/:id" element={<CoinDetail />} />
          <Route path="/search" element={<Search />} />
        </Routes>
        <Footer />
      </div>
    </Router>


  )
}

export default App
