import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/ui/PageHeader'
import DataTable from '@/components/ui/DataTable'

export const metadata: Metadata = {
  title: '2026 Ratak Cup — Men\'s Futsal',
  description: 'Full results, squads and awards from the 2026 Centennial 38 Ratak Cup, the Marshall Islands men\'s futsal championship won by Boca Lagoon.',
  alternates: { canonical: '/competitions/futsal/2026' },
}

export default function Futsal2026Page() {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader
        eyebrow="Futsal"
        title="2026 Ratak Cup"
        subtitle="Majuro, Marshall Islands — March 28 – April 7, 2026"
        image="/images/futsal-2026.webp"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

        {/* Overview */}
        <div className="space-y-4 text-misf-gray-text leading-relaxed">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Tournament Overview</h2>
          <p>
            The 2026 Centennial 38 Ratak Cup was the centrepiece of the futsal calendar in the Marshall Islands, sponsored by Centennial 38 — a Colorado Rapids supporters group. A record six teams competed across three match days, with Boca Lagoon ultimately crowned champions via a golden goal in a tense final.
          </p>
        </div>

        {/* Teams */}
        <div className="space-y-6">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Competing Clubs</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
            {[
              { name: 'Boca Lagoon', logo: '/images/clubs/boca-lagoon-logo.webp' },
              { name: 'Vasco da Laura', logo: '/images/clubs/vasco-da-laura-logo.webp' },
              { name: 'Rairok Flamengo', logo: '/images/clubs/rairok-flamengo-logo.webp' },
              { name: 'Ajeltake Arsenal', logo: '/images/clubs/ajeltake-arsenal-logo.webp' },
              { name: 'Real Majuro', logo: '/images/clubs/real-majuro-logo.webp' },
              { name: 'Rita Plate', logo: null },
            ].map(({ name, logo }) => (
              <Link key={name} href={`/clubs#${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="group flex flex-col items-center gap-2 text-center">
                <div className="h-20 w-full flex items-center justify-center">
                  {logo ? (
                    <img src={logo} alt={`${name} logo`} loading="lazy" className="max-h-20 max-w-full object-contain group-hover:scale-105 transition-transform" />
                  ) : (
                    <span className="h-16 w-16 rounded-full bg-misf-gray-light flex items-center justify-center font-display font-black text-misf-blue-dark">RP</span>
                  )}
                </div>
                <span className="font-display font-bold text-xs uppercase text-misf-blue-dark group-hover:text-misf-blue">{name}</span>
              </Link>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { name: 'Real Majuro', image: '/images/futsal-2026-real-majuro.webp' },
              { name: 'Rairok Flamengo', image: '/images/futsal-2026-rairok-flamengo.webp' },
              { name: 'Ajeltake Arsenal', image: '/images/futsal-2026-ajeltake-arsenal.webp' },
              { name: 'Boca Lagoon', image: '/images/futsal-2026-boca-lagoon.webp' },
            ].map(({ name, image }) => (
              <div key={name} className="space-y-2">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                  <img src={image} alt={`${name} team photo, 2026 Ratak Cup`} loading="lazy" className="w-full h-full object-cover object-top" />
                </div>
                <p className="font-display font-black text-sm uppercase text-misf-blue-dark text-center">{name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Squads */}
        <div className="space-y-4">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark mb-4">Squads</h2>
          <DataTable
            headers={['Real Majuro', 'Boca Lagoon', 'Rairok Flamengo', 'Ajeltake Arsenal', 'Rita Plate', 'Vasco da Laura']}
            rows={[
              ['Santiago', 'Immanuel Rimas', 'Damien Filamoni', 'Kokoria', 'Arawaia', 'Roy Banglik'],
              ['Wylan Note', 'Bauro Anterea', 'David Waiti', 'Kimaere', 'Tekeea', 'Cullen Turanga'],
              ['Charles Facer', 'Kairos Zinihite', 'Oscar Belamana', 'Togauea', 'Burangke', 'Divesh Chandra'],
              ['Qasim', 'Sam Tepau', 'Aidan Esperita', 'Borere', 'Tearawa', 'Zieje'],
              ['Jamie Housanau', 'Logan Theomae', 'Kaboua Anterea', 'Moti', 'Satoba', 'Chi Ma'],
              ['Tuetena Tiitera', 'Tony Theomae', 'Meli', 'Taborio', 'Metiaka', 'Roneel Sharma'],
              ['Divine Waiti', 'Dr Symonh', 'Tammy', 'Teatata', 'Kautu', 'Faiana Kalane'],
              ['Mason Heine', '', 'Gabino Gallegos', '', 'Bitamateng Keakea', 'Jack Muller'],
            ]}
          />
        </div>

        {/* Results */}
        <div className="space-y-8">
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark">Results</h2>

          <DataTable
            caption="Group stage — top four progressed to the semi-finals"
            headers={['Date', 'Result']}
            rows={[
              ['Sat 28 March', 'Rairok Flamengo 3–3 Rita Plate'],
              ['Sat 28 March', 'Boca Lagoon 5–1 Vasco da Laura'],
              ['Sat 28 March', 'Real Majuro 2–1 Ajeltake Arsenal'],
              ['Sat 28 March', 'Rairok Flamengo 4–3 Vasco da Laura'],
              ['Sat 28 March', 'Rita Plate 2–6 Ajeltake Arsenal'],
              ['Sat 28 March', 'Boca Lagoon 3–2 Real Majuro'],
              ['Sat 28 March', 'Rairok Flamengo 3–4 Ajeltake Arsenal'],
              ['Sat 28 March', 'Vasco da Laura 8–1 Real Majuro'],
              ['Sat 28 March', 'Rita Plate 3–5 Boca Lagoon'],
              ['Tue 31 March', 'Rairok Flamengo 3–1 Real Majuro'],
              ['Tue 31 March', 'Ajeltake Arsenal 1–3 Boca Lagoon'],
              ['Tue 31 March', 'Vasco da Laura 3–2 Rita Plate'],
              ['Tue 31 March', 'Rairok Flamengo 0–6 Boca Lagoon'],
              ['Tue 31 March', 'Real Majuro 1–3 Rita Plate'],
              ['Tue 31 March', 'Ajeltake Arsenal 2–3 Vasco da Laura'],
            ]}
          />

          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400 mb-4">April 7 — Semi-Finals</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-misf-gold pl-5 space-y-1">
                <p className="font-display font-black text-misf-blue-dark">Boca Lagoon 9–2 Ajeltake Arsenal</p>
              </div>
              <div className="border-l-4 border-misf-gold pl-5 space-y-1">
                <p className="font-display font-black text-misf-blue-dark">Vasco da Laura 1–0 Rairok Flamengo</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400 mb-4">April 7 — 3rd Place Playoff</h3>
            <div className="border-l-4 border-gray-200 pl-5 space-y-1">
              <p className="font-display font-black text-misf-blue-dark">Rairok Flamengo 5–4 Ajeltake Arsenal</p>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400 mb-4">April 7 — Final</h3>
            <div className="border-l-4 border-misf-blue-dark pl-5 space-y-1">
              <p className="font-display font-black text-misf-blue-dark text-xl">Boca Lagoon 3–2 Vasco da Laura</p>
              <p className="text-sm text-gray-500 italic">Won via golden goal</p>
            </div>
          </div>
        </div>

        {/* Awards */}
        <div>
          <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark mb-5">Awards</h2>
          <div className="divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
            {[
              { label: 'Winner', value: 'Boca Lagoon' },
              { label: 'Runner-up', value: 'Vasco da Laura' },
              { label: '3rd Place', value: 'Rairok Flamengo' },
              { label: 'Player of the Tournament', value: 'Jack Muller (Vasco da Laura)' },
              { label: 'Golden Boot', value: 'Kairos Zinihite — 13 goals (Boca Lagoon)' },
              { label: 'Young Player', value: 'Kaboua Anterea, age 13 (Rairok Flamengo)' },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-4 text-sm px-5 py-4">
                <span className="text-misf-gold font-bold w-52 shrink-0">{label}</span>
                <span className="text-gray-700">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-misf-gray-text text-sm">
          Read the full tournament review: <Link href="/news/boca-crowned-futsal-kings" className="text-misf-blue underline underline-offset-2">Boca crowned futsal kings</Link>. Golden Boot sponsored by Side Pitch Podcast.
        </p>

        <Link href="/competitions/futsal" className="inline-block text-misf-blue font-display font-bold text-sm uppercase tracking-widest hover:text-misf-blue-dark transition-colors">
          ← All Editions
        </Link>
      </div>
    </div>
  )
}
