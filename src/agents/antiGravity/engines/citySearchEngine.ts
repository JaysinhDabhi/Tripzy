import Fuse from 'fuse.js';
import { cities, CityData } from '../../../data/cities';

class CitySearchEngine {
  private fuse: Fuse<CityData>;

  constructor() {
    const options = {
      keys: ['name', 'state', 'tags'],
      includeScore: true,
      threshold: 0.4, // Lower threshold = closer match
      distance: 100,
      minMatchCharLength: 2,
    };
    this.fuse = new Fuse(cities, options);
  }

  public search(query: string): CityData[] {
    if (!query) {
      // Return some popular default destinations if query is empty
      return cities.slice(0, 5); 
    }
    
    const results = this.fuse.search(query);
    return results.map(result => result.item);
  }
}

export const citySearchEngine = new CitySearchEngine();
