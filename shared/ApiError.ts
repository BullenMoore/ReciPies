export interface ApiError {
    name: string;
    message: string;
}

export interface RecipeParseError extends ApiError {
    name: "RecipeParseError";
    line: number;
    description: string;
}
