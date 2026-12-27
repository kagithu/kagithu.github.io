document.querySelectorAll(".photo-slot").forEach(function (slot) {
  var image = slot.querySelector("img");

  function showPhoto() {
    if (image.naturalWidth > 0) {
      slot.classList.add("has-photo");
    } else {
      image.remove();
    }
  }

  image.addEventListener("load", showPhoto);
  image.addEventListener("error", showPhoto);

  if (image.complete) {
    showPhoto();
  }
});
