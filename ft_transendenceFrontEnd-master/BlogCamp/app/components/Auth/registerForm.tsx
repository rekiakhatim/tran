import { Form, useActionData, useNavigation} from "react-router"
import { useState } from "react"

export default function registrationForm (){
    const actionData = useActionData() as {error?: string};
    const navigation = useNavigation();

    const [fullname, setFullname] = useState<string>("");
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("");


    return (
        <Form method="post"className="flex flex-col space-y-8 mb-4" action="/Register">

            <div className="flex flex-col space-y-2">
                <label htmlFor="input" className="text-black"> Full Name</label>
                <input
                    className="border border-gray-300 rounded-xl  px-3 py-3 text-gray-500"
                    placeholder="Your Full Name"
                    value={fullname}
                    onChange={(e) => {
                        setFullname(e.target.value);
                    }}
                    name="fullname"
                />
            </div>

            <div className="flex flex-col space-y-2">
                <label htmlFor="input" className="text-black"> Work Email Adress</label>
                <input
                    className="border border-gray-300 rounded-xl  px-3 py-3 text-gray-500"
                    placeholder="BlogCamp@mail.com"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                    }}
                    name="email"
                />
            </div>

            <div className="flex flex-col space-y-2">
                <label htmlFor="input" className="text-black">Choose Password</label>
                <input
                    className="border border-gray-300 rounded-xl px-3 py-3 text-gray-500"
                    placeholder="•••••••••••••"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                    }}
                    name="password"
                />
             </div>

            
        </Form>
    )
}