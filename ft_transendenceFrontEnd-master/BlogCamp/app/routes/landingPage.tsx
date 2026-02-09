import Navbar from "~/components/landingPage/navBar"    
import Header from "~/components/landingPage/Header"
import About from "~/components/landingPage/About"
import Categories from "~/components/landingPage/Categories"
import Footer from "~/components/landingPage/Footer"


export default function LandingPage( ){


    return (
        <>
        <div className="bg-white rounded-b-[16rem] min-h-fit">
            <Navbar  />
            <Header />
        </div>
            <About />
            <Categories />
            <Footer />

        </>   
    )
}