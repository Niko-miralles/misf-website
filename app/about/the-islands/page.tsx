import type { Metadata } from 'next'
import PageHeader from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'About the Marshall Islands',
  description: 'Where are the Marshall Islands? 29 atolls and 5 islands in the central Pacific, between Hawaii and Australia. Geography, history, nuclear legacy, climate change and key facts about the Republic of the Marshall Islands.',
  alternates: { canonical: '/about/the-islands' },
}

const FACTS = [
  'Official language: Marshallese, with English widely spoken.',
  'The Marshalls are made up of more than 1,200 islands and islets in two parallel chains of coral atolls: the Ratak (Sunrise) chain to the east and the Ralik (Sunset) chain to the west.',
  'None of the 29 low-lying coral atolls and five coral islands rises more than 20 feet (six metres) above high tide. The islands are coral caps set on the rims of submerged volcanoes.',
  'The islands are scattered over about 180,000 square miles of the Pacific. Kwajalein, the largest atoll in the world, has a land area of only six square miles but surrounds a 655-square-mile lagoon.',
  'Kwajalein is home to a US Army base.',
  'In 1946 the US relocated the residents of Bikini Atoll to use it as a nuclear testing ground until 1958. The largest test, Castle Bravo in 1954, was 1,000 times more powerful than the bomb dropped on Hiroshima.',
  'Nearest neighbours: Wake Island (north), Kiribati and Nauru (south) and the Federated States of Micronesia (west).',
  'The climate is tropical, with a mean annual temperature of 82°F (28°C).',
  'It takes over 3 hours to fly to Majuro from Guam, 5 hours from Hawaii and 7 hours from Australia.',
]


const RESOURCES = [
  { label: 'Last Breath — The Marshall Islands', type: 'Video', author: 'YouTube', href: 'https://www.youtube.com/watch?v=xDVND8mPaso' },
  { label: 'The Last Days of Majuro', type: 'Video', author: 'Wendover Productions', href: 'https://www.youtube.com/watch?v=3J06af5xHD0&t=166s' },
  { label: 'Marshall Islands: Projected Sea Level Rise', type: 'Video', author: 'World Bank', href: 'https://www.youtube.com/watch?v=MxWZBlDv6U0' },
  { label: 'Jo-Jikum', type: 'Organisation', author: 'Empowering Marshallese youth on environmental issues', href: 'https://jojikum.org/' },
  { label: 'Voices Rising', type: 'Organisation', author: 'Amplifying Marshallese voices', href: 'https://www.youtube.com/c/VoicesRising' },
  { label: 'Marshallese Arts Project', type: 'Organisation', author: 'University of Edinburgh', href: 'https://www.map.llc.ed.ac.uk/' },
  { label: 'What "Nuclear Justice" Means', type: 'Article', author: 'Benetick Kabua Maddison', href: 'https://medium.com/@benetickmaddison/what-nuclear-justice-means-1b249b6f77fa' },
]

export default function TheIslandsPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader
        eyebrow="About"
        title="The Marshall Islands"
        subtitle="29 atolls. 5 isolated islands. 180,000 square miles of Pacific Ocean. One nation."
        image="/images/islands-majuro-aerial.jpg"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">

        {/* Intro */}
        <div className="space-y-4 text-misf-gray-text leading-relaxed">
          <p className="text-lg text-misf-blue-dark">
            Spin the globe, let it go around and around, and put your finger on a little dash of colour that has never caught your attention before. A spot on a part of the sphere you would normally spin right past. An island so isolated you’re not even sure how you’d explain where it is. That place is here.
          </p>
          <p>
            The Republic of the Marshall Islands is one of the world's most remote nations — a constellation of 29 atolls and 5 islands spread across approximately 180,000 square miles of the central Pacific Ocean, located midway between Hawaii and Australia. The capital is Majuro, home to around 30,000 of the nation's 40,000 inhabitants.
          </p>
          <p>
            The islands never exceed 20 feet above high tide and enjoy a tropical climate with a mean annual temperature of 82°F (28°C). Marshallese and English are the official languages, and the nation has been independent since 1986. Nearest neighbours include Wake Island, Kiribati, Nauru, and the Federated States of Micronesia. Kwajalein, the world's largest atoll by water area, hosts a U.S. Army base and is home to a thriving community MISF is proud to serve.
          </p>
          <p>
            A significant Marshallese diaspora lives in the United States — particularly in Springdale, Arkansas and Pasadena, California — communities connected to the islands by family, culture, and football.
          </p>
        </div>

        {/* Outrigger canoe photo */}
        <div className="rounded-xl overflow-hidden aspect-[16/9]">
          <img
            src="/images/islands-canoe.webp"
            alt="Traditional Marshallese outrigger canoe"
            className="w-full h-full object-cover"
          />
        </div>

        {/* History & culture */}
        <div className="space-y-4 text-misf-gray-text leading-relaxed">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">History & Culture</h2>
          <p>
            The Marshallese people have navigated the Pacific for thousands of years using traditional outrigger canoes and stick charts — intricate maps made from palm ribs and shells that encoded wave patterns and island positions. This deep seafaring tradition is the inspiration behind MISF's flagship tournament, the Outrigger Challenge Cup.
          </p>
          <p>
            Between 1946 and 1958, the United States conducted 67 nuclear weapons tests in the Marshall Islands, including the 1954 Castle Bravo test — 1,000 times more powerful than the atomic bombs dropped on Hiroshima. Residents of affected atolls, including Bikini and Rongelap, continue experiencing health and environmental consequences today.
          </p>
          <p>
            Today the Marshall Islands faces a second existential challenge: climate change. Rising sea levels, intensifying storms, and saltwater intrusion threaten the same land that survived nuclear testing. Projections suggest 96% of Majuro faces frequent flooding risk, and entire islands could disappear by 2030.
          </p>
        </div>

        {/* Biggest match */}
        <div className="space-y-4 text-misf-gray-text leading-relaxed">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Our Biggest Match Is Against the World</h2>
          <p>
            We may look like a tropical paradise, but our nation is facing an existential crisis. As a low-lying island nation we are hugely affected by flooding caused by climate change. If global temperatures rise by more than 1.5 degrees, some of the islands may become uninhabitable, and that is projected to happen as soon as 2030. That’s what makes our project all the more pressing.
          </p>
          <p>
            If climate change continues at the projected rate, 40% of the buildings in the capital, Majuro, will be lost, and 96% of the city is already at risk of frequent flooding. Our project isn’t just about bringing soccer to the nation: we want to raise awareness of the situation facing us and campaign for change before it’s too late. Read more about <a href="/about/climate" className="text-misf-blue underline underline-offset-2">climate change in the Marshall Islands</a>.
          </p>
        </div>

        {/* Factfile */}
        <div className="space-y-4">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Marshall Islands Factfile</h2>
          <ul className="list-disc pl-6 space-y-2 text-misf-gray-text leading-relaxed">
            {FACTS.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
          <p className="text-misf-gray-text leading-relaxed">
            For more than 2,000 years the outrigger canoe was the sole means of transport on which Marshallese life relied, which is why our international tournament is the <a href="/competitions/outrigger-cup" className="text-misf-blue underline underline-offset-2">Outrigger Challenge Cup</a>.
          </p>
        </div>

        {/* Resources */}
        <div className="space-y-4">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Resources & Further Reading</h2>
          <div className="divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
            {RESOURCES.map((r) => (
              <a key={r.label} href={r.href} target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-4 px-5 py-4 hover:bg-misf-gray-light transition-colors group">
                <span className="font-display font-black text-xs uppercase tracking-widest text-misf-gold shrink-0 pt-0.5 w-24">{r.type}</span>
                <div>
                  <p className="text-sm font-medium text-misf-blue-dark group-hover:underline">{r.label}</p>
                  <p className="text-xs text-misf-gray-text mt-0.5">{r.author}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
