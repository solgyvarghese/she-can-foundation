function Programs(){

const data=[

{
title:"Education Support",
desc:"Providing scholarships and learning opportunities."
},

{
title:"Leadership Training",
desc:"Helping women develop confidence and leadership."
},

{
title:"Community Outreach",
desc:"Creating awareness and supporting communities."
}

]

return(

<section className="mt-24">

<h1 className="text-4xl text-white font-bold text-center mb-10">

Our Programs

</h1>

<div className="grid md:grid-cols-3 gap-8">

{

data.map((item,index)=>(

<div
key={index}
className="bg-white/10 backdrop-blur-xl rounded-3xl p-8"
>

<h2 className="text-white text-2xl font-bold">

{item.title}

</h2>

<p className="text-gray-200 mt-4">

{item.desc}

</p>

</div>

))

}

</div>

</section>

)

}

export default Programs