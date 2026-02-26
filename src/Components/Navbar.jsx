import React from "react";
import PixabayContext from "../context/PixabayContext";
import { useContext } from "react";
const Navbar = () => {
  const { fetchImageByCategory, setQuery } = useContext(PixabayContext);
  return (
    <>
  
    <div className="container text-center my-3">
      <button
        onClick={() => fetchImageByCategory("nature")}
        type="button"
        class="btn btn-outline-primary mx-3"
      >
        Nature
      </button>
      <button
        onClick={() => fetchImageByCategory("science")}
        type="button"
        class="btn btn-outline-secondary mx-3"
      >
        Science
      </button>
      <button
        onClick={() => fetchImageByCategory("computer")}
        type="button"
        class="btn btn-outline-success mx-3"
      >
        Computer
      </button>
      <button
        onClick={() => fetchImageByCategory("buildings")}
        type="button"
        class="btn btn-outline-danger mx-3"
      >
       Buildings
      </button>
      <button
        onClick={() => fetchImageByCategory("sports")}
        type="button"
        class="btn btn-outline-warning mx-3"
      >
        Sports
      </button>
      <button
        onClick={() => fetchImageByCategory("transportation")}
        type="button"
        class="btn btn-outline-info mx-3"
      >
       Transportation
      </button>
      <button
        onClick={() => fetchImageByCategory("travel")}
        type="button"
        class="btn btn-outline-light mx-3"
      >
        Travel
      </button>
      <button
        onClick={() => fetchImageByCategory("food")}
        type="button"
        class="btn btn-outline-primary mx-3"
      >
        Food
      </button>
    </div>
     <div className="container my-3" style={{width:"700px"}}>
    <input type="text" onChange={(e)=>setQuery(e.target.value)} className="form-control bg-dark text-align text-white" id="exampleInputEmail1" aria-describedby="emailHelp"></input>
   </div>
     </>
  );
};

export default Navbar;
