/* Interactive Photo Gallery
   The images call these functions from their event attributes:
   onmouseover / onfocus  -> upDate(this)
   onmouseleave / onblur  -> unDo()
   The body calls addTabFocus() when the page loads. */

var originalText = "Hover over an image below to display here.";

/* Show the hovered or focused preview image in the large display */
function upDate(previewPic) {
	console.log("upDate() triggered for: " + previewPic.alt);

	var display = document.getElementById("image");

	// 1) Use the preview's source file as the background image.
	//    The dark gradient keeps the caption text readable over any photo.
	display.style.backgroundImage =
		"linear-gradient(rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, 0.85)), url('" + previewPic.src + "')";

	// 2) Use the preview's alternative text as the display text
	display.innerHTML = previewPic.alt;
}

/* Put the large display back to how it looked when the page loaded */
function unDo() {
	console.log("unDo() triggered");

	var display = document.getElementById("image");

	// 1) Remove the background image so the original CSS background returns
	display.style.backgroundImage = "";

	// 2) Restore the original text
	display.innerHTML = originalText;
}

/* Runs on page load: make every preview image reachable with the Tab key */
function addTabFocus() {
	console.log("Page loaded: addTabFocus() is adding tabindex to the images");

	var images = document.querySelectorAll(".preview");

	for (var i = 0; i < images.length; i++) {
		images[i].setAttribute("tabindex", "0");
		console.log("tabindex added to image " + (i + 1) + ": " + images[i].alt);
	}
}
