import type { RecipeParseError } from "../../../shared/ApiError";

export function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }

    if (typeof error !== "object" || error === null || !("name" in error)) {
        return "An unexpected error occurred.";
    }

    if (error.name === "RecipeParseError") {
        const parseError = error as RecipeParseError;

        return `Recipe parsing failed on line ${parseError.line}: ${parseError.message} ${parseError.description}`;
    }

    return "An unexpected error occurred.";
}
