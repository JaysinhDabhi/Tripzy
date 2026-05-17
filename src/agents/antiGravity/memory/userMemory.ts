export interface UserPreferences {
  favoriteDestinations: string[];
  preferredBudget: string; // e.g., 'budget', 'mid-range', 'luxury'
  travelStyle: string;
}

export interface UserMemoryData {
  recentSearches: string[];
  preferences: UserPreferences;
}

class UserMemory {
  private readonly STORAGE_KEY = 'tripzy_user_memory';

  private getDefaultMemory(): UserMemoryData {
    return {
      recentSearches: [],
      preferences: {
        favoriteDestinations: [],
        preferredBudget: 'mid-range',
        travelStyle: 'balanced',
      }
    };
  }

  public getMemory(): UserMemoryData {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.warn('Error reading from localStorage', e);
    }
    return this.getDefaultMemory();
  }

  public saveMemory(data: UserMemoryData): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Error writing to localStorage', e);
    }
  }

  public addRecentSearch(searchQuery: string): void {
    if (!searchQuery) return;
    
    const memory = this.getMemory();
    // Remove if already exists to move it to the top
    const filteredSearches = memory.recentSearches.filter(s => s.toLowerCase() !== searchQuery.toLowerCase());
    
    memory.recentSearches = [searchQuery, ...filteredSearches].slice(0, 5); // Keep last 5
    this.saveMemory(memory);
  }

  public updatePreferences(newPrefs: Partial<UserPreferences>): void {
    const memory = this.getMemory();
    memory.preferences = { ...memory.preferences, ...newPrefs };
    this.saveMemory(memory);
  }
}

export const userMemory = new UserMemory();
