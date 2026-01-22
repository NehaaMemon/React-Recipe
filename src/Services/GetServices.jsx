import axios from "axios";

const api = axios.create({
  baseURL: "https://www.themealdb.com/",


});

export const getServices =  () => {

  return  api.get("api/json/v1/1/search.php?f=a");


};
