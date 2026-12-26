import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './pages/Home'
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import About from './pages/About';
import Accessories from './pages/Accessories'
import Contact from './pages/Contact';
import Events from './pages/Events';
import Bikes from './pages/Bikes';
import ShopPage from './pages/ShopPage';

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/shop/accessories' element={<Accessories />} />
          <Route path='/shop/bikes' element={<Bikes/>} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/events' element={<Events />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
