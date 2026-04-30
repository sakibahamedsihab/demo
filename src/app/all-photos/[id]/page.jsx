export default async function DetailPage({ params }) {
  const { id } = await params;

  const res = await fetch("https://demo-psi-six-84.vercel.app/data.json");
  const photos = await res.json();

  const photo = photos.find((p) => p.id === Number(id));
  console.log(photo);

  return (
    <div>
      <h1>Details are coming soon!</h1>
    </div>
  );
}
