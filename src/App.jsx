import React from 'react'
import Navbar from "./Component/Navbar.jsx";
import Hero from "./Component/Hero.jsx";
import ProductViewer from "./Component/ProductViewer.jsx";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Showcase from "./Component/Showcase.jsx";
import Performance from "./Component/Performance.jsx";
import Feature from "./Component/Feature.jsx";
import Highlights from "./Component/Highlights.jsx";
import Footer from "./Component/Footer.jsx";


gsap.registerPlugin(ScrollTrigger);

const App = () => {
    return (
        <main className="App">
            <Navbar />
            <Hero/>
            <ProductViewer />
            <Showcase/>
            <Performance/>
            <Feature/>
            <Highlights/>
            <Footer/>
        </main>
    )
}
export default App

// author : shovon
