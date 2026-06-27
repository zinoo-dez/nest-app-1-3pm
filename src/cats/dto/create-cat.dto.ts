import { IsInt, IsNotEmpty, IsOptional, IsString, Max, MaxLength, Min, MinLength } from "class-validator";

export class CreateCatDto {

    @IsInt({ message: "id must be integer" })
    @IsOptional({ message: "id is optional" })
    id?: number;

    @IsString({ message: "name must be string" })
    @IsNotEmpty({ message: "name is required" })
    @MinLength(3, { message: "name must be at least 3 characters long" })
    @MaxLength(30, { message: "name cannot be more than 30 characters long" })
    name: string;

    @IsInt({ message: "age must be integer" })
    @IsNotEmpty({ message: "age is required" })
    @Min(18, { message: "age cannot be less than 18" })
    @Max(80, { message: "age cannot be more than 80" })
    age: number;

    @IsString({ message: "breed must be string" })
    @IsNotEmpty({ message: "breed is required" })
    breed: string;
}