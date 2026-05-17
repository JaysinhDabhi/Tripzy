import { useTripStore } from '../../../store/useTripStore';
import { budgetFilterEngine } from '../engines/budgetFilterEngine';
import { recommendationEngine } from '../engines/recommendationEngine';
import { itineraryEngine } from '../engines/itineraryEngine';
import { imageService } from '../../../services/imageService';
import { smsService } from '../../../services/smsService';
import { userMemory } from '../memory/userMemory';
import { HOTELS_BY_DESTINATION, simulateTripsApi } from '../../../data/dummyData';

class BookingWorkflow {
  // 1. Analyze Destination & Fetch Assets
  public async processDestinationSelection() {
    const store = useTripStore.getState();
    const dest = store.selectedDestination;
    
    if (!dest) return;

    store.clearAgentLogs();
    store.addAgentLog(`[Agent] Analyzing destination: ${dest.name}...`);
    
    // Save to memory
    userMemory.addRecentSearch(dest.name);

    // Fetch dynamic images
    store.addAgentLog(`[Agent] Fetching dynamic visuals from Unsplash for ${dest.name}...`);
    const images = await imageService.getImagesForDestination(dest.name);
    store.setDestinationImages(images);

    // Simulate backend fetch for specific hotels
    store.addAgentLog(`[Agent] Gathering hotel data and local attractions...`);
    // Fallback to Goa hotels if exact match not found in dummy data for demo purposes
    const rawHotels = HOTELS_BY_DESTINATION[dest.name as keyof typeof HOTELS_BY_DESTINATION] || HOTELS_BY_DESTINATION['Goa']; 

    this.processRecommendations(rawHotels);
  }

  // 2. Process Budget & Recommendations
  public processRecommendations(rawHotels: any[]) {
    const store = useTripStore.getState();
    const dest = store.selectedDestination;
    if (!dest) return;

    store.addAgentLog(`[Agent] Calculating budget intelligence for ₹${store.budget}...`);
    const allocation = budgetFilterEngine.allocateBudget(store.budget);
    
    store.addAgentLog(`[Agent] Allocated ₹${allocation.hotel} for hotels (${store.days} nights). Filtering out unaffordable options...`);
    const affordableHotels = budgetFilterEngine.filterAffordableHotels(rawHotels, allocation.hotel, store.days);

    store.addAgentLog(`[Agent] Ranking affordable hotels based on value and rating...`);
    const recommendedHotels = recommendationEngine.rankHotels(affordableHotels, allocation.hotel / store.days);
    
    store.setRecommendedHotels(recommendedHotels);

    store.addAgentLog(`[Agent] Generating dynamic ${store.days}-day itinerary for ${dest.name}...`);
    const itinerary = itineraryEngine.generateItinerary(dest, store.days);
    store.setItinerary(itinerary);

    store.addAgentLog(`[Agent] Analysis complete. Ready for user selection.`);
  }

  // 3. Confirm Booking
  public async confirmBooking(phoneNumber: string): Promise<boolean> {
    const store = useTripStore.getState();
    const dest = store.selectedDestination;
    const hotel = store.selectedHotel;

    if (!dest || !hotel) {
      store.addAgentLog(`[Agent] Booking failed: Missing destination or hotel selection.`);
      return false;
    }

    store.addAgentLog(`[Agent] Processing booking for ${hotel.name} in ${dest.name}...`);
    
    // Simulate booking API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    store.addAgentLog(`[Agent] Booking confirmed. Triggering SMS API...`);
    
    // Trigger SMS
    const smsSuccess = await smsService.sendBookingConfirmation({
      phoneNumber,
      destination: dest.name,
      hotelName: hotel.name,
      guests: store.guests,
      dates: `${store.days} days`, // Simplify for mock
      budget: store.budget
    });

    if (smsSuccess) {
      store.addAgentLog(`[Agent] ✓ SMS confirmation sent successfully to ${phoneNumber}. Workflow complete.`);
      return true;
    } else {
      store.addAgentLog(`[Agent] ✕ Failed to send SMS confirmation.`);
      return false;
    }
  }
}

export const bookingWorkflow = new BookingWorkflow();
