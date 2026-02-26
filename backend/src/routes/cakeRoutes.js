import express from "express";
import {
  createCake,
  getCakes,
  getCake,
  updateCake,
  deleteCake
} from "../controllers/cakeController.js";

const router = express.Router();

router.post("/", createCake);
router.get("/", getCakes);
router.get("/:id", getCake);
router.put("/:id", updateCake);
router.delete("/:id", deleteCake);

export default router;
