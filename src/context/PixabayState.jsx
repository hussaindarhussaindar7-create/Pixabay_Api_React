import React, { useEffect, useState } from "react";
import PixabayContext from "./PixabayContext";


const PixabayState = (props) => {
    const [imageData, setImageData] = useState([])
    const [query, setQuery] = useState('london')
    const api_key="54387465-55316e00766d4118efe8f7f4a"
  useEffect(() => {
    const fetchData = async () => {
      const api = await fetch(
        `https://pixabay.com/api/?key=${api_key}&q=${query}&image_type=photo&pretty=true&per_page=100`,
      );
      const data = await api.json()
      setImageData(data.hits)
      console.log(data.hits)
    };
    fetchData()
  }, [query]);
  const fetchImageByCategory = async (cat) => {
    const api = await fetch(
      `https://pixabay.com/api/?key=${api_key}&category=${cat}&q=london&image_type=photo&pretty=true&per_page=100`
    )
    const data = await api.json()
    setImageData(data.hits)
    console.log(data.hits)
  }

  return (
<PixabayContext.Provider value={{imageData, fetchImageByCategory, setQuery}}>
  {props.children}
</PixabayContext.Provider>
  );
};

export default PixabayState;
