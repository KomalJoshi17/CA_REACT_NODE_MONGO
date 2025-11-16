import { Service } from "../models/Service.js";

// POST /api/services
export const createService = async (req, res, next) => {
  try {
    const {
      title,
      description,
      locationCity,
      locationAddress,
      typesAccepted,
      operatingHours,
      availableDates,
      contactEmail,
      contactPhone,
      images
    } = req.body;

    if (!title || !locationCity || !locationAddress || !operatingHours) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const service = await Service.create({
      proposer: req.user._id,
      title,
      description,
      location: { city: locationCity, address: locationAddress },
      typesAccepted: Array.isArray(typesAccepted)
        ? typesAccepted
        : (typesAccepted || "").split(",").map((t) => t.trim()).filter(Boolean),
      operatingHours,
      availableDates: Array.isArray(availableDates)
        ? availableDates
        : (availableDates || "").split(",").map((d) => d.trim()).filter(Boolean),
      contactEmail,
      contactPhone,
      images: Array.isArray(images)
        ? images
        : (images || "").split(",").map((i) => i.trim()).filter(Boolean)
    });

    res.status(201).json(service);
  } catch (err) {
    next(err);
  }
};

// GET /api/services (public search/filter)
export const getServices = async (req, res, next) => {
  try {
    const { location, type, date } = req.query;
    const filter = { isActive: true };

    if (location) {
      filter["location.city"] = { $regex: location, $options: "i" };
    }
    if (type) {
      filter.typesAccepted = { $regex: type, $options: "i" };
    }
    if (date) {
      filter.availableDates = date;
    }

    const services = await Service.find(filter)
      .populate("proposer", "name email")
      .sort({ createdAt: -1 });

    res.json(services);
  } catch (err) {
    next(err);
  }
};

// GET /api/services/my
export const getMyServices = async (req, res, next) => {
  try {
    const services = await Service.find({ proposer: req.user._id }).sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/services/:id
export const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);

    if (!service) return res.status(404).json({ message: "Service not found" });
    if (service.proposer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed" });
    }

    const body = req.body;
    if (body.locationCity || body.locationAddress) {
      service.location = {
        city: body.locationCity || service.location.city,
        address: body.locationAddress || service.location.address
      };
    }
    if (body.typesAccepted) {
      service.typesAccepted = Array.isArray(body.typesAccepted)
        ? body.typesAccepted
        : body.typesAccepted.split(",").map((t) => t.trim()).filter(Boolean);
    }
    if (body.availableDates) {
      service.availableDates = Array.isArray(body.availableDates)
        ? body.availableDates
        : body.availableDates.split(",").map((d) => d.trim()).filter(Boolean);
    }

    const fields = [
      "title",
      "description",
      "operatingHours",
      "contactEmail",
      "contactPhone",
      "images",
      "isActive"
    ];
    fields.forEach((f) => {
      if (body[f] !== undefined) service[f] = body[f];
    });

    await service.save();
    res.json(service);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/services/:id
export const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);
    if (!service) return res.status(404).json({ message: "Service not found" });

    if (service.proposer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed" });
    }

    await service.deleteOne();
    res.json({ message: "Service deleted" });
  } catch (err) {
    next(err);
  }
};
