import React, { useMemo, useState, useEffect } from 'react';

export default function App(){
 const starter=[
  {id:1,title:'E-Commerce Website',category:'Web',image:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',description:'Modern online store with payments.'},
  {id:2,title:'Travel Booking App',category:'Mobile',image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop',description:'Book flights and hotels easily.'},
  {id:3,title:'Restaurant Branding',category:'Branding',image:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',description:'Identity package for restaurant.'}
 ];
 const [projects,setProjects]=useState(()=>JSON.parse(localStorage.getItem('projects')||'null')||starter);
 const [search,setSearch]=useState('');
 const [form,setForm]=useState({title:'',category:'Web',image:'',description:''});
 useEffect(()=>localStorage.setItem('projects',JSON.stringify(projects)),[projects]);
 const filtered=useMemo(()=>projects.filter(p=>p.title.toLowerCase().includes(search.toLowerCase())||p.category.toLowerCase().includes(search.toLowerCase())),[projects,search]);
 const submit=e=>{e.preventDefault(); if(!form.title||!form.description)return; setProjects([{...form,id:Date.now(),image:form.image||'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop'},...projects]); setForm({title:'',category:'Web',image:'',description:''});};
 const remove=id=>setProjects(projects.filter(p=>p.id!==id));
 return <div className='min-h-screen bg-slate-950 text-white'>
  <header className='p-6 border-b border-slate-800 sticky top-0 bg-slate-950/90 backdrop-blur z-10'>
   <div className='max-w-6xl mx-auto flex justify-between items-center'>
    <h1 className='text-2xl font-bold'>My Portfolio Platform</h1>
    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder='Search projects...' className='px-4 py-2 rounded-xl bg-slate-800 outline-none w-64'/>
   </div>
  </header>
  <section className='max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8 items-center'>
   <div>
    <h2 className='text-5xl font-bold leading-tight'>Showcase Your Creative Work</h2>
    <p className='text-slate-300 mt-4'>A responsive single page application built with React.</p>
   </div>
   <form onSubmit={submit} className='bg-slate-900 p-6 rounded-2xl space-y-3 shadow-xl'>
    <h3 className='text-xl font-semibold'>Add New Project</h3>
    <input className='w-full p-3 rounded-xl bg-slate-800' placeholder='Project Title' value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
    <select className='w-full p-3 rounded-xl bg-slate-800' value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
      <option>Web</option><option>Mobile</option><option>Branding</option>
    </select>
    <input className='w-full p-3 rounded-xl bg-slate-800' placeholder='Image URL' value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/>
    <textarea className='w-full p-3 rounded-xl bg-slate-800' placeholder='Description' value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
    <button className='w-full bg-indigo-600 hover:bg-indigo-500 transition p-3 rounded-xl font-semibold'>Add Project</button>
   </form>
  </section>
  <main className='max-w-6xl mx-auto px-6 pb-16'>
   <h3 className='text-2xl font-bold mb-6'>Projects ({filtered.length})</h3>
   <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6'>
    {filtered.map(p=><div key={p.id} className='bg-slate-900 rounded-2xl overflow-hidden shadow-lg'>
      <img src={p.image} alt={p.title} className='h-48 w-full object-cover'/>
      <div className='p-5'>
       <span className='text-xs bg-slate-800 px-2 py-1 rounded-full'>{p.category}</span>
       <h4 className='text-xl font-semibold mt-3'>{p.title}</h4>
       <p className='text-slate-300 mt-2 text-sm'>{p.description}</p>
       <button onClick={()=>remove(p.id)} className='mt-4 text-sm px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500'>Delete</button>
      </div>
    </div>)}
   </div>
  </main>
  <footer className='text-center py-8 border-t border-slate-800 text-slate-400'>Built with React SPA</footer>
 </div>
}
