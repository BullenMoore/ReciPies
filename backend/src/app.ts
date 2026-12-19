import express, { type Express, type Request, type Response } from 'express';
import { RecipeService } from "./service/RecipeService.ts";
import { RecipeParseError } from "./model/Errors.ts";

const recipeService = new RecipeService();
const app: Express = express();

//TODO: Maybe these errors should be in their own files
export function handleApiError(res: Response, error: unknown) {
  if (error instanceof RecipeParseError) {
    return res.status(400).json({
      name: error.name,
      message: error.message,
      line: error.line,
      description: error.description
    });
  }

  if (error instanceof Error) {
    return res.status(500).json({
      name: error.name,
      message: error.message
    });
  }

  return res.status(500).json({
    name: "UnknownError",
    message: "An unexpected error occurred."
  });
}

app.get('/api/directories', async (req: Request, res: Response) => {

  try {
    const folder = req.query.path as string;
    const result = await recipeService.getDirectories(folder);
    res.json(result);

  } catch (e) {
    handleApiError(res, e);
  }
});

app.get('/api/recipes', async (req: Request, res: Response) => {

  try {
    const folder = req.query.path as string;
    const result = await recipeService.getRecipes(folder);
    res.json(result);

  } catch (e) {
    handleApiError(res, e);
  }
});

app.get('/api/recipe', async (req: Request, res: Response) => {

  try {
    const folder = req.query.path as string;
    const result = await recipeService.getRecipe(folder);
    res.json(result);

  } catch (e) {
    handleApiError(res, e);
  }
});

app.listen(3000);
