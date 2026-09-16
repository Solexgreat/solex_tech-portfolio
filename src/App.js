import './App.scss';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {About, Blog, BlogPost, Footer, Header, Skills, Testimonial, Work } from './container'
import { Navbar } from './components';

const Portfolio = () => {
  return (
    <>
      <Header/>
      <About/>
      <Work/>
      <Skills/>
      <Testimonial/>
      <Blog/>
      <Footer/>
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
