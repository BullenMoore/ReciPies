import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import DirectoryCard from "../components/DirectoryCard";
import RecipeCard from "../components/RecipeCard";

import { getDirectories, getRecipes } from "../utils/api";
import { normalizePath } from "../utils/paths";
import { getErrorMessage } from "../utils/errors";

import type { RecipeDirectory, RecipeFile } from "../../../shared/DirectoryEntry.ts";


export default function BrowsingPage() {
    const { "*": routePath = "" } = useParams();

    const path = normalizePath(routePath);

    const [directories, setDirectories] = useState<RecipeDirectory[]>([]);
    const [recipes, setRecipes] = useState<RecipeFile[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchContents() {
            setLoading(true);
            setError(null);

            try {
                // Both APIs receive the same path
                const [directoryData, recipeData] = await Promise.all([
                    getDirectories(path),
                    getRecipes(path)
                ]);

                setDirectories(directoryData);
                setRecipes(recipeData);

            } catch (err) {
                setError(getErrorMessage(err));

            } finally {
                setLoading(false);
            }
        }

        fetchContents();
    }, [path]);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <main className="browsing-page">

            <h1>
                {routePath || "Recipes"}
            </h1>

            <div className="card-grid">

                {/* Display directories */}
                {directories.map((directory) => (
                    <DirectoryCard
                        key={directory.path}
                        directory={directory}
                    />
                ))}

                {/* Display recipes */}
                {recipes.map((recipe) => (
                    <RecipeCard
                        key={recipe.path}
                        file={recipe}
                    />
                ))}

            </div>

            {/* Empty directory message */}
            {directories.length === 0 && recipes.length === 0 && (
                <p>This directory is empty.</p>
            )}

        </main>
    );
}
