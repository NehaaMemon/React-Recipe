
import { useEffect, useState } from "react";
import { Card } from "./Card";
import { getServices } from "../Services/GetServices";

export const Recipe = () => {

    const [data, setData] = useState([]);



    const RecipeData = async() =>{
        try{
            const res = await getServices();
            console.log(res.data.meals);
            setData(res.data.meals);

        }
        catch(error){
            console.log("Error While Fetching the Data", error);
            console.log(error.message);
            console.log(error.response.status);
            console.log(error.response.data);

        }
    }
    useEffect(() => {
        RecipeData();
    },[])
  return (
    <div className="recipe-page-container">
      <h1 style={{textAlign: 'center', marginBottom: '30px', fontWeight: '900' , color: '#ffffff'}}>OUR RECIPES</h1>
      <div className="recipe-grid">
        {
            data.map((curElem)=>{
                return <Card key={curElem.idMeal} Recipe={curElem}/>

            })
        }
      </div>
    </div>
  )
}
