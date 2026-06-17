import useGif from "../hooks/useGif";
import Spinner from "./Spinner"; // Fixed casing from lowercase spinner
import { useState ,useEffect} from "react";
import axios from "axios";

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;


const Tag = () => {

  const [tag, setTag] = useState('car'); 
  const {gif,loading,fetchData} = useGif(tag);

  
  return (
    <div className="w-11/12 max-w-[500px] bg-slate-900/80 backdrop-blur-md text-white mx-auto rounded-2xl border border-slate-700 shadow-2xl flex flex-col items-center gap-y-5 p-6 mt-16 transition-all duration-300 hover:shadow-cyan-500/10">
      <h1 className="text-2xl md:text-3xl uppercase tracking-wider font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 text-center">
        Search {tag} Gif
      </h1>
      
      <div className="w-full h-[250px] flex items-center justify-center bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 relative">
        {loading ? (
          <Spinner />
        ) : (
          gif && <img src={gif} alt="Tagged Giphy" className="w-full h-full object-contain" />
        )}
      </div>

      <input 
        type="text"
        className="w-full text-base bg-slate-800 border border-slate-700 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-white py-2.5 px-4 rounded-xl outline-none transition-all duration-200 text-center placeholder-slate-400"
        placeholder="Search for a category..."
        value={tag}
        onChange={(e) => setTag(e.target.value)}
      />

      <button
        onClick={() => fetchData(tag)}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-lg font-bold py-3 px-6 rounded-xl transition-all duration-200 transform active:scale-[0.98] shadow-lg shadow-cyan-500/20 uppercase tracking-wide"
      >
        Generate
      </button>
    </div>
  );
};

export default Tag;