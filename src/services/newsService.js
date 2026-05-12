// Mock AI News Data - Fallback when API fails
export const mockNewsData = [
  {
    id: 1,
    title: "OpenAI Releases GPT-5 with Enhanced Reasoning Capabilities",
    description: "OpenAI announces the latest version of GPT with improved reasoning, context understanding, and multimodal capabilities.",
    source: "TechCrunch",
    date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    url: "https://techcrunch.com",
    image: "https://images.unsplash.com/photo-1677442d019cecf8666cd7ff2cc0a0fe?w=500&h=300&fit=crop",
    category: "Large Language Models"
  },
  {
    id: 2,
    title: "Google DeepMind Breaks AlphaFold Record with New Protein Structure Prediction",
    description: "DeepMind's latest model can predict protein structures with unprecedented accuracy, advancing biological research.",
    source: "Nature",
    date: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    url: "https://nature.com",
    image: "https://images.unsplash.com/photo-1635070041078-e5dc7dccc51a?w=500&h=300&fit=crop",
    category: "Protein Folding"
  },
  {
    id: 3,
    title: "Meta's Llama 3 Now Available for Research and Development",
    description: "Meta open-sources its latest language model, enabling researchers and developers to build on advanced AI technology.",
    source: "Meta Blog",
    date: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    url: "https://meta.com",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
    category: "Open Source AI"
  },
  {
    id: 4,
    title: "Anthropic Launches Claude 4 with Improved Safety Features",
    description: "The new Claude model includes enhanced safety mechanisms and better alignment with human values.",
    source: "Anthropic",
    date: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    url: "https://anthropic.com",
    image: "https://images.unsplash.com/photo-1620712014215-c8ee92d4c186?w=500&h=300&fit=crop",
    category: "AI Safety"
  },
  {
    id: 5,
    title: "Major AI Ethics Framework Adopted by Tech Giants",
    description: "Leading AI companies commit to new ethics standards for responsible AI development and deployment.",
    source: "AI Ethics News",
    date: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    url: "https://aiethics.news",
    image: "https://images.unsplash.com/photo-1621905167918-48416bd8575a?w=500&h=300&fit=crop",
    category: "AI Ethics"
  },
  {
    id: 6,
    title: "New Startup Uses AI to Revolutionize Drug Discovery",
    description: "An AI-powered platform accelerates the drug discovery process, reducing development time by 40%.",
    source: "VentureBeat",
    date: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    url: "https://venturebeat.com",
    image: "https://images.unsplash.com/photo-1576091160550-112173f7f869?w=500&h=300&fit=crop",
    category: "Healthcare AI"
  }
];

export const categories = [
  "All News",
  "Large Language Models",
  "Computer Vision",
  "Robotics",
  "AI Ethics",
  "Healthcare AI",
  "Open Source AI",
  "Protein Folding",
  "AI Safety"
];

// Category keywords for API queries
const categoryKeywords = {
  "All News": "artificial intelligence",
  "Large Language Models": "GPT OR LLM OR transformer OR language model",
  "Computer Vision": "computer vision OR image recognition OR visual AI",
  "Robotics": "robotics OR robot OR automation",
  "AI Ethics": "AI ethics OR responsible AI OR fairness",
  "Healthcare AI": "healthcare AI OR medical AI OR biotech",
  "Open Source AI": "open source AI OR github OR tensorflow OR pytorch",
  "Protein Folding": "protein folding OR alphafold OR structure prediction",
  "AI Safety": "AI safety OR alignment OR security"
};

// Map API response to our data structure
function mapArticleData(article, index) {
  return {
    id: index + 1,
    title: article.title,
    description: article.description || article.content || "No description available",
    source: article.source?.name || "Unknown",
    date: new Date(article.publishedAt || Date.now()),
    url: article.url,
    image: article.urlToImage || "https://images.unsplash.com/photo-1677442d019cecf8666cd7ff2cc0a0fe?w=500&h=300&fit=crop",
    category: "AI News"
  };
}

// Fetch from NewsAPI.org (Free tier: 100 requests/day)
async function fetchFromNewsAPI(category = "All News") {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  
  if (!apiKey) {
    console.warn("NewsAPI key not found. Using mock data. Set VITE_NEWS_API_KEY in .env");
    return null;
  }

  try {
    const query = categoryKeywords[category] || categoryKeywords["All News"];
    const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&language=en&pageSize=20&apiKey=${apiKey}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.articles && data.articles.length > 0) {
      return data.articles.map(mapArticleData);
    }
  } catch (error) {
    console.error("NewsAPI fetch failed:", error);
  }

  return null;
}

// Main function to fetch AI news
export async function fetchAINews(category = "All News") {
  try {
    // Try to fetch from real API first
    const realNews = await fetchFromNewsAPI(category);
    
    if (realNews && realNews.length > 0) {
      return realNews;
    }

    // Fallback to mock data if API fails or returns no results
    console.log("Using mock data as fallback");
    if (category === "All News") {
      return mockNewsData;
    }
    return mockNewsData.filter(article => article.category === category);
  } catch (error) {
    console.error("Error fetching news:", error);
    // Always return mock data as last resort
    return mockNewsData;
  }
}

// Function to search news articles
export function searchNews(articles, query) {
  const lowercaseQuery = query.toLowerCase();
  return articles.filter(article =>
    article.title.toLowerCase().includes(lowercaseQuery) ||
    article.description.toLowerCase().includes(lowercaseQuery)
  );
}
