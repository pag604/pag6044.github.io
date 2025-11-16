# Pokémon Battle Simulator - AI Coding Instructions

## Project Overview
A full-stack Pokémon battle simulator that compares stats from the PokéAPI to determine winners. Users select two Pokémon, the app calculates a winner based on combined HP + Attack stats, and persists results to a JSON file via a Node.js/Express backend.

**Architecture**: Simple 3-tier stack - Express backend (`server.js`) → Vanilla JS frontend (`script.js`) → JSON persistence (`resultados.json`)

## Core Data Flow
1. **Frontend Loading**: `cargarPokemon()` fetches first 151 Pokémon from PokéAPI (v2/pokemon/{1-151}) and populates two dropdowns
2. **Battle Logic**: When "¡Pelear!" clicked, fetch full stats for both selections, calculate `poder = HP + ATK`, compare scores
3. **Persistence**: POST to `/guardar` endpoint with battle result object (pokemon1, pokemon2, ganador, fecha)
4. **Backend Storage**: Read `resultados.json` → append battle record → write back (synchronous file I/O)

## Key Conventions & Patterns

### Frontend (script.js)
- **Async/Await Pattern**: All PokéAPI fetches use `.then(r => r.json())` one-liners; consider this as the project's fetch style
- **DOM References**: Global selectors cached (`pokemon1`, `pokemon2`, `img1`, `img2`, `resultado`)
- **Event Listeners**: Dropdown `change` events trigger image updates; battle button triggers calculation + save
- **Battle Logic**: Power calculation is simple sum of base stats (indices 0=HP, 1=ATK from PokéAPI stats array)
- **Validation**: Only validates that two different Pokémon are selected; no stat validation

### Backend (server.js)
- **Express Setup**: `app.use(express.json())` + `app.use(express.static("public"))` expects `/public` directory
- **POST /guardar Endpoint**: Synchronous file I/O - reads, parses, appends, writes (no error handling for missing file or write failures)
- **No Validation**: Server trusts client data format; no schema validation on incoming battle results

### Styling (styles.css)
- **Theme**: Dark purple background (#1d0356) with yellow accent (#ffcc00) for buttons
- **Pokémon Images**: 120x120px containers with dark borders; styled uniformly
- **Flexbox Layout**: `.selector` uses `flex` with 80px gap between Pokémon panels

## Critical Integration Points
- **PokéAPI v2**: Endpoint structure is `/api/v2/pokemon/{id}` where id is numeric (1-151); sprites at `sprites.front_default`; stats order is [hp, atk, def, sp_atk, sp_def, speed]
- **File Storage**: `resultados.json` must exist; starts empty `[]` and accumulates objects
- **Public Directory**: Static files served from `/public` - ensure `index.html` is placed there before running server

## Developer Workflow
1. **Start Backend**: `node server.js` (listens on port 3000)
2. **Place Frontend**: Move `index.html`, `script.js`, `styles.css` to `/public` directory
3. **Access App**: Navigate to `http://localhost:3000`
4. **View Results**: Check `resultados.json` for accumulated battle records

## Common Modifications
- **Change Pokémon Pool**: Modify loop in `cargarPokemon()` from `i <= 151` to desired upper limit
- **Adjust Battle Formula**: Modify `poder` calculation in battle click handler (currently HP + ATK only)
- **Add Result Filtering**: Filter `resultados.json` by date or Pokémon name before client rendering
- **Error Handling**: Server endpoint lacks try-catch; wrap `fs.readFileSync` and `fs.writeFileSync` for production

## Known Limitations
- Synchronous file operations in backend will block event loop
- No duplicate Pokémon validation beyond UI selection check
- PokéAPI rate limiting not handled
- Results persist to local file only; no database layer
