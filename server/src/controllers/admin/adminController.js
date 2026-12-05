const mongoose = require("mongoose");
const ContactSubmission = require("../../models/ContactSubmission");

async function dashboard(req, res, next) {
  try {
    const lastWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [totalEnquiries, recentCount, recentEnquiries] = await Promise.all([
      ContactSubmission.countDocuments(),
      ContactSubmission.countDocuments({ createdAt: { $gte: lastWeek } }),
      ContactSubmission.find()
        .select("name email organization service region createdAt")
        .sort({ createdAt: -1 })
        .limit(6)
        .lean(),
    ]);

    return res.render("dashboard/index", {
      title: "Admin dashboard",
      pageTitle: "Dashboard",
      activePage: "dashboard",
      admin: req.session.admin,
      totalEnquiries,
      recentCount,
      recentEnquiries,
    });
  } catch (error) {
    return next(error);
  }
}

async function listEnquiries(req, res, next) {
  try {
    const requestedPage = Number.parseInt(req.query.page, 10);
    const requestedPageIsValid = Number.isInteger(requestedPage) && requestedPage > 0;
    const total = await ContactSubmission.countDocuments();
    const pageSize = 20;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const currentPage = Math.min(requestedPageIsValid ? requestedPage : 1, totalPages);
    const enquiries = await ContactSubmission.find()
      .select("name email organization service region createdAt")
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageSize)
      .limit(pageSize)
      .lean();

    return res.render("enquiries/index", {
      title: "Project enquiries",
      pageTitle: "Project enquiries",
      activePage: "enquiries",
      admin: req.session.admin,
      enquiries,
      currentPage,
      totalPages,
      total,
      hasPrevious: currentPage > 1,
      hasNext: currentPage < totalPages,
      previousPage: currentPage - 1,
      nextPage: currentPage + 1,
    });
  } catch (error) {
    return next(error);
  }
}

async function showEnquiry(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).render("errors/not-found", {
      title: "Enquiry not found",
      pageTitle: "Enquiry not found",
      activePage: "enquiries",
      admin: req.session.admin,
    });
  }

  try {
    const enquiry = await ContactSubmission.findById(req.params.id).lean();
    if (!enquiry) {
      return res.status(404).render("errors/not-found", {
        title: "Enquiry not found",
        pageTitle: "Enquiry not found",
        activePage: "enquiries",
        admin: req.session.admin,
      });
    }

    return res.render("enquiries/show", {
      title: "Enquiry details",
      pageTitle: "Enquiry details",
      activePage: "enquiries",
      admin: req.session.admin,
      enquiry,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { dashboard, listEnquiries, showEnquiry };
