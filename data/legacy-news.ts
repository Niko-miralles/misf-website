import type { Article } from './news'

/**
 * News posts restored from the old WordPress site (rmi.soccer before the Vercel move).
 * Each one keeps its original slug and date, and its old dated URL
 * (/YYYY/MM/DD/slug) 301-redirects here via next.config.ts (see LEGACY_POST_REDIRECTS).
 *
 * Body format: paragraphs separated by a blank line. Supported inline syntax:
 * **bold**, [link](url), ## heading, - list item, ![alt](src) image, _caption_.
 * Images live in /public/images/news/ as descriptive, SEO-friendly .webp files.
 */
export type LegacyArticle = Article & { legacyPath: string }

const IMG = '/images/news'

export const legacyArticles: LegacyArticle[] = [
  {
    slug: 'us-virgin-islands-announce-squad-for-outrigger-challenge-cup',
    legacyPath: '/2025/08/01/us-virgin-islands-announce-squad-for-outrigger-challenge-cup',
    title: 'US Virgin Islands announce squad for Outrigger Challenge Cup',
    category: 'Outrigger Cup',
    date: '2025-08-01',
    excerpt: 'The US Virgin Islands have named a provisional 17-man squad for the 2025 Outrigger Challenge Cup in Springdale, Arkansas.',
    image: `${IMG}/us-virgin-islands-squad-outrigger-cup-2025.webp`,
    featured: false,
    body: `The US Virgin Islands squad to play in the 2025 Outrigger Challenge Cup has been confirmed.

A provisional 17-man squad has been picked for the tournament, which will be held in Springdale, Arkansas between Wednesday, 13th August and Saturday, 16th August.

The Dashing Eagles start their 2025 Outrigger Challenger Cup campaign against fellow members of FIFA and CONCACAF the Turks & Caicos Islands in the opening game of the tournament on 13th August (7pm CDT).

They then face 2025 Outrigger Challenge Cup ‘hosts’ the Marshall Islands, the last country in the world without a football team, on Thursday, 14th August (8pm CDT), before taking on MLS Next outfit Ozark United under-19s in the final game of the tournament on 16th August (4pm CDT).

The 2025 Outrigger Challenge Cup will be the US Virgin Islands’ first set of games since the final round of CONCACAF Nations League C Group A fixtures in Barbados in October 2024.

The Dashing Eagles’ suffered back-to-back defeats, losing 5-0 to host nation Barbados on 9th October before going down 3-1 to the Bahamas three days later. Forward Hasani Edgar grabbed the US Virgin Islands’ goal in the loss to the Baha Boyz.

This left the US Virgin Islands bottom of their three-team CONCACAF Nations League group, having taken just one point from four games.

The Dashing Eagles are ranked 207th in the latest FIFA Men’s World Rankings and are led by head coach Terrence Jones Sr, a former US Virgin Islands international.

## The squad

**Goalkeepers** – Whelan Joseph, Dylan Ramos
**Defenders** – Quinn Farrell, Alfred Harris, Kidaniel Perez, Joshua Ramos, Brad Robinson, Carmelo Rodriguez, Ahad Shabazz-Henry
**Midfielders** – Jordan Atemazem, Axel Bartsch, Jannick Liburd, Matthew Roth
**Forwards** – Gabriel Catone-Highfield, Naqwan Henry, Rakeem Joseph, Ramesses McGuinness

## One to watch

Jannick Liburd – The 23-year-old midfielder has top-flight European experience. He came through the academy of Danish club Sønderjyske, where he joined as an under-17 player. The left winger made his Danish Superliga debut for SE on 8th July, 2020, coming off the bench with five minutes remaining in a 1-1 draw at Lyngby. He signed his first professional contract with the club on 22nd December, 2020. Liburd played three more first-team games for Sønderjyske – making one appearance in the Superliga, and two in the Danish Cup – before having his contract terminated by mutual consent on 31st January, 2023. Liburd was born in the United States, and is of Danish and Kittitian descent, but was called up for the US Virgin Islands’ 2024-25 CONCACAF Nations League C Group A game against the Bahamas on 12th October 2024. He played the full 90 minutes as the Dashing Eagles were beaten 3-1.

## Fixtures

- Wednesday, 13th August – US Virgin Islands v Turks & Caicos Islands – 7pm kick-off
- Thursday, 14th August – Turks & Caicos Islands v Ozark United under-19s – 5pm
- Thursday, 14th August – Marshall Islands v US Virgin Islands – 8pm
- Saturday, 16th August – Marshall Islands v Turks & Caicos Islands – 1pm
- Saturday, 16th August – US Virgin Islands v Ozark United under-19s – 4pm

All games played at Jarrell Williams Bulldog Stadium, Springdale. All kick-off times Central Daylight Time. Read how the tournament unfolded in our [2025 Outrigger Challenge Cup review](/news/2025-outrigger-challenge-cup-review).`,
  },
  {
    slug: 'marshall-islands-soccer-announce-squad-for-the-2025-outrigger-challenge-cup',
    legacyPath: '/2025/07/30/marshall-islands-soccer-announce-squad-for-the-2025-outrigger-challenge-cup',
    title: 'Marshall Islands Soccer announce squad for the 2025 Outrigger Challenge Cup',
    category: 'National Team',
    date: '2025-07-30',
    excerpt: 'The 20-man Marshall Islands squad for the nation’s first-ever men’s 11-a-side internationals at the 2025 Outrigger Challenge Cup.',
    image: `${IMG}/marshall-islands-squad-outrigger-cup-2025.webp`,
    featured: false,
    body: `The Marshall Islands Soccer Federation, the governing body of the last country in the world to have never played an international football match, are delighted to announce our men’s national team squad for the upcoming 2025 Outrigger Challenge Cup.

A 20-man squad has been picked for the tournament, which will see our national team play their first men’s 11-a-side international fixtures.

The Marshall Islands Soccer Federation are looking forward to seeing our national team play established FIFA members the Turks & Caicos Islands and the US Virgin Islands at the 2025 Outrigger Challenge Cup, which will be held in Springdale, Arkansas, home to the largest Marshallese population outside of the nation itself, between Wednesday, 13th August and Saturday, 16th August.

We will meet the US Virgin Islands, ranked 207th in FIFA’s latest men’s world rankings, in our historic first-ever 11-a-side international on Thursday, 14th August (8pm CDT) before concluding against the Turks & Caicos Islands, ranked 206th, in our second and final game on Saturday, 16th August (1pm CDT).

Technical director Lloyd Owers has been tasked with leading the Marshall Islands national team at the 2025 Outrigger Challenge Cup. The Marshall Islands Soccer Federation would like to wish Lloyd and his backroom staff – and all the players selected to represent our nation – the best of luck for the tournament, and congratulate them on making history for our country.

## The squad

**Goalkeepers** – Matt Perrella, Jonathan Koehler
**Defenders** – Gladius Edejer, Josiah Blanton, Patrick Phelon, Danny Razook, Seth Sidle
**Midfielders** – Jaya Corder, Gabino Gallegos, Ben Hill, Zach Hill, Vinay Kumar, Dave Nigro, Dominic Pace, Lucas Schriver, Folliet Schutz, Cullen Turanga
**Forwards** – Aaron Anitok-Brokken, Matt John, Kairos Zinihite

Every player who represented the nation was awarded a [legacy number](/national-teams/legacy-numbers). Find out how the squad got on in our report on the [Marshall Islands’ first-ever international match](/national-teams/first-ever-match), and get to know the players in [Meet the Marshall Islands squad](/news/meet-the-marshall-islands-squad).

## Fixtures

- Wednesday, 13th August – US Virgin Islands v Turks & Caicos Islands – 7pm kick-off
- Thursday, 14th August – Turks & Caicos Islands v Ozark United under-19s – 5pm
- Thursday, 14th August – Marshall Islands v US Virgin Islands – 8pm
- Saturday, 16th August – Marshall Islands v Turks & Caicos Islands – 1pm
- Saturday, 16th August – US Virgin Islands v Ozark United under-19s – 4pm

All games played at Jarrell Williams Bulldog Stadium, Springdale. All kick-off times Central Daylight Time.`,
  },
  {
    slug: 'ozark-united-u19-announce-squad-for-outrigger-challenge-cup',
    legacyPath: '/2025/07/23/ozark-united-u19-announce-squad-for-outrigger-challenge-cup',
    title: 'Ozark United U19 announce squad for Outrigger Challenge Cup',
    category: 'Outrigger Cup',
    date: '2025-07-23',
    excerpt: 'Ozark United under-19s, the Northwest Arkansas MLS NEXT side, will bring a 21-man squad to the 2025 Outrigger Challenge Cup.',
    image: `${IMG}/ozark-united-u19-squad-outrigger-cup-2025.webp`,
    featured: false,
    body: `Ozark United under-19s will bring a 21-man squad to play in the 2025 Outrigger Challenge Cup. OZFC’s under-19s, who are based in and represent Northwest Arkansas, will play two games at the tournament, which has been organised by the Marshall Islands Soccer Federation and will be held in Springdale, Arkansas between Wednesday, 13th August and Saturday, 16th August.

The young guns will play two established FIFA members at the 2025 Outrigger Challenge Cup. The under-19s kick-off their campaign against the Turks & Caicos Islands on 14th August (5pm CST) before concluding against the US Virgin Islands on 16th August (4pm CST).

OZFC’s under-19s are led by head coach Dean Johnson. Johnson, a former Tottenham Hotspur academy player, is also part of the Marshall Islands national team’s coaching set-up. He was named as one of three assistant coaches to national team manager and technical director Lloyd Owers on 9th July. All of OZFC’s under-19s are either current high school students, or graduated in spring 2025.

Eleven of Ozark’s 21-man squad for the 2025 Outrigger Challenge Cup earned starts during the inaugural season for the Ozark United under-20s team that competed in the 2024-25 United Premier Soccer League, including Damian Trejo who served as the spring season captain for OZFC U20s.

The youngsters will compete in the under-19 age group of MLS NEXT in 2025-26, a youth football league for teams in the United States and Canada that is managed, organised, and controlled by Major League Soccer. The under-19s form part of the youth academy pathway for upcoming professional football team Ozark United, who will be based in Rogers, Arkansas.

Founded in 2023, OZFC plans to have a men’s team compete in the USL Championship, the second tier of the United States league system, by the 2027 season.

## The squad

**Goalkeepers** – Angel Calix, Wesley Gebhart, Nico Moreno
**Defenders** – Malachi Cowan, Ethan Dalferes, Isaiah Fonseca, Mateo Guzman-Barron, Brandon Lawson, Tino Le, Giovanni Puga
**Midfielders** – Mateo Gomez-Soto, Alan Mendoza, Bennett Nautsvik, Mason Saffell, Giovanni Salazar, Chriss Salinas, Damian Trejo
**Forwards** – Alex Breton, Dydder Flores, Wyatt Marksberry, Mitch Stone

## Fixtures

- Wednesday, 13th August – US Virgin Islands v Turks & Caicos Islands – 7pm kick-off
- Thursday, 14th August – Turks & Caicos Islands v Ozark United under-19s – 5pm
- Thursday, 14th August – Marshall Islands v US Virgin Islands – 8pm
- Saturday, 16th August – Marshall Islands v Turks & Caicos Islands – 1pm
- Saturday, 16th August – US Virgin Islands v Ozark United under-19s – 4pm

All games played at Jarrell Williams Bulldog Stadium, Springdale. See the results on the [2025 Outrigger Challenge Cup](/competitions/outrigger-cup/2025) page.`,
  },
  {
    slug: 'park-announced-as-official-ball-partners-of-the-2025-outrigger-challenge-cup',
    legacyPath: '/2025/07/17/park-announced-as-official-ball-partners-of-the-2025-outrigger-challenge-cup',
    title: 'PARK announced as Official Ball Partners of the 2025 Outrigger Challenge Cup',
    category: 'Partners',
    date: '2025-07-17',
    excerpt: 'PARK SSC, the impact-driven football brand, supplied the match balls for the 2025 Outrigger Challenge Cup and donated balls to grassroots soccer in Majuro.',
    image: `${IMG}/park-ssc-official-ball-outrigger-cup-2025.webp`,
    featured: false,
    body: `The Marshall Islands Soccer Federation, the governing body of the last country in the world without a football team, are delighted to announce PARK SSC as the official match ball partners of the 2025 Outrigger Challenge Cup.

PARK, who became the official ball partner of the San Marino Football Federation in 2023, have kindly provided [Radian Pro League footballs](https://parkssc.com/products/radian-pro-league-football) for the tournament, and an additional donation of their [OG footballs](https://parkssc.com/products/park-p-a-b-soccer-ball-orange) to the community in the Marshall Islands.

The OG balls will be used for community coaching sessions in the Marshallese capital of Majuro, providing the local population with much-needed accessibility to football as we strive to become a full FIFA member.

The Marshall Islands Soccer Federation would like to express their sincere thanks and gratitude to PARK for not only providing match balls for the 2025 Outrigger Challenge Cup, but for keenly wanting to engage with the Marshallese community at grassroots level – something we hope will benefit the long-term development of football on the islands.

Marshall Islands Soccer Federation commercial director Matt Webb said: “Securing PARK as our official ball partner is a really important milestone in not only the preparation for the 2025 Outrigger Challenge Cup, but also the long-term development of soccer in the Marshall Islands.

“We love partnering with organisations who are committed to using sport to have a positive impact on the world, and with PARK we have a partner who has continually demonstrated this – through their Pass-a-Ball project they’re ensuring the sport is accessible to all, just as it should be.

“In addition to supplying the match balls for the 2025 Outrigger Challenge Cup, PARK have donated balls that will be taken to the islands and used in our grassroots coaching sessions in Majuro. We hope that this is a start of a long and mutually beneficial partnership between both parties. Thank you PARK!”

PARK is the impact-driven football brand for players and the planet. Through PARK’s Pass-a-Ball project, when you buy a ball, PARK passes another to a player in need around the world. Since launching, PARK has passed over 11,000 balls to players all over the world. Based on insights from their partners, PARK balls are used four times a week and last on average six months in harsh conditions. That means the average ball starts about 100 games in its lifetime.

In 2021, PARK created the world’s first carbon zero football. Every ball purchased locks away 5kg of carbon, more than what is emitted during the production process. This keeps carbon emissions in check – for players and for the planet.

To learn more visit the [PARK website](https://parkssc.com/). Interested in partnering with us? See our [sponsorship opportunities](/get-involved/sponsors).`,
  },
  {
    slug: 'outrigger-cup-coaching-team-announced',
    legacyPath: '/2025/07/09/outrigger-cup-coaching-team-announced',
    title: 'The Marshall Islands Soccer Federation announces coaching team for its historic first-ever national team games in August',
    category: 'National Team',
    date: '2025-07-09',
    excerpt: 'Technical Director Lloyd Owers becomes the nation’s first-ever national team manager, with Justin Walley, Dean Johnson and Matt Perrella as his assistants.',
    image: `${IMG}/marshall-islands-national-team-coaching-staff-2025.webp`,
    featured: false,
    body: `Technical Director Lloyd Owers is nation’s first-ever national team manager calling upon the experienced Justin Walley, Dean Johnson, Matt Perrella as his assistants – supported by a backroom team of Tony Theomae and Jack Hutchinson.

The Marshall Islands is the last country on earth to have never played an international football match. That unwanted statistic is about to be deleted from the history books in August when the Marshall Islands take on FIFA nations Turks and Caicos, and the US Virgin Islands in the Outrigger Challenge Cup, which they are hosting in Springdale, Arkansas, USA, between August 13-16. Local USL side Ozark United U19 will also play in the tournament following the withdrawal of FIFA nation Guam.

Current Technical Director **Lloyd Owers** is the man tasked with leading the Marshall Islands national team for its debut games. The Englishman has played a pivotal role in establishing the country’s first structured football pathway. From a standing start, he has helped implement grassroots to elite-level programmes, introduced regular weekly participation for youth and senior players, and developed both male and female player pathways in soccer and futsal. He also oversees the national Coach Education structure, helping to upskill local coaches and ensure sustainable development of the game. Owers has coached in the UK, USA, Canada, Sweden and the Marshall Islands, with his background including the English Football Association, Chelmsford City, Mansfield Town, Colchester United, and Oxford United, and is a UEFA A Licensed Coach with a Master’s Degree in Performance Coaching.

Lloyd Owers has announced a team of three assistant managers, a dedicated team of professional analysts, as well additional coaching support from the National Futsal Team.

Assistant National Team Managers Dean Johnson, Matt Perrella and Justin Walley bring a depth of coaching knowledge and experience to the Marshall Islands National Team set up.

**Justin Walley** has already been with the Marshall Islands Soccer Federation since late 2022, when he teamed up with Lloyd Owers and Matt Webb to help aid the development of the MISF. As well as coaching for the MISF in the Marshall Islands, Walley is the former National Team Manager of Matabeleland and has also won a Premier League bronze medal as Head Coach for Riga United Ladies in the Women’s Latvian Premier League, while also coaching for two clubs in Latvian League 2 (Riga United and FK Aliance). Walley was Coaching Development Director for CONIFA and also had a stint in Sierra Leone with the Craig Bellamy Foundation, as well as working as the Assistant Director for the city of Nottingham at Euro 96 in England.

**Dean Johnson** brings over a decade of US coaching experience across NCAA Division I & II, NJCAA, USL League Two, and elite international tournaments.

Dean, who has a USSF B License, currently serves as Associate Head Coach for Loyola Marymount University’s NCAA Division I men’s soccer programme, and was previously the Head Coach of Des Moines Menace (USL League Two). In 2022, he guided the Menace to an undefeated regular season, a Deep North Division title, and a run in the U.S. Open Cup, earning him the USL League Two Coach of the Year award. Dean’s international credentials include being Head Coach for Inter Milan’s squad in the TST (The Soccer Tournament), a prestigious $1 million winner-take-all seven-a-side tournament held in North Carolina. Dean’s playing career included time with Tottenham Hotspur Academy, Dagenham & Redbridge FC.

The Marshall Islands’ first-ever National Team Goalkeeper Coach is **Matt Perrella**, who is also one of three Assistant National Team Managers. Perrella has coached NCAA D1 teams Drexel University and St. Joseph’s University and led Ocean City Nor’easters USL2, to back to back Division Titles. Perrella was also the Matabeleland National Team Goalkeeper Coach alongside Liverpool Legend Bruce Grobbelaar at the 2018 CONIFA World Football Cup in London, where he had previous experience working with fellow Marshall Islands Assistant Manager, Justin Walley. Matt Perrella’s professional playing career includes Newcastle United Reserve Team, Carolina RailHawks (NASL), Philadelphia Union/Bethlehem Steel, Pittsburgh Riverhounds, as well as Harrisburg and Milwaukee in the MASL.

The Marshall Islands coaching team is further supported by **Tony Theomae**, the Republic of Marshall Islands Men’s National Team Futsal Head Coach, who is currently the lead coach on the ground in Majuro for the players based in the nation’s capital. Tony is a Solomon Islands national but has been working as a school teacher in the Marshall Islands for over 7 years, in which time he has been instrumental in developing the sport. He is our primary coach for both adult and youth sessions.

We also welcome **Jack Hutchinson** into our backroom team. Jack’s involvement is special as his place is a reward from pledging towards our Kickstarter. That’s not to say he’s not here without merit, alongside running a successful business, so will be active in assisting with logistics and overseeing team equipment; he is increasingly active with his online project “[Football Legionnaires](https://x.com/futlegionnaires)” – helping to identify potential recruits for football associations around the world by digging into players’ heritage to find nations they could represent other than their birthplace; which ties neatly with the MISF project potentially identifying new overseas based talent in the future.

Technical Director and National Team Manager Lloyd Owers has also brought in an experienced team of analysts to support the nation’s efforts ahead of its first-ever national team matches against the US Virgin Islands and Turks and Caicos, in August.

National Team Lead Analyst Mike Wheeler has worked with Oxford City and National League North side Chorley, as well as the British Army U23 team.

Goalkeeper Analyst Ross Mitchell has worked freelance with teams and players across the Scottish Leagues to provide them with tailored opposition scout reports, while Analyst Ronan Manning is a recent US university graduate with experience as a performance analyst at the collegiate and USL levels, specializing in data and set piece analysis.

The coaching team are sponsored by SortitOutSI. See the [squad announcement](/news/marshall-islands-soccer-announce-squad-for-the-2025-outrigger-challenge-cup) for the players selected.`,
  },
  {
    slug: 'marshall-islands-soccer-federation-launch-second-outrigger-challenge-cup-fundraiser',
    legacyPath: '/2025/07/05/marshall-islands-soccer-federation-launch-second-outrigger-challenge-cup-fundraiser',
    title: 'Marshall Islands Soccer Federation launch second Outrigger Challenge Cup fundraiser',
    category: 'Federation',
    date: '2025-07-05',
    excerpt: 'After smashing our £20,000 Kickstarter target, MISF launched a second fundraiser to cover the costs of hosting the 2025 Outrigger Challenge Cup.',
    image: `${IMG}/outrigger-cup-2025-gofundme-fundraiser.webp`,
    featured: false,
    body: `The Marshall Islands Soccer Federation, the governing body of the last country in the world without a football team, have launched a second fundraiser which will allow us to play our first men’s 11-a-side fixtures.

Having set a target of raising £20,000 to host next month’s 2025 Outrigger Challenge Cup in Arkansas, we smashed this total in June, eventually raising over £21,500 through our Kickstarter campaign. With the tournament costing the federation in excess of £80,000 we now need your help to raise the funds we need for accommodation, stadium facilities, and catering.

Until we are granted the membership of a confederation, we will continue to receive no external funding – and hosting an international match is no small feat. We must fund travel, accommodation, meals, transportation, playing kits, venue setup, and all the logistics needed to put on a world-class event. Any additional money we now raise will go directly towards these aspects of the 2025 Outrigger Challenge Cup.

We believe this tournament will not only put the Marshall Islands on the global football map – but demonstrate our ability to host international fixtures and show the world that we deserve to be accepted as an international football nation.

To this end, we have set up a second GoFundMe campaign as a means to raise additional funds towards the 2025 Outrigger Challenge Cup. The goal is to raise £2,800 – although this is a dynamic target implemented by GoFundMe. This means the fundraising target will scale up as we receive more donations.

To donate, please visit our [GoFundMe page](https://www.gofundme.com/f/help-us-play-our-first-ever-international-match). Any amount you donate will be greatly appreciated. You can also support the federation year-round on our [donate page](/donate).

## Fixtures

- Wednesday, 13th August – US Virgin Islands v Turks & Caicos Islands – 7pm kick-off
- Thursday, 14th August – Turks & Caicos Islands v Ozark United under-19s – 5pm
- Thursday, 14th August – Marshall Islands v US Virgin Islands – 8pm
- Saturday, 16th August – Marshall Islands v Turks & Caicos Islands – 1pm
- Saturday, 16th August – US Virgin Islands v Ozark United under-19s – 4pm

All games played at Jarrell Williams Bulldog Stadium, Springdale.`,
  },
  {
    slug: 'turks-caicos-islands-announce-squad-for-the-2025-outrigger-challenge-cup',
    legacyPath: '/2025/07/04/turks-caicos-islands-announce-squad-for-the-2025-outrigger-challenge-cup',
    title: 'Turks & Caicos Islands announce squad for the 2025 Outrigger Challenge Cup',
    category: 'Outrigger Cup',
    date: '2025-07-04',
    excerpt: 'The Turks & Caicos Islands have named a 20-man squad, led by record goalscorer Billy Forbes, for the 2025 Outrigger Challenge Cup.',
    image: `${IMG}/turks-caicos-squad-outrigger-cup-2025.webp`,
    featured: false,
    body: `The Turks & Caicos Islands squad to play in the 2025 Outrigger Challenge Cup has been confirmed.

A 20-man squad has been picked for the tournament, which will be held in Springdale, Arkansas between Wednesday, 13th August and Saturday, 16th August. The Turks & Caicos Islands kick-off their 2025 Outrigger Challenger Cup campaign against fellow Caribbean nation the US Virgin Islands in the opening game on 13th August (7pm CST). They finish the tournament against ‘hosts’ the Marshall Islands on 16th August (1pm CST) with a match against Ozark United U19’s on 14th August (5pm CST).

The 2025 Outrigger Challenge Cup will be the Turks & Caicos’ first set of fixtures since the final round of CONCACAF Nations League C Group B games in Belize in October 2024.

The Turks & Caicos recorded a dramatic 2-1 win over Anguilla on 12th October – thanks to a 95th minute penalty from defender Ledson Jerome – before falling to a 3-0 defeat to host nation Belize three days later.

The results saw the Turks & Caicos Islands finish bottom of their three-team CONCACAF Nations League group, albeit only on goal difference from Anguilla.

The Turks & Caicos Islands are ranked 206th in the latest FIFA Men’s World Rankings and are led by head coach Aaron Lawrence, who played in goal for Jamaica at the 1998 FIFA World Cup.

## The squad

**Goalkeepers** – Samuel Harvey, Sebastian Turbyfield
**Defenders** – Kyle Belizaire, Makenson Cadet, Keniel Clervil, Hency Gedeon, Anios Jean, Ledson Jerome, Kendly Telusma
**Midfielders** – Jeff Beljour, Christopher Louisy, Emmanuel Martin, Rotskancy Mondelus, Callum Park, Wepsdel Saintilus, Maddox Zaidan-Jones
**Forwards** – Wilsony Charles, Billy Forbes, Junior Paul, Schuyler Selver

## Three to watch

**Billy Forbes:** The 34-year-old forward is the Turks & Caicos Islands’ talisman, and will no doubt lead the line for the Caribbean nation at the 2025 Outrigger Challenge Cup. Forbes has written his name into the nation’s record books since making his senior debut against St Lucia in a 2010 FIFA World Cup qualifier. The striker has gone on to become the Turks & Caicos’ record appearance maker (36 caps) and goalscorer (19 goals). Forbes also has a wealth of playing experience in the USA. The striker, who arrived in the States in 2012, turned out for the likes of USL Championship clubs Detroit City, Miami FC, and San Antonio FC, before returning home to Provo Premier League club SWA Sharks in 2023. He also had a brief spell at Canadian Premier League outfit Valour FC in 2022.

**Samuel Harvey:** Quite simply, the 15-year-old goalkeeper is a record breaker. Harvey was called up to the Turks & Caicos’ under-20 squad in 2023 at the age of just 13. The young stopper made his debut for the under-20s in February 2024, before attracting worldwide attention just seven months later. Harvey made his senior bow for the Turks & Caicos Islands in their 2-0 defeat to Anguilla in the CONCACAF Nations League at the tender age of 14. His exploits were covered by the BBC and Sky Sports in the UK – but, quite unbelievably, his achievement isn’t unique for the Turks & Caicos Islands. The goalkeeper became the third 14-year-old to represent the Caribbean nation, following in the footsteps of midfielders Christopher Louisy – who has also been named in the Turks & Caicos’ 2025 Outrigger Challenger Cup squad – and Watson Jean-Louis.

**Makenson Cadet:** The 25-year-old blossomed as a player while studying at the Hardin-Simmons University in Abilene, Texas. While playing for the university’s Hardin-Simmons Cowboys soccer team, Cadet was named the American Southwest Conference Midfielder of the Year in 2019, before scooping the American Southwest Conference Co-Offensive Player of the Year gong the following season. He made his senior debut for the Turks & Caicos Islands in a 4-0 friendly defeat to the Dominican Republic in March 2018, and has gone on to win 24 caps for his country.`,
  },
  {
    slug: 'outrigger-cup-merchandise-now-available',
    legacyPath: '/2025/07/02/outrigger-cup-merchandise-now-available',
    title: 'Outrigger Cup Merchandise now available',
    category: 'Outrigger Cup',
    date: '2025-07-02',
    excerpt: 'An exclusive 2025 Outrigger Challenge Cup merchandise range made with Arkansas apparel company B-Unlimited, including a commemorative tournament poster.',
    image: `${IMG}/outrigger-challenge-cup-2025-poster.webp`,
    featured: false,
    body: `Ahead of the 2025 Outrigger Challenge Cup – where the Marshall Islands Men’s National Team will be making history by playing their **1st ever international match**, we can now reveal an exclusive range of merchandise made in partnership with Arkansas based apparel company B-Unlimited.

The range of merchandise includes 2 t-shirts, 2 hooded sweatshirts, a cap, and a commemorative tournament poster.

![2025 Outrigger Cup t-shirts by B-Unlimited](${IMG}/outrigger-cup-2025-b-unlimited-t-shirts.webp)

The poster was available for worldwide shipping, and the clothing for US shipping only. The online store closed on **July 18th, 2025**, when all orders were processed and shipped.

Profits from the merchandise went towards developing soccer in the Marshall Islands, through the Marshall Islands Soccer Federation.

![The commemorative 2025 Outrigger Cup tournament poster](${IMG}/outrigger-challenge-cup-2025-poster.webp)

_The commemorative 2025 Outrigger Cup Tournament poster_

Looking for Marshall Islands shirts today? Visit the [MISF shop](/shop).`,
  },
  {
    slug: 'misf-honoured-to-attend-real-betis-forever-green-sustainability-gala',
    legacyPath: '/2025/06/15/misf-honoured-to-attend-real-betis-forever-green-sustainability-gala',
    title: 'MISF honoured to attend Real Betis’ Forever Green sustainability gala',
    category: 'Climate',
    date: '2025-06-15',
    excerpt: 'Lloyd Owers presented our 2030 Away Jersey climate campaign at Real Betis’ Forever Green Gala in Seville.',
    image: `${IMG}/lloyd-owers-real-betis-forever-green-gala.webp`,
    featured: false,
    body: `The Marshall Islands Soccer Federation, the governing body of the last country in the world without a football team, were honoured and privileged to be invited to Real Betis Balompié’s Forever Green Gala to highlight the consequences of climate change.

The third edition of the event, held at CaixaForum Sevilla on Saturday, 10th June, united the fields of sport, science, and innovation as part of Los Verdiblancos’ Forever Green environmental sustainability platform.

Forever Green was created five years ago with the aim of involving the world in the fight against climate change, taking advantage of the global projection and the convening power of football as a tool for raising awareness and social transformation.

The Gala, supported by the United Nations and the Junta de Andalucía, brought together six representatives from international environmental projects which presented solutions to climate change – and showcased how sport can bring awareness to the ever-growing threat.

The technical director of the Marshall Islands Soccer Federation, Lloyd Owers, gave a presentation on our 2030 Away Jersey project – a football kit campaign that highlights how island nations can and will be affected by climate change.

![Lloyd Owers at the 3rd Forever Green Gala, Seville](${IMG}/lloyd-owers-real-betis-forever-green-gala-award.webp)

_Lloyd Owers at the 3rd Forever Green Gala, Seville._

Realised in conjunction with kit manufacturer PlayerLayer, our 2030 Away Jersey has been designed as a rallying cry to our global supporters to help keep the Marshall Islands on the map.

Our alternative kit, designed by Uruguayan Matías Otero, features several iconic elements indigenous to the islands – the outrigger canoe, used by the Marshallese people for thousands of years to transport themselves across the ocean; the drel, a traditional Marshallese hand fan; the Plumeria, the islands’ national flower; and the great white shark, which can be found in the world’s largest shark sanctuary in the Marshall Islands. The 1.5 emblazoned on the chest represents the global temperature commitment world leaders agreed to at the 2015 COP Paris Agreement. If this number is exceeded then the Marshall Islands are in danger of facing irreversible changes to their environment due to climate change as early as the year 2030.

Rocio Ruiz-Berdejo Yñiguez, project manager for Forever Green and marketing director at Real Betis, said: “We were reading [Panenka Magazine](https://www.panenka.org/miradas/islas-marshall-futbol-o-nada/) and we saw an article about the campaign. We were very impressed and we wanted to use our platform to tell others about the campaign, which is very related to Forever Green – our sustainability project. We decided to invite them to the Gala to tell others what they are doing and it was a success – and such a great inspiration for all of us.”

The Marshall Islands Soccer Federation hopes to work with Real Betis and the Forever Green initiative in the future. Matt Webb, Commercial Director of MISF wants to use this as a springboard for more club partnerships: “We are incredibly proud that Forever Green and Real Betis have taken notice of our campaign. Being able to work with organisations who take sustainability seriously is a pleasure, and we hope we can collaborate in the future. Our project is a symbol of what can be achieved when the sporting world comes together.”

For more information on Los Verdiblancos’ Forever Green project, please visit [forevergreen.es](https://forevergreen.es/en/). Read more about [climate change in the Marshall Islands](/about/climate).`,
  },
  {
    slug: 'misf-hit-fundraising-goal-for-outrigger-challenge-cup',
    legacyPath: '/2025/06/11/misf-hit-fundraising-goal-for-outrigger-challenge-cup',
    title: 'MISF hit fundraising goal for Outrigger Challenge Cup',
    category: 'Federation',
    date: '2025-06-11',
    excerpt: '104 Kickstarter backers pledged £21,573, beating our £20,000 target and making the Marshall Islands’ first men’s 11-a-side internationals possible.',
    image: `${IMG}/misf-kickstarter-fundraising-goal-reached.webp`,
    featured: false,
    body: `The Marshall Islands Soccer Federation, the governing body of the last country in the world without a football team, are thrilled to announce that we have reached our fundraising goal which will allow us to play our first men’s 11-a-side fixtures.

Having set ourselves the target of raising £20,000 to host the 2025 Outrigger Challenge Cup in Arkansas this August, we are delighted to say we have smashed this total, eventually raising £21,573 through our [Kickstarter campaign](https://www.kickstarter.com/projects/first-ever-match/marshall-islands-our-first-ever-international-soccer-match).

Established FIFA members the Turks & Caicos Islands, the US Virgin Islands, and MLS Next outfit Ozark United under-19s – who have replaced the previously-announced Guam – will compete in the mini-tournament hosted in Springdale, home to the largest Marshallese population outside of the nation itself, between Wednesday, 13th August and Saturday, 16th August 2025.

We will meet the US Virgin Islands, ranked 208th in FIFA’s latest men’s world rankings, in our historic first-ever 11-a-side international on Thursday, 14th August before concluding against the Turks & Caicos Islands, ranked 206th, in our second and final game of the tournament on Saturday, 16th August.

All five 2025 Outrigger Challenge Cup matches will be played at the 6,000 capacity Williams Bulldog Stadium, home of the Springdale High School Soccer Team.

The Marshall Islands Soccer Federation would like to thank the 104 backers who collectively pledged £21,573 on Kickstarter to help bring this project to life, and everyone who has supported us during the fundraising process. You can still support the federation on our [donate page](/donate).

Although still to be confirmed, our first-ever 11-a-side squad will include players of Marshallese descent who grew up in the United States, as well as players of American descent who grew up in the Marshall Islands themselves.

The first edition of the Outrigger Challenge Cup was an international futsal tournament organised by the Marshall Islands Soccer Federation, and was hosted in the Marshallese capital of Majuro from 22 to 24 July 2024. The Marshall Islands played its first-ever international of any football code during the competition, which involved teams from the Federated States of Micronesia and Kiribati. See the full [2024 Outrigger Challenge Cup](/competitions/outrigger-cup/2024) results.

Find out what happened in Arkansas in our report on the [Marshall Islands’ first-ever international match](/national-teams/first-ever-match).`,
  },
  {
    slug: 'the-last-nation-announce-first-matches',
    legacyPath: '/2025/03/22/the-last-nation-announce-first-matches',
    title: 'The Last Nation announce First Matches',
    category: 'National Team',
    date: '2025-03-22',
    excerpt: 'The Marshall Islands, the last country in the world without a football team, announced their first 11-a-side fixtures at the 2025 Outrigger Challenge Cup.',
    image: `${IMG}/marshall-islands-first-international-match-announcement.webp`,
    featured: false,
    body: `The Marshall Islands, the last country in the world without a football team, are set to play our first 11-a-side fixtures.

We will take on the U.S. Virgin Islands, the Turks and Caicos Islands, and Ozark United U19’s in the Outrigger Cup tournament, this August.

The matches will take place away from the islands in Springdale, Arkansas — home to the largest Marshallese population outside of the nation itself.

Although still to be confirmed, the national squad will include players of Marshallese descent who grew up in the United States and Europe, who may have played football at college level, as well as players of American descent who grew up in the Marshall Islands themselves.

We have launched a [Kickstarter](https://www.kickstarter.com/projects/first-ever-match/marshall-islands-our-first-ever-international-soccer-match) to help fund the event programme, and in return we’re offering exclusive rewards, including limited-edition international match worn jerseys, personalised thank you messages from the team, virtual match day tickets, and even the chance to be part of the event in person!

For too long, our small, proud and sometimes forgotten Pacific nation has been the only country on earth that has remained absent from the global soccer community.

Historically, there has been no funding or recognition for the world’s favourite sport in the Marshall Islands. This has meant no pitches, equipment, coaches, referees and, most importantly of all, very few footballers even kicking a soccer ball. For the past few years, we have done everything in our power to change this. And, in 2025, we want to write the Marshall Islands name in the history books!

With the help of our worldwide fanbase, we will make history by hosting our first-ever international soccer match in August 2025. This will mark the beginning of something truly incredible: the road to official recognition for Marshall Islands Soccer, international competition with our friends in other nations, and finally the opportunity to give our youth a pathway in the beautiful game.

It will be no mean feat to compete against the invited teams, two of which are FIFA member nations. Turks & Caicos and the US Virgin Islands are members of the Confederation of North and Central America and the Caribbean (CONCACAF), and we will be joined by Ozark United U19, North West Arkansas’ newest professional sports team and future members of the USL.

The event itself is the Outrigger Challenge Cup, and will take place during the week commencing 11th August 2025 at the Jarrell Williams Bulldog Stadium, Springdale High School.

## What is the Outrigger Challenge Cup?

The first edition of the Outrigger Challenge Cup was a futsal tournament that took place in Majuro, RMI in July 2024 with teams from Kiribati, Federated States of Micronesia, and the Marshall Islands. This year it will be an 11v11 format, with Turks & Caicos, US Virgin Islands, Ozark United U19’s and the hosts the Marshall Islands competing.

The Outrigger takes its name from the outrigger canoe that has traditionally been used by Micronesian people to navigate the region. For thousands of years it has been bringing people closer together, and the [Outrigger Challenge Cup](/competitions/outrigger-cup) has been designed to bring together remote soccer communities and provide a platform for them to show their talents on the world stage.

## Why Springdale, AR?

Since hosting our inaugural Women’s National Team training camp in Springdale in February 2024, the Soccer Federation has been using Springdale, North West Arkansas as our North American base.

We are incredibly grateful for the support of local organizations in the area who are allowing us to host this event.

Whilst it is our ultimate aim to host soccer matches in our home nation, specifically in Majuro, whilst we are not members of a regional confederation opposing teams are unwilling to travel to RMI to play.

By successfully hosting this event, we hope to demonstrate our worthiness and readiness to regional confederations.`,
  },
  {
    slug: 'coach-katie-smiths-first-womens-national-team-training-camp',
    legacyPath: '/2025/03/14/coach-katie-smiths-first-womens-national-team-training-camp',
    title: 'Coach Katie Smith’s first Women’s National Team training camp',
    category: 'National Team',
    date: '2025-03-14',
    excerpt: 'One year on from the inaugural camp, the Marshall Islands Women’s National Team returned to Springdale for Head Coach Katie Smith’s first training camp.',
    image: `${IMG}/katie-smith-womens-national-team-training-camp.webp`,
    featured: false,
    body: `One year on from the inaugural Women’s National Team training camp, the squad returned to Springdale, Arkansas, United States. The 4-day camp was the first under the stewardship of Women’s National Team Head Coach Katie Smith.

Smith, Assistant Coach at [Xavier’s Women’s Soccer program](https://goxavier.com/news/2025/2/6/womens-soccer-adds-katie-smith-to-coaching-staff), has been in position for 9 months but this has been the first chance for her to work with the group. She did however [represent the Soccer Federation last July at Camp Iakwe](/news/misf-attend-camp-iakwe), the Culture Camp for adopted Marshallese children in the US, alongside players Em Miller and Este Kanono, which afforded her the opportunity to learn more about the Marshall Islands.

For our Women’s National Team, all of the players are spread around the United States, so whilst North West Arkansas is a logical choice for our American base it does mean that players are travelling quite a distance to take part, including California, Minneapolis, Texas, Virginia, and Oklahoma represented in the squad.

We were able to call-up 7 players to the squad, with 2 new players in Dolly Lollin and Esme Howd joining the roster. The camp was almost exactly 1 year on from the [first Women’s Training Camp](/news/first-ever-national-team-training-camp-a-success).

![The Marshall Islands Women’s National Team with Head Coach Katie Smith](${IMG}/marshall-islands-womens-squad-katie-smith-2025.webp)

_The Marshall Islands Women’s National Team with Head Coach Katie Smith_

During the camp the players were put through their paces with 4 training sessions on a variety of surfaces, ensuring the team will be adequately prepared for both outdoor soccer and futsal. Thanks to our friends at John Brown University for allowing us the use of their training fields.

![The squad training at John Brown University](${IMG}/marshall-islands-womens-training-john-brown-university.webp)

_The squad training at John Brown University_

Off the field, the players made an effort to bond with a film night, hikes, and team bonding activities. One thing that has struck us during both the camps has been the friendships being forged through soccer.

Despite the Federation’s best efforts in 2024, we were unable to secure any opponents, largely owing to the fact that FIFA member nations are unwilling to budget for a fixture that will not count towards their mandated quota of matches.

That has left us looking for alternative fixture options for 2025, with the Federation desperate to continue building momentum and lining up additional training camps for the Women’s team that build towards a futsal fixture.

11 aside soccer will be off the agenda for the Women’s team in the short-term, simply due to the limited numbers of players we are able to call upon. With the talented, but modest squad size we have, we are solely looking for futsal opponents.

If you know anybody who is Marshallese, or has Marshallese ancestry, and would be interested in representing their country, please [register your interest](/get-involved/player).

![Marshall Islands Women’s National Team training camp 2025](${IMG}/marshall-islands-womens-national-team-camp-2025.webp)

_Marshall Islands Women’s National Team; L-R, Tana Luther, Em Miller, Mari Sallee, Oneal Hunt, Esme Howd, Dolly Lollin, Este Kanono._

Coach Katie Smith was delighted with the training camp, “We’ve had to be patient waiting for my first training camp as Head Coach, but we’re thankful to the Federation showing their commitment to the Women’s Soccer Programme by funding this event. Although I got to meet Em (Miller) and Este (Kanono) at Camp Iakwe, it’s been great getting to know the rest of the squad. I’ve been blown away by both their camaraderie and the skills on show.”

Having just returned from the Inter-Island Men’s Event in the Marshall Islands himself, Technical Director, Lloyd Owers was unable to attend this year’s camp but was still pleased with the event. “We leave this training camp once again more determined than ever to find competitive fixtures for our Women’s National Team. They continually demonstrate a passion and commitment that deserves international recognition, and this team could well make history by being the first ever Marshallese Women’s Soccer team.”

Thankfully, the Soccer Federation was able to cover all expenses for the squad, including travel, to ensure they get valuable time together on and off the field. This wouldn’t be possible without the support of our global fanbase who contribute through purchasing [jerseys and other merchandise](/shop).

Funding continues to be a challenge for the Soccer Federation, as they look for sponsors and donors willing to back the program and help take the project to the next level. International soccer can quickly become very expensive, especially for an organization that doesn’t receive regular funding from any external bodies. Follow the squad on the [Women’s Futsal Team](/teams/womens-futsal) page.`,
  },
  {
    slug: 'unifying-communities-through-soccer-a-milestone-trip-to-kwajalein-ebeye',
    legacyPath: '/2025/03/05/unifying-communities-through-soccer-a-milestone-trip-to-kwajalein-ebeye',
    title: 'Unifying communities through soccer: A milestone trip to Kwajalein & Ebeye',
    category: 'Development',
    date: '2025-03-05',
    excerpt: 'Technical Director Lloyd Owers on taking a Majuro team to Kwajalein for the first time, new sessions on Ebeye and the first OFC coaching courses in RMI.',
    image: `${IMG}/inter-island-soccer-majuro-kwajalein-2025.webp`,
    featured: false,
    body: `This is a personal account of Lloyd Owers, Technical Director of the Marshall Islands Soccer Federation, from his trip to Majuro, Kwajalein, and Ebeye in February 2025.

Last weekend marked a significant milestone for the soccer community in the Marshall Islands as we took a team of players from Majuro to Kwajalein for the first time. These athletes had already represented the RMI at the 2024 summer futsal tournament ([Outrigger Challenge Cup](/competitions/outrigger-cup/2024)) against Kiribati and FSM, but this trip was about something even bigger: building a bridge between the two largest islands in RMI and uniting them under the banner of the Marshall Islands Soccer Federation (MISF).

![Majuro squad training ahead of the inter-island competition](${IMG}/majuro-squad-training-february-2025.webp)

_Majuro squad training ahead of the inter-island competition_

The event was filled with games of futsal and outdoor 9v9 soccer, with the scores reflecting the healthy competition between both islands:

- Futsal: Majuro 7 - 4 Kwajalein
- 9v9: Majuro 2 - 2 Kwajalein Spartans (High School)

However, it’s important to emphasise that these scores were never the primary focus. The real goal of this trip was to foster unity between the islands, provide an opportunity for potential RMI players to showcase their skills, and most importantly, create connections that would formalise our partnership under MISF. This was also a chance for everyone to meet with MISF Vice President, Divine Waiti, ensuring each player and coach felt a deeper connection to the soccer community and the work we’re doing across the islands. Full details are on the [Kwajalein 2025 inter-island](/competitions/inter-island/kwajalein-2025) page.

## Expanding the Reach of Soccer to Ebeye

One of the most rewarding aspects of the trip was our session for kids on Ebeye, where 35 children gathered to engage with soccer and learn new skills. These sessions will now continue every Saturday at the Jabro Complex on Ebeye, ensuring that soccer development reaches more young players in the region. This marks a great step forward in ensuring that soccer is accessible to all children across the islands, and it will be exciting to see the growth of the sport in this community – a community which requires as much support as possible.

Ebeye is one of the most densely populated places on earth, home to 18000 people in less than 1 squared mile. You can understand that this causes logistical and housing issues, unfortunately leaving cramped space and children without the basics that many of us take for granted (bedding, clothing, home comforts).

Ebeye has limited access to clean water and general sanitation, with health services proving to be a significant concern. Despite these challenges, the community is known for its resilience and tight-knit nature, which was clearly evident with smiley, welcoming communities.

It was a pleasure to be in Ebeye and I will go again on my next RMI venture, however, next time I will be armed with as many goods as I can physically take out in my excess baggage!

## Coaching Development: A First for RMI

Another landmark achievement during the trip was the delivery of accredited [OFC Coach Education courses](/get-involved/coaching/ofc) to coaches from both Majuro and Kwajalein. For me, this was a personal highlight as it’s crucial to equip our coaches with the tools and knowledge they need to develop not just players, but a sustainable soccer culture in the RMI. We are investing in long-term growth, and empowering our coaches is a key part of that vision.

## A Successful Return to Majuro

Back on Majuro, the momentum continued. I had the opportunity to meet with Stacy Peralta from MALGOV, whose unwavering support for MISF has been invaluable. Together, we finalised plans for a new community to engage with soccer: the TUR area will now host sessions every Friday from 3:30-5:00 PM for both kids and adults. This addition expands our reach into new areas, joining Delap, Rita/Uliga, Rairok, and monthly sessions in Laura (on the last Saturday of every month). The more we can bring people together through soccer, the more our communities grow stronger.

![Andrew Heseltine, Dr Brian Jones and Lloyd Owers](${IMG}/lloyd-owers-british-high-commission-majuro.webp)

_From L – R; Andrew Heseltine (British Diplomat), Dr Brian Jones (British High Commission of Fiji), & Lloyd Owers (Technical Director, MISF)._

I also had the chance to continue discussions with Terry Sasser (Marshall Islands National Olympic Committee) to demonstrate the progress MISF is making, as well as meet with Dr. Brian Jones and Andrew Heseltine, British ambassadors living in Fiji. Their support of our efforts is greatly appreciated, and it was a pleasure to share the vision of what we’re achieving through soccer in the Marshall Islands.

![Lloyd Owers with Scott Hill](${IMG}/lloyd-owers-scott-hill-kwajalein.webp)

_MISF Technical Director Lloyd Owers with MISF board member and Kwajalein Sports Commissioner, Scott Hill_

It was also an opportunity for me to spend time with our resident coach, Bangao Bakabane. Bangao is on a 3 month placement, spending time in Majuro away from his native Kiribati where he is the captain of their national soccer team. Bangao and his associate Bita have been delivering soccer sessions up and down Majuro – and we’re delighted with the impact he’s had – especially implementing new after school clubs at SDA.

## Collaboration with Schools and Special Olympics

In addition to meetings and planning, I attended our weekly sessions in SDA and school sessions at Co-op and Rairok. These school-based programs are a vital part of our grassroots efforts, and we are planning to expand into more PSS schools soon, ensuring that the sport is introduced to as many young people as possible.

One of the most exciting developments is our official partnership with Special Olympics Marshall Islands (SOMI). Soccer is now listed as an official sport of theirs, and we are collaborating to run four sessions per year with their athletes. This partnership is a testament to the power of sport to bring people together, and we look forward to working alongside SOMI to provide opportunities for all athletes in the RMI.

## A Special Thank You to the Community

None of this would be possible without the support of the wider community. A huge shout out goes to Yasta from Power FM for his continued commitment to supporting MISF and promoting the sport. His efforts help us reach more people and spread the word about soccer in the RMI.

![Coach Bangao leading the after school soccer club at SDA School](${IMG}/coach-bangao-bakabane-sda-school-majuro.webp)

_Coach Bangao leading the after school soccer club at SDA School_

## Looking Ahead

As we move forward, we are gearing up for some exciting months ahead. The momentum we’ve built on both Majuro and Kwajalein is just the beginning, and we are determined to continue our work in growing the sport, building connections, and developing the next generation of soccer players and coaches.

Soccer is more than just a game; it’s a tool for building unity, fostering community spirit, and empowering young people across the Marshall Islands. Our journey is just getting started, and I’m excited for what’s to come.`,
  },
  {
    slug: '2024-yearly-review',
    legacyPath: '/2024/12/17/2024-yearly-review',
    title: '2024 Yearly Review',
    category: 'Federation',
    date: '2024-12-17',
    excerpt: 'From the first Ratak Cup and women’s training camp to the first Outrigger Challenge Cup and new sessions on Ebeye: MISF’s 2024 in review.',
    image: `${IMG}/lloyd-owers-coaching-majuro-marshall-islands.webp`,
    featured: false,
    body: `Wow! What a year it has been…

It’s been 2 years since this project picked up pace and we’re incredibly proud of what has been achieved over that time. It wouldn’t have been possible without the generosity of our sponsors, supporters, and donors – so let us start with a big Kommoltata to you all.

Our ultimate goal is to become members of a regional confederation and FIFA, and all of this work will strengthen any future applications.

So 2024, where to begin?

In January, experienced British coach Justin Walley headed out to Majuro to oversee coach development and school coaching sessions. His whirlwind 14 days included plenty of school visits – his personal highlights were giving kids the opportunity to play soccer for the very first time. Since his visit we have been working to get soccer onto the Physical Education curriculum across the islands.

Whilst he was there we also launched the [Ratak Cup](/news/ratak-cup-is-a-success) – a futsal tournament for both adults and kids. We hope this can become an annual event.

![Coach Justin Walley at a school in Majuro](${IMG}/justin-walley-school-soccer-majuro.webp)

_Coach Justin introduced soccer to new schools across Majuro in January._

Following on from Justin’s trip, we also sent an envoy to Springdale, Arkansas, US. Springdale is home to the largest Marshallese population outside of the islands. Whilst there we did a lot of community outreach, meeting with the RMI Consulate and attending Nuclear Legacy events – however the main focus was the [first ever Women’s National Team Futsal camp](/news/first-ever-national-team-training-camp-a-success). We were able to bring together 6 talented female players for a 3 day intensive camp.

![The RMI Women’s National Futsal Team in Arkansas](${IMG}/marshall-islands-womens-futsal-team-springdale-2024.webp)

_The RMI Women’s National Futsal Team during their training camp in February in Arkansas, USA._

Later on, we hired Katie Smith as our first ever Women’s National Team Manager (Voluntary) but are still trying to arrange our first fixture.

Katie later attended [Camp Iakwe](/news/misf-attend-camp-iakwe) (along with 2 of our women’s team players). Camp Iakwe is a culture camp where adopted Marshallese children and their families are able to learn more about their nation, its history, and traditions. We hosted some pop-up soccer sessions to hopefully inspire the next generation.

![Estera, Katie, and Em at Camp Iakwe](${IMG}/misf-camp-iakwe-2024.webp)

_Estera, Katie, and Em from the Women’s National Team delivering a presentation at Camp Iakwe._

In July, our men’s team were due to play Kiribati in a futsal fixture. With short notice, Kiribati were forced to cancel, so we decided to turn this negative into a positive. We ended up reversing the fixture and inviting Federated States of Micronesia to create a tri-nation tournament. It was a beautiful moment to see competitive, international soccer taking place in Majuro for the first time. Our team were runners-up against a strong Kiribati side, but we look forward to holding more events like these in the future. See the full [2024 Outrigger Challenge Cup](/competitions/outrigger-cup/2024) results.

![The RMI Men’s National Futsal Team at the 2024 Outrigger Challenge Cup](${IMG}/marshall-islands-futsal-team-outrigger-cup-2024.webp)

_The RMI Men’s National Futsal Team who were runners-up in the Outrigger Challenge Cup. Photo credit: Chewy Lin_

Fast forward to October and we had a mammoth month of activities.

We partnered with the Special Olympics Marshall Islands team to host a joint session with disabled athletes, introducing 30 new players to soccer. The event was such a success we’re looking at how we can have regular events moving forward.

![Special Olympics Marshall Islands and MISF event](${IMG}/special-olympics-marshall-islands-soccer-session.webp)

_30 disabled athletes attended the first Special Olympics Marshall Islands and MISF event._

We also hosted our first ever Inter-School Match. History was made as Grade 4 & 5 students from Delap Elementary School and Majuro Co-operative School competed against each other in another landmark event.

Back in Springdale, AR we also hosted a community event for Marshallese kids to try soccer. It’s important for us to engage Marshallese communities wherever they are in the world.

![MISF Soccer Camp in Springdale, Arkansas](${IMG}/marshallese-kids-soccer-camp-springdale-arkansas.webp)

_Youngsters attended the MISF Soccer Camp in Springdale, Arkansas in October. Photo credit: Nilsen Black_

The final landmark of the year was hosting our first ever community sessions on the island of [Ebeye](/news/new-soccer-clinics-launched-on-ebeye). Ebeye is one of the most densely populated islands on Earth, and we hope to provide more opportunities for kids to play soccer as we expand our operations outside of Majuro for the first time.

![Children’s soccer sessions in Ebeye](${IMG}/ebeye-kids-soccer-clinic.webp)

_Our children’s soccer sessions in Ebeye have been really popular since they started in October._

Stay tuned for 2025, which with your help, could be bigger and better!

Thank you to our team of volunteers, who have helped to deliver these events – and thank you to everybody who has attended or supported our activities.

A special thanks goes to the Australian Embassy in Majuro, for providing us with grant assistance from the Direct Aid Programme. The grant has enabled us to provide equipment, refreshments, and coaching for our sessions in Majuro and Ebeye.`,
  },
  {
    slug: 'new-soccer-clinics-launched-on-ebeye',
    legacyPath: '/2024/11/13/new-soccer-clinics-launched-on-ebeye',
    title: 'New Soccer Clinics launched on Ebeye',
    category: 'Development',
    date: '2024-11-13',
    excerpt: 'MISF now runs free weekly futsal sessions for kids on Ebeye, one of the most densely populated islands in the world.',
    image: `${IMG}/ebeye-kids-soccer-clinic.webp`,
    featured: false,
    body: `We are now providing FREE weekly futsal sessions to kids in Ebeye. But what is Ebeye and why is it such a win that young people there now have access to a structured soccer program?

Thanks to our fundraising efforts we’ve been able to send soccer equipment to Ebeye for the first time; including futsal goals and balls.

![Coach Divine Waiti leads the kids with a stretching warm-up in Ebeye](${IMG}/divine-waiti-soccer-clinic-ebeye.webp)

_MISF Vice-President, Divine Waiti leads the stretch for the youngsters as they warm-up_

## Where is Ebeye?

Ebeye forms part of Kwajalein which is the second most populated island in the Marshall Islands. Kwajalein is famous for hosting a US military facility. Ebeye itself is just a small strip of land that measures only 0.1 square miles.

Despite that it is home to just over 8,000 people. With a population density of 40,000 per sq./mile this makes Ebeye the 6th most densely populated island in the world.

But why are there so many people there? The population swelled due to the nuclear testing that took place in the 50’s which forced residents from Bikini and Enewetak Atolls to relocate. These people had always assumed this would be a short-term move.

As you can imagine, in such a densely populated space living conditions are a challenge. Many houses don’t have running water and electricity is unreliable. Sewage treatment and power systems are also in need of maintenance.

**Lack of opportunities for kids!** Over 50% of the population is under the age of 18 however there aren’t enough school spaces for all of them – meaning families often have to choose which children can attend school.

**Climate change.** As a low-lying island Ebeye is the most at-risk island. If global temperatures continue as they are, it risks being permanently flooded by rising sea levels.

![Kids playing futsal on Ebeye](${IMG}/kids-playing-futsal-ebeye-marshall-islands.webp)

_The kids enjoying the practice during a soccer clinic on Ebeye._

We hope that these weekly soccer clinics will provide more opportunities for young people in Ebeye and perhaps we’ll even find some talented players too.

Thanks to all of our generous sponsors that enable us to undertake projects such as this one. In particular we would like to thank the Australian Embassy, Majuro for providing the DAP (Direct Aid Programme) Assistance that have enabled us to hold these sessions.`,
  },
  {
    slug: 'misf-attend-camp-iakwe',
    legacyPath: '/2024/07/31/misf-attend-camp-iakwe',
    title: 'MISF attend Camp Iakwe',
    category: 'Community',
    date: '2024-07-31',
    excerpt: 'Em Miller, Estera Kanono and Coach Katie Smith represented MISF at Camp Iakwe, the culture camp for adopted Marshallese children in the US.',
    image: `${IMG}/misf-camp-iakwe-2024.webp`,
    featured: false,
    body: `The Marshall Islands Soccer Federation (MISF) was honored to attend the 9th annual edition of [Camp Iakwe](https://www.campiakwe.org/), a one-weekend summer camp in Collegeville, Minnesota providing an experience of a lifetime for adopted Marshallese children in the United States.

According to the official Camp Iakwe website, the camp’s goal is clear, “to foster heritage, confidence and pride in our children by providing education of Marshallese culture, customs, and traditions. To provide key tools to families to support and incorporate Marshallese culture into their daily lives. To establish a philanthropic event during camp that provides aid directly to the people of RMI.”

Camp Iakwe has been a needle mover in embracing Marshallese culture in the United States. Children and their parents from over 18 states across the US attended the event and it was by all measures a success.

Throughout the action packed weekend, traditional dancing, singing, and other various events are conducted, all embracing Marshallese culture. Top Marshallese leaders joined to speak and share information about the great culture that makes up the Republic of Marshall Islands.

For the kids, it’s a once in a lifetime experience to be a part of the culture from which they are from. These kids have a chance to obtain a deeper understanding of the Marshall Islands and feel an increased sense of national pride. All of this combines for invaluable information gained and amazing memories forged throughout the weekend.

Em Miller, a Marshall Islands Women’s National Team member and head of social media, stated, “It was really an honor to be able to attend and lead. As a Marshallese adopted person that doesn’t have other Marshallese communities around me, it was a super emotional and special experience.”

Miller attended the event alongside 2 more individuals from the Marshall Islands Soccer Federation, Estera Kanono and Katie Smith. The group had the opportunity to both experience the event in addition to leading a soccer training session that promoted the MISF.

“The soccer training sessions we ran with the kids were fun and impactful, we even found a couple of players that we can keep our eye on as they grow and develop. My personal favorite was being able to share my experience and explain the federation goals to the parents. I’m not much of a public speaker, but they showed a lot of interest and support in their questions and inquiries. It was great to build those relationships and hopefully continue them in years to come,” said Miller.

Katie Smith, head coach of the Women’s National Team, came away from the weekend with so much more appreciation for the Marshall Islands culture.

“The ability to be a part of Camp Iakwe was an extremely special experience. The Marshallese people are welcoming, kind, and resilient in all that they do. I truly saw what it means to have a community of people who uplift, support, and love one another in the most authentic way. Sitting in a room full of people who have overcome so much while maintaining their joy and faith was an empowering moment. I am so grateful for this camp and all of the people who make it happen each year. We look forward to continuing to partner with Camp Iakwe in the years to come,” stated Smith.

Smith graduated from Freed-Hardeman University in 2023 and is one of the United States’ fastest rising coaches. Smith already holds her USSF C License and was named to the United Soccer Coaches 30 under 30 Class of 2023-2024. Smith is an integral part of the effort to build the Marshall Islands Soccer Federation from scratch.

Camp Iakwe serves as the bridge between two cultures that don’t connect too often. As the Marshall Islands are only around one-fifth the size of the United States’ smallest state, Rhode Island, the organic Marshallese culture is often forgotten and Americanized for kids adopted from the Islands.

Estera Kanono, a member of the Women’s National Team, is proud of the fact the Camp was able to provide these kids with an experience that they would’ve otherwise never received.

“I’m very proud to know the kids of the future Marshallese community are getting connected with their roots through their families dedication, commitment, inspiration, and love for the culture and the community,” said Kanono.

Miller, Smith, and Kanono all played small but integral roles in the incredible weekend that was Camp Iakwe. Although a top goal was to teach adopted Marshallese kids about the sport of soccer and what MISF have done to grow the game, it was by no means the number one goal.

That goal belongs to the idea of fostering a relationship between the kids and their native land, the Marshall Islands. Since the history of the Islands are not taught in school books or widely publicized in any form of American media, Camp Iakwe’s goal of fostering heritage and pride in Marshallese culture has an ever growing sense of importance.

“We were thrilled to have MISF join us at Camp Iakwe. Since our curriculum this year was built around key RMI current events, having MISF in attendance felt like a natural fit. Em, Estera, and Katie were outstanding at showcasing firsthand the mission behind the Federation’s program; both through presenting during our classroom curriculum with parents, and during hands-on soccer clinics with the kids. Their engaging personalities, athletic talent, and cultural commitment were noticed immediately. All three women connected with kids of all soccer abilities, engaged with all of our important Camp Iakwe traditions, and continued an incredible MISF partnership formed with our organization this year.” – Kate Gjerstad Howd, Camp Iakwe Co-Founder

The MISF are honored to have been members of Camp Iakwe and are excited for what next year will bring! Perhaps a future National Team player will be in attendance.

MISF attending these events is all thanks to the fundraising and the generosity of our sponsors, donors, and anybody who has bought our merchandise.

_Written by Chris Dailey, founder of sports media company The Sports Court._`,
  },
  {
    slug: 'first-ever-national-team-training-camp-a-success',
    legacyPath: '/2024/03/16/first-ever-national-team-training-camp-a-success',
    title: 'First ever national team training camp a success',
    category: 'National Team',
    date: '2024-03-16',
    excerpt: 'History was made in March 2024 as MISF hosted its first-ever national team training camp, for the women’s futsal squad in Springdale, Arkansas.',
    image: `${IMG}/marshall-islands-womens-futsal-team-springdale-2024.webp`,
    featured: false,
    body: `In March 2024 history was made as the Marshall Islands Soccer Federation hosted their first ever national team training camp in Springdale, Arkansas (USA).

The federation invited 6 talented Marshallese players who all reside in the US to join us for 3 days for futsal coaching and familiarisation.

![Women’s futsal team talk](${IMG}/marshall-islands-womens-futsal-team-talk-2024.webp)

## Why Springdale?

Springdale, AR has the largest population of Marshallese people outside of the islands, with approximately 15,000 people residing there. With several of the squad living there or nearby, it made sense for us to use the city as a base for the training camp.

With such an incredible community in Springdale it also provided the federation an opportunity to build partnerships and links with other organisations.

## Women’s Futsal Team

We are incredibly lucky to have a talented group of Marshallese players, and with the number we have at this time we are going to focus on futsal.

Thanks to all our incredible sponsors and donors, we were able to cover the expenses of out-of-town players to fly them in for the training camp.

Learn more about our [women’s futsal squad](/teams/womens-futsal) here.

Following two intense practice sessions with Technical Director Lloyd Owers on Thursday and Friday, the camp was rounded off with an informal scrimmage against a local recreational league side.

Sporting director Matt Webb had this to say, “This week exceeded all expectations. The individual quality of the players is one thing, but their personality is what is going to make this team special. Considering the age of the players, and that they’re meeting each other for the first time, this camp can be considered a huge success.”

Technical Director Lloyd Owers added, “We are more confident than ever about the Marshall Islands being able to compete in their first ever international match this year. Our attention will now turn to finding opposition for a women’s futsal international, and putting a coaching structure in place to support the team for future camps.”

![The Marshall Islands women’s futsal squad](${IMG}/marshall-islands-womens-futsal-team-springdale-2024.webp)`,
  },
  {
    slug: 'ratak-cup-is-a-success',
    legacyPath: '/2024/02/10/ratak-cup-is-a-success',
    title: 'Ratak Cup is a success',
    category: 'Domestic',
    date: '2024-02-10',
    excerpt: 'Rairok FC won the inaugural Ratak Cup futsal tournament in Majuro, beating Majuro FC 2-0 in the final, with a junior edition for 50+ kids.',
    image: `${IMG}/ratak-cup-2024-futsal-players-majuro.webp`,
    featured: false,
    body: `_Written by Chris Dailey_

The inaugural edition of the Ratak Cup took place in the Marshall Islands on February 1st, with Rairok taking home the title following a 2-0 win over Majuro in the final.

The members of the winning team received a monetary prize in addition to something vital for the growth of the game in the Marshall Islands: bragging rights.

The idea of the Ratak Cup started when Justin Walley, a football journeyman who despite English heritage has founded a Latvian Club and coached the Matabeleland National Team of ConIFA, came to the Marshall Islands as a volunteer press and communications director. Walley knew competition is exactly what the island needed.

The Marshall Islands opened up the Marshall Islands Soccer Federation with a clear goal in mind: receive membership in OFC, CONCACAF, or AFC.

The Marshall Islands currently stand as the only member of the United Nations that doesn’t field a FIFA endorsed National Team.

Walley came to the Island to help the Marshall Islands take the next step towards membership. Walley’s expertise in communications helped gain publicity towards the story and his footballing mind was on full display as he organized the Ratak Cup.

“The tournament was actually my idea because I felt there was a need to have some competition, because nobody likes losing. Everybody likes winning. That creates a desire to win more, or to put a defeat right. Or to learn from defeat. To create competition. Football is never going to take off here if it’s just a friendly kickabout,” stated Walley.

The Ratak Cup’s senior edition boasted a total of 4 teams of 6 players each.

The rosters were as follows:

- **Majuro All Stars:** Cullen, Tuitena, David, Jojo, Justin, ‘Tuvalu’ Faiana
- **Delap FC:** Soji, Non, Reggie, Charles, Nevan, Sam
- **Majuro FC:** Kairos, Tony, Sajid, Junior, Watanabe, Viktor
- **Rairok FC:** Oscar, Gabino, Inni, Ming, Immanuel, Rudy

Following the tight group stage games, Rairok squared off against Majuro in the final and were victorious.

The player of the tournament was Kairos of Majuro FC, while Tuitena took home the golden boot after bagging seven goals including a hattrick in the bronze medal game.

The Ratak Cup was presented by Unrepresented Sports, a media platform highlighting the best of the best of sporting events that go under the radar.

The Cup’s other sponsors included player of the tournament sponsor, Trasferta Magazine – a football magazine covering the intricacies of Italian football from Non-League to Serie A, Diego Magazine, Total Football Analysis, and The Gaffer Magazine.

The tournament was deemed as a success by all those who competed. The players felt a true sense of competition, something that has been lacking on the island. They also got a true gauge for if they have what it takes for the top level with a top level footballing-mind in Justin Walley there to watch.

Find full statistics of the [Men’s 2024 Ratak Cup](/competitions/futsal/2024) here.

Walley was very pleased with how the Ratak Cup went.

“I think it went very well. We had 26 players involved. It was very competitive. No team ran away with it. No players really dominated. There were better players, but nobody really dominated. It was very successful. The guys enjoyed it,” said Walley.

![Winners of the men’s Ratak Cup futsal](${IMG}/rairok-fc-ratak-cup-2024-winners.webp)

Following the Senior Cup, Walley organized a Junior version of the Ratak Cup with over 50 kids playing in it.

![Junior futsal Ratak Cup](${IMG}/junior-ratak-cup-futsal-majuro-2024.webp)

The event was another success and will help set the foundation for soccer in the Marshall Islands for years to come.

Additionally, Walley went out to local schools and talked to Physical Education teachers on how to implement soccer within their curriculums. 8 new soccer coaches were certified to be able to deliver soccer training sessions.

One of the various schools Walley attended was Majuro Middle School where he taught students how to properly head the ball and taught them more about the beautiful game.

Walley’s commitment to teaching the youth saw him teach a grand total of 139 students in a single day.

Walley tweeted on X, “Can confidently say guest coaching 139 kids PE at 2 different schools for 3 hours in the nonstop 30 degrees midday sun was one of the most challenging things I’ve done for some time. Sweat in my eyes, sunburn, dehydrated, exhausted. It was brilliant.”

Perhaps most importantly, Walley was able to sign off on a donation of equipment to the Public Schools System with balls, cones, bibs, and goals which can be used for school coaching.

![Equipment handover to the Public School System](${IMG}/soccer-equipment-donation-marshall-islands-schools.webp)

As for the Marshall Islands Soccer Federation, if granted membership to FIFA, the country would become the 4th in smallest land mass amongst member countries, sitting right beneath the likes of Macau, Bermuda, and San Marino.

The Marshall Islands would also become the least visited country in the world to have a FIFA National Team. The country currently attracts 6,100 annual visitors, right behind fellow Pacific Islander countries of Nauru and Tuvalu.

No matter what happens, the push for Marshall Islands to become a FIFA-member is all for a great cause. The attention drawn to the Islands have increased awareness about climate change that is affecting the Islands.

“We are hugely ambitious and want to provide opportunities to Marshallese people, promote our culture and raise awareness of the challenges we face,” said Lloyd Owers.

As for the Ratak Cup, it proved to be a brilliant way to introduce competitive soccer to the Islands and take their first steps at building a team fit for FIFA.

The Marshall Islands Soccer Federation will be sure to implement Walley’s ideas for the coming months as they continuously prepare and navigate the path towards becoming a member of FIFA.`,
  },
  {
    slug: 'playerlayer-x-marshall-islands-soccer-federation-kit-launch',
    legacyPath: '/2023/09/20/playerlayer-x-marshall-islands-soccer-federation-kit-launch',
    title: 'PlayerLayer X Marshall Islands Soccer Federation Kit Launch',
    category: 'Partners',
    date: '2023-09-20',
    excerpt: 'The first-ever Marshall Islands national team kit, made by PlayerLayer from recycled plastic and inspired by the Marshallese sunset.',
    image: `${IMG}/marshall-islands-home-jersey-playerlayer-2023.webp`,
    featured: false,
    body: `The Marshall Islands were the last country on earth without a football team.. Until now. The Marshall Islands is a small nation of just 60,000 people in the Pacific Ocean, it may look like a tropical paradise, but the nation is facing an existential crisis. If global temperatures rise by more than 1.5 degrees then some of the islands may become uninhabitable. This could happen as soon as 2030. There is no time to lose.

With a goal to eventually become FIFA members, the MISF are building a coaching curriculum for school children on the islands, recruiting eligible males and females for the national team, creating both men’s and women’s National Soccer Leagues. To be a team, the Marshall Islands will of course need a kit.

The kit showcases the beauty of the Marshallese sunset and is produced using recycled plastic. Following a global design process where 100’s of designers created concepts in support of the project, the final design was produced by Argentinian designer Micael Altamirano, PlayerLayer and MISF.

Profits from the sale of the replica shirts supported the project.

![The Marshall Islands PlayerLayer home jersey](${IMG}/marshall-islands-first-home-shirt.webp)

The jersey was released in Men’s (sizes Small up to 3XL), Women’s (size 8 up to 16), and Junior (ages 5-6 up to 13-14) as a limited run, shipping worldwide from November 2023.

“This project is not only about enabling the Marshall Islands to compete internationally, but using soccer as a means to raise awareness of the plight facing our nation. The Marshallese are a strong, proud and adaptable people. We hope the PlayerLayer Team kit will grab the world’s attention and build our community.” – Matt Webb, Marketing Director, Marshall Islands Soccer Federation

Shop the current range of Marshall Islands shirts in the [MISF shop](/shop).`,
  },
  {
    slug: 'we-sent-our-technical-director-to-the-marshall-islands',
    legacyPath: '/2023/09/17/we-sent-our-technical-director-to-the-marshall-islands',
    title: 'We sent our Technical Director to the Marshall Islands!',
    category: 'Development',
    date: '2023-09-17',
    excerpt: 'Lloyd Owers on MISF’s first trip to Majuro: packed kids’ and men’s sessions, the nation’s first coaching course and soccer on the school curriculum.',
    image: `${IMG}/marshall-islands-kids-soccer-session-majuro.webp`,
    featured: false,
    body: `_Written by Lloyd Owers, Technical Director of the Marshall Islands Soccer Federation._

Where do I begin? The journey to the Marshall Islands – the first time – an interesting one! I won’t go back to the start, that’s been covered (a lot!) but I can give some context to my first trip out, ‘OUR’ first trip out, to Majuro. I say our as this is a collective effort. Without the trust of the MISF board, this wouldn’t have been possible. Without the efforts of Justin Walley and Matt Webb (the other Directors who you should also get to know), this wouldn’t have been possible.

![Lloyd Owers coaching in the Marshall Islands](${IMG}/lloyd-owers-coaching-majuro-marshall-islands.webp)

Without our amazing donors and [sponsors](/get-involved/sponsors), this wouldn’t have been possible. But it was! We aimed to have sessions running during my visit to Majuro for kids, women and men as well as coach education workshops and generally meeting the community. This was HUGELY exceeded.

So the long journey began for me near Oxford through to Heathrow (London) to begin the 40 hour flight (with some stops!). First up, tackling San Francisco before the connection to Honolulu. Upon settling into the hotel for a small stop over, United Airlines contacted me to say that my morning connection to the Marshall Islands was cancelled and I can’t get a flight out for 2 days… what?! What do we do?! … United decided to help by providing food and accommodation in downtown Honolulu (it could be worse, right?).

After beaches, hikes and food, I finally managed to board the flight to Majuro… obviously later than planned. Upon arrival, I was greeted by locals and instantly made to feel welcome. An amazingly humbling moment and a recognition of what I was there to do and the impact it was going to have.

## Highlights from my week in Majuro

- Kids sessions took place. We expected 10-12 attendees – we had 30!
- Men’s sessions took place. We expected 10-12. We had 22!
- I created the nation’s first coaching course, Introduction to Coaching Soccer. It’s an E-Learning course but I delivered some theoretical content and practical elements. We expected 5… we had 23!
- Meeting with the Olympic Committee. This was a first step in understanding how we can develop a recognised sport in the nation.
- Meeting with the Ministry of Education. Hugely important step for the future of football in the country. Why? I created a school curriculum and the government agreed to put it into the national curriculum – children will now grow up playing the world’s game.

## What did this lead to?

We now have 2 kids sessions per week run by inspirational locals. We also have 2 men’s sessions, one of which is the [futsal league](/competitions/futsal/2023) containing 4 teams. We also have an invite to a regional tournament next summer with a few other nations – watch this space!!!

## What’s next?

Continuing the roll out of the sport. We need to focus on getting female soccer going. We also need to find a way to unite the players based abroad with their Marshallese roots and a way of doing this is by holding a camp in the US where a big portion are. We will continue to educate locals and roll out football across the main island of Majuro in the short, medium and long terms, as well as start to implement talent pathways for those children and adults identified as strivers.

## How can you help?

We are still reliant on donations and sponsors as we are not a confederation member – yet! You can [donate to the federation](/donate) or find out more about [becoming a sponsor or partner](/get-involved/sponsors).`,
  },
  {
    slug: 'misf-announce-sort-it-out-si-as-official-coaching-partner',
    legacyPath: '/2023/08/01/misf-announce-sort-it-out-si-as-official-coaching-partner',
    title: 'MISF announce Sort It Out SI as ‘Official Coaching Partner’',
    category: 'Partners',
    date: '2023-08-01',
    excerpt: 'Football Manager community Sort It Out SI signed a two-year deal as the Marshall Islands Soccer Federation’s Official Coaching Partner.',
    image: `${IMG}/sort-it-out-si-official-coaching-partner-misf.webp`,
    featured: false,
    body: `The Marshall Islands Soccer Federation is extending a warm ‘iakwe’ to [Sort It Out SI](https://sortitoutsi.net/), who are sponsoring the federation as our ‘Official Coaching Partner’.

Sort It Out SI is a fansite for the computer game Football Manager that’s been running for nearly 20 years having first started out in December 2003. Although Football Manager is primarily a solo player game with no need to be online or connect to other players, like minded virtual managers have nonetheless come together to develop a unique online community at sortitoutsi which now boasts more than 2 million members. While many people are happy to simply post about their in-game exploits on the forums and share their “killer tactics”, the site really excels through its suite of collaborative tools that help its members share the burden of modding the game. By collaborating together members of sortitoutsi have been able to track and update the game with more than 720,000 real world transfers, recreate 320,000 real club kits, design logos for more than 94,000 clubs and competitions in 10 different styles and collect 1.6 million portrait photos of players and 228,000 photos of stadiums, all of which can be added to Football Manager to enhance the enjoyment of anyone playing. It’s this dedication and community spirit through which thousands of people have worked together on huge projects that sets sortitoutsi aside as truly one of a kind.

“We’re incredibly thankful to Sort It Out SI for being a part of our journey as our Official Coaching Partner. With their passion for global soccer and developing the game, we’ll be wearing their logo with pride. We hope that this will be an incredibly fruitful partnership for both parties, and we will be working on several joint projects in the months ahead.” – Matt Webb, Commercial Director of MISF.

Sort It Out SI have signed a 2 year sponsorship deal which will see them through to the summer of 2025, and in addition to their logo adorning the coaches kit there are several additional activities in the pipeline, such as adding Marshall Islands Soccer to sortitoutsi’s unofficial Football Manager database offering fun Marshall Islands themed challenges that can be played in Football Manager.

The Sort It Out SI team had this to say; “We’re really excited to have this opportunity. We never thought we’d get to the point of being able to sponsor a football team, let alone an entire nation. Marshall Islands is the only nation left in the world without a football team so we’re really starting at the bottom here and as any hardcore FM fan like us knows, that’s the only place to start. We’re also keen to join the fight against climate change in any way we can. One of the hard truths of climate change is that it isn’t going to affect everyone equally, perhaps that’s why we still see so much inaction from some quarters. We want to address this by drawing attention to the localised effects of climate change and those on the frontline like the Marshall Islands.”

Please show your support to our Official Coaching Partner, Sort It Out SI, on their [website](https://sortitoutsi.net/), [YouTube channel](https://www.youtube.com/sortitoutsi), [Discord](https://discord.com/servers/sortitoutsi-258284368097837056) and [X/Twitter](https://twitter.com/sortitoutsi). See all of our [partners and sponsors](/get-involved/sponsors).`,
  },
  {
    slug: 'get-set-for-soccer-schedule-announced',
    legacyPath: '/2023/07/02/get-set-for-soccer-schedule-announced',
    title: 'Get Set For Soccer Schedule Announced',
    category: 'Development',
    date: '2023-07-02',
    excerpt: 'The schedule for Get Set For Soccer, the first MISF coaching sessions and workshops in Majuro, led by Technical Director Lloyd Owers in August 2023.',
    image: `${IMG}/marshall-islands-soccer-training-majuro.webp`,
    featured: false,
    body: `We have BIG news! Our Technical Director, Lloyd Owers is making the journey to Majuro, RMI from the United Kingdom to host a number of coaching sessions and workshops for both juniors and adults.

- **3rd August – Kid’s Open Session 1:** If your child is aged between 6 and 11 then they can come and try soccer, under the guidance of a qualified soccer coach. There will be fun games and skills challenges.
- **5th August – Men’s Open Session:** If you’re a male over the age of 15 years, come and play soccer under the guidance of a qualified soccer coach. There will be informal games, and skills training.
- **5th August – Women’s Open Session:** If you’re a female over the age of 15 years, come and play soccer under the guidance of a qualified soccer coach. There will be informal games, and skills training. No previous experience necessary, all abilities welcome!
- **8th August – Kid’s Open Session 2:** If your child is aged between 12 and 15 then they can come and try soccer, under the guidance of a qualified soccer coach. There will be fun games and skills challenges.
- **8th August – Coach Education:** If you’re male or female and interested in coaching soccer, come to this workshop where you will understand more about what is required from a soccer coach and learn about the next steps.

All sessions were planned to take place at either Delap Park or indoors on the Basketball Court at the College of RMI.

![Get Set For Soccer event, August 2023](${IMG}/get-set-for-soccer-majuro-august-2023.webp)

Find out how it went in Lloyd’s report: [We sent our Technical Director to the Marshall Islands!](/news/we-sent-our-technical-director-to-the-marshall-islands)`,
  },
  {
    slug: 'marshall-islands-soccer-federation-x-playerlayer',
    legacyPath: '/2023/03/16/marshall-islands-soccer-federation-x-playerlayer',
    title: 'Marshall Islands Soccer Federation X PlayerLayer',
    category: 'Partners',
    date: '2023-03-16',
    excerpt: 'PlayerLayer, kit supplier to Forest Green Rovers, was announced as the official kit supplier to the Marshall Islands Soccer Federation.',
    image: `${IMG}/marshall-islands-playerlayer-kit-partnership.webp`,
    featured: false,
    body: `We’re delighted to announce that PlayerLayer will be the official kit supplier to the Marshall Islands Soccer Federation.

PlayerLayer began by making custom team uniforms for some of Britain’s most prestigious Universities. Historically, these institutions often created and moulded the sports we know and love today. We are excited to be working alongside their co-founder, Roderick Bradley, to design the first ever Marshall Islands soccer kits.

PlayerLayer are passionate about using sport as a driver of cultural change, to create bonds and in breaking down barriers. Most importantly, using sport to send a powerful message around the environmental crisis.

They are selective in the organisations they work with. For several years now they have been the official supplier to EFL side Forest Green Rovers (the world’s greenest sports club), providing them with an eco-kit made from Bamboo Charcoal.

Head of Marketing Matt Webb had this to say about the announcement, “We are delighted to officially reveal PlayerLayer as our official kit supplier. Since the moment we first met with them we have been struck by how passionate they are about our project, and they are determined to see us succeed.

“It is vital that the Soccer Federation partners with organisations that share the same values as us, in particular with regards to the climate crisis and those who are similarly determined to take positive and meaningful steps. PlayerLayer have a great reputation in the UK where they have been the official kit suppliers to Forest Green Rovers (the greenest football club in the world) for several years, and have shown their innovation through eco-shirts and clothing.”

Work is already underway to design the inaugural Marshall Islands Soccer Federation jersey, something which Matt is excited to see come to fruition, “We are currently working on the National Team jersey and it’s a fabulous opportunity for us to put the Marshall Islands on the map. We want to ensure we represent the nation by embracing both the rich history and culture with a slick and modern approach.”

## The last country on earth to not have an international team, until now…

The Marshall Islands is a small nation of just 60,000 people in the Pacific Ocean, it may look like a tropical paradise, but the nation is facing an existential crisis. If global temperatures rise by more than 1.5 degrees then some of the islands may become uninhabitable. This could happen as soon as 2030. There is no time to lose. With a goal to eventually become FIFA members, the MISF are building a coaching curriculum for school children on the islands, recruiting eligible males and females for the national team, creating both men’s and women’s National Soccer Leagues.

PlayerLayer have joined the mission and will support the project with kit, connections and design support. The design process is underway and will involve authentic Marshallese creatives.

“This project is not only about enabling the Marshall Islands to compete internationally, but using soccer as a means to raise awareness of the plight facing our nation. The Marshallese are a strong, proud and adaptable people, and we can’t wait to work alongside PlayerLayer to create striking and unique playing kit and apparel that reflects the rich cultural heritage of the Marshall Islands.”

Roderick Bradley, Co-Founder at PlayerLayer: “The design and product development process is going to be really fun, look out for some kit that we think can help change the game. The design needs to be right, it will help encourage buy in and support from people all over the world, it will visually represent the Marshall Islands Football Project.”

The kit that came out of this partnership was [launched in September 2023](/news/playerlayer-x-marshall-islands-soccer-federation-kit-launch).`,
  },
]
