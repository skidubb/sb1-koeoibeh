import { builder } from '@builder.io/sdk';

// Initialize Builder with your API key
builder.init('718dfe067c0946b6af6cada412087fdc');

export { builder };

// Helper function to get Builder content
export async function getBuilderContent(model: string, urlPath: string) {
  try {
    const content = await builder
      .get(model, {
        userAttributes: {
          urlPath,
        },
      })
      .toPromise();
    
    return content;
  } catch (error) {
    console.error('Error fetching Builder content:', error);
    return null;
  }
}