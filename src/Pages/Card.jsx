import { Link } from "react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";


export const Card = ({ Recipe }) => {
  const { strMeal, strMealThumb, strCategory, idMeal } = Recipe;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -10, 
        boxShadow: "0px 20px 30px rgba(0,0,0,0.15)" // Framer motion shadow
      }}
      transition={{ duration: 0.3 }}
      className="recipe-card"
    >
      <div className="card-img-container">
        <img src={strMealThumb} alt={strMeal} />
        <span className="category-tag">{strCategory}</span>
      </div>

      <div className="card-content">
        <h2 className="card-title ">{strMeal}</h2>
        <Link to={`/Recipe/RecipeDetail/${idMeal}`} className="view-btn">
          View Recipe <ArrowRight size={18} style={{ marginLeft: "8px" }} />
        </Link>
      </div>
    </motion.div>
  );
};


 