import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/ui/PageHeader'

export const metadata: Metadata = {
  title: 'Marshall Islands National Team Legacy Numbers',
  description:
    'Every player to represent a Marshall Islands national team receives a legacy number. The full list of Marshall Islands men’s soccer and futsal legacy numbers.',
  alternates: { canonical: '/national-teams/legacy-numbers' },
}

// Issued in chronological order. Add new players to the end of the list.
const LEGACY_NUMBERS: Array<{ name: string; teams: string; year: number }> = [
  { name: 'Oscar Belamana', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Jonathan Koehler', teams: 'Men’s Futsal & Soccer', year: 2024 },
  { name: 'Patrick Phelon', teams: 'Men’s Futsal & Soccer', year: 2024 },
  { name: 'Reggie Waiti', teams: 'Men’s Futsal', year: 2024 },
  { name: 'David Waiti', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Charles Facer', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Baaro Tekawara', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Junior Villi', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Ming-Che Tsai', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Sam Tepau', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Cullen Turanga', teams: 'Men’s Futsal & Soccer', year: 2024 },
  { name: 'Kairos Zinihite', teams: 'Men’s Futsal & Soccer', year: 2024 },
  { name: 'Folliet Schutz', teams: 'Men’s Futsal & Soccer', year: 2024 },
  { name: 'Gabino Peter Gallegos', teams: 'Men’s Futsal & Soccer', year: 2024 },
  { name: 'Tuetena Tiitera', teams: 'Men’s Futsal', year: 2024 },
  { name: 'Matt Webb', teams: 'Men’s Futsal & Soccer', year: 2024 },
  { name: 'Seth Sidle', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Matt Perrella', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Ben Hill', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Danny Razook', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Josiah Blanton', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Zach Hill', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Lucas Schriver', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Vinay Kumar', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Matt John', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Dominic Pace', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Jaya Corder', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Aaron Anitok-Brokken', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Gladius Edejer', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Dave Nigro', teams: 'Men’s Soccer', year: 2025 },
  { name: 'Zach London', teams: 'Men’s Soccer', year: 2025 },
]

export default function LegacyNumbersPage() {
  const years = [...new Set(LEGACY_NUMBERS.map((p) => p.year))]

  return (
    <div className="bg-white min-h-screen">
      <PageHeader
        eyebrow="National Teams"
        title="Legacy Numbers"
        subtitle="Every player who represents the Marshall Islands earns a permanent place in national team history."
        image="/images/outrigger-2025.png"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        <div className="space-y-4 text-misf-gray-text leading-relaxed">
          <p>
            All players that have represented the Marshall Islands National Teams are given a legacy number as a way of honouring their contribution to the national team. These numbers are issued in chronological order.
          </p>
          <p>
            To date we have issued numbers for the Men’s Soccer and Men’s Futsal National Teams, and will add future representative teams to this list. The first numbers were awarded to the futsal squad that played the Marshall Islands’ first-ever international matches at the{' '}
            <Link href="/competitions/outrigger-cup/2024" className="text-misf-blue underline underline-offset-2">2024 Outrigger Challenge Cup</Link>, followed by the soccer squad from the nation’s{' '}
            <Link href="/national-teams/first-ever-match" className="text-misf-blue underline underline-offset-2">first-ever 11-a-side international</Link> in 2025.
          </p>
        </div>

        {years.map((year) => (
          <section key={year}>
            <h2 className="font-display font-black text-2xl uppercase text-misf-blue-dark mb-4">{year}</h2>
            <ol className="divide-y divide-gray-100 border border-gray-100 rounded-lg overflow-hidden">
              {LEGACY_NUMBERS.map((player, index) => ({ ...player, number: index + 1 }))
                .filter((player) => player.year === year)
                .map((player) => (
                  <li key={player.number} className="flex items-center gap-4 px-5 py-3 text-sm">
                    <span className="font-display font-black text-xl text-misf-gold w-10 shrink-0 text-right">#{player.number}</span>
                    <span className="font-medium text-misf-blue-dark">{player.name}</span>
                    <span className="ml-auto text-gray-500 text-right">{player.teams}</span>
                  </li>
                ))}
            </ol>
          </section>
        ))}

        <div className="flex flex-wrap gap-6">
          <Link href="/national-teams" className="text-misf-blue font-display font-bold text-sm uppercase tracking-widest hover:text-misf-blue-dark">← National Teams</Link>
          <Link href="/teams/mens-soccer" className="text-misf-blue font-display font-bold text-sm uppercase tracking-widest hover:text-misf-blue-dark">Men’s Soccer Squad →</Link>
        </div>
      </div>
    </div>
  )
}
