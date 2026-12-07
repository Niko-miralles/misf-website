import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/ui/PageHeader'
import PlayerCard from '@/components/ui/PlayerCard'
import DonateStrip from '@/components/home/DonateStrip'
import { fetchPlayers } from '@/lib/players'

export const metadata: Metadata = {
  title: "Women's Futsal National Team",
  description: "The Marshall Islands women's futsal team became the nation's first-ever representative soccer team in 2024. Head Coach Katie Smith's squad trains in Northwest Arkansas as it works towards a first international fixture.",
  alternates: { canonical: '/teams/womens-futsal' },
}

const linkClass = 'text-misf-blue underline underline-offset-2 hover:text-misf-blue-dark'

export default async function WomensFutsalPage() {
  const players = await fetchPlayers("Women's Futsal")

  return (
    <div className="bg-white min-h-screen">
      <PageHeader
        eyebrow="National Team"
        title="Women's Futsal"
        subtitle="Growing women's football in the Marshall Islands."
        gradient="from-[#7C3AED] via-[#1A4BAE] to-[#0E2D7A]"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="space-y-5 text-misf-gray-text leading-relaxed">
          <p>
            The women’s futsal team was the Marshall Islands’ first-ever representative soccer team of any kind, coming together for the federation’s{' '}
            <Link href="/news/first-ever-national-team-training-camp-a-success" className={linkClass}>first national team training camp</Link> in Springdale, Arkansas in 2024.
          </p>
          <p>
            The squad is led by Head Coach Katie Smith. Its players live across the United States, so the team meets for regular training camps in Northwest Arkansas, home to the largest Marshallese community outside the islands. Read about{' '}
            <Link href="/news/coach-katie-smiths-first-womens-national-team-training-camp" className={linkClass}>Coach Smith’s first camp in 2025</Link> and the{' '}
            <Link href="/news/national-teams-training-camps-2026" className={linkClass}>2026 camps</Link>.
          </p>
          <p>
            As the Marshall Islands is not yet a member of a regional confederation, the team does not take part in confederation competitions. The federation is working to arrange the team’s first international futsal friendly, and is also working towards the women’s team’s first 11-a-side match as the squad continues to grow.
          </p>
          <p>
            Are you Marshallese, or of Marshallese heritage, and interested in representing your country?{' '}
            <Link href="/get-involved/player" className={linkClass}>Register your interest</Link>.
          </p>
        </div>
      </div>

      <div className="bg-misf-gray-light py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-black text-2xl sm:text-3xl uppercase text-misf-blue-dark mb-8">
            Squad
          </h2>
          {players.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {players.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          ) : (
            <p className="text-gray-300 text-sm font-display uppercase tracking-widest">
              Squad to be announced
            </p>
          )}
        </div>
      </div>

      <DonateStrip />
    </div>
  )
}
