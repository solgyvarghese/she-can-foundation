import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

async function handleLogin(e) {

e.preventDefault();

const response = await fetch(
"http://localhost:5000/admin-login",
{
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
email,
password,
}),
}
);

const data = await response.json();

if (data.success) {

localStorage.setItem("token", data.token);

navigate("/admin");

}
else {

setError("Invalid Email or Password");

}

}

return (

<div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-pink-500 via-purple-700 to-indigo-950">

<div className="bg-white p-10 rounded-[40px] w-[400px]">

<h1 className="text-4xl font-bold mb-8 text-center">

Admin Login

</h1>

<form onSubmit={handleLogin}>

<input
type="email"
placeholder="Email"
required
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full border p-4 rounded-xl mb-5"
/>

<input
type="password"
placeholder="Password"
required
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full border p-4 rounded-xl mb-5"
/>

<button
className="w-full bg-purple-700 text-white p-4 rounded-xl"
>

Login

</button>

</form>

{

error &&

<p className="text-red-500 mt-5 text-center">

{error}

</p>

}

</div>

</div>

)

}

export default AdminLogin;