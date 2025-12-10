import { IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateCompletedDto {
  @IsNotEmpty({ message: 'completed field is required' })
  @IsBoolean({ message: 'completed must be a boolean value' })
  completed: boolean;
}
