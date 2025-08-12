import Watchlist from "../models/watchlistModel.js";

// Add to watchlist
export const addToWatchlist = async (req, res) => {
  try {
    const { movie } = req.body;
    const userId = req.userId; // comes from verifyToken middleware

    const exists = await Watchlist.findOne({ userId, "movie.id": movie.id });
    if (exists) {
      return res.status(400).json({ success: false, message: "Movie already in watchlist" });
    }

    const newEntry = new Watchlist({ userId, movie });
    await newEntry.save();

    res.status(201).json({ success: true, message: "Added to watchlist", data: newEntry });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get watchlist
export const getWatchlist = async (req, res) => {
  try {
    const userId = req.userId;
    const watchlist = await Watchlist.find({ userId });
    res.status(200).json({ success: true, data: watchlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Remove from watchlist
export const removeFromWatchlist = async (req, res) => {
  try {
    const userId = req.userId;
    const { movieId } = req.params;

    await Watchlist.deleteOne({ userId, "movie.id": movieId });

    res.status(200).json({ success: true, message: "Removed from watchlist" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
