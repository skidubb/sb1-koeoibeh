import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Verify the webhook is from Builder.io
    const builderSecret = process.env.BUILDER_WEBHOOK_SECRET;
    const signature = request.headers.get('x-builder-signature');
    
    if (builderSecret && signature) {
      // Verify webhook signature here if needed
      // This is optional but recommended for security
    }

    // Revalidate the specific page that was updated
    if (body.data?.url) {
      revalidatePath(body.data.url);
    }
    
    // Revalidate all Builder pages
    revalidatePath('/builder/[...page]');

    return NextResponse.json({ revalidated: true });
  } catch (error) {
    console.error('Builder webhook error:', error);
    return NextResponse.json({ error: 'Webhook failed' }, { status: 500 });
  }
}