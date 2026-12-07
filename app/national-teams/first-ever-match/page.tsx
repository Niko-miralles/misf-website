import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Marshall Islands First Ever Match',
  description:
    'The last nation on Earth to play international soccer. How the Marshall Islands men’s national team played its first-ever 11-a-side matches in August 2025, with results, the squad and full match videos.',
  alternates: { canonical: '/national-teams/first-ever-match' },
}

const RMI_MATCHES = [
  {
    date: 'Thursday 14 August 2025',
    fixture: 'Marshall Islands 0–4 US Virgin Islands',
    summary:
      'The Marshall Islands’ first-ever men’s 11-a-side international, against FIFA and CONCACAF members the US Virgin Islands. Rakeem Joseph scored a hat-trick for the Dashing Eagles and Gabriel Catone-Highfield added a fourth, but the result mattered far less than the moment: the last nation on Earth had finally played.',
    video: 'https://youtu.be/TiTj4XWw7po',
  },
  {
    date: 'Saturday 16 August 2025',
    fixture: 'Marshall Islands 2–3 Turks & Caicos Islands',
    summary:
      'Two goals down inside 24 minutes, Josiah Blanton scored the Marshall Islands’ first-ever international goal on 27 minutes from an Aaron Anitok-Brokken assist. Anitok-Brokken added a penalty on 72 minutes, but Turks & Caicos held on to win 3–2.',
    video: 'https://youtu.be/AQPAAfajagE',
  },
]

const OTHER_VIDEOS = [
  { label: 'Turks & Caicos vs US Virgin Islands', href: 'https://youtu.be/4cj7Q0FUovQ' },
  { label: 'Turks & Caicos vs US Virgin Islands – penalty shoot-out', href: 'https://youtu.be/jAaIv5Yiwt4' },
  { label: 'Ozark United U19 vs Turks & Caicos', href: 'https://youtu.be/M_pxTUV6pBk' },
  { label: 'US Virgin Islands vs Ozark United U19', href: 'https://youtu.be/dPQ7y3Qcq3U' },
]

const SQUAD = [
  { position: 'Goalkeepers', players: 'Matt Perrella, Jonathan Koehler' },
  { position: 'Defenders', players: 'Gladius Edejer, Josiah Blanton, Patrick Phelon, Danny Razook, Seth Sidle' },
  { position: 'Midfielders', players: 'Jaya Corder, Gabino Gallegos, Ben Hill, Zach Hill, Vinay Kumar, Dave Nigro, Dominic Pace, Lucas Schriver, Folliet Schutz, Cullen Turanga' },
  { position: 'Forwards', players: 'Aaron Anitok-Brokken, Matt John, Kairos Zinihite' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SportsEvent',
  name: 'Marshall Islands vs US Virgin Islands – Marshall Islands’ first-ever international match',
  sport: 'Soccer',
  startDate: '2025-08-14T20:00:00-05:00',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: 'Jarrell Williams Bulldog Stadium',
    address: { '@type': 'PostalAddress', addressLocality: 'Springdale', addressRegion: 'AR', addressCountry: 'US' },
  },
  homeTeam: { '@type': 'SportsTeam', name: 'Marshall Islands' },
  awayTeam: { '@type': 'SportsTeam', name: 'US Virgin Islands' },
  superEvent: { '@type': 'SportsEvent', name: '2025 Outrigger Challenge Cup', url: 'https://rmi.soccer/competitions/outrigger-cup/2025' },
  organizer: { '@type': 'SportsOrganization', name: 'Marshall Islands Soccer Federation', url: 'https://rmi.soccer' },
}

const linkClass = 'text-misf-blue underline underline-offset-2 hover:text-misf-blue-dark'

export default function FirstEverMatchPage() {
  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        eyebrow="National Teams"
        title="Our First Ever Match"
        subtitle="The last nation on Earth to play international soccer — until August 2025."
        image="/images/outrigger-2025.png"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        <div className="space-y-4 text-misf-gray-text leading-relaxed">
          <p>
            For decades the Marshall Islands was the last country in the world never to have played an international soccer match. On 14 August 2025 that changed, when the Marshall Islands men’s national team took to the pitch at Jarrell Williams Bulldog Stadium in Springdale, Arkansas — home to the largest Marshallese community outside the islands.
          </p>
          <p>
            The matches formed part of the{' '}
            <Link href="/competitions/outrigger-cup/2025" className={linkClass}>2025 Outrigger Challenge Cup</Link>, the tournament MISF created to give island and under-represented nations more competitive fixtures. The Marshall Islands faced two FIFA members, the US Virgin Islands and the Turks & Caicos Islands, alongside Ozark United U19. The event was funded entirely by supporters, through a Kickstarter that raised £21,573 from 104 backers and a follow-up GoFundMe.
          </p>
          <p>
            It wasn’t the nation’s first international of any kind: the men’s futsal team made history a year earlier at the{' '}
            <Link href="/competitions/outrigger-cup/2024" className={linkClass}>2024 Outrigger Challenge Cup</Link> in Majuro. But it was the first-ever 11-a-side men’s international, the format the world means when it talks about national teams.
          </p>
        </div>

        <section className="space-y-6">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">The Matches</h2>
          {RMI_MATCHES.map((match) => (
            <div key={match.fixture} className="border-l-4 border-misf-gold pl-5 space-y-2">
              <p className="font-display font-bold text-misf-blue-dark uppercase text-xs tracking-widest">{match.date}</p>
              <p className="font-display font-black text-xl text-misf-blue-dark">{match.fixture}</p>
              <p className="text-misf-gray-text leading-relaxed text-sm">{match.summary}</p>
              <a href={match.video} target="_blank" rel="noopener noreferrer" className={`text-sm ${linkClass}`}>Watch the full match on YouTube →</a>
            </div>
          ))}
          <p className="text-sm text-misf-gray-text">
            Read the full story in our{' '}
            <Link href="/news/2025-outrigger-challenge-cup-review" className={linkClass}>2025 Outrigger Challenge Cup review</Link>.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">The Squad</h2>
          <p className="text-misf-gray-text leading-relaxed">
            Technical Director Lloyd Owers led the team as the nation’s first-ever national team manager, assisted by Justin Walley, Dean Johnson and goalkeeper coach Matt Perrella (
            <Link href="/news/outrigger-cup-coaching-team-announced" className={linkClass}>meet the coaching team</Link>). The 20-man squad mixed players of Marshallese descent who grew up in the United States with players raised in the Marshall Islands.
          </p>
          <div className="divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
            {SQUAD.map(({ position, players }) => (
              <div key={position} className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-sm px-5 py-4">
                <span className="text-misf-gold font-bold sm:w-32 shrink-0">{position}</span>
                <span className="text-gray-700">{players}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-misf-gray-text">
            Every player who featured received a{' '}
            <Link href="/national-teams/legacy-numbers" className={linkClass}>national team legacy number</Link>. Get to know them in{' '}
            <Link href="/news/meet-the-marshall-islands-squad" className={linkClass}>Meet the Marshall Islands squad</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Rewatch the Tournament</h2>
          <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
            {OTHER_VIDEOS.map((video) => (
              <li key={video.href}>
                <a href={video.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{video.label}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Thank You to Our Partners</h2>
          <p className="text-misf-gray-text leading-relaxed text-sm">
            Lotto Research (jersey sleeve patch), PARK SSC (official ball supplier), Spiideo (live streaming), BE Hydrogen (goal sponsor), PlayerLayer (playing apparel), Little Sharsted FC (Man of the Match award) and Parkio (team captain sponsor), with photography and video from Sarah Hood and Nilsen Black. Media can find match photography in the{' '}
            <Link href="/competitions/outrigger-cup/2025#press-kit" className={linkClass}>2025 press kit</Link>.
          </p>
        </section>

        <div className="bg-misf-blue-dark text-white rounded-lg p-6 space-y-3">
          <h3 className="font-display font-black text-sm uppercase tracking-widest text-misf-gold">What’s Next</h3>
          <p className="text-white/80 text-sm leading-relaxed">
            The next goal is the first-ever international played on home soil, in Majuro. Follow the plans for the{' '}
            <Link href="/competitions/outrigger-cup/2027" className="underline underline-offset-2 text-white">2027 Outrigger Challenge Cup</Link>{' '}
            or{' '}
            <Link href="/donate" className="underline underline-offset-2 text-white">support the federation</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
