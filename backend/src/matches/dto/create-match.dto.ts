import { IsString, IsOptional, IsNotEmpty, IsNumber } from "class-validator";

export class CreateMatchDto {
  @IsString()
  @IsNotEmpty()
  team1Id: string;

  @IsString()
  @IsNotEmpty()
  team2Id: string;

  @IsString()
  @IsNotEmpty()
  venueId: string;

  @IsNumber()
  @IsOptional()
  totalOvers?: number;
}

export class UpdateMatchDto {
  @IsString()
  @IsOptional()
  team1Id?: string;

  @IsString()
  @IsOptional()
  team2Id?: string;

  @IsString()
  @IsOptional()
  venueId?: string;

  @IsNumber()
  @IsOptional()
  totalOvers?: number;

  @IsString()
  @IsOptional()
  status?: string;

  @IsNumber()
  @IsOptional()
  currentInnings?: number;
}

export class RecordBallDto {
  @IsString()
  @IsNotEmpty()
  eventType: string;

  @IsNumber()
  @IsNotEmpty()
  runs: number;

  @IsString()
  @IsNotEmpty()
  batsmanId: string;

  @IsString()
  @IsNotEmpty()
  bowlerId: string;

  @IsString()
  @IsOptional()
  description?: string;
}
