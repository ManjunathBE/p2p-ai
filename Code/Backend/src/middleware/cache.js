// Backend: middleware/cache.js
const cache = require('memory-cache');

const aiCacheMiddleware = (duration = 60) => {
  return (req, res, next) => {
    const key = `ai_${req.originalUrl}_${JSON.stringify(req.body)}`;
    const cachedResponse = cache.get(key);
    
    if (cachedResponse) {
      return res.json(cachedResponse);
    }
    
    // Override res.json to cache response
    const originalJson = res.json;
    res.json = function(data) {
      cache.put(key, data, duration * 1000);
      originalJson.call(this, data);
    };
    
    next();
  };
};

// Use for AI endpoints
router.post('/suggestions/vendors', aiCacheMiddleware(60), aiController.getVendorSuggestions);