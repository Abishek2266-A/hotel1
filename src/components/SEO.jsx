import { useEffect } from 'react';

/**
 * Reusable SEO component to dynamically update HTML meta tags for standard search engines.
 * 
 * @param {string} title - The page title
 * @param {string} description - The meta description
 * @param {string} keywords - The comma-separated meta keywords
 * @param {string} ogImage - Optional preview image URL for social media cards
 */
export default function SEO({ title, description, keywords, ogImage }) {
  useEffect(() => {
    // 1. Update document title
    const formattedTitle = `${title} | Aura Grand Resort & Spa`;
    document.title = formattedTitle;

    // Helper function to create or update meta tags
    const updateMetaTag = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Update meta description
    if (description) {
      updateMetaTag('name', 'description', description);
      updateMetaTag('property', 'og:description', description);
      updateMetaTag('property', 'twitter:description', description);
    }

    // 3. Update meta keywords
    if (keywords) {
      updateMetaTag('name', 'keywords', keywords);
    }

    // 4. Update OpenGraph titles
    updateMetaTag('property', 'og:title', formattedTitle);
    updateMetaTag('property', 'twitter:title', formattedTitle);

    // 5. Update OpenGraph image
    if (ogImage) {
      updateMetaTag('property', 'og:image', ogImage);
    }

    // 6. Update canonical URL link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', window.location.href);

  }, [title, description, keywords, ogImage]);

  return null; // This component doesn't render any UI
}
