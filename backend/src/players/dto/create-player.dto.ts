import { IsString, IsOptional, IsNotEmpty, IsIn } from "class-validator";

export class CreatePlayerDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  teamId: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(["batsman", "bowler", "allrounder", "wicketkeeper"])
  role: string;
}

export class UpdatePlayerDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  teamId?: string;

  @IsString()
  @IsOptional()
  @IsIn(["batsman", "bowler", "allrounder", "wicketkeeper"])
  role?: string;
}
