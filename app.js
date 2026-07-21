const input = document.querySelector('input');
const btn = document.querySelector('#search-btn');
const list = document.querySelector('#list');

// Trigger search on button click
btn.addEventListener('click', function () {
    let searchText = input.value.trim();
    if (searchText) {
        fetchData(searchText);
        input.value = '';
    }
});

// Trigger search on Enter key press
input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        btn.click();
    }
});

// API Call Function
function fetchData(searchText) {
    // Clear list and show simple loading spinner
    list.innerHTML = `<div class="loading"></div>`;

    axios.get(`https://api.tvmaze.com/search/shows?q=${searchText}`)
        .then(function (response) {
            console.log(response.data);
            manipulateDOM(response.data);
        })
        .catch(function (error) {
            console.error("Error retrieving show details:", error);
            list.innerHTML = `
                <div class="error-msg">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <p>Failed to load titles. Please check your network connection.</p>
                </div>
            `;
        });
}

// DOM Manipulation to render cards
function manipulateDOM(datas) {
    while (list.firstChild) {
        list.firstChild.remove();
    }

    if (datas.length === 0) {
        list.innerHTML = `
            <div class="no-results">
                <i class="fa-solid fa-face-frown"></i>
                <p>No matches found. Try searching for something else!</p>
            </div>
        `;
        return;
    }

    for (let data of datas) {
        const show = data.show;
        let figure = document.createElement('figure');
        figure.className = 'movie-card';

        // Get elements safely
        const ratingVal = show.rating && show.rating.average ? show.rating.average : 'N/A';
        const genres = show.genres && show.genres.length > 0 
            ? show.genres.slice(0, 2).map(g => `<span class="genre-pill">${g}</span>`).join('')
            : `<span class="genre-pill">TV Show</span>`;
        
        const year = show.premiered ? new Date(show.premiered).getFullYear() : 'N/A';
        
        // Handle missing poster image gracefully with a beautiful placeholder
        const hasPoster = show.image && (show.image.medium || show.image.original);
        const posterUrl = hasPoster ? (show.image.medium || show.image.original) : '';
        const posterHTML = hasPoster
            ? `<img src="${posterUrl}" alt="${show.name}" loading="lazy" />`
            : `<div class="poster-fallback">
                <i class="fa-solid fa-film"></i>
                <p>${show.name}</p>
               </div>`;

        // Direct action link
        const targetLink = show.officialSite || show.url || '#';

        figure.innerHTML = `
            <div class="poster-area">
                ${posterHTML}
                <div class="rating-badge">
                    <i class="fa-solid fa-star"></i>
                    <span>${ratingVal}</span>
                </div>
            </div>
            <div class="card-info">
                <div class="meta-row">
                    <div class="genres-row">${genres}</div>
                    <span class="release-year">${year}</span>
                </div>
                <h2 class="card-title">${show.name}</h2>
                <div class="card-summary">${show.summary || '<p>No description description available.</p>'}</div>
                <a href="${targetLink}" target="_blank" rel="noopener noreferrer" class="card-action-btn">
                    <span>Details</span>
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `;

        list.appendChild(figure);
    }
}

// Popular shows on initial load
window.addEventListener('DOMContentLoaded', () => {
    fetchData('marvel');
});
