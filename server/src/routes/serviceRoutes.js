import express from "express";
import {
  createService,
  getServices,
  getMyServices,
  updateService,
  deleteService
} from "../controllers/serviceController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// public search
router.get("/", getServices);

// protected routes for proposers/admins
router.use(protect);

router.get("/my", requireRole("proposer", "admin"), getMyServices);
router.post("/", requireRole("proposer", "admin"), createService);
router.patch("/:id", requireRole("proposer", "admin"), updateService);
router.delete("/:id", requireRole("proposer", "admin"), deleteService);

export default router;
