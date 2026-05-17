import { HotelData } from './budgetFilterEngine';

export interface ScoredHotel extends HotelData {
  score: number;
  matchReason: string;
}

class RecommendationEngine {
  public rankHotels(affordableHotels: HotelData[], maxPricePerNight: number): ScoredHotel[] {
    if (!affordableHotels || affordableHotels.length === 0) return [];

    return affordableHotels.map(hotel => {
      let score = 0;
      let matchReason = '';

      // 1. Rating Score (Max 50 points)
      // Normalizing rating (0-5) to (0-50)
      score += (hotel.rating / 5) * 50;

      // 2. Value for Money Score (Max 50 points)
      // Closer to budget without exceeding is better, but extremely cheap might be low quality.
      // Let's assume a "sweet spot" is around 70-90% of the allocated max budget.
      const priceRatio = hotel.pricePerNight / maxPricePerNight;
      
      if (priceRatio > 0.7 && priceRatio <= 1.0) {
        score += 50;
        matchReason = 'Perfect budget match with high ratings';
      } else if (priceRatio > 0.4 && priceRatio <= 0.7) {
        score += 40;
        matchReason = 'Great value for money';
      } else if (priceRatio <= 0.4) {
        score += 30; // Too cheap might mean compromised quality, but still affordable
        matchReason = 'Very economical choice';
      }

      // Add a slight boost for highly rated affordable options
      if (hotel.rating >= 4.5 && priceRatio <= 0.8) {
          score += 10;
          matchReason = 'Exceptional value and highly rated';
      }

      return {
        ...hotel,
        score: Math.min(score, 100), // Cap at 100
        matchReason: matchReason || 'Good choice for your budget'
      };
    }).sort((a, b) => b.score - a.score); // Sort descending by score
  }
}

export const recommendationEngine = new RecommendationEngine();
