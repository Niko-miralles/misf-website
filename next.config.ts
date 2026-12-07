import type { NextConfig } from "next";

const legacyHost = {
  type: 'host' as const,
  value: '(?:www\\.)?rmi\\.soccer',
}

const legacyRedirects = [
  ['/2024-outrigger-challenge-cup', '/competitions/outrigger-cup/2024'],
  ['/2024-ratak-cup-mens', '/competitions/futsal/2024'],
  ['/2025/08/01/meet-the-marshall-islands-squad', '/news/meet-the-marshall-islands-squad'],
  ['/2025/08/06/in-conversation-with-dane-ritchie-turks-caicos-technical-director', '/news/in-conversation-dane-ritchie'],
  ['/2025/08/09/how-to-watch-the-marshall-islands-1st-ever-match', '/news/how-to-watch-first-match'],
  ['/2025/09/08/2025-outrigger-challenge-cup-review', '/news/2025-outrigger-challenge-cup-review'],
  ['/2025/09/19/her-game-too-usa-partnership', '/news/her-game-too-partnership'],
  ['/2025/11/02/players-required-for-the-marshall-islands-soccer-league', '/news/players-required-misl'],
  ['/2026-ratak-cup-mens', '/competitions/futsal/2026'],
  ['/2026/02/28/national-teams-meet-in-us-for-training-camps', '/news/national-teams-training-camps-2026'],
  ['/2026/04/13/boca-crowned-futsal-kings', '/news/boca-crowned-futsal-kings'],
  ['/about-the-marshall-islands', '/about/the-islands'],
  ['/climate-change-in-the-marshall-islands', '/about/climate'],
  ['/coach-development', '/get-involved/coaching#coach-development'],
  ['/coaching-opportunities', '/get-involved/coaching'],
  ['/coaching-placements', '/get-involved/coaching/placements'],
  ['/faw-coaching-courses', '/get-involved/coaching/faw'],
  ['/global-ambassadors', '/about/global-ambassadors'],
  ['/inter-island-tournaments', '/competitions/inter-island'],
  ['/join-our-volunteer-team', '/get-involved/volunteer'],
  ['/kojjela-kon-majel-soccer-federation', '/about/marshallese'],
  ['/marshall-islands-first-team-in-the-world-to-release-a-2030-jersey', '/news/home-jersey-revealed'],
  ['/marshall-islands-futsal-league', '/competitions/futsal/2023'],
  ['/marshall-islands-futsal', '/competitions/futsal'],
  ['/marshall-islands-national-team-legacy-numbers', '/national-teams/legacy-numbers'],
  ['/marshall-islands-soccer-jerseys', '/shop'],
  ['/marshall-islands-soccer-league', '/competitions/misl'],
  ['/mens-futsal-team', '/teams/mens-futsal'],
  ['/mens-soccer-team', '/teams/mens-soccer'],
  ['/news-articles', '/news'],
  ['/ofc-coaching-courses', '/get-involved/coaching/ofc'],
  ['/outrigger-challenge-cup', '/competitions/outrigger-cup'],
  ['/overseas-marshallese', '/get-involved/diaspora'],
  ['/partners-sponsors', '/get-involved/sponsors'],
  ['/sponsor-rmisoccer', '/get-involved/sponsors#sponsor-rmi'],
  ['/soccer-development', '/about/soccer-development'],
  ['/womens-futsal-team', '/teams/womens-futsal'],
  // --- Added Dec 2026: remaining old WordPress URLs that were returning 404 ---
  // Blog posts restored to /news (content in data/legacy-news.ts)
  ['/2025/08/01/us-virgin-islands-announce-squad-for-outrigger-challenge-cup', '/news/us-virgin-islands-announce-squad-for-outrigger-challenge-cup'],
  ['/2025/07/30/marshall-islands-soccer-announce-squad-for-the-2025-outrigger-challenge-cup', '/news/marshall-islands-soccer-announce-squad-for-the-2025-outrigger-challenge-cup'],
  ['/2025/07/23/ozark-united-u19-announce-squad-for-outrigger-challenge-cup', '/news/ozark-united-u19-announce-squad-for-outrigger-challenge-cup'],
  ['/2025/07/17/park-announced-as-official-ball-partners-of-the-2025-outrigger-challenge-cup', '/news/park-announced-as-official-ball-partners-of-the-2025-outrigger-challenge-cup'],
  ['/2025/07/09/outrigger-cup-coaching-team-announced', '/news/outrigger-cup-coaching-team-announced'],
  ['/2025/07/05/marshall-islands-soccer-federation-launch-second-outrigger-challenge-cup-fundraiser', '/news/marshall-islands-soccer-federation-launch-second-outrigger-challenge-cup-fundraiser'],
  ['/2025/07/04/turks-caicos-islands-announce-squad-for-the-2025-outrigger-challenge-cup', '/news/turks-caicos-islands-announce-squad-for-the-2025-outrigger-challenge-cup'],
  ['/2025/07/02/outrigger-cup-merchandise-now-available', '/news/outrigger-cup-merchandise-now-available'],
  ['/2025/06/15/misf-honoured-to-attend-real-betis-forever-green-sustainability-gala', '/news/misf-honoured-to-attend-real-betis-forever-green-sustainability-gala'],
  ['/2025/06/11/misf-hit-fundraising-goal-for-outrigger-challenge-cup', '/news/misf-hit-fundraising-goal-for-outrigger-challenge-cup'],
  ['/2025/03/22/the-last-nation-announce-first-matches', '/news/the-last-nation-announce-first-matches'],
  ['/2025/03/14/coach-katie-smiths-first-womens-national-team-training-camp', '/news/coach-katie-smiths-first-womens-national-team-training-camp'],
  ['/2025/03/05/unifying-communities-through-soccer-a-milestone-trip-to-kwajalein-ebeye', '/news/unifying-communities-through-soccer-a-milestone-trip-to-kwajalein-ebeye'],
  ['/2024/12/17/2024-yearly-review', '/news/2024-yearly-review'],
  ['/2024/11/13/new-soccer-clinics-launched-on-ebeye', '/news/new-soccer-clinics-launched-on-ebeye'],
  ['/2024/07/31/misf-attend-camp-iakwe', '/news/misf-attend-camp-iakwe'],
  ['/2024/03/16/first-ever-national-team-training-camp-a-success', '/news/first-ever-national-team-training-camp-a-success'],
  ['/2024/02/10/ratak-cup-is-a-success', '/news/ratak-cup-is-a-success'],
  ['/2023/09/20/playerlayer-x-marshall-islands-soccer-federation-kit-launch', '/news/playerlayer-x-marshall-islands-soccer-federation-kit-launch'],
  ['/2023/09/17/we-sent-our-technical-director-to-the-marshall-islands', '/news/we-sent-our-technical-director-to-the-marshall-islands'],
  ['/2023/08/01/misf-announce-sort-it-out-si-as-official-coaching-partner', '/news/misf-announce-sort-it-out-si-as-official-coaching-partner'],
  ['/2023/07/02/get-set-for-soccer-schedule-announced', '/news/get-set-for-soccer-schedule-announced'],
  ['/2023/03/16/marshall-islands-soccer-federation-x-playerlayer', '/news/marshall-islands-soccer-federation-x-playerlayer'],
  // Thin/placeholder posts with no content of their own -> closest live page
  ['/2023/01/18/gofundme-fundraiser-launched', '/donate'],
  ['/2023/01/18/lloyd-owers-announced-as-mssfs-technical-director', '/about/team'],
  ['/2023/01/18/social-media-channels-launched', '/news'],
  ['/2025/07/30/auto-draft', '/news/marshall-islands-soccer-announce-squad-for-the-2025-outrigger-challenge-cup'],
  // Pages
  ['/marshall-islands-first-ever-match', '/national-teams/first-ever-match'],
  ['/marshall-islands-national-team-1st-ever-match-2025-outrigger-challenge-cup', '/national-teams/first-ever-match'],
  ['/2025-outrigger-challenge-cup-press-kit', '/competitions/outrigger-cup/2025#press-kit'],
  ['/outrigger-challenge-cup-tickets-streaming', '/competitions/outrigger-cup/2025'],
  ['/volunteer-roles', '/get-involved/volunteer'],
  ['/invest-in-pacific-soccer', '/get-involved/sponsors'],
  ['/webby-awards-case-study', '/news/home-jersey-revealed'],
  ['/meet-the-team', '/about/team'],
  ['/our-project', '/about/mission'],
  ['/player-development', '/about/soccer-development'],
  // WordPress archives and feeds
  ['/category/:slug*', '/news'],
  ['/author/:slug*', '/news'],
  ['/page/:num', '/news'],
  ['/feed', '/news'],
  ['/blog', '/news'],
  // Redirect-only app routes: send straight to the destination in one permanent hop
  ['/national-teams/jerseys', '/shop'],
  ['/store', '/shop'],
]

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === 'production' ? '.next' : '/tmp/misf-next',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/images/**',
      },
    ],
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
      has: [legacyHost],
    }))
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Allow the private Forma editor; all other external frames remain blocked.
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self' https://forma-cms-visual.vercel.app https://formacms.app" },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
};

export default nextConfig;
