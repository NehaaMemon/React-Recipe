import { useLoaderData } from "react-router";
import { motion } from "framer-motion";
import { PlayCircle, CheckCircle } from "lucide-react";


export const RecipeDetail = () => {
  const response = useLoaderData();
  
  // Data checking safety
  const meal = response?.data?.meals?.[0] || response?.meals?.[0];

  if (!meal) {
    return <div style={{ padding: "100px", textAlign: "center" }}>Loading Recipe...</div>;
  }

  const { strMeal, strInstructions, strYoutube, strMealThumb, strArea, strCategory } = meal;

  // Ingredients logic
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({ name: ingredient, measure: measure });
    }
  }

  return (
    <div className="detail-container">
      {/* Hero Header */}
      <div className="hero-section">
        <img src={strMealThumb} alt={strMeal} className="hero-img" />
        <div className="hero-overlay">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="category-tag" style={{ position: "static", display: "inline-block" }}>
              {strArea} • {strCategory}
            </span>
            <h1 className="hero-title">{strMeal}</h1>
          </motion.div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="detail-content-grid">
        
        {/* Sidebar: Ingredients */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }}
          className="info-card"
        >
          <h3 className="section-heading">Ingredients</h3>
          <div className="ingredients-list">
            {ingredients.map((item, index) => (
              <div key={index} className="ingredient-item">
                <span className="ingredient-name">
                   <CheckCircle size={14} color="#e63946" style={{marginRight: '8px'}} />
                   {item.name}
                </span>
                <span className="ingredient-measure">{item.measure}</span>
              </div>
            ))}
          </div>
          
          {strYoutube && (
            <a href={strYoutube} target="_blank" rel="noreferrer" className="yt-link">
              <PlayCircle size={20} style={{marginRight: '8px'}} /> Watch on YouTube
            </a>
          )}
        </motion.div>

        {/* Main: Instructions */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} 
          animate={{ opacity: 1, x: 0 }}
          className="info-card"
        >
          <h3 className="section-heading">How to cook</h3>
          <p className="instructions-text">{strInstructions}</p>
        </motion.div>

      </div>
    </div>
  );
};