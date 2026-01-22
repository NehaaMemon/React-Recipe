import axios from "axios";

export const RecipeData = async ({params}) => {
try{
    const api = axios.create({
    baseURL: `https://www.themealdb.com/`,
})

     const id =  params.idMeal;
    console.log("ID:", id);
    const res = await api.get(`/api/json/v1/1/lookup.php?i=${id}`);
    console.log(res.data.meals[0]);
    return res;
}
catch(error){
    console.log("Error While Fetching the Data", error);
    console.log(error.message);
    console.log(error.response.status);
    console.log(error.response.data);

}


}
export default RecipeData;
