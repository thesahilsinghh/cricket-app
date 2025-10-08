"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { matchesApi, teamsApi, venuesApi, playersApi } from "@/lib/api";
import { socketService } from "@/lib/socket";

interface Match {
  id: string;
  team1Id: string;
  team2Id: string;
  venueId: string;
  totalOvers: number;
  status: string;
  isLive: boolean;
  currentInnings: number;
  team1Score: {
    runs: number;
    wickets: number;
    overs: number;
    balls: number;
  };
  team2Score: {
    runs: number;
    wickets: number;
    overs: number;
    balls: number;
  };
  currentBatsman1?: string;
  currentBatsman2?: string;
  currentBowler?: string;
  striker?: string;
  winner?: string;
  createdAt: string;
  updatedAt: string;
}

interface Player {
  id: string;
  name: string;
  teamId: string;
  role: string;
}

interface Team {
  id: string;
  name: string;
  logo?: string;
}

interface Venue {
  id: string;
  name: string;
}

interface CommentaryEvent {
  innings: number;
  over: number;
  ball: number;
  eventType: string;
  runs: number;
  batsmanId: string;
  bowlerId: string;
  description: string;
  timestamp: Date;
}

interface Commentary {
  matchId: string;
  events: CommentaryEvent[];
}

export default function MatchDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [match, setMatch] = useState<Match | null>(null);
  const [commentary, setCommentary] = useState<CommentaryEvent[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState<any>(null);

  // Match setup state
  const [setupData, setSetupData] = useState({
    currentBatsman1: "",
    currentBatsman2: "",
    currentBowler: "",
    striker: "",
  });

  // Ball recording state
  const [ballData, setBallData] = useState({
    description: "",
  });

  useEffect(() => {
    if (params.id) {
      fetchData(params.id as string);
      setupSocket(params.id as string);
    }

    return () => {
      if (socket) {
        socket.emit("leave_match", { matchId: params.id });
        socketService.disconnect();
      }
    };
  }, [params.id]);

  const fetchData = async (matchId: string) => {
    try {
      const [matchRes, teamsRes, venuesRes, playersRes] = await Promise.all([
        matchesApi.getById(matchId),
        teamsApi.getAll(),
        venuesApi.getAll(),
        playersApi.getAll(),
      ]);

      setMatch(matchRes.data);
      setTeams(teamsRes.data);
      setVenues(venuesRes.data);
      setPlayers(playersRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const setupSocket = (matchId: string) => {
    const socketInstance = socketService.connect();
    setSocket(socketInstance);

    socketInstance.emit("join_match", { matchId });
    socketInstance.emit("get_commentary", { matchId });

    socketInstance.on("commentary_history", (data: Commentary) => {
      if (data && data.events) {
        setCommentary(data.events);
      }
    });

    socketInstance.on("new_commentary", (data: Commentary) => {
      if (data && data.events) {
        setCommentary(data.events);
      }
    });

    socketInstance.on("match_update", (data: Match) => {
      setMatch(data);
    });

    socketInstance.on("joined_match", () => {
      console.log("Joined match room");
    });
  };

  const getTeamName = (teamId: string) => {
    const team = teams.find((t) => t.id === teamId);
    return team ? team.name : "Unknown Team";
  };

  const getVenueName = (venueId: string) => {
    const venue = venues.find((v) => v.id === venueId);
    return venue ? venue.name : "Unknown Venue";
  };

  const getPlayerName = (playerId: string) => {
    const player = players.find((p) => p.id === playerId);
    return player ? player.name : "Unknown Player";
  };

  const getTeamPlayers = (teamId: string) => {
    return players.filter((p) => p.teamId === teamId);
  };

  const getBowlingTeamPlayers = () => {
    if (!match) return [];
    const bowlingTeamId =
      match.currentInnings === 1 ? match.team2Id : match.team1Id;
    return getTeamPlayers(bowlingTeamId);
  };

  const getBattingTeamPlayers = () => {
    if (!match) return [];
    const battingTeamId =
      match.currentInnings === 1 ? match.team1Id : match.team2Id;
    return getTeamPlayers(battingTeamId);
  };

  const handleStartMatch = async () => {
    if (
      !setupData.currentBatsman1 ||
      !setupData.currentBatsman2 ||
      !setupData.currentBowler ||
      !setupData.striker
    ) {
      alert("Please select all players before starting");
      return;
    }

    try {
      const response = await matchesApi.start(match!.id, setupData);
      setMatch(response.data);
    } catch (error) {
      console.error("Error starting match:", error);
      alert("Error starting match");
    }
  };

  const handleResumeInnings = async () => {
    if (
      !setupData.currentBatsman1 ||
      !setupData.currentBatsman2 ||
      !setupData.currentBowler ||
      !setupData.striker
    ) {
      alert("Please select all players before resuming");
      return;
    }

    try {
      const response = await matchesApi.resumeInnings(match!.id, setupData);
      setMatch(response.data);
    } catch (error) {
      console.error("Error resuming innings:", error);
      alert("Error resuming innings");
    }
  };

  const handleRecordBall = async (eventType: string, runs: number = 0) => {
    if (!match?.currentBatsman1 || !match?.currentBowler || !match?.striker) {
      alert("Please ensure all players are selected");
      return;
    }

    try {
      const ballPayload = {
        eventType,
        runs,
        batsmanId: match.striker,
        bowlerId: match.currentBowler,
        description: ballData.description || `${eventType} - ${runs} run(s)`,
      };

      const response = await matchesApi.recordBall(match.id, ballPayload);
      setMatch(response.data);

      // Add to commentary via socket
      if (socket) {
        const currentScore =
          match.currentInnings === 1 ? match.team1Score : match.team2Score;
        socket.emit("add_commentary", {
          matchId: match.id,
          event: {
            innings: match.currentInnings,
            over: currentScore.overs,
            ball: currentScore.balls + 1,
            ...ballPayload,
          },
        });
      }

      setBallData({ description: "" });
    } catch (error) {
      console.error("Error recording ball:", error);
      alert("Error recording ball");
    }
  };

  const handleSwitchStriker = async () => {
    if (!match) return;

    const newStriker =
      match.striker === match.currentBatsman1
        ? match.currentBatsman2
        : match.currentBatsman1;

    try {
      const response = await matchesApi.updatePlayers(match.id, {
        striker: newStriker,
      });
      setMatch(response.data);
    } catch (error) {
      console.error("Error switching striker:", error);
      alert("Error switching striker");
    }
  };

  const handleChangeBowler = async (bowlerId: string) => {
    try {
      const response = await matchesApi.updatePlayers(match!.id, {
        currentBowler: bowlerId,
      });
      setMatch(response.data);
    } catch (error) {
      console.error("Error changing bowler:", error);
      alert("Error changing bowler");
    }
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this match?")) {
      try {
        await matchesApi.delete(match!.id);
        router.push("/matches");
      } catch (error) {
        console.error("Error deleting match:", error);
        alert("Error deleting match");
      }
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!match) {
    return <div className="container">Match not found</div>;
  }

  const currentScore =
    match.currentInnings === 1 ? match.team1Score : match.team2Score;
  const battingTeam =
    match.currentInnings === 1
      ? getTeamName(match.team1Id)
      : getTeamName(match.team2Id);
  const bowlingTeam =
    match.currentInnings === 1
      ? getTeamName(match.team2Id)
      : getTeamName(match.team1Id);

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
        }}
      >
        <h1>
          {getTeamName(match.team1Id)} vs {getTeamName(match.team2Id)}
        </h1>
        <div>
          <Link href="/matches" className="btn">
            Back to Matches
          </Link>
          {match.status === "scheduled" && (
            <button onClick={handleDelete} className="btn btn-danger">
              Delete Match
            </button>
          )}
        </div>
      </div>

      {/* Match Info */}
      <div className="card" style={{ marginBottom: "1rem" }}>
        <p>
          <strong>Venue:</strong> {getVenueName(match.venueId)}
        </p>
        <p>
          <strong>Overs:</strong> {match.totalOvers}
        </p>
        <p>
          <strong>Status:</strong>{" "}
          <span className={`match-status ${match.status}`}>
            {match.status.toUpperCase()}
          </span>
        </p>
        <p>
          <strong>Match ID:</strong> {match.id}
        </p>
      </div>

      {/* Scoreboard */}
      {match.status !== "scheduled" && (
        <div
          className="card"
          style={{ marginBottom: "1rem", backgroundColor: "#f8f9fa" }}
        >
          <h2>Scoreboard</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
            }}
          >
            <div>
              <h3>{getTeamName(match.team1Id)}</h3>
              <p
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  margin: "0.5rem 0",
                }}
              >
                {match.team1Score.runs}/{match.team1Score.wickets}
              </p>
              <p>
                Overs: {match.team1Score.overs}.{match.team1Score.balls}
              </p>
            </div>
            <div>
              <h3>{getTeamName(match.team2Id)}</h3>
              <p
                style={{
                  fontSize: "2rem",
                  fontWeight: "bold",
                  margin: "0.5rem 0",
                }}
              >
                {match.team2Score.runs}/{match.team2Score.wickets}
              </p>
              <p>
                Overs: {match.team2Score.overs}.{match.team2Score.balls}
              </p>
            </div>
          </div>
          {match.status === "live" && (
            <div
              style={{
                marginTop: "1rem",
                padding: "1rem",
                backgroundColor: "#fff",
                borderRadius: "4px",
              }}
            >
              <p>
                <strong>Current Innings:</strong> {match.currentInnings} -{" "}
                {battingTeam} batting
              </p>
              <p>
                <strong>Current Score:</strong> {currentScore.runs}/
                {currentScore.wickets} ({currentScore.overs}.
                {currentScore.balls} overs)
              </p>
            </div>
          )}
          {match.status === "completed" && match.winner && (
            <div
              style={{
                marginTop: "1rem",
                padding: "1rem",
                backgroundColor: "#28a745",
                color: "white",
                borderRadius: "4px",
                textAlign: "center",
              }}
            >
              <h3>🏆 {getTeamName(match.winner)} Won!</h3>
            </div>
          )}
        </div>
      )}

      {/* Match Setup */}
      {match.status === "scheduled" && (
        <div className="card" style={{ marginBottom: "1rem" }}>
          <h2>Start Match - Select Players</h2>
          <p>
            <strong>Batting Team:</strong> {getTeamName(match.team1Id)}
          </p>
          <p>
            <strong>Bowling Team:</strong> {getTeamName(match.team2Id)}
          </p>

          <div className="form-group">
            <label>Batsman 1 *</label>
            <select
              value={setupData.currentBatsman1}
              onChange={(e) =>
                setSetupData({ ...setupData, currentBatsman1: e.target.value })
              }
            >
              <option value="">Select Batsman 1</option>
              {getTeamPlayers(match.team1Id).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Batsman 2 *</label>
            <select
              value={setupData.currentBatsman2}
              onChange={(e) =>
                setSetupData({ ...setupData, currentBatsman2: e.target.value })
              }
            >
              <option value="">Select Batsman 2</option>
              {getTeamPlayers(match.team1Id).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Striker *</label>
            <select
              value={setupData.striker}
              onChange={(e) =>
                setSetupData({ ...setupData, striker: e.target.value })
              }
            >
              <option value="">Select Striker</option>
              {setupData.currentBatsman1 && (
                <option value={setupData.currentBatsman1}>
                  {getPlayerName(setupData.currentBatsman1)}
                </option>
              )}
              {setupData.currentBatsman2 && (
                <option value={setupData.currentBatsman2}>
                  {getPlayerName(setupData.currentBatsman2)}
                </option>
              )}
            </select>
          </div>

          <div className="form-group">
            <label>Bowler *</label>
            <select
              value={setupData.currentBowler}
              onChange={(e) =>
                setSetupData({ ...setupData, currentBowler: e.target.value })
              }
            >
              <option value="">Select Bowler</option>
              {getTeamPlayers(match.team2Id).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleStartMatch} className="btn btn-success">
            Start Match
          </button>
        </div>
      )}

      {/* Innings Break - Setup for second innings */}
      {match.status === "innings-break" && (
        <div
          className="card"
          style={{ marginBottom: "1rem", backgroundColor: "#fff3cd" }}
        >
          <h2>Innings Break - Setup Second Innings</h2>
          <p>
            <strong>Batting Team:</strong> {getTeamName(match.team2Id)}
          </p>
          <p>
            <strong>Bowling Team:</strong> {getTeamName(match.team1Id)}
          </p>
          <p>
            <strong>Target:</strong> {match.team1Score.runs + 1} runs
          </p>

          <div className="form-group">
            <label>Batsman 1 *</label>
            <select
              value={setupData.currentBatsman1}
              onChange={(e) =>
                setSetupData({ ...setupData, currentBatsman1: e.target.value })
              }
            >
              <option value="">Select Batsman 1</option>
              {getTeamPlayers(match.team2Id).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Batsman 2 *</label>
            <select
              value={setupData.currentBatsman2}
              onChange={(e) =>
                setSetupData({ ...setupData, currentBatsman2: e.target.value })
              }
            >
              <option value="">Select Batsman 2</option>
              {getTeamPlayers(match.team2Id).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Striker *</label>
            <select
              value={setupData.striker}
              onChange={(e) =>
                setSetupData({ ...setupData, striker: e.target.value })
              }
            >
              <option value="">Select Striker</option>
              {setupData.currentBatsman1 && (
                <option value={setupData.currentBatsman1}>
                  {getPlayerName(setupData.currentBatsman1)}
                </option>
              )}
              {setupData.currentBatsman2 && (
                <option value={setupData.currentBatsman2}>
                  {getPlayerName(setupData.currentBatsman2)}
                </option>
              )}
            </select>
          </div>

          <div className="form-group">
            <label>Bowler *</label>
            <select
              value={setupData.currentBowler}
              onChange={(e) =>
                setSetupData({ ...setupData, currentBowler: e.target.value })
              }
            >
              <option value="">Select Bowler</option>
              {getTeamPlayers(match.team1Id).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleResumeInnings} className="btn btn-success">
            Resume Match
          </button>
        </div>
      )}

      {/* Live Controls */}
      {match.status === "live" && (
        <div>
          {/* Current Players */}
          <div className="card" style={{ marginBottom: "1rem" }}>
            <h3>Current Players</h3>
            <p>
              <strong>Striker:</strong> {getPlayerName(match.striker!)}
              {match.striker === match.currentBatsman1
                ? " (Batsman 1)"
                : " (Batsman 2)"}
            </p>
            <p>
              <strong>Non-Striker:</strong>{" "}
              {getPlayerName(
                match.striker === match.currentBatsman1
                  ? match.currentBatsman2!
                  : match.currentBatsman1!
              )}
            </p>
            <p>
              <strong>Bowler:</strong> {getPlayerName(match.currentBowler!)}
            </p>

            <button
              onClick={handleSwitchStriker}
              className="btn"
              style={{ marginRight: "0.5rem" }}
            >
              Switch Striker
            </button>

            <div className="form-group" style={{ marginTop: "1rem" }}>
              <label>Change Bowler</label>
              <select
                value={match.currentBowler}
                onChange={(e) => handleChangeBowler(e.target.value)}
              >
                {getBowlingTeamPlayers().map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Over Control */}
          <div className="card" style={{ marginBottom: "1rem" }}>
            <h3>Ball Outcome</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "0.5rem",
                marginBottom: "1rem",
              }}
            >
              <button onClick={() => handleRecordBall("0", 0)} className="btn">
                0
              </button>
              <button onClick={() => handleRecordBall("1", 1)} className="btn">
                1
              </button>
              <button onClick={() => handleRecordBall("2", 2)} className="btn">
                2
              </button>
              <button onClick={() => handleRecordBall("3", 3)} className="btn">
                3
              </button>
              <button
                onClick={() => handleRecordBall("4", 4)}
                className="btn btn-success"
              >
                4
              </button>
              <button
                onClick={() => handleRecordBall("6", 6)}
                className="btn btn-success"
              >
                6
              </button>
              <button
                onClick={() => handleRecordBall("W", 0)}
                className="btn btn-danger"
              >
                W
              </button>
              <button
                onClick={() => handleRecordBall("NB", 1)}
                className="btn"
                style={{ backgroundColor: "#ffc107" }}
              >
                NB
              </button>
              <button
                onClick={() => handleRecordBall("WD", 1)}
                className="btn"
                style={{ backgroundColor: "#ffc107" }}
              >
                WD
              </button>
            </div>

            <div className="form-group">
              <label>Commentary (Optional)</label>
              <textarea
                value={ballData.description}
                onChange={(e) => setBallData({ description: e.target.value })}
                placeholder="Add ball commentary..."
                rows={2}
                style={{ width: "100%", padding: "0.5rem" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Commentary Feed */}
      {match.status !== "scheduled" && (
        <div className="card">
          <h2>Commentary</h2>
          <div
            style={{
              maxHeight: "400px",
              overflowY: "auto",
              border: "1px solid #ddd",
              padding: "1rem",
            }}
          >
            {commentary.length === 0 ? (
              <p>No commentary yet.</p>
            ) : (
              [...commentary].reverse().map((event, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "0.75rem",
                    marginBottom: "0.5rem",
                    backgroundColor:
                      event.eventType === "W"
                        ? "#ffebee"
                        : event.eventType === "4" || event.eventType === "6"
                        ? "#e8f5e9"
                        : "#f5f5f5",
                    borderRadius: "4px",
                    borderLeft:
                      "4px solid " +
                      (event.eventType === "W"
                        ? "#f44336"
                        : event.eventType === "4" || event.eventType === "6"
                        ? "#4caf50"
                        : "#9e9e9e"),
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "0.25rem",
                    }}
                  >
                    <strong>
                      Innings {event.innings}, Over {event.over}.{event.ball}
                    </strong>
                    <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
                      {event.eventType}
                    </span>
                  </div>
                  <p style={{ margin: "0.25rem 0", fontSize: "0.9rem" }}>
                    {getPlayerName(event.batsmanId)} •{" "}
                    {getPlayerName(event.bowlerId)}
                  </p>
                  {event.description && (
                    <p style={{ margin: "0.25rem 0" }}>{event.description}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
