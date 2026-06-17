// import useGif from "../hooks/useGif";
import Spinner from "./Spinner"
import { useState ,useEffect} from "react";
import axios from "axios";
import useGif from "../hooks/useGif.js";

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;

const Random = () => {
 
  const {gif,loading,fetchData} = useGif();


  return (
    <div className="w-11/12 max-w-[500px] bg-slate-900/80 backdrop-blur-md text-white mx-auto rounded-2xl border border-slate-700 shadow-2xl flex flex-col items-center gap-y-6 p-6 mt-16 transition-all duration-300 hover:shadow-green-500/10">
      <h1 className="text-2xl md:text-3xl uppercase tracking-wider font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 text-center">
        A Random Gif
      </h1>
      
      {/* Container with forced aspect ratio or fixed space so UI doesn't jump drastically */}
      <div className="w-full h-[250px] flex items-center justify-center bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 relative">
        {loading ? (
          <Spinner />
        ) : (
          gif && <img src={gif} alt="Random Giphy" className="w-full h-full object-contain" />
        )}
      </div>

      <button
        onClick={() => fetchData()}
        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-slate-950 text-lg font-bold py-3 px-6 rounded-xl transition-all duration-200 transform active:scale-[0.98] shadow-lg shadow-green-500/20 uppercase tracking-wide"
      >
        Generate
      </button>
    </div>
  );
};

export default Random;