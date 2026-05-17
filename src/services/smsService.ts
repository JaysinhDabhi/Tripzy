// Mock SMS Service to simulate sending booking confirmations
// Replace with actual Twilio/MSG91 API integration when keys are available

export interface SmsPayload {
  phoneNumber: string;
  destination: string;
  hotelName: string;
  guests: number;
  dates: string;
  budget: number;
}

class SmsService {
  public async sendBookingConfirmation(payload: SmsPayload): Promise<boolean> {
    console.log(`[SMS Service] Sending booking confirmation to ${payload.phoneNumber}`);
    
    const message = `Hi there! Your Tripzy summary is ready.
Destination: ${payload.destination}
Dates: ${payload.dates}
Guests: ${payload.guests}
Hotel: ${payload.hotelName}
Est Budget: ₹${payload.budget}`;

    console.log('[SMS Service] Message Content:', message);

    return new Promise((resolve) => {
      // Simulate API call delay
      setTimeout(() => {
        console.log('[SMS Service] SMS sent successfully.');
        resolve(true);
      }, 1500);
    });
  }
}

export const smsService = new SmsService();
