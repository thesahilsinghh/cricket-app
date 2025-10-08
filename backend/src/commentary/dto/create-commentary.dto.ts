import { IsString, IsOptional, IsNotEmpty, IsNumber } from "class-validator";

export class AddCommentaryEventDto {
  @IsNumber()
  @IsNotEmpty()
  innings: number;

  @IsNumber()
  @IsNotEmpty()
  over: number;

  @IsNumber()
  @IsNotEmpty()
  ball: number;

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
