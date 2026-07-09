import express from "express";
import {
  searchBuses,
  getRecentSearches,
  getStationSuggestions,
} from "../controllers/searchController.js";

const router = express.Router();

router.get("/", searchBuses);
router.get("/recent", getRecentSearches);
router.get("/suggestions", getStationSuggestions);

export default router;
