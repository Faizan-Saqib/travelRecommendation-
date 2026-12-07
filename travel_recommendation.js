// Switch between Home, About Us, and Contact Us views
function showSection(sectionId) {
  const sections = document.querySelectorAll('.page-section');
  sections.forEach(sec => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
}

// Fetch JSON and display matching recommendations
function searchRecommendations() {
  const input = document.getElementById('searchInput').value.toLowerCase().trim();
  const resultsContainer = document.getElementById('resultsContainer');

  showSection('home');
  resultsContainer.innerHTML = '';

  if (!input) {
    resultsContainer.innerHTML = '<div class="result-card"><div class="result-card-body"><p>Please enter a valid search query (e.g., beach, temple, country, Japan).</p></div></div>';
    return;
  }

  fetch('travel_recommendation_api.json')
    .then(response => {
      if (!response.ok) {
        throw new Error('Failed to load travel data.');
      }
      return response.json();
    })
    .then(data => {
      let matches = [];

      // Check for beach / beaches
      if (input.includes('beach')) {
        matches = data.beaches;
      }
      // Check for temple / temples
      else if (input.includes('temple')) {
        matches = data.temples;
      }
      // Check for keyword "country" or "countries" -> shows cities from 2 different countries
      else if (input.includes('countr')) {
        matches = [
          data.countries[0].cities[0], // Sydney, Australia
          data.countries[1].cities[0]  // Tokyo, Japan
        ];
      }
      // Check for specific country names (Australia, Japan, Brazil)
      else {
        const matchedCountry = data.countries.find(country =>
          country.name.toLowerCase().includes(input) || input.includes(country.name.toLowerCase())
        );
        if (matchedCountry) {
          matches = matchedCountry.cities;
        }
      }

      if (matches.length === 0) {
        resultsContainer.innerHTML = '<div class="result-card"><div class="result-card-body"><p>No destinations found. Try searching for "beach", "temple", "country", or "Japan".</p></div></div>';
        return;
      }

      // Render each matching recommendation card
      matches.forEach(place => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
          <img src="${place.imageUrl}" alt="${place.name}">
          <div class="result-card-body">
            <h3>${place.name}</h3>
            <p>${place.description}</p>
            <button class="visit-btn">Visit</button>
          </div>
        `;
        resultsContainer.appendChild(card);
      });
    })
    .catch(error => {
      console.error('Error:', error);
      resultsContainer.innerHTML = '<div class="result-card"><div class="result-card-body"><p>Unable to fetch recommendations right now.</p></div></div>';
    });
}

// Clear search input and results
function clearResults() {
  document.getElementById('searchInput').value = '';
  document.getElementById('resultsContainer').innerHTML = '';
}

// Allow pressing Enter inside the search box
document.getElementById('searchInput').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    searchRecommendations();
  }
});

// Handle Contact Us form submission
function handleContactSubmit(event) {
  event.preventDefault();
  alert('Thank you for contacting TravelBloom! Your message has been sent.');
  document.getElementById('contactForm').reset();
}
