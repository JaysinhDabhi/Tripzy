import { DESTINATIONS } from './dummyData';

export interface CityData {
  id: string;
  name: string;
  state: string;
  country: string;
  image: string;
  tags: string[];
  tourismType: string[];
}

// Generate an enhanced list from DESTINATIONS
export const cities: CityData[] = DESTINATIONS.map((dest, index) => {
  // Simple deterministic assignment for mock data based on name length or index
  const states = ['Maharashtra', 'Goa', 'Himachal Pradesh', 'Rajasthan', 'Kerala', 'Uttarakhand', 'Delhi', 'West Bengal', 'Karnataka', 'Tamil Nadu'];
  const tourismTypes = [['Beach', 'Relaxation'], ['Mountains', 'Adventure'], ['Heritage', 'Culture'], ['Nature', 'Wildlife'], ['City', 'Shopping']];
  
  return {
    id: `city-${index}`,
    name: dest,
    state: states[index % states.length],
    country: 'India',
    image: `https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=400&h=300&q=80`, // Placeholder, will be replaced by ImageEngine
    tags: [dest.toLowerCase(), 'india', 'travel', states[index % states.length].toLowerCase()],
    tourismType: tourismTypes[index % tourismTypes.length]
  };
});
