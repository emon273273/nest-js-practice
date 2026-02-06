import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator"
export class RegisterDto{

@IsNotEmpty()
@IsString()
name:string


@IsEmail()
@IsString()
email:string;

@IsNotEmpty()
@IsStrongPassword({
    minLength:2,
    minLowercase:1,
    minUppercase:1,
    minNumbers:1,
    minSymbols:1
})
password:string;    
}