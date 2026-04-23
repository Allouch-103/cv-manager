import { 
  IsString, 
  IsNumber, 
  IsOptional, 
  IsArray, 
  Min, 
  Max,
  IsNotEmpty 
} from 'class-validator';

export class CreateCvDto {
  // @IsString() validates that this must be a string
  // @IsNotEmpty() validates it cannot be empty
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  firstname: string;

  // @IsNumber() validates it must be a number
  // @Min(18) validates minimum value
  // @Max(99) validates maximum value
  @IsNumber()
  @Min(18)
  @Max(99)
  age: number;

  @IsString()
  @IsNotEmpty()
  cin: string;

  @IsString()
  @IsNotEmpty()
  job: string;

  // @IsOptional() means this field is not required
  @IsOptional()
  @IsString()
  path?: string;

  // @IsArray() validates it must be an array
  // @IsOptional() makes it optional
  @IsOptional()
  @IsArray()
  skillIds?: number[];
}