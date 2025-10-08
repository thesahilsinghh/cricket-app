import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { MatchesService } from "./matches.service";
import {
  CreateMatchDto,
  UpdateMatchDto,
  RecordBallDto,
} from "./dto/create-match.dto";

@Controller("matches")
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Post()
  create(@Body() createMatchDto: CreateMatchDto) {
    return this.matchesService.create(createMatchDto);
  }

  @Get()
  findAll() {
    return this.matchesService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.matchesService.findOne(id);
  }

  @Post(":id/start")
  startMatch(
    @Param("id") id: string,
    @Body()
    data: {
      currentBatsman1: string;
      currentBatsman2: string;
      currentBowler: string;
      striker: string;
    }
  ) {
    return this.matchesService.startMatch(id, data);
  }

  @Post(":id/ball")
  recordBall(@Param("id") id: string, @Body() ballData: RecordBallDto) {
    return this.matchesService.recordBall(id, ballData);
  }

  @Patch(":id/players")
  updatePlayers(
    @Param("id") id: string,
    @Body()
    data: {
      currentBatsman1?: string;
      currentBatsman2?: string;
      currentBowler?: string;
      striker?: string;
    }
  ) {
    return this.matchesService.updatePlayers(id, data);
  }

  @Post(":id/resume")
  resumeInnings(
    @Param("id") id: string,
    @Body()
    data: {
      currentBatsman1: string;
      currentBatsman2: string;
      currentBowler: string;
      striker: string;
    }
  ) {
    return this.matchesService.resumeInnings(id, data);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateMatchDto: UpdateMatchDto) {
    return this.matchesService.update(id, updateMatchDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.matchesService.remove(id);
  }
}
