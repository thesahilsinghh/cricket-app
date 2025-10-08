import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { CommentaryService } from "./commentary.service";
import { AddCommentaryEventDto } from "./dto/create-commentary.dto";

@WebSocketGateway({
  cors: {
    origin: "http://localhost:3000",
    credentials: true,
  },
})
export class CommentaryGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly commentaryService: CommentaryService) {}

  @SubscribeMessage("join_match")
  handleJoinMatch(
    @MessageBody() data: { matchId: string },
    @ConnectedSocket() client: Socket
  ) {
    client.join(`match_${data.matchId}`);
    client.emit("joined_match", { matchId: data.matchId });
  }

  @SubscribeMessage("leave_match")
  handleLeaveMatch(
    @MessageBody() data: { matchId: string },
    @ConnectedSocket() client: Socket
  ) {
    client.leave(`match_${data.matchId}`);
    client.emit("left_match", { matchId: data.matchId });
  }

  @SubscribeMessage("add_commentary")
  async handleAddCommentary(
    @MessageBody() data: { matchId: string; event: AddCommentaryEventDto },
    @ConnectedSocket() client: Socket
  ) {
    try {
      const commentary = await this.commentaryService.createOrUpdate(
        data.matchId,
        data.event
      );

      // Broadcast to all clients in the match room
      this.server
        .to(`match_${data.matchId}`)
        .emit("new_commentary", commentary);

      client.emit("commentary_added", commentary);
    } catch (error) {
      client.emit("commentary_error", { error: error.message });
    }
  }

  @SubscribeMessage("get_commentary")
  async handleGetCommentary(
    @MessageBody() data: { matchId: string },
    @ConnectedSocket() client: Socket
  ) {
    try {
      const commentary = await this.commentaryService.findByMatch(data.matchId);
      client.emit("commentary_history", commentary);
    } catch (error) {
      client.emit("commentary_error", { error: error.message });
    }
  }

  broadcastMatchUpdate(matchId: string, data: any) {
    this.server.to(`match_${matchId}`).emit("match_update", data);
  }
}
