import { CalculatorDef } from './calc/schemas';

/**
 * SEO configuration for OpenCalc Pro
 */
export const seoConfig = {
  siteName: 'OpenCalc Pro',
  siteDescription: 'Free online calculators for finance, health, math, and more. Professional-grade calculations made simple.',
  siteUrl: 'https://opencalcpro.com',
  siteImage: '/og-image.png',
  twitterHandle: '@opencalcpro',
  defaultLocale: 'en-US'
};

/**
 * Generate page title
 */
export function generateTitle(
  title?: string,
  calculator?: CalculatorDef<any, any>
): string {
  if (title) {
    return `${title} - ${seoConfig.siteName}`;
  }
  
  if (calculator) {
    return `${calculator.title} - ${seoConfig.siteName}`;
  }
  
  return seoConfig.siteName;
}

/**
 * Generate meta description
 */
export function generateDescription(
  description?: string,
  calculator?: CalculatorDef<any, any>
): string {
  if (description) {
    return description;
  }
  
  if (calculator?.seo?.metaDescription) {
    return calculator.seo.metaDescription;
  }
  
  if (calculator) {
    return `${calculator.description} Use our free ${calculator.title.toLowerCase()} for accurate calculations.`;
  }
  
  return seoConfig.siteDescription;
}

/**
 * Generate canonical URL
 */
export function generateCanonical(path: string): string {
  return `${seoConfig.siteUrl}${path}`;
}

/**
 * Generate Open Graph meta tags
 */
export function generateOpenGraph(
  title: string,
  description: string,
  url: string,
  image?: string,
  type: 'website' | 'article' = 'website'
): Record<string, string> {
  return {
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:type': type,
    'og:image': image || seoConfig.siteImage,
    'og:site_name': seoConfig.siteName,
    'og:locale': seoConfig.defaultLocale
  };
}

/**
 * Generate Twitter Card meta tags
 */
export function generateTwitterCard(
  title: string,
  description: string,
  image?: string,
  cardType: 'summary' | 'summary_large_image' = 'summary_large_image'
): Record<string, string> {
  return {
    'twitter:card': cardType,
    'twitter:site': seoConfig.twitterHandle,
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image || seoConfig.siteImage
  };
}

/**
 * Generate structured data for calculator
 */
export function generateCalculatorStructuredData(
  calculator: CalculatorDef<any, any>,
  url: string
): any {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calculator.title,
    description: calculator.description,
    url: url,
    applicationCategory: 'CalculatorApplication',
    operatingSystem: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD'
    },
    provider: {
      '@type': 'Organization',
      name: seoConfig.siteName,
      url: seoConfig.siteUrl
    }
  };

  return structuredData;
}

/**
 * Generate breadcrumb structured data
 */
export function generateBreadcrumbStructuredData(
  items: Array<{ name: string; url: string }>
): any {
  const breadcrumbItems = items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems
  };
}

/**
 * Generate FAQ structured data
 */
export function generateFAQStructuredData(
  faqs: Array<{ q: string; a: string }>
): any {
  const faqItems = faqs.map(faq => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a
    }
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems
  };
}

/**
 * Generate website structured data
 */
export function generateWebsiteStructuredData(): any {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seoConfig.siteName,
    description: seoConfig.siteDescription,
    url: seoConfig.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${seoConfig.siteUrl}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

/**
 * Generate organization structured data
 */
export function generateOrganizationStructuredData(): any {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    logo: `${seoConfig.siteUrl}/logo.png`,
    sameAs: [
      'https://twitter.com/opencalcpro',
      'https://github.com/opencalcpro'
    ]
  };
}

/**
 * Generate sitemap entries for calculators
 */
export function generateSitemapEntries(
  calculators: CalculatorDef<any, any>[],
  baseUrl: string = seoConfig.siteUrl
): Array<{
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}> {
  const entries = [
    {
      url: `${baseUrl}/`,
      changefreq: 'daily' as const,
      priority: 1.0
    },
    {
      url: `${baseUrl}/search`,
      changefreq: 'weekly' as const,
      priority: 0.8
    }
  ];

  // Add category pages
  const categories = [...new Set(calculators.map(calc => calc.category))];
  categories.forEach(category => {
    entries.push({
      url: `${baseUrl}/${category}`,
      changefreq: 'weekly' as const,
      priority: 0.7
    });
  });

  // Add calculator pages
  calculators.forEach(calculator => {
    entries.push({
      url: `${baseUrl}/${calculator.category}/${calculator.slug}`,
      changefreq: 'monthly' as const,
      priority: 0.6
    });
  });

  // Add static pages
  const staticPages = ['about', 'privacy', 'terms', 'contact'];
  staticPages.forEach(page => {
    entries.push({
      url: `${baseUrl}/${page}`,
      changefreq: 'yearly' as const,
      priority: 0.3
    });
  });

  return entries;
}

/**
 * Generate robots.txt content
 */
export function generateRobotsTxt(
  sitemapUrl?: string,
  disallowPaths: string[] = ['/api/', '/admin/']
): string {
  let robots = 'User-agent: *\n';
  
  disallowPaths.forEach(path => {
    robots += `Disallow: ${path}\n`;
  });
  
  robots += '\nAllow: /\n';
  
  if (sitemapUrl) {
    robots += `Sitemap: ${sitemapUrl}\n`;
  }
  
  return robots;
}

/**
 * Generate meta tags for a page
 */
export function generateMetaTags(
  title: string,
  description: string,
  url: string,
  image?: string,
  calculator?: CalculatorDef<any, any>
): Record<string, string> {
  const meta: Record<string, string> = {
    title: generateTitle(title, calculator),
    description: generateDescription(description, calculator),
    'canonical': generateCanonical(url),
    'robots': 'index, follow',
    'viewport': 'width=device-width, initial-scale=1',
    'charset': 'utf-8'
  };

  // Open Graph tags
  const ogTags = generateOpenGraph(
    meta.title,
    meta.description,
    meta.canonical,
    image
  );
  Object.assign(meta, ogTags);

  // Twitter Card tags
  const twitterTags = generateTwitterCard(
    meta.title,
    meta.description,
    image
  );
  Object.assign(meta, twitterTags);

  return meta;
}

/**
 * Generate calculator-specific meta tags
 */
export function generateCalculatorMetaTags(
  calculator: CalculatorDef<any, any>,
  url: string
): Record<string, string> {
  const title = generateTitle(undefined, calculator);
  const description = generateDescription(undefined, calculator);
  
  const meta = generateMetaTags(title, description, url, undefined, calculator);
  
  // Add calculator-specific tags
  meta['keywords'] = `${calculator.title}, calculator, ${calculator.category}, online calculator, free calculator`;
  meta['author'] = seoConfig.siteName;
  
  return meta;
}

/**
 * Generate JSON-LD structured data for a page
 */
export function generateStructuredData(
  type: 'calculator' | 'website' | 'breadcrumb' | 'faq',
  data: any
): string {
  let structuredData: any;

  switch (type) {
    case 'calculator':
      structuredData = generateCalculatorStructuredData(data.calculator, data.url);
      break;
    case 'website':
      structuredData = generateWebsiteStructuredData();
      break;
    case 'breadcrumb':
      structuredData = generateBreadcrumbStructuredData(data.items);
      break;
    case 'faq':
      structuredData = generateFAQStructuredData(data.faqs);
      break;
    default:
      structuredData = {};
  }

  return JSON.stringify(structuredData);
}

/**
 * Generate page-specific structured data
 */
export function generatePageStructuredData(
  pageType: 'home' | 'category' | 'calculator' | 'search',
  data: any
): string[] {
  const structuredData: string[] = [];

  // Always include website structured data
  structuredData.push(generateStructuredData('website', {}));

  switch (pageType) {
    case 'home':
      structuredData.push(generateOrganizationStructuredData());
      break;
    case 'category':
      if (data.breadcrumbs) {
        structuredData.push(generateStructuredData('breadcrumb', { items: data.breadcrumbs }));
      }
      break;
    case 'calculator':
      structuredData.push(generateStructuredData('calculator', data));
      if (data.calculator.seo?.faq) {
        structuredData.push(generateStructuredData('faq', { faqs: data.calculator.seo.faq }));
      }
      if (data.breadcrumbs) {
        structuredData.push(generateStructuredData('breadcrumb', { items: data.breadcrumbs }));
      }
      break;
    case 'search':
      // Search pages don't need additional structured data
      break;
  }

  return structuredData;
}
