import express from "express";
import {
  getPendingUsers,
  verifyUser,
  approveProposer,
  getAllServices,
  toggleServiceActive
} from "../controllers/adminController.js";
import { protect, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, requireRole("admin"));

router.get("/users/pending", getPendingUsers);
router.patch("/users/:id/verify", verifyUser);
router.patch("/proposers/:id/approve", approveProposer);

router.get("/services", getAllServices);
router.patch("/services/:id/toggle", toggleServiceActive);

export default router;
