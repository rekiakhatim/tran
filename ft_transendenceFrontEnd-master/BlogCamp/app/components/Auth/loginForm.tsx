import { Form, useActionData, useNavigation} from "react-router"
import { useState } from "react"

export default function LoginForm (){
    const actionData = useActionData() as {error?: string};
    const navigation = useNavigation();

    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("");


    return (
        <Form method="post"className="flex flex-col space-y-8 mb-4" action="/Login">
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
                <label htmlFor="input" className="text-black">Access Token/ Password</label>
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