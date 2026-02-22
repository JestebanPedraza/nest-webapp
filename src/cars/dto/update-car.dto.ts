import { IsNumber, IsOptional, IsString, IsUUID } from "class-validator";


export class UpdateCarDto {
    @IsString()
    @IsUUID('7')
    @IsOptional()
    readonly id: string;
    
    @IsString()
    @IsOptional()
    readonly brand: string; 
    
    @IsString()
    @IsOptional()
    readonly model: string;
    
    @IsNumber()
    @IsOptional()
    readonly year: number;
}