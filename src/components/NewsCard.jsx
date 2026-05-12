export function NewsCard({ article }) {
  const openArticle = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer border border-gray-200 dark:border-gray-700">
      {article.image && (
        <div className="w-full h-40 bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 px-2 py-1 rounded">
            {article.source}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {new Date(article.date).toLocaleDateString()}
          </span>
        </div>
        
        <h3 
          onClick={() => openArticle(article.url)}
          className="font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 hover:text-purple-600 dark:hover:text-purple-400"
        >
          {article.title}
        </h3>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
          {article.description}
        </p>
        
        <button
          onClick={() => openArticle(article.url)}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          Read More →
        </button>
      </div>
    </div>
  );
}
