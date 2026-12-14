import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateTableDto {
  @IsInt()
  @Min(1)
  tableNumber: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  floor?: number;

  @IsString()
  @IsNotEmpty()
  zoneName: string;

  @IsString()
  @IsNotEmpty()
  qrToken: string;

  @IsOptional()
  @IsBoolean()
  isOccupied?: boolean;
}
