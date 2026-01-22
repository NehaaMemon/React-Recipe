import { createBrowserRouter, Router, RouterProvider } from "react-router"
import { Recipe } from "./Pages/Recipe"
import { getServices } from "./Services/GetServices"
import {  RecipeDetail } from "./Pages/RecipeDetail"
import RecipeData from "./Pages/GetRecipeDetail"

function App() {
    const route = createBrowserRouter([
        {
            path: "/",
            element: <Recipe />,
            loader : getServices,
            errorElement: <div>404 Not Found</div>,

        },
        {
             path: "/Recipe/RecipeDetail/:idMeal",
                    element: <RecipeDetail/>,
                    loader : RecipeData,
                    errorElement: <div>404 Not Found</div>,
        }

    ])

  return (
    <>
    <RouterProvider router={route}/>
    </>
  )
}

export default App
