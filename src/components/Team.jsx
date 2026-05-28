function Team(){

const members=[

{
name:"Emma",
role:"Founder"
},

{
name:"Sophia",
role:"Education Lead"
},

{
name:"Olivia",
role:"Community Manager"
}

]

return(

<section className="mt-24">

<h1 className="text-4xl text-white text-center font-bold mb-10">

Meet Our Team

</h1>

<div className="grid md:grid-cols-3 gap-8">

{

members.map((member,index)=>(

<div
key={index}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 text-center"
>

<div className="w-24 h-24 rounded-full bg-white mx-auto"></div>

<h2 className="text-white text-2xl font-bold mt-5">

{member.name}

</h2>

<p className="text-gray-300">

{member.role}

</p>

</div>

))

}

</div>

</section>

)

}

export default Team;