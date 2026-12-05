function registerHelpers() {
  return {
    formatDate(value) {
      if (!value) return "";
      return new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeZone: "UTC",
      }).format(new Date(value));
    },
    formatDateTime(value) {
      if (!value) return "";
      return new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      }).format(new Date(value));
    },
    ifEquals(left, right, options) {
      return left === right ? options.fn(this) : options.inverse(this);
    },
  };
}

module.exports = registerHelpers;
