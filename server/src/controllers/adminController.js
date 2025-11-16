import { User } from "../models/User.js";
import { Service } from "../models/Service.js";

// GET /api/admin/users/pending
export const getPendingUsers = async (req, res, next) => {
  try {
    const users = await User.find({
      $or: [{ isVerified: false }, { role: "proposer", isApproved: false }]
    }).select("-password");
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/users/:id/verify
export const verifyUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndUpdate(
      id,
      { isVerified: true },
      { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User verified", user });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/proposers/:id/approve
export const approveProposer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const proposer = await User.findOneAndUpdate(
      { _id: id, role: "proposer" },
      { isApproved: true, isVerified: true },
      { new: true }
    ).select("-password");

    if (!proposer) {
      return res.status(404).json({ message: "Proposer not found" });
    }

    res.json({ message: "Proposer approved", proposer });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/services
export const getAllServices = async (req, res, next) => {
  try {
    const services = await Service.find()
      .populate("proposer", "name email")
      .sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/admin/services/:id/toggle
export const toggleServiceActive = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    service.isActive = !service.isActive;
    await service.save();
    res.json({ message: "Service status updated", service });
  } catch (err) {
    next(err);
  }
};
