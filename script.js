// Global Variables
let uploadedImage = null;

// Element Selection
const input = document.getElementById("input");
const previewContainer = document.getElementById("input-container");

//Event Listener
input.addEventListener("change", handleImageUpload);

// Function
function handleImageUpload(event) {
	// Grab File
	const file = event.target.files[0];
	if (!file) return;
	// Create Image Object
	const img = new Image();
	// Convert File -> Temporary URL
	img.src = URL.createObjectURL(file)
	// Wait Until File Is Uploaded 
	img.onload = function () {
		uploadedImage = img;
		// Clear Preview If One Exists
		previewContainer.innerHTML = "";
		// Create Preview
		const preview = document.createElement("img");
		preview.src = img.src;
		// Style Preview
		preview.style.maxWidth = "100%";
        preview.style.maxHeight = "100%";
        preview.style.objectFit = "contain";
        previewContainer.appendChild(preview);
	}
}

const splitButton = document.getElementById("splitImage");
const leftCanvas = document.getElementById("leftCanvas");
const rightCanvas = document.getElementById("rightCanvas");

splitButton.addEventListener("click", handleSplitImage);

function handleSplitImage() {
	if (!uploadedImage) {
		alert("Please upload an image first.");
		return;
	}
	// Width Construction
	const width = uploadedImage.width;
	const height = uploadedImage.height

	const halfWidth = Math.floor(width / 2);
	// Left Side
	const leftCtx = leftCanvas.getContext("2d");
	leftCanvas.width = halfWidth;
	leftCanvas.height = height;

	leftCtx.drawImage(
		uploadedImage,
		0,
		0,
		halfWidth,
		height,
		0,
		0,
		halfWidth,
		height
	);
	// Right Side
	const rightCtx = rightCanvas.getContext("2d");
	rightCanvas.width = halfWidth;
	rightCanvas.height = height;

	rightCtx.drawImage(
		uploadedImage,
		halfWidth,
		0,
		halfWidth,
		height,
		0,
		0,
		halfWidth,
		height
	);
}