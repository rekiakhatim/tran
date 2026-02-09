import Navbar from "~/components/Auth/Navbar"
import FormContainer from "~/components/Auth/Form"
import Footer from "~/components/landingPage/Footer"

// Hooks

import { useState } from "react"

export default function Authenticate(){
    const [Auth, setAuth] = useState<"login" | "register">("login");


    return (
       <main className="bg-[#F8F7F5] min-h-screen">
            <Navbar />
            <div className="flex min-h-screen justify-center items-center p-30">
                <FormContainer mode={Auth} onChangeMode={setAuth} children={null} />
            </div>
            <Footer />
       </main>
    )
}