/*
 * AuctionPropertyToday - Vercel Speed Insights Integration
 * Tracks Core Web Vitals and performance metrics
 */

(function() {
  // Load Speed Insights from CDN and inject into the page
  function initSpeedInsights() {
    // Check if we're on Vercel environment or if user wants to track locally
    const isProduction = window.location.hostname !== 'localhost' && 
                        window.location.hostname !== '127.0.0.1';
    
    // Import the injectSpeedInsights function from CDN
    import('https://cdn.jsdelivr.net/npm/@vercel/speed-insights@2/+esm')
      .then((module) => {
        const { injectSpeedInsights } = module;
        
        // Initialize Speed Insights
        injectSpeedInsights({
          // Enable debug mode in development
          debug: !isProduction,
          // Optional: Sample rate (default 1 = 100%)
          // sampleRate: 1,
          // Optional: Modify data before sending
          // beforeSend: (data) => {
          //   console.log('Speed Insights data:', data);
          //   return data;
          // }
        });
        
        if (!isProduction) {
          console.log('✓ Vercel Speed Insights initialized (debug mode)');
        }
      })
      .catch((error) => {
        console.warn('Speed Insights failed to load:', error);
      });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSpeedInsights);
  } else {
    initSpeedInsights();
  }
})();
