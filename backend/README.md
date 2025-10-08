# Cricket Scoreboard Backend

A real-time cricket scoreboard backend built with NestJS, TypeScript, MongoDB, Redis, and Socket.IO.

## Features

- CRUD operations for teams, players, venues, series, and matches
- Auto-incrementing 4-digit unique IDs
- Real-time commentary updates via Socket.IO
- Match start functionality
- Ball-by-ball commentary system

1. Set up environment variables:

- MONGODB_URI=mongodb://localhost:27017/cricket-scoreboard
- PORT=3001

2. Start the development server:

- npm run start:dev

## API Endpoints

### Teams

- `GET /teams` - Get all teams
- `POST /teams` - Create a new team
- `GET /teams/:id` - Get team by ID
- `PATCH /teams/:id` - Update team
- `DELETE /teams/:id` - Delete team

### Players

- `GET /players` - Get all players
- `POST /players` - Create a new player
- `GET /players/:id` - Get player by ID
- `GET /players/team/:teamId` - Get players by team
- `PATCH /players/:id` - Update player
- `DELETE /players/:id` - Delete player

### Venues

- `GET /venues` - Get all venues
- `POST /venues` - Create a new venue
- `GET /venues/:id` - Get venue by ID
- `PATCH /venues/:id` - Update venue
- `DELETE /venues/:id` - Delete venue

### Matches

- `GET /matches` - Get all matches
- `POST /matches` - Create a new match
- `GET /matches/:id` - Get match by ID
- `GET /matches/series/:seriesId` - Get matches by series
- `POST /matches/:id/start` - Start a match
- `PATCH /matches/:id` - Update match
- `DELETE /matches/:id` - Delete match

## WebSocket Events

### Client to Server

- `join_match` - Join a match room
- `leave_match` - Leave a match room
- `add_commentary` - Add new commentary
- `get_commentary` - Get commentary history

### Server to Client

- `joined_match` - Confirmation of joining match
- `left_match` - Confirmation of leaving match
- `new_commentary` - New commentary added
- `commentary_history` - Commentary history
- `commentary_added` - Confirmation of commentary added
- `commentary_error` - Error in commentary operation
