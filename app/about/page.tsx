import OurServices from "@/components/home/OurServices";

export default function About() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto  px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">ABOUT PISTON TOURS AND SAFARIS</h1>
        <div className="max-w-4xl mb-12 text-stone-700">
          <p className="text-lg leading-relaxed mb-6">
            Piston Tours & Safaris is a premier travel company based in Rwanda, dedicated to curating unforgettable experiences across East Africa. Specializing in Rwanda, Uganda, and Burundi, we offer bespoke safari packages, cultural tours, and adventure expeditions.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Our mission is to provide authentic, safe, and responsible tourism that connects travelers with the majestic wildlife and vibrant cultures of our region. With a team of experienced local guides and a commitment to excellence, we ensure every journey is seamless and memorable.
          </p>
          <p className="text-lg leading-relaxed">
            Whether you are seeking the thrill of gorilla trekking in Volcanoes National Park, the serenity of Lake Kivu, or the rich history of our cities, Piston Tours is your trusted partner in exploration.
          </p>
        </div>

        <div className="max-w-4xl mb-16">
          <h2 className="text-3xl font-bold mb-6">OUR TEAM</h2>
          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            At Piston Tours, our greatest asset is our people. We are a collective of passionate travel enthusiasts and certified guides who call East Africa home. Our deep love for nature and commitment to conservation drives us to share the hidden gems of our region with the world.
          </p>
          <div className="bg-stone-100 p-6 rounded-lg border-l-4 border-[#95b81e]">
            <h3 className="text-xl font-bold mb-3">Multilingual Guides</h3>
            <p className="text-stone-700 mb-4">
              We understand that communication is key to a great experience. Our diverse team is fluent in multiple international and local languages to ensure you feel at home:
            </p>
            <div className="flex flex-wrap gap-3">
              {['English', 'French', 'German (Deutsch)', 'Spanish', 'Chinese', 'Kiswahili'].map((lang) => (
                <span key={lang} className="bg-white px-4 py-2 rounded-full shadow-sm text-sm font-bold text-stone-800 border border-stone-200">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        <OurServices />
      </div>
    </main>
  );
}
