import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { addToWatchlist, getWatchlist, removeFromWatchlist } from "../Controller/watchlistController.js";

const router = express.Router();

router.post("/", verifyToken, addToWatchlist);
router.get("/", verifyToken, getWatchlist);
router.delete("/:movieId", verifyToken, removeFromWatchlist);

export default router;
