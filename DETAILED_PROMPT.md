# Detailed Prompt for Tripzy Travel Planner

**Objective:**
Build a fully functional, frontend-only React web application called "Tripzy" that simulates an AI-based trip planner. The application should provide a premium, modern, and highly aesthetic user experience, resembling top-tier travel platforms.

**Core Requirements:**
1. **Technology Stack:**
   - React 18 initialized via Vite (`npx create-vite@latest`).
   - Tailwind CSS for styling, utilizing modern design trends (vibrant colors, glassmorphism, smooth gradients).
   - Google Fonts (Poppins and Inter).

2. **Design & UX:**
   - Implement a highly visual and responsive design.
   - Use subtle micro-animations (hover effects, transitions) to make the application feel dynamic and engaging.
   - Do not use placeholder images; integrate visually appealing dummy images (e.g., via Unsplash source links or structured dummy data).

3. **Application Structure & Features:**
   - **Landing Page:**
     - A stunning Hero section with a clear call-to-action to "Start Planning".
     - A "Trending Destinations" section showcasing popular spots.
     - A "How It Works" section explaining the AI generation process.
   - **Trip Planning Flow:**
     - A progressive, multi-step `TripPreferenceForm` where users input:
       - Destination (with autocomplete simulation using `LocationAutocomplete`).
       - Travel Dates / Duration.
       - Budget Tier (e.g., Budget, Standard, Luxury).
       - Travel Style (e.g., Adventure, Relaxing, Cultural).
   - **Itinerary Presentation:**
     - A `SummaryCard` component that displays the generated trip based on the simulated AI processing of user inputs and static dummy data.
   - **Authentication:**
     - A `LoginSignupModal` simulating a phone number and OTP-based authentication flow.
     - Managed globally via React Context (`AuthContext`).
   - **Booking & Subscription Flow:**
     - A `BookingConfirmationModal` to handle the final checkout process.
     - Present different subscription tiers (`subscriptionPlans.js`) for the user to choose from.

4. **Data Management:**
   - Keep the app entirely frontend.
   - Create a `src/data/dummyData.ts` file containing a comprehensive, India-centric dataset (destinations, sample itineraries, descriptions, image URLs).
   - Use deterministic logic to map user preferences to the appropriate dummy data to simulate AI generation.

5. **Code Quality:**
   - Component-based architecture. Clean, well-documented code.
   - Accessible UI elements (proper semantic HTML, ARIA labels where necessary).
