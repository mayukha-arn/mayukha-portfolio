// Spotify Configuration
const SPOTIFY_CLIENT_ID = 'YOUR_SPOTIFY_CLIENT_ID_HERE';
const SPOTIFY_REDIRECT_URI = window.location.origin + window.location.pathname;
const SPOTIFY_AUTH_URL = `https://accounts.spotify.com/authorize?client_id=${SPOTIFY_CLIENT_ID}&response_type=code&redirect_uri=${encodeURIComponent(SPOTIFY_REDIRECT_URI)}&scope=user-read-private%20user-read-email%20user-read-currently-playing%20user-top-read`;

// Flower types for garden animation
const flowerTypes = ['🌸', '🌷', '🌹', '🌻', '🌼', '🌺', '🌱', '🌿', '🍀', '💮'];
const visitedSections = new Set(['about']);

// Navigation function
function navigateTo(sectionId, buttonElement) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));

    const buttons = document.querySelectorAll('nav button');
    buttons.forEach(btn => btn.classList.remove('active'));

    document.getElementById(sectionId).classList.add('active');
    buttonElement.classList.add('active');

    if (!visitedSections.has(sectionId)) {
        visitedSections.add(sectionId);
        bloomFlower();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Bloom flower animation
function bloomFlower() {
    const garden = document.getElementById('garden-bed');
    const placeholder = document.getElementById('placeholder');

    if (placeholder) {
        placeholder.remove();
    }

    const randomFlower = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
    const flowerSpan = document.createElement('span');
    flowerSpan.classList.add('flower');
    flowerSpan.innerText = randomFlower;

    garden.appendChild(flowerSpan);
}

// Spotify Integration
function connectSpotify() {
    if (SPOTIFY_CLIENT_ID === 'YOUR_SPOTIFY_CLIENT_ID_HERE') {
        alert('⚠️ Spotify Client ID not configured. Please set up your Spotify API credentials.\n\nSteps:\n1. Go to https://developer.spotify.com/dashboard\n2. Create an application\n3. Copy your Client ID\n4. Update SPOTIFY_CLIENT_ID in script.js\n5. Set Redirect URI to: ' + SPOTIFY_REDIRECT_URI);
        return;
    }
    window.location.href = SPOTIFY_AUTH_URL;
}

// Mock Spotify data (for demonstration without authentication)
function displayMockSpotifyData() {
    const mockTopTracks = [
        {
            id: 1,
            name: 'Blinding Lights',
            artist: 'The Weeknd',
            album: 'After Hours',
            image: 'https://via.placeholder.com/150?text=Blinding+Lights'
        },
        {
            id: 2,
            name: 'As It Was',
            artist: 'Harry Styles',
            album: 'Harry\'s House',
            image: 'https://via.placeholder.com/150?text=As+It+Was'
        },
        {
            id: 3,
            name: 'Levitating',
            artist: 'Dua Lipa',
            album: 'Future Nostalgia',
            image: 'https://via.placeholder.com/150?text=Levitating'
        },
        {
            id: 4,
            name: 'Anti-Hero',
            artist: 'Taylor Swift',
            album: 'Midnights',
            image: 'https://via.placeholder.com/150?text=Anti-Hero'
        },
        {
            id: 5,
            name: 'Heat Waves',
            artist: 'Glass Animals',
            album: 'Dreamland',
            image: 'https://via.placeholder.com/150?text=Heat+Waves'
        },
        {
            id: 6,
            name: 'Good as Hell',
            artist: 'Lizzo',
            album: 'Cuz I Love You',
            image: 'https://via.placeholder.com/150?text=Good+as+Hell'
        }
    ];

    const tracksContainer = document.getElementById('tracks-container');
    tracksContainer.innerHTML = '';

    mockTopTracks.forEach(track => {
        const trackCard = document.createElement('div');
        trackCard.className = 'track-card';
        trackCard.innerHTML = `
            <img src="${track.image}" alt="${track.name}" />
            <div class="track-card-name">${track.name}</div>
            <div class="track-card-artist">${track.artist}</div>
        `;
        tracksContainer.appendChild(trackCard);
    });

    // Show top tracks section
    document.getElementById('top-tracks').style.display = 'block';
}

// Fetch current playing track from Spotify (requires backend proxy)
async function fetchCurrentTrack(accessToken) {
    try {
        const response = await fetch('https://api.spotify.com/v1/me/player/currently-playing', {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        if (response.status === 204 || response.status === 404) {
            console.log('No track currently playing');
            return null;
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching current track:', error);
        return null;
    }
}

// Fetch top tracks from Spotify
async function fetchTopTracks(accessToken) {
    try {
        const response = await fetch('https://api.spotify.com/v1/me/top/tracks?limit=6', {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });

        const data = await response.json();
        return data.items || [];
    } catch (error) {
        console.error('Error fetching top tracks:', error);
        return [];
    }
}

// Display top tracks
function displayTopTracks(tracks) {
    const tracksContainer = document.getElementById('tracks-container');
    tracksContainer.innerHTML = '';

    tracks.forEach(track => {
        const trackCard = document.createElement('div');
        trackCard.className = 'track-card';
        const imageUrl = track.album.images[0]?.url || 'https://via.placeholder.com/150';
        trackCard.innerHTML = `
            <img src="${imageUrl}" alt="${track.name}" />
            <div class="track-card-name">${track.name}</div>
            <div class="track-card-artist">${track.artists.map(a => a.name).join(', ')}</div>
        `;
        tracksContainer.appendChild(trackCard);
    });

    document.getElementById('top-tracks').style.display = 'block';
}

// Display current track
function displayCurrentTrack(trackData) {
    if (!trackData || !trackData.item) {
        console.log('No track data to display');
        return;
    }

    const track = trackData.item;
    const imageUrl = track.album.images[0]?.url || 'https://via.placeholder.com/150';
    const trackInfo = document.getElementById('track-info');

    trackInfo.innerHTML = `
        <img src="${imageUrl}" alt="${track.name}" class="track-image" />
        <div class="track-details">
            <div class="track-name">${track.name}</div>
            <div class="track-artist">By ${track.artists.map(a => a.name).join(', ')}</div>
            <div class="track-album">Album: ${track.album.name}</div>
        </div>
    `;

    document.getElementById('current-track').style.display = 'block';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check for Spotify authorization code in URL
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (code) {
        // Exchange code for access token (this would need backend support)
        console.log('Spotify auth code received:', code);
        // In production, exchange this code for an access token using your backend
        // Then fetch and display user data
    }

    // Display mock data for demonstration
    displayMockSpotifyData();
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    const buttons = Array.from(document.querySelectorAll('nav button'));
    const activeButton = document.querySelector('nav button.active');
    const currentIndex = buttons.indexOf(activeButton);

    if (e.key === 'ArrowRight' && currentIndex < buttons.length - 1) {
        buttons[currentIndex + 1].click();
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        buttons[currentIndex - 1].click();
    }
});

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Lazy load Tetris blocks for performance on scroll
let tetrisBlocksAnimating = true;

window.addEventListener('scroll', function() {
    const tetrisBackground = document.querySelector('.tetris-background');
    if (tetrisBackground) {
        if (window.scrollY > window.innerHeight * 2) {
            if (tetrisBlocksAnimating) {
                tetrisBackground.style.opacity = '0.5';
                tetrisBlocksAnimating = false;
            }
        } else {
            if (!tetrisBlocksAnimating) {
                tetrisBackground.style.opacity = '1';
                tetrisBlocksAnimating = true;
            }
        }
    }
});

// Tetris piece rotation effect on section change
function addTetrisRotation() {
    const contentSections = document.querySelectorAll('.content-section');
    contentSections.forEach((section, index) => {
        section.style.setProperty('--rotation', `${index * 2}deg`);
    });
}

addTetrisRotation();

console.log('%c🎮 Welcome to Mayukha\'s Tetris-themed Portfolio! 🎮', 'color: #00f0f1; font-size: 16px; font-weight: bold;');
console.log('%cTip: Use arrow keys to navigate between sections!', 'color: #cc00ff; font-size: 12px;');
