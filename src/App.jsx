import React from "react";
import Random from "./components/Random";
import Tag from "./components/Tag";   

export default function App() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-950 flex flex-col items-center px-4 py-8 overflow-x-hidden text-white selection:bg-emerald-500 selection:text-slate-900">
      {/* Sleek, Sticky/Floating Top Navbar Header */}
      <header className="w-full max-w-6xl bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl py-4 px-6 md:px-12 text-center shadow-xl mb-12 flex items-center justify-center">
        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500 drop-shadow-md">
          Random Gifs Hub
        </h1>
      </header>

      {/* Main Responsive Grid Container */}
      <main className="w-full max-w-6xl flex flex-col md:flex-row gap-8 justify-center items-start lg:px-6">
        <div className="w-full flex justify-center">
          <Random />
        </div>
        <div className="w-full flex justify-center">
          <Tag />
        </div>
      </main>

    </div>
  );
}