import type { RecipeParseError as RecipeParseErrorType } from "../../../shared/ApiError";

export class RecipeParseError extends Error implements RecipeParseErrorType {
    public readonly name: "RecipeParseError" = "RecipeParseError";
    public readonly line: number;
    public readonly description: string;

    constructor(
        message: string,
        description: string,
        line: number
    ) {
        super(message);

        this.description = description;
        this.line = line;
    }
}
