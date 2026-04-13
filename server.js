const express = require("express");
const cors = require("cors");
const Gamedig = require("gamedig");

const app = express();
app.use(cors());

const SERVER_IP = "95.173.173.114";
const SERVER_PORT = 27015;

app.get("/api/server", async (req, res) => {
  try {
    const state = await Gamedig.query({
      type: "cs16",
      host: SERVER_IP,
      port: SERVER_PORT,
      socketTimeout: 5000,
      maxAttempts: 1
    });

    res.json({
      online: true,
      serverName: state.name || "Unknown",
      map: state.map || "Unknown",
      players: state.players?.length || 0,
      maxPlayers: state.maxplayers || 32,
      playerList: state.players?.map(p => p.name) || []
    });

  } catch (e) {
    res.json({
      online: false,
      serverName: "N/A",
      map: "N/A",
      players: 0,
      maxPlayers: 32,
      playerList: []
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("API running on port " + PORT);
});
