
type Payload = {
    email: string;
    password: string;
}

type LoginResponse ={
    token: string;
    user: {
        id: string;
        username: string;
        role: "user" | "author";
    };
}

// Login Part

export default function SaveAuth(token: string, user: unknown){
    localStorage.setItem("auth_token", token);
    localStorage.setItem("userData", JSON.stringify(user));
}

export async function login(payload: Payload): Promise<LoginResponse> {
    const response = await fetch("Fetch URL From Youness After We Merge", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Login Failed");
    }

    return response.json();
}


// Registration Part

type PayloadReg = {
    fullname: string;
    email: string;
    password: string;
}

export async function registrationForm(payload: PayloadReg) {
    const response = await fetch("URL Tht Youness Will Provide For The Auth", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Registration failed");
    }

    return response.json();
}