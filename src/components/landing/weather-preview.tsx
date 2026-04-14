import { WeatherPreviewClient } from './weather-preview-client';

export function WeatherPreview() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <WeatherPreviewClient />
      </div>
    </section>
  );
}
