'use client'
import dynamic from "next/dynamic";
import Image from "next/image";

const Map = dynamic(() => import('./components/Map'), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
})


export default function Home() {
  return (
    <main>
      <h1>My Map</h1>
      <Map />
    </main>
  );
}
