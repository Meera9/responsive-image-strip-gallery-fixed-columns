/**
 * Squarespace / plain HTML copy-paste script.
 * Paste into Code Injection → Footer inside <script>...</script>
 * Expects markup with #clone-gallery and .gallery-strips-item images.
 */
function adjustGalleryStrips() {
  var galleryItems = document.querySelectorAll(
    "#clone-gallery .gallery-strips-item"
  );
  if (!galleryItems.length) return;

  var galleryContainer = document.getElementById("clone-gallery");
  if (!galleryContainer) return;

  var containerWidth = galleryContainer.clientWidth;
  var gap = 12;
  var sideGap = gap;
  var imagesPerRow = window.innerWidth <= 768 ? 2 : 6;
  var rowHeight = 250;
  var yOffset = 0;

  for (var i = 0; i < galleryItems.length; i += imagesPerRow) {
    var rowItems = Array.prototype.slice.call(galleryItems, i, i + imagesPerRow);
    var ratios = rowItems.map(function (item) {
      var img = item.querySelector("img");
      var dims = img.getAttribute("data-image-dimensions")
        ? img.getAttribute("data-image-dimensions").split("x")
        : [img.naturalWidth, img.naturalHeight];
      var w = parseInt(dims[0], 10) || 1;
      var h = parseInt(dims[1], 10) || 1;
      return w / h;
    });

    var totalRatio = ratios.reduce(function (a, b) {
      return a + b;
    }, 0);
    var targetRowWidth =
      containerWidth - gap * (rowItems.length - 1) - 2 * sideGap;
    var isLastRow =
      i + imagesPerRow >= galleryItems.length &&
      rowItems.length < imagesPerRow;
    var rowHeightScaled = isLastRow ? rowHeight : targetRowWidth / totalRatio;

    var xOffset = sideGap;
    rowItems.forEach(function (item, idx) {
      var w = rowHeightScaled * ratios[idx];
      var h = rowHeightScaled;
      item.style.width = w + "px";
      item.style.height = h + "px";
      item.style.transform = "translate(" + xOffset + "px, " + yOffset + "px)";

      var img = item.querySelector("img");
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.opacity = "0";

      xOffset += w + gap;
    });

    yOffset += rowHeightScaled + gap;
  }

  galleryContainer.style.height = yOffset + "px";
  galleryContainer.style.position = "relative";
}

function showRowsSequentially() {
  var images = document.querySelectorAll(
    "#clone-gallery .gallery-strips-item img"
  );
  var imagesPerRow = window.innerWidth <= 768 ? 2 : 6;
  var totalRows = Math.ceil(images.length / imagesPerRow);
  var row = 0;

  function showNextRow() {
    if (row >= totalRows) return;

    var start = row * imagesPerRow;
    var end = start + imagesPerRow;
    var rowImages = Array.prototype.slice.call(images, start, end);

    rowImages.forEach(function (img) {
      img.style.transition = "opacity 1s ease";
      img.style.opacity = "1";
    });

    row += 1;
    setTimeout(showNextRow, 1000);
  }

  showNextRow();
}

function runGallery() {
  adjustGalleryStrips();
  setTimeout(function () {
    showRowsSequentially();
  }, 500);
}

window.addEventListener("load", runGallery);
window.addEventListener("resize", function () {
  runGallery();
});
