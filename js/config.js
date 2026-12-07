(function () {
  var isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:";

  window.DELISH_API_BASE = isLocal
    ? "http://localhost:5000"
    : "https://delish-delights-api.onrender.com";
})();
