import React from "react";
import {
  AboutUs,
  FindUs,
  Gallery,
  Header,
  Intro,
  Laurels,
  Menu,
  Owner,
  Footer
} from "./container";
import {Navbar} from './components';
import './App.css';

function App() {
  return (
    <>
      <div>
        <Navbar/>
        <Header />
        <AboutUs/>
        <Menu/>
        <Owner/>
        <Intro/>
        <Laurels/>
        <Gallery/>
        <FindUs/>
        <Footer/>
      </div>
    </>
  );
}

export default App;
