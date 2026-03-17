// HTML elements
const carDisplay = document.getElementById('carDisplay');
const filterForm = document.getElementById('filterForm');
const mileageValue = document.getElementById('mileageValue');


function displayCars(carsArr) {
    carDisplay.innerHTML = ""; // Clear current display

    if (carsArr.length === 0) {
        carDisplay.innerHTML = `<div class="no-results">
            <h3>No cars match your criteria.</h3>
            <p>Please try adjusting your filters.</p>
        </div>`;
        return;
    }

    carsArr.forEach(car => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <img src="${car.image}" alt="${car.make} ${car.model}">
            <div class="card-content">
                <h3>${car.year} ${car.make} ${car.model}</h3>
                <p>Mileage: ${car.mileage.toLocaleString()} miles</p>
                <p>Color: ${car.color}</p>
                <p class="card-price">$${car.price.toLocaleString()}</p>
            </div>
        `;
        carDisplay.appendChild(card);
    });
}


// Filter function
function applyFilters() {
    const minYear = parseInt(document.getElementById('minYear').value) || 0;
    const maxYear = parseInt(document.getElementById('maxYear').value) || 9999;
    const maxMileage = parseInt(document.getElementById('maxMileage').value);
    const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;

    // Makes and Colors
    const selectedMakes = Array.from(document.querySelectorAll('.make-check:checked')).map(cb => cb.value);
    const selectedColors = Array.from(document.querySelectorAll('.color-check:checked')).map(cb => cb.value);

    const filtered = usedCars.filter(car => {
        const matchesYear = car.year >= minYear && car.year <= maxYear;
        const matchesMileage = car.mileage <= maxMileage;
        const matchesPrice = car.price <= maxPrice;
        const matchesMake = selectedMakes.length === 0 || selectedMakes.includes(car.make);
        const matchesColor = selectedColors.length === 0 || selectedColors.includes(car.color);

        return matchesYear && matchesMileage && matchesPrice && matchesMake && matchesColor;
    });

    displayCars(filtered);
}

// Update mileage display and apply filters on input
document.getElementById('maxMileage').addEventListener('input', (e) => {
    mileageValue.textContent = `Under ${parseInt(e.target.value).toLocaleString()} miles`;
    applyFilters();
});


filterForm.addEventListener('input', applyFilters);

// Initial Setup
function setupFilters() {
    const makes = [...new Set(usedCars.map(car => car.make))];
    const colors = [...new Set(usedCars.map(car => car.color))];

    const makeContainer = document.getElementById('makeFilters');
    makes.forEach(make => {
        makeContainer.innerHTML += `<label><input type="checkbox" class="make-check" value="${make}"> ${make}</label><br>`;
    });

    const colorContainer = document.getElementById('colorFilters');
    colors.forEach(color => {
        colorContainer.innerHTML += `<label><input type="checkbox" class="color-check" value="${color}"> ${color}</label><br>`;
    });
}

// Reset 
document.getElementById('resetBtn').addEventListener('click', () => {
    filterForm.reset();
    mileageValue.textContent = "Under 100,000 miles";
    displayCars(usedCars);
});

// Initialize the page
setupFilters();
displayCars(usedCars);