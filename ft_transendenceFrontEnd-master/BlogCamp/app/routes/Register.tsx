import { error } from "console";
import   type { ActionFunctionArgs } from "react-router";
import {redirect} from "react-router"



export async function action({request} : ActionFunctionArgs){

    const formData = await request.formData();

    const fullName = formData.get("fullname");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!fullName || !email || !password)
            return  error({error: "All Field's Must Be Filled"});

    try{
        



    }catch (err: any){

    }




}