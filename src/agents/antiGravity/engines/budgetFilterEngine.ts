export interface BudgetAllocation {
  total: number;
  hotel: number; // 40%
  travel: number; // 30%
  food: number; // 20%
  emergency: number; // 10%
}

export interface HotelData {
  id?: string;
  name: string;
  pricePerNight: number;
  rating: number;
  image: string;
}

class BudgetFilterEngine {
  public allocateBudget(totalBudget: number): BudgetAllocation {
    return {
      total: totalBudget,
      hotel: totalBudget * 0.40,
      travel: totalBudget * 0.30,
      food: totalBudget * 0.20,
      emergency: totalBudget * 0.10,
    };
  }

  public filterAffordableHotels(hotels: HotelData[], allocatedHotelBudget: number, nights: number): HotelData[] {
    if (!hotels || hotels.length === 0) return [];
    
    // We want to find hotels where (pricePerNight * nights) <= allocatedHotelBudget
    const maxPricePerNight = allocatedHotelBudget / nights;

    return hotels.filter(hotel => hotel.pricePerNight <= maxPricePerNight);
  }

  public categorizeHotels(hotels: HotelData[]) {
      // Categorize for UI display purposes
      const categorized = {
          Budget: [] as HotelData[],
          MidRange: [] as HotelData[],
          Luxury: [] as HotelData[]
      };

      hotels.forEach(hotel => {
          if (hotel.pricePerNight < 2000) categorized.Budget.push(hotel);
          else if (hotel.pricePerNight < 6000) categorized.MidRange.push(hotel);
          else categorized.Luxury.push(hotel);
      });

      return categorized;
  }
}

export const budgetFilterEngine = new BudgetFilterEngine();
