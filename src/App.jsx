import React from 'react';
import './App.css';
import Header from './Components/Header/Header';
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import Services from './Pages/Services/Services';
import Services2 from './Pages/Services/Services2';
import Work from './Pages/Work/Work';
import Journey from './Pages/Journey/Journey';
import Review from './Pages/Review/Review';
import Footer from './Components/Footer/Footer';
import Skill from './Pages/Skill/Skill';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <About />
        <Services />
        <Services2/>
        <Skill/>
        <Work />
        <Journey />
        <Review />
      </main>
      <Footer />
    </>
  );
}
