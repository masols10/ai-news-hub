# 🤖 AI News Hub

A modern, responsive website to track the latest AI news and developments. Built with React, Vite, and Tailwind CSS.

## Features

✨ **Latest AI News** - Stay updated with the most recent developments in artificial intelligence
📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
🌙 **Dark Mode Support** - Easy on the eyes with automatic dark mode detection
🔍 **Search Functionality** - Quickly find news articles by keyword
📂 **Category Filtering** - Browse news by categories like LLMs, Computer Vision, Robotics, AI Ethics, and more
⚡ **Fast Performance** - Built with Vite for instant page loads
🎨 **Clean UI** - Modern, intuitive interface using Tailwind CSS

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **HTTP Client**: Axios
- **Package Manager**: npm

## Project Structure

```
src/
├── App.jsx                 # Main app component
├── App.css                 # App styles
├── index.css               # Global styles with Tailwind
├── main.jsx                # Entry point
├── components/
│   └── NewsCard.jsx        # Individual news card component
└── services/
    └── newsService.js      # News data and utilities
```

## Getting Started

### Prerequisites

- Node.js 18+ (installed via nvm)
- npm 11+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will start at `http://localhost:5173`

## Usage

1. **Browse News**: The app loads with the latest AI news articles
2. **Filter by Category**: Click category buttons to filter news by topic
3. **Search**: Use the search bar to find specific articles
4. **Read Full Article**: Click "Read More" to open the article in a new tab
5. **Dark Mode**: Automatically adapts to your system's dark mode preference

## Available Categories

- All News
- Large Language Models
- Computer Vision
- Robotics
- AI Ethics
- Healthcare AI
- Open Source AI
- Protein Folding
- AI Safety

## Integrating Real News APIs

The app currently uses mock data. To integrate real news sources, replace the `fetchAINews()` function in `src/services/newsService.js` with actual API calls:

### Recommended Free APIs:
- **NewsAPI.org** - Comprehensive news coverage
- **RSS Feeds** - Parse RSS feeds from AI news sources
- **Google News API** - Official news API
- **Custom RSS Parser** - Parse feeds from tech blogs

Example integration:
```javascript
export async function fetchAINews(category = "all") {
  try {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${category}&sortBy=publishedAt`,
      {
        headers: { 'X-API-Key': process.env.NEWS_API_KEY }
      }
    );
    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
}
```

## Customization

### Colors and Styling

Modify the default theme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      // Add custom colors here
    }
  }
}
```

### Adding New Categories

Update the `categories` array in `src/services/newsService.js`:
```javascript
export const categories = [
  "All News",
  "Your New Category",
  // ...
];
```

## Development

### Start Development Server
```bash
npm run dev
```

### Hot Module Replacement (HMR)
Changes to source files are automatically reflected in the browser.

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## Performance

- Vite ensures fast build times and instant HMR
- Tailwind CSS is tree-shaken, resulting in minimal CSS
- Production bundle is gzip-compressed to ~63KB

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Integrate real-time news APIs
- [ ] Add bookmark/save functionality
- [ ] Implement user preferences and settings
- [ ] Add RSS feed subscriptions
- [ ] Create mobile app version
- [ ] Add AI-powered news summarization
- [ ] Implement notification system
- [ ] Add social sharing features

## License

MIT

## Contributing

Contributions are welcome! Feel free to fork, make improvements, and submit pull requests.

## Support

For issues, questions, or suggestions, please open an issue or contact the maintainer.

---

**Happy news browsing! 🚀**
