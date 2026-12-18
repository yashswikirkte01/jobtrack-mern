const Application = require("../models/Application");

// GET /api/applications?status=Interview&search=deloitte
const getApplications = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ company: regex }, { role: regex }];
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });

    // Summary counts across all applications
    const allApps = await Application.find({}, "status");
    const stats = {
      total: allApps.length,
      applied: allApps.filter((a) => a.status === "Applied").length,
      oa: allApps.filter((a) => a.status === "OA / Assessment").length,
      interview: allApps.filter((a) => a.status === "Interview").length,
      offer: allApps.filter((a) => a.status === "Offer").length,
      rejected: allApps.filter((a) => a.status === "Rejected").length,
    };

    res.status(200).json({ applications, stats });
  } catch (error) {
    next(error);
  }
};

// GET /api/applications/:id
const getApplicationById = async (req, res, next) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.status(200).json(app);
  } catch (error) {
    next(error);
  }
};

// POST /api/applications
const createApplication = async (req, res, next) => {
  try {
    const newApp = await Application.create(req.body);
    res.status(201).json(newApp);
  } catch (error) {
    next(error);
  }
};

// PUT /api/applications/:id
const updateApplication = async (req, res, next) => {
  try {
    const updatedApp = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedApp) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.status(200).json(updatedApp);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/applications/:id
const deleteApplication = async (req, res, next) => {
  try {
    const deletedApp = await Application.findByIdAndDelete(req.params.id);
    if (!deletedApp) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.status(200).json({ message: "Application deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};