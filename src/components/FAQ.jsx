import {useState} from "react";

function FAQ(){

const [open,setOpen]=useState(null)

const data=[

{
q:"How can I volunteer?",
a:"You can contact us through the form."
},

{
q:"Do you provide scholarships?",
a:"Yes, educational support programs are available."
},

{
q:"How can I contribute?",
a:"Join our mission and outreach programs."
}

]

return(

<section className="mt-24">

<h1 className="text-white text-4xl font-bold text-center mb-10">

Frequently Asked Questions

</h1>

{

data.map((item,index)=>(

<div
key={index}
className="bg-white/10 p-6 rounded-2xl mb-5"
>

<div
onClick={()=>setOpen(open===index?null:index)}
className="text-white cursor-pointer font-bold"
>

{item.q}

</div>

{

open===index&&(

<p className="text-gray-300 mt-4">

{item.a}

</p>

)

}

</div>

))

}

</section>

)

}

export default FAQ