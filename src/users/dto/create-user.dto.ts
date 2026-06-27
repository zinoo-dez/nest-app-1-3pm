import { Type } from "class-transformer";
import { IsEmail, IsNotEmpty, IsString, MinLength, ValidateNested } from "class-validator";
import { CreateProfileDto } from "src/profile/dto/create-profile.dto";

export class CreateUserDto {
    @IsString({ message: "name is string" })
    @IsNotEmpty({ message: "name is required" })
    name: string;

    @IsEmail({}, { message: "email is invalid" })
    @IsNotEmpty({ message: "email is required" })
    email: string;

    @IsString({ message: "password is string" })
    @IsNotEmpty({ message: "password is required" })
    @MinLength(6, { message: "password must be at least 6 characters long" })
    password: string;

    @IsString({ message: "phone is string" })
    phone: string;

    @Type(() => CreateProfileDto)
    @ValidateNested()
    profile: CreateProfileDto

}
