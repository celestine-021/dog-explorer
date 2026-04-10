const BASE_URL = 'https://dogapi.dog/api/v2';

// DOM Elements
const statusMsg = document.getElementById('status-message');
const breedsContainer = document.getElementById('breeds-container');
const detailsContainer = document.getElementById('breed-details');
const factContainer = document.getElementById('fact-container');
const groupsContainer = document.getElementById('groups-container');

// Helper to show/hide status
function displayStatus(message, isError = false) {
    statusMsg.textContent = message;
    statusMsg.className = isError ? 'error' : 'loading';
}

// PART 1: Fetch and Display Dog Breeds
async function fetchBreeds() {
    try {
        displayStatus("Loading breeds...");
        const response = await fetch(`${BASE_URL}/breeds`);
        if (!response.ok) throw new Error("Failed to load breeds.");
        
        const result = await response.json();
        renderBreeds(result.data);
        displayStatus(""); // Clear loading
    } catch (error) {
        displayStatus("Failed to load breeds. Please try again.", true);
    }
}

function renderBreeds(breeds) {
    breedsContainer.innerHTML = '<h2>Breeds</h2>';
    breeds.forEach(breed => {
        const div = document.createElement('div');
        div.className = 'breed-card';
        div.innerHTML = `<strong>${breed.attributes.name}</strong>`;
        div.onclick = () => fetchBreedById(breed.id);
        breedsContainer.appendChild(div);
    });
}

// PART 2: Fetch Single Breed by ID
async function fetchBreedById(id) {
    try {
        displayStatus("Loading breed details...");
        const response = await fetch(`${BASE_URL}/breeds/${id}`);
        const result = await response.json();
        const b = result.data.attributes;
        
        detailsContainer.innerHTML = `
            <h3>${b.name}</h3>
            <p>${b.description}</p>
            <ul>
                <li>Life Span: ${b.life.min}-${b.life.max} years</li>
                <li>Hypoallergenic: ${b.hypoallergenic ? "Yes" : "No"}</li>
            </ul>
        `;
        displayStatus("");
    } catch (error) {
        displayStatus("Failed to load breed details.", true);
    }
}

// PART 3: Fetch Dog Facts
async function fetchDogFact() {
    try {
        displayStatus("Fetching fact...");
        const response = await fetch(`${BASE_URL}/facts?limit=1`);
        const result = await response.json();
        factContainer.innerHTML = `<blockquote>Fact: ${result.data[0].attributes.body}</blockquote>`;
        displayStatus("");
    } catch (error) {
        displayStatus("Failed to load dog facts. Please try again.", true);
    }
}

// PART 4: Fetch Dog Groups
async function fetchGroups() {
    try {
        displayStatus("Loading dog groups...");
        const response = await fetch(`${BASE_URL}/groups`);
        const result = await response.json();
        
        groupsContainer.innerHTML = '<h2>Dog Groups</h2>';
        result.data.forEach(group => {
            groupsContainer.innerHTML += `
                <div class="breed-card">
                    <strong>Group: ${group.attributes.name}</strong>
                </div>`;
        });
        displayStatus("");
    } catch (error) {
        displayStatus("Failed to load dog groups.", true);
    }
}

// Event Listeners
document.getElementById('btn-breeds').addEventListener('click', fetchBreeds);
document.getElementById('btn-fact').addEventListener('click', fetchDogFact);
document.getElementById('btn-groups').addEventListener('click', fetchGroups);