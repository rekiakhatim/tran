import Icone from "~/assets/Icon_Auth.png"
import LoginForm from "~/components/Auth/loginForm"
import RegistrationForm from "~/components/Auth/registerForm"
import { Form } from "react-router"


type Props = {
    mode: "login" | "register";
    onChangeMode: (mode: "login" | "register") => void;

    children: React.ReactNode;
}


export default function FormContainer( {mode, onChangeMode, children} : Props ){



    return (
        <div className="bg-white rounded-2xl w-full  flex">
            <div className="w-1/2 p-8">
                {/* Title And Description */}
                <div className="text-black mb-8">
                    <h3 className="font-bold text-4xl">Welcome Back</h3>
                    <p className="text-[#8A7560]">Access your IT account and start sharing knowledge</p>
                </div>
                {/* Form Buttons */}
                <div className="flex text-black  space-x-4 font-bold mb-4">
                    <button
                        className={`cursor-pointer pb-2 border-b-4 ${mode === "login" ? "border-orange-500" : "border-transparent"}`}
                        onClick={() => onChangeMode("login")}
                    >
                        Sign in
                    </button>
                    <button
                        className={`cursor-pointer pb-2 border-b-4 ${mode === "register" ? "border-orange-500" : "border-transparent"}`}
                        onClick={() => onChangeMode("register")}
                    >
                        Sign up
                    </button>
                </div>
                
                {/* Form Div */}
                {mode === "login" &&
                    <LoginForm />}

                {mode === "register" &&
                    <RegistrationForm />}
                


                {/* Buttons Div */}
                <div className="flex flex-col  text-center space-y-4">
                    <button className="bg-orange-500 p-4 rounded-xl font-bold cursor-pointer">Initialize Developer Account</button>
                    <div>
                        <p className="text-orange-500 font-bold">or use git</p>
                    </div>
                    <button className="bg-black text-orange-500 p-4 rounded-xl font-bold cursor-pointer">{"<  >"} Connect with Github</button>
                </div>
            </div>


            <div className="w-1/2 bg-orange-500 p-8 flex flex-col items-center rounded-r-2xl space-y-12">
                <img src={Icone} alt="" className="p-4 bg-[#F6A556] rounded-xl" />
                <h3 className="font-bold text-3xl">Where High-Performance IT <br></br>
                    Enthusiasts Share & Grow</h3>
                <p className="font-thin text-xl">Deploy Your Knowledge. Push your Code <br></br>
                    Pull new ideas from the bet IT minds.</p>

                <div className="flex space-x-10 text-center text-xl font-bold">
                    <div className="flex flex-col">
                        <span>12k+</span>
                        <span>Articles</span>
                    </div>

                    <div className="flex flex-col">
                        <span>40k+</span>
                        <span>Solutions</span>
                    </div>

                    <div className="flex flex-col">
                        <span>500+</span>
                        <span>Beneficiaries</span>
                    </div>
                </div>
            </div>
        </div>
    )
}