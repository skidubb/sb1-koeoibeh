'use client';

import { BuilderComponent, builder } from '@builder.io/react';
import { useEffect } from 'react';

// Initialize Builder
builder.init('718dfe067c0946b6af6cada412087fdc');

// Import custom components to ensure they're registered
import '../builder/custom-components';

interface BuilderPageProps {
  model: string;
  content?: any;
}

export function BuilderPage({ model, content }: BuilderPageProps) {
  return (
    <BuilderComponent
      model={model}
      content={content}
    />
  );
}