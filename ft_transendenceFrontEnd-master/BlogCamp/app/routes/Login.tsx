import type { ActionFunctionArgs } from "react-router";
import { login, SaveAuth } from "~/Auth/Authenticate"
import { redirect } from "react-router"



export async function action({request}: ActionFunctionArgs){

    const formData = await request.formData();

    const email =  formData.get("email");
    const password = formData.get("password");

    if (!email || !password)
            return {error: "Email And Password Are Required !"}

    try{
        const data = await login({
            email: String(email),
            password: String(password),
        })

        SaveAuth(data.token, data.user);

        return redirect("/"); // To Change It Later Cause The Behavior I want Is To Send Us To The Dashboard 
    }catch( err: any) {
        return {error: err.message}
    }
}