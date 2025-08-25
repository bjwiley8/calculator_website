import Fuse from 'fuse.js';
import { CalculatorDef } from '../calc/schemas';

/**
 * Search configuration for Fuse.js
 */
const searchConfig: Fuse.IFuseOptions<CalculatorDef<any, any>> = {
  keys: [
    { name: 'title', weight: 0.4 },
    { name: 'description', weight: 0.3 },
    { name: 'category', weight: 0.2 },
    { name: 'id', weight: 0.1 }
  ],
  threshold: 0.3,
  includeScore: true,
  includeMatches: true,
  minMatchCharLength: 2,
  shouldSort: true,
  findAllMatches: true
};

/**
 * Search index for calculators
 */
export class CalculatorSearchIndex {
  private fuse: Fuse<CalculatorDef<any, any>>;
  private calculators: CalculatorDef<any, any>[];

  constructor(calculators: CalculatorDef<any, any>[]) {
    this.calculators = calculators;
    this.fuse = new Fuse(calculators, searchConfig);
  }

  /**
   * Search calculators by query
   */
  search(query: string, options?: {
    limit?: number;
    category?: string;
    threshold?: number;
  }): Array<{
    item: CalculatorDef<any, any>;
    score?: number;
    matches?: Fuse.FuseResultMatch[];
  }> {
    if (!query.trim()) {
      return this.calculators.map(calc => ({ item: calc }));
    }

    // Apply category filter if specified
    let searchableCalculators = this.calculators;
    if (options?.category) {
      searchableCalculators = this.calculators.filter(calc => calc.category === options.category);
    }

    // Create a new Fuse instance with filtered calculators
    const fuse = new Fuse(searchableCalculators, {
      ...searchConfig,
      threshold: options?.threshold ?? searchConfig.threshold
    });

    const results = fuse.search(query);
    
    // Apply limit if specified
    if (options?.limit) {
      return results.slice(0, options.limit);
    }

    return results;
  }

  /**
   * Search by category
   */
  searchByCategory(category: string): CalculatorDef<any, any>[] {
    return this.calculators.filter(calc => calc.category === category);
  }

  /**
   * Get all categories
   */
  getCategories(): string[] {
    return [...new Set(this.calculators.map(calc => calc.category))];
  }

  /**
   * Get popular calculators (first 10)
   */
  getPopularCalculators(): CalculatorDef<any, any>[] {
    return this.calculators.slice(0, 10);
  }

  /**
   * Get recent calculators (placeholder - could be enhanced with usage tracking)
   */
  getRecentCalculators(): CalculatorDef<any, any>[] {
    return this.calculators.slice(0, 5);
  }

  /**
   * Get calculators by tags/keywords
   */
  searchByKeywords(keywords: string[]): CalculatorDef<any, any>[] {
    const lowerKeywords = keywords.map(k => k.toLowerCase());
    
    return this.calculators.filter(calc => {
      const searchText = `${calc.title} ${calc.description} ${calc.category}`.toLowerCase();
      return lowerKeywords.some(keyword => searchText.includes(keyword));
    });
  }

  /**
   * Get suggestions based on partial query
   */
  getSuggestions(query: string, limit: number = 5): string[] {
    if (!query.trim()) return [];

    const suggestions = new Set<string>();
    
    // Add calculator titles that start with the query
    this.calculators.forEach(calc => {
      if (calc.title.toLowerCase().startsWith(query.toLowerCase())) {
        suggestions.add(calc.title);
      }
    });

    // Add category matches
    this.calculators.forEach(calc => {
      if (calc.category.toLowerCase().includes(query.toLowerCase())) {
        suggestions.add(calc.category);
      }
    });

    // Add partial word matches
    const words = query.toLowerCase().split(' ');
    this.calculators.forEach(calc => {
      const searchText = `${calc.title} ${calc.description}`.toLowerCase();
      words.forEach(word => {
        if (word.length > 2 && searchText.includes(word)) {
          suggestions.add(word);
        }
      });
    });

    return Array.from(suggestions).slice(0, limit);
  }

  /**
   * Get related calculators
   */
  getRelatedCalculators(calculatorId: string, limit: number = 5): CalculatorDef<any, any>[] {
    const calculator = this.calculators.find(calc => calc.id === calculatorId);
    if (!calculator) return [];

    // Find calculators in the same category
    const sameCategory = this.calculators.filter(calc => 
      calc.id !== calculatorId && calc.category === calculator.category
    );

    return sameCategory.slice(0, limit);
  }

  /**
   * Update the search index with new calculators
   */
  updateIndex(calculators: CalculatorDef<any, any>[]): void {
    this.calculators = calculators;
    this.fuse = new Fuse(calculators, searchConfig);
  }

  /**
   * Get search statistics
   */
  getSearchStats(): {
    totalCalculators: number;
    categories: Record<string, number>;
    averageTitleLength: number;
    averageDescriptionLength: number;
  } {
    const categories: Record<string, number> = {};
    let totalTitleLength = 0;
    let totalDescriptionLength = 0;

    this.calculators.forEach(calc => {
      categories[calc.category] = (categories[calc.category] || 0) + 1;
      totalTitleLength += calc.title.length;
      totalDescriptionLength += calc.description.length;
    });

    return {
      totalCalculators: this.calculators.length,
      categories,
      averageTitleLength: Math.round(totalTitleLength / this.calculators.length),
      averageDescriptionLength: Math.round(totalDescriptionLength / this.calculators.length)
    };
  }
}

/**
 * Create a search index instance
 */
export function createSearchIndex(calculators: CalculatorDef<any, any>[]): CalculatorSearchIndex {
  return new CalculatorSearchIndex(calculators);
}

/**
 * Pre-built search weights for different query types
 */
export const searchWeights = {
  title: 0.4,
  description: 0.3,
  category: 0.2,
  id: 0.1
};

/**
 * Search presets for common queries
 */
export const searchPresets = {
  finance: ['mortgage', 'loan', 'interest', 'payment', 'investment', 'savings'],
  health: ['bmi', 'weight', 'body', 'health', 'fitness', 'calorie'],
  math: ['percentage', 'calculator', 'math', 'number', 'formula'],
  converter: ['convert', 'unit', 'temperature', 'length', 'weight'],
  construction: ['concrete', 'paint', 'building', 'construction', 'material'],
  datetime: ['date', 'time', 'calendar', 'schedule', 'duration']
};

/**
 * Enhanced search with preset matching
 */
export function enhancedSearch(
  searchIndex: CalculatorSearchIndex,
  query: string,
  options?: {
    limit?: number;
    category?: string;
    usePresets?: boolean;
  }
): Array<{
  item: CalculatorDef<any, any>;
  score?: number;
  matches?: Fuse.FuseResultMatch[];
  presetMatch?: string;
}> {
  const results = searchIndex.search(query, options);
  
  if (!options?.usePresets) {
    return results;
  }

  // Check for preset matches
  const lowerQuery = query.toLowerCase();
  let presetMatch: string | undefined;

  for (const [preset, keywords] of Object.entries(searchPresets)) {
    if (keywords.some(keyword => lowerQuery.includes(keyword))) {
      presetMatch = preset;
      break;
    }
  }

  // If preset match found, boost related results
  if (presetMatch) {
    return results.map(result => ({
      ...result,
      presetMatch,
      score: result.score ? result.score * 0.8 : undefined // Boost score
    }));
  }

  return results;
}

/**
 * Search with filters
 */
export function searchWithFilters(
  searchIndex: CalculatorSearchIndex,
  query: string,
  filters: {
    category?: string;
    minInputs?: number;
    maxInputs?: number;
    hasExamples?: boolean;
  }
): CalculatorDef<any, any>[] {
  let results = searchIndex.search(query).map(r => r.item);

  // Apply filters
  if (filters.category) {
    results = results.filter(calc => calc.category === filters.category);
  }

  if (filters.minInputs !== undefined) {
    results = results.filter(calc => calc.inputs.length >= filters.minInputs!);
  }

  if (filters.maxInputs !== undefined) {
    results = results.filter(calc => calc.inputs.length <= filters.maxInputs!);
  }

  if (filters.hasExamples) {
    results = results.filter(calc => calc.examples && calc.examples.length > 0);
  }

  return results;
}
