import { NavLink } from "react-router"
import  Logo  from "~/assets/Logo.png"


export default function Navbar(){





    return (
        <div className="flex fixed justify-center  w-full z-100">
            <div className="flex space-x-16 items-center py-6 w-2/3 bg-black justify-center mt-8 rounded-full">
                <NavLink to="">About us</NavLink>
                <NavLink to="">Sign In</NavLink>
                <img src={Logo} alt="" />
                <NavLink to="">Sign Up</NavLink>
                <NavLink to="">Categories</NavLink>
            </div>
        </div>
    )
}