import Image from "next/image";

const stars = [
  { id: 1, top: "12%", left: "8%", delay: "0s" },
  { id: 2, top: "70%", left: "6%", delay: "1s" },
  { id: 3, top: "18%", left: "90%", delay: "0.5s" },
  { id: 4, top: "75%", left: "88%", delay: "2.5s" },
  { id: 5, top: "30%", left: "25%", delay: "1.5s" },
  { id: 6, top: "40%", left: "70%", delay: "2s" },
];

export default function Home() {
  return(
    <main className="max-w-2xl mx-auto px-8 py-16 text-center">
      <div className="relative rounded-3xl bg-gradient-to-br from-cloud via-cloud/30 to-cream p-12 shadow-lg shadow-denim/20">
      
      {/* twinkling stars in the name card */}
      {stars.map((star) => (
        <span
          key={star.id}
          aria-hidden="true"
          className="absolute text-denim motion-safe:animate-twinkle"
          style={{ top: star.top, left: star.left, animationDelay: star.delay }}
        >✦</span>
      ))}

      <Image src="/sofia.jpg" alt="Sofia Robles" width={128} height={128}
        className="h-32 w-32 rounded-full object-cover mx-auto mb-4" />
      <h1 className="text-5xl font-bold mb-3">Sofia Robles</h1>
      <p className="text-lg text-denim">Computer Science student, Psychology minor</p>
      </div>
    
      <p className="mt-10"> 
        I am a Computer Science student at Oklahoma State University with a minor in Psychology. 
        I&rsquo;ve worked on web and mobile projects, where I designed the UI/UX of an iOS app and helped build the backend of a personal finance app with a team.
      </p>
      <p className="mt-4">
        Outside of coding, I play violin <span aria-hidden="true" className="inline-block motion-safe:animate-tilt">🎻</span>, which has been a passion of mine for over a decade. 
        I also learned to ski before I could ride a bike, and discovered a love for crochet.
      </p>
      <p className="mt-4">
        I&rsquo;m currently looking for an internship or other opportunity where I can contribute meaningfully and continue to learn.
      </p>
    </main>
  );
}
