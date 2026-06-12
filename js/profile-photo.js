(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var photo = document.querySelector(".profile-photo");
    if (!photo) {
      return;
    }

    function activate() {
      photo.classList.add("is-active");
    }

    function deactivate() {
      photo.classList.remove("is-active");
    }

    photo.addEventListener("touchstart", activate, { passive: true });
    photo.addEventListener("touchend", deactivate);
    photo.addEventListener("touchcancel", deactivate);

    photo.addEventListener("mousedown", activate);
    photo.addEventListener("mouseup", deactivate);
    photo.addEventListener("mouseleave", deactivate);
  });
})();
