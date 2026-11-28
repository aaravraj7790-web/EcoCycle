// Eco reward points for different e-waste items
const pointValues = {
  smartphone: 100,
  laptop: 250,
  keyboard: 40,
  powerbank: 60,
  cables: 20,
  other: 30
};

// Selecting HTML elements
const itemSelect = document.querySelector("#item");
const quantityInput = document.querySelector('[name="quantity"]');
const preview = document.querySelector("#pointsPreview");
const dateInput = document.querySelector("#date");

// Get today's date
const today = new Date();

today.setMinutes(
  today.getMinutes() - today.getTimezoneOffset()
);

// Set today's date as minimum pickup date
dateInput.min = today.toISOString().slice(0, 10);

// Function to calculate eco reward points
function updatePoints() {
  const points =
    (pointValues[itemSelect.value] || 0) *
    (Number(quantityInput.value) || 0);

  preview.textContent = points + " points";
}

// Update points when item changes
itemSelect.addEventListener("change", updatePoints);

// Update points when quantity changes
quantityInput.addEventListener("input", updatePoints);

// Display current year in footer
document.querySelector("#year").textContent =
  new Date().getFullYear();

// Booking form submission
document.querySelector("#bookingForm")
  .addEventListener("submit", function (e) {

    // Prevent page reload
    e.preventDefault();

    // Collect form information
    const data = Object.fromEntries(
      new FormData(this).entries()
    );

    // Calculate total reward points
    data.estimatedPoints =
      (pointValues[data.item] || 0) *
      Number(data.quantity);

    // Add booking creation time
    data.createdAt = new Date().toISOString();

    // Get previous bookings from browser storage
    const bookings = JSON.parse(
      localStorage.getItem("ecoCycleBookings") || "[]"
    );

    // Add new booking
    bookings.push(data);

    // Save bookings in localStorage
    localStorage.setItem(
      "ecoCycleBookings",
      JSON.stringify(bookings)
    );

    // Display confirmation message
    const toast = document.querySelector("#toast");

    toast.textContent =
      `Booking saved in this browser! Estimated ${data.estimatedPoints} eco-points.`;

    toast.style.display = "block";

    // Hide confirmation after 4.5 seconds
    setTimeout(() => {
      toast.style.display = "none";
    }, 4500);

    // Reset form
    this.reset();

    // Set minimum date again after reset
    dateInput.min = today.toISOString().slice(0, 10);

    // Reset points preview
    updatePoints();
  });
