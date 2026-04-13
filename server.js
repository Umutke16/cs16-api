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
      port: SERVER_PORT
    });

    res.json({
      online: true,
      serverName: state.name,
      map: state.map,
      players: state.players.length,
      maxPlayers: state.maxplayers,
      playerList: state.players.map(p => p.name)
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

app.listen(process.env.PORT || 3000, () => {
  console.log("API running");
});