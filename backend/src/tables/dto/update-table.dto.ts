import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateTableDto {
  @IsOptional()
  @IsBoolean()
  isOccupied?: boolean;
}