// Fetch the JSON data
let travelData = {};

fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(data => {
        travelData = data;
        console.log("Data fetched successfully");
    })
    .catch(error => console.error('Error fetching data:', error));

// DOM Elements
const searchBtn = document.getElementById('btnSearch');
const resetBtn = document.getElementById('btnReset');
const searchInput = document.getElementById('search-input');
const resultsContainer = document.getElementById('results');

// Search and Recommendation Logic
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    resultsContainer.innerHTML = ''; // Clear previous results

    if (!query) return;

    let results = [];

    // Match keywords to the JSON structure
    if (query.includes('beach')) {
        results = travelData.beaches;
    } else if (query.includes('temple')) {
        results = travelData.temples;
    } else if (query.includes('country') || query.includes('countries')) {
        // Flatten the cities from the countries array
        travelData.countries.forEach(country => {
            results = results.concat(country.cities);
        });
    }

    // Display the results
    if (results && results.length > 0) {
        results.forEach(place => {
            // Determine timezone based on place name
            let timeZoneStr = 'America/New_York'; // Default
            if (place.name.includes("Sydney")) timeZoneStr = 'Australia/Sydney';
            else if (place.name.includes("Melbourne")) timeZoneStr = 'Australia/Melbourne';
            else if (place.name.includes("Tokyo") || place.name.includes("Kyoto")) timeZoneStr = 'Asia/Tokyo';
            else if (place.name.includes("Rio") || place.name.includes("São Paulo") || place.name.includes("Copacabana")) timeZoneStr = 'America/Sao_Paulo';
            else if (place.name.includes("Angkor Wat")) timeZoneStr = 'Asia/Phnom_Penh';
            else if (place.name.includes("Taj Mahal")) timeZoneStr = 'Asia/Kolkata';
            else if (place.name.includes("Bora Bora")) timeZoneStr = 'Pacific/Tahiti';

            const options = { timeZone: timeZoneStr, hour12: true, hour: 'numeric', minute: 'numeric', second: 'numeric' };
            const localTime = new Date().toLocaleTimeString('en-US', options);

            // Create and append the HTML card
            const card = document.createElement('div');
            card.className = 'result-card';
            card.innerHTML = `
                <img src="${place.imageUrl}" alt="${place.name}">
                <h3>${place.name}</h3>
                <p>${place.description}</p>
                <p><strong>Local Time:</strong> ${localTime}</p>
                <button>Visit</button>
            `;
            resultsContainer.appendChild(card);
        });
    } else {
        resultsContainer.innerHTML = '<p>No recommendations found for that keyword. Try "beach", "temple", or "country".</p>';
    }
});

// Clear button logic
resetBtn.addEventListener('click', () => {
    searchInput.value = ''; // Clear search bar
    resultsContainer.innerHTML = ''; // Clear displayed results
});