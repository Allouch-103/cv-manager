import { PartialType } from '@nestjs/mapped-types';
import { CreateCvDto } from './create-cv.dto';

// PartialType makes all fields from CreateCvDto optional
// Perfect for PATCH requests where you only send changed fields
export class UpdateCvDto extends PartialType(CreateCvDto) {}