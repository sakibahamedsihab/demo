import PhotoCard from "./PhotoCard";

export default async function TopGeneration() {
  const res = await fetch("https://demo-psi-six-84.vercel.app/data.json");
  const photos = await res.json();
  const topPhotos = photos.slice(0, 8);
  console.log(topPhotos);
  return (
    <div>
      <h1 className="text-2xl font-bold mt-5">Top Generations</h1>

      <div className="grid grid-cols-4 gap-5">
        {topPhotos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} />
        ))}
      </div>
    </div>
  );
}
