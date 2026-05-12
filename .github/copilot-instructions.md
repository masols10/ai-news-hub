# AI News Hub - Project Instructions

A modern React-based AI news aggregator with real-time updates, category filtering, and search functionality.

## Project Setup

This project uses:
- **Node.js**: v24.15.0 (managed via NVM)
- **Package Manager**: npm v11.12.1
- **React**: 18.x with Vite
- **Styling**: Tailwind CSS v4
- **CSS Framework**: Tailwind + PostCSS

## Development Workflow

### Prerequisites
- Node.js 18+ (use NVM)
- npm 11+

### Starting Development Server

```bash
source ~/.nvm/nvm.sh
npm run dev
```

Server runs on: `http://localhost:5173`

### Building for Production

```bash
source ~/.nvm/nvm.sh
npm run build
```

Output: `dist/` directory with optimized bundles

### Project Structure

```
src/
├── components/        # React components
│   └── NewsCard.jsx   # Individual news card
├── services/          # Business logic
│   └── newsService.js # News data management
├── App.jsx            # Main app component
├── main.jsx           # Entry point
├── index.css          # Global styles
└── App.css            # App-specific styles

.github/
└── copilot-instructions.md  # This file
```

## Key Features Implemented

1. **News Display**: Grid layout with responsive design
2. **Category Filtering**: Filter by AI topics
3. **Search**: Find articles by keyword
4. **Dark Mode**: Automatic system preference detection
5. **Responsive**: Mobile-first design
6. **Performance**: Vite for fast builds, Tailwind for optimized CSS

## API Integration Notes

Currently using mock data. To integrate real APIs:

1. Update `src/services/newsService.js`
2. Recommended free APIs:
   - NewsAPI.org
   - Google News API
   - Custom RSS feed parser
3. Set environment variables for API keys in `.env`

## Common Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run build  # Shows any compilation errors
```

## Troubleshooting

### npm command not found
```bash
source ~/.nvm/nvm.sh
```

### Tailwind CSS not working
Ensure `@tailwindcss/postcss` is installed:
```bash
npm install -D @tailwindcss/postcss
```

### Build errors
1. Clear node_modules and cache:
   ```bash
   rm -rf node_modules package-lock.json dist
   npm install
   ```
2. Run build to see specific errors:
   ```bash
   npm run build
   ```

## Performance Metrics

- Build time: ~600ms
- Dev bundle: ~197KB (62KB gzip)
- CSS: ~18KB (4.5KB gzip)

## Browser Compatibility

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: Latest versions

## Git Workflow

Project is version-controlled with Git. Key branches:
- `main`: Production-ready code
- Feature branches for new features

## Future Enhancements

- Integrate real-time news APIs
- Add bookmark functionality
- Implement user settings
- Create PWA version
- Add notification system
- AI-powered summarization

## Dependencies

Core dependencies:
- react: ^18
- react-dom: ^18
- vite: ^8

Dev dependencies:
- tailwindcss: Latest
- @tailwindcss/postcss
- postcss
- autoprefixer
- axios

## Support & Documentation

- React: https://react.dev
- Vite: https://vite.dev
- Tailwind: https://tailwindcss.com
- Axios: https://axios-http.com
