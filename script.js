
// Select the search form
const searchForm = document.querySelector(".search-form");

// Select the input field
const cityInput = document.querySelector("#city-search");

// Listen for form submission
searchForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get city name
    const city = cityInput.value.trim();

    // Check empty input
    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    // Display entered city
    alert("You searched for: " + city);

});
