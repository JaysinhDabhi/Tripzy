import { CityData } from '../../../data/cities';

export interface Activity {
  time: string;
  title: string;
  description: string;
  estimatedCost: number;
}

export interface DayPlan {
  dayNumber: number;
  date?: string;
  activities: Activity[];
}

class ItineraryEngine {
  public generateItinerary(destination: CityData, days: number, travelStyle: string = 'balanced'): DayPlan[] {
    const itinerary: DayPlan[] = [];
    const isBeach = destination.tourismType.includes('Beach');
    const isMountain = destination.tourismType.includes('Mountains');

    for (let i = 1; i <= days; i++) {
      const activities: Activity[] = [];

      if (i === 1) {
        activities.push({
          time: '14:00',
          title: 'Arrival & Check-in',
          description: `Arrive at ${destination.name} and settle into your hotel.`,
          estimatedCost: 0
        });
        activities.push({
          time: '17:00',
          title: 'Local Exploration',
          description: isBeach ? 'Head to the nearest beach for sunset.' : 'Explore the local markets or city center.',
          estimatedCost: 500
        });
      } else if (i === days) {
        activities.push({
          time: '10:00',
          title: 'Souvenir Shopping',
          description: `Pick up local handicrafts and souvenirs from ${destination.name}.`,
          estimatedCost: 1500
        });
        activities.push({
          time: '12:00',
          title: 'Check-out & Departure',
          description: `Check out from the hotel and head to your departure point.`,
          estimatedCost: 0
        });
      } else {
        // Middle days
        activities.push({
          time: '09:00',
          title: 'Morning Sightseeing',
          description: isMountain ? 'Trek to a nearby viewpoint.' : 'Visit key heritage sites and monuments.',
          estimatedCost: 800
        });
        activities.push({
          time: '14:00',
          title: 'Local Cuisine Experience',
          description: 'Try famous local dishes for lunch.',
          estimatedCost: 600
        });
        activities.push({
          time: '18:00',
          title: 'Evening Activities',
          description: isBeach ? 'Water sports or beachside shack.' : 'Cultural show or leisure walk.',
          estimatedCost: 1200
        });
      }

      itinerary.push({
        dayNumber: i,
        activities
      });
    }

    return itinerary;
  }
}

export const itineraryEngine = new ItineraryEngine();
