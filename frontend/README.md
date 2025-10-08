# Cricket Scoreboard Frontend

A real-time cricket scoreboard frontend built with Next.js and React.

## Features

- List and detail pages for teams, players, venues, series, and matches
- Real-time commentary updates via Socket.IO
- Match management (start matches, add commentary)
- Responsive design with custom CSS

## Prerequisites

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

### Teams

- `/teams` - List all teams
- `/teams/new` - Create new team
- `/teams/[id]` - Team details
- `/teams/[id]/edit` - Edit team

### Players

- `/players` - List all players
- `/players/new` - Create new player
- `/players/[id]` - Player details
- `/players/[id]/edit` - Edit player

### Venues

- `/venues` - List all venues
- `/venues/new` - Create new venue
- `/venues/[id]` - Venue details
- `/venues/[id]/edit` - Edit venue

### Matches

- `/matches` - List all matches
- `/matches/new` - Create new match
- `/matches/[id]` - Match details with live commentary
- `/matches/[id]/edit` - Edit match
- `/matches/[id]/commentary` - Add commentary (for live matches)

## Real-time Features

The application uses Socket.IO for real-time updates:

- **Live Commentary**: Commentary updates appear instantly without page refresh
- **Match Status**: Match status changes are reflected in real-time
- **WebSocket Events**:
  - `join_match` - Join a match room
  - `leave_match` - Leave a match room
  - `add_commentary` - Add new commentary
  - `get_commentary` - Get commentary history
  - `new_commentary` - Receive new commentary updates
