import { useNavigate } from "react-router-dom";
import { encodePath } from "../utils/paths";

import type { RecipeFile } from "../../../shared/DirectoryEntry.ts";

function RecipeCard({ file }: { file: RecipeFile }) {
    const navigate = useNavigate();
    const recipe = file.recipe;

    function handleClick() {
        navigate(`/recipe/${encodePath(file.path)}`);
    }

    return (
        <div className="recipe-card" onClick={handleClick}>
            <h3>{recipe.title}</h3>
            <p>{recipe.description}</p>
            <p>Servings: {recipe.servings}</p>
            <p>Prep time: {recipe.time.prep}</p>
            <p>Cook time: {recipe.time.cook}</p>
        </div>
    );
}

export default RecipeCard;
