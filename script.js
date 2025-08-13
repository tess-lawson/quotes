// Quote data - a curated collection of inspiring quotes with categories
const quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
        category: "success"
    },
    {
        text: "Life is what happens to you while you're busy making other plans.",
        author: "John Lennon",
        category: "life"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt",
        category: "motivation"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
        category: "success"
    },
    {
        text: "The only limit to our realization of tomorrow is our doubts of today.",
        author: "Franklin D. Roosevelt",
        category: "motivation"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        category: "motivation"
    },
    {
        text: "It does not matter how slowly you go as long as you do not stop.",
        author: "Confucius",
        category: "wisdom"
    },
    {
        text: "The journey of a thousand miles begins with one step.",
        author: "Lao Tzu",
        category: "wisdom"
    },
    {
        text: "Happiness is not something ready-made. It comes from your own actions.",
        author: "Dalai Lama",
        category: "happiness"
    },
    {
        text: "The best way to predict the future is to create it.",
        author: "Peter Drucker",
        category: "success"
    },
    {
        text: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson",
        category: "motivation"
    },
    {
        text: "The only person you are destined to become is the person you decide to be.",
        author: "Ralph Waldo Emerson",
        category: "wisdom"
    },
    {
        text: "Everything you've ever wanted is on the other side of fear.",
        author: "George Addair",
        category: "motivation"
    },
    {
        text: "Success usually comes to those who are too busy to be looking for it.",
        author: "Henry David Thoreau",
        category: "success"
    },
    {
        text: "The mind is everything. What you think you become.",
        author: "Buddha",
        category: "wisdom"
    },
    {
        text: "The only impossible journey is the one you never begin.",
        author: "Tony Robbins",
        category: "motivation"
    },
    {
        text: "In the middle of difficulty lies opportunity.",
        author: "Albert Einstein",
        category: "wisdom"
    },
    {
        text: "The way to get started is to quit talking and begin doing.",
        author: "Walt Disney",
        category: "success"
    },
    {
        text: "Your time is limited, don't waste it living someone else's life.",
        author: "Steve Jobs",
        category: "life"
    },
    {
        text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
        author: "Nelson Mandela",
        category: "motivation"
    },
    {
        text: "Life is 10% what happens to me and 90% of how I react to it.",
        author: "Charles R. Swindoll",
        category: "life"
    },
    {
        text: "The only way to have a good day is to start it with a positive attitude.",
        author: "Unknown",
        category: "happiness"
    },
    {
        text: "What you get by achieving your goals is not as important as what you become by achieving your goals.",
        author: "Zig Ziglar",
        category: "success"
    },
    {
        text: "The best revenge is massive success.",
        author: "Frank Sinatra",
        category: "success"
    },
    {
        text: "I did it my way.",
        author: "Frank Sinatra",
        category: "life"
    },
    {
        text: "A rose by any other name would smell as sweet.",
        author: "William Shakespeare",
        category: "wisdom"
    },
    {
        text: "All that glitters is not gold.",
        author: "William Shakespeare",
        category: "wisdom"
    },
    {
        text: "To be, or not to be, that is the question.",
        author: "William Shakespeare",
        category: "wisdom"
    },
    {
        text: "The unexamined life is not worth living.",
        author: "Socrates",
        category: "wisdom"
    },
    {
        text: "I think, therefore I am.",
        author: "René Descartes",
        category: "wisdom"
    },
    {
        text: "Man is born free, and everywhere he is in chains.",
        author: "Jean-Jacques Rousseau",
        category: "wisdom"
    }
];

// Categories
const categories = [
    { id: 'all', name: 'All Quotes', color: '#667eea' },
    { id: 'motivation', name: 'Motivation', color: '#48bb78' },
    { id: 'success', name: 'Success', color: '#ed8936' },
    { id: 'wisdom', name: 'Wisdom', color: '#9f7aea' },
    { id: 'life', name: 'Life', color: '#f56565' },
    { id: 'happiness', name: 'Happiness', color: '#38b2ac' }
];

// DOM elements
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const shareBtn = document.getElementById('share-btn');
const buttonText = document.querySelector('.button-text');
const loadingSpinner = document.querySelector('.loading-spinner');

// Track current quote and statistics
let currentQuote = null;
let quoteCounter = 0;
let favoriteQuotes = JSON.parse(localStorage.getItem('favoriteQuotes')) || [];
let quoteHistory = JSON.parse(localStorage.getItem('quoteHistory')) || [];
let currentCategory = 'all';
let currentTheme = localStorage.getItem('theme') || 'light';

// Initialize theme
function initTheme() {
    document.body.setAttribute('data-theme', currentTheme);
    updateThemeButton();
}

// Toggle theme
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeButton();
}

// Update theme button
function updateThemeButton() {
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.textContent = currentTheme === 'light' ? '🌙' : '☀️';
        themeBtn.title = currentTheme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    }
}

// Filter quotes by category
function filterQuotesByCategory(category) {
    currentCategory = category;
    updateCategoryButtons();
    
    if (category === 'all') {
        return quotes;
    } else {
        return quotes.filter(quote => quote.category === category);
    }
}

// Update category buttons
function updateCategoryButtons() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        if (btn.dataset.category === currentCategory) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Add quote to history
function addToHistory(quote) {
    // Remove if already exists (to avoid duplicates)
    quoteHistory = quoteHistory.filter(q => 
        !(q.text === quote.text && q.author === quote.author)
    );
    
    // Add to beginning of array
    quoteHistory.unshift({
        ...quote,
        timestamp: new Date().toISOString()
    });
    
    // Keep only last 10 quotes
    if (quoteHistory.length > 10) {
        quoteHistory = quoteHistory.slice(0, 10);
    }
    
    localStorage.setItem('quoteHistory', JSON.stringify(quoteHistory));
    updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
    const historyContainer = document.getElementById('history-container');
    if (!historyContainer) return;
    
    if (quoteHistory.length === 0) {
        historyContainer.innerHTML = '<p class="no-history">No quote history yet. Generate some quotes to see your history!</p>';
        return;
    }
    
    historyContainer.innerHTML = quoteHistory.map((quote, index) => `
        <div class="history-item" data-index="${index}">
            <blockquote>
                <p>"${quote.text}"</p>
                <cite>- ${quote.author}</cite>
            </blockquote>
            <span class="history-time">${formatTime(quote.timestamp)}</span>
        </div>
    `).join('');
    
    // Add click listeners to history items
    const historyItems = historyContainer.querySelectorAll('.history-item');
    historyItems.forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            const quote = quoteHistory[index];
            displayQuote(quote);
            showNotification('Quote loaded from history!', 'info');
        });
    });
}

// Format timestamp
function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
        return 'Just now';
    } else if (diffInHours < 24) {
        return `${Math.floor(diffInHours)}h ago`;
    } else {
        return date.toLocaleDateString();
    }
}

// Display quote (separate function for reusability)
function displayQuote(quote) {
    currentQuote = quote;
    
    // Add fade-out effect
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        // Update the quote
        quoteText.querySelector('p').textContent = quote.text;
        quoteAuthor.textContent = `- ${quote.author}`;
        
        // Update favorite button state
        const favoriteBtn = document.getElementById('favorite-btn');
        if (favoriteBtn) {
            const quoteId = `${quote.text}-${quote.author}`;
            const isFavorite = favoriteQuotes.some(q => `${q.text}-${q.author}` === quoteId);
            favoriteBtn.textContent = isFavorite ? '❤️' : '🤍';
        }
        
        // Add fade-in effect
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
        
        // Add animation class
        quoteText.classList.add('fade-in');
        quoteAuthor.classList.add('fade-in');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            quoteText.classList.remove('fade-in');
            quoteAuthor.classList.remove('fade-in');
        }, 500);
    }, 200);
}

// Save/remove favorite quote
function toggleFavorite() {
    if (!currentQuote) {
        showNotification('Generate a quote first!', 'warning');
        return;
    }
    
    const favoriteBtn = document.getElementById('favorite-btn');
    const quoteId = `${currentQuote.text}-${currentQuote.author}`;
    const isFavorite = favoriteQuotes.some(q => `${q.text}-${q.author}` === quoteId);
    
    if (isFavorite) {
        // Remove from favorites
        favoriteQuotes = favoriteQuotes.filter(q => `${q.text}-${q.author}` !== quoteId);
        favoriteBtn.textContent = '🤍';
        showNotification('Removed from favorites!', 'info');
    } else {
        // Add to favorites
        favoriteQuotes.push(currentQuote);
        favoriteBtn.textContent = '❤️';
        showNotification('Added to favorites!', 'success');
    }
    
    // Save to localStorage
    localStorage.setItem('favoriteQuotes', JSON.stringify(favoriteQuotes));
    updateFavoriteCount();
}

// Update favorite count display
function updateFavoriteCount() {
    const favoriteCountElement = document.getElementById('favorite-count');
    if (favoriteCountElement) {
        favoriteCountElement.textContent = `Favorites: ${favoriteQuotes.length}`;
    }
}

// Generate a random quote
function generateQuote() {
    // Show loading state
    generateBtn.disabled = true;
    buttonText.style.display = 'none';
    loadingSpinner.style.display = 'inline-block';
    
    // Simulate a small delay for better UX
    setTimeout(() => {
        const filteredQuotes = filterQuotesByCategory(currentCategory);
        
        if (filteredQuotes.length === 0) {
            showNotification('No quotes available in this category!', 'warning');
            generateBtn.disabled = false;
            buttonText.style.display = 'inline-block';
            loadingSpinner.style.display = 'none';
            return;
        }
        
        const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
        currentQuote = filteredQuotes[randomIndex];
        
        // Increment counter
        quoteCounter++;
        updateCounter();
        
        // Add to history
        addToHistory(currentQuote);
        
        // Display the quote
        displayQuote(currentQuote);
        
        // Reset button state
        generateBtn.disabled = false;
        buttonText.style.display = 'inline-block';
        loadingSpinner.style.display = 'none';
    }, 500);
}

// Update quote counter display
function updateCounter() {
    const counterElement = document.getElementById('quote-counter');
    if (counterElement) {
        counterElement.textContent = `Generated: ${quoteCounter}`;
    }
}

// Copy quote to clipboard
function copyQuote() {
    if (!currentQuote) {
        showNotification('Generate a quote first!', 'warning');
        return;
    }
    
    const quoteToCopy = `"${currentQuote.text}" - ${currentQuote.author}`;
    
    navigator.clipboard.writeText(quoteToCopy).then(() => {
        showNotification('Quote copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = quoteToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Quote copied to clipboard!', 'success');
    });
}

// Share quote
function shareQuote() {
    if (!currentQuote) {
        showNotification('Generate a quote first!', 'warning');
        return;
    }
    
    const shareText = `"${currentQuote.text}" - ${currentQuote.author}`;
    const shareUrl = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: 'Random Quote Generator',
            text: shareText,
            url: shareUrl
        }).catch(() => {
            showNotification('Sharing not supported in this browser', 'info');
        });
    } else {
        // Fallback: copy to clipboard with share message
        const fullShareText = `${shareText}\n\nShared from: ${shareUrl}`;
        navigator.clipboard.writeText(fullShareText).then(() => {
            showNotification('Quote shared! (copied to clipboard)', 'success');
        }).catch(() => {
            showNotification('Sharing not available', 'info');
        });
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : type === 'warning' ? '#ed8936' : '#4299e1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add animation keyframes if not already present
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Event listeners
generateBtn.addEventListener('click', generateQuote);
copyBtn.addEventListener('click', copyQuote);
shareBtn.addEventListener('click', shareQuote);

// Add event listeners for new features
document.addEventListener('DOMContentLoaded', () => {
    // Theme button
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }
    
    // Category buttons
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            filterQuotesByCategory(category);
            generateQuote(); // Generate a new quote from the selected category
        });
    });
    
    // Favorite button
    const favoriteBtn = document.getElementById('favorite-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', toggleFavorite);
    }
    
    // Initialize the app
    initTheme();
    updateCategoryButtons();
    updateHistoryDisplay();
    updateFavoriteCount();
    
    // Small delay for better user experience
    setTimeout(() => {
        generateQuote();
    }, 500);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        generateQuote();
    }
});

// Add smooth transitions to quote elements
quoteText.style.transition = 'opacity 0.3s ease';
quoteAuthor.style.transition = 'opacity 0.3s ease';
