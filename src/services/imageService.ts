// Mock Image Service to simulate fetching dynamic destination images
// Replace with actual Unsplash/Pexels API integration when API keys are available

class ImageService {
  public async getImagesForDestination(destinationName: string, count: number = 4): Promise<string[]> {
    console.log(`[Image Service] Fetching ${count} images for ${destinationName}`);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));

    // Return deterministic mock images based on destination name
    const seed = destinationName.toLowerCase().replace(/[^a-z0-9]/g, '');
    const images: string[] = [];
    
    for (let i = 0; i < count; i++) {
      // Use picsum.photos for reliable random seeded images since Unsplash Source is deprecated
      images.push(`https://picsum.photos/seed/${seed}${i}/800/600`);
    }

    return images;
  }
}

export const imageService = new ImageService();
