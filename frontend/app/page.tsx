import { getStrapiData } from "@/lib/strapi";

export default async function Home() {
  const strapiData = await getStrapiData("/api/home-page");

  const { title, description } = strapiData.data;

  //http://localhost:1337/api/home-page?populate[sections][on][layout.hero-section][populate][image][fields][0]=url

  //http://localhost:1337/api/home-page?populate[sections][on][layout.hero-section][populate][link][populate]
  return (
    <main className="container mx-auto py-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-gray-600">{description}</p>
    </main>
  );
}
