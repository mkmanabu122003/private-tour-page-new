import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { AffiliateLink } from "@/components/AffiliateLink";
import { HubTable } from "@/components/logistics/HubTable";

const INQUIRY_PATH = "/contact";

const Logistics = () => {
  return (
    <Layout>
      <SEO
        title="Japan Logistics 2026: eSIM, Shinkansen & Airport"
        description="A practical checklist for eSIM or Pocket WiFi, Shinkansen tickets, highway buses, and airport transfers — then inquire about a private Tokyo sightseeing day."
        ogImage="https://tanuki-tabi-travel.com/images/og/logistics.jpg"
        ogImageAlt="Arrivals hall at a Tokyo airport terminal"
        canonicalPath="/logistics"
        hreflang={[
          { lang: "en", path: "/logistics" },
          { lang: "es", path: "/es/logistics" },
          { lang: "x-default", path: "/logistics" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Logistics" },
        ]}
      />

      <div className="prose-editorial">
        <section className="relative w-full h-[460px] md:h-[540px] overflow-hidden">
          <img
            src="/images/blog/tokyo-airport-terminal.webp"
            alt="Arrivals hall at a Tokyo airport terminal"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            {...{ fetchpriority: "high" }} // lowercase: React 18 has no fetchPriority prop
            width={1600}
            height={1067}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/15"
            aria-hidden="true"
          />
          <div className="relative h-full container-section flex flex-col justify-end pb-12 md:pb-14">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent mb-4">Trip planning</p>
              <h1 className="text-white" style={{ textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}>Plan the logistics — then enjoy the trip</h1>
              <p className="mt-6 text-xl text-white/85 leading-relaxed max-w-2xl">
                Almost everything that makes a Japan trip feel easy runs on two things: a data connection and a seat.
              </p>
              <p className="mt-6 flex items-center gap-2 text-sm text-white/75">
                <Calendar className="w-4 h-4" />
                Last updated: December 2026
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <aside className="article-toc hidden lg:block">
                <p className="toc-label">On this page</p>
                <a href="#section-01"><span className="toc-num">01</span><span>Private tour</span></a>
                <a href="#section-02"><span className="toc-num">02</span><span>What you need</span></a>
                <a href="#section-03"><span className="toc-num">03</span><span>Stay online</span></a>
                <a href="#section-04"><span className="toc-num">04</span><span>Shinkansen</span></a>
                <a href="#section-05"><span className="toc-num">05</span><span>Highway bus</span></a>
                <a href="#section-06"><span className="toc-num">06</span><span>Airport transfer</span></a>
                <a href="#section-faq"><span className="toc-num">07</span><span>FAQ</span></a>
                <a href="#section-closing"><span className="toc-num">08</span><span>Closing</span></a>
              </aside>

              <article>
                <p>
                  Maps, translation, restaurant reservations, a QR code at a ticket gate, a message to say you're running late — all data. The Tokyo-to-Kyoto hop, the ride in from the airport with three suitcases and a tired child — all seats. Sort those two things out before you fly, and day one tends to feel calm instead of chaotic.
                </p>
                <p>
                  This page is a practical checklist, not a catalog. It walks through the four decisions most visitors face — how to get online, how to move between cities, whether a bus beats a train for a longer hop, and how to get from the airport to your first bed — and points to booking tools many travelers use. You book those tools yourself; we don't arrange transport or lodging. What we do is shape the sightseeing days.
                </p>

                <div className="section-eyebrow"><span>Section 01 · Private tour</span></div>
                <h2 id="section-01" className="scroll-mt-20">Start with a private tour</h2>
                <p>
                  Private days work best when the logistics underneath them are already settled: where you land, how you'll be online, how you'll move between cities. Once that's fixed, the sightseeing day can be built entirely around what you want to see — an early temple before the crowds, a long lunch, a neighborhood you read about once and can't name. Tell us the shape of the trip; we'll shape the day.
                </p>
                <p className="my-8">
                  <Link to={INQUIRY_PATH} className="btn-accent" data-cta="logistics-private-tour">
                    Inquire about a private tour →
                  </Link>
                </p>
                <div className="affiliate-box">
                  <p className="affiliate-fine text-muted-foreground">Some links below are affiliate links; we may earn a commission at no extra cost to you.</p>
                </div>

                <div className="section-eyebrow"><span>Section 02 · What you need</span></div>
                <h2 id="section-02" className="scroll-mt-20">Which of these do you actually need?</h2>
                <p>Not everyone needs all four. A quick match by trip type:</p>
                <HubTable caption="Match by trip type">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Your trip</th>
                        <th>Usually worth pre-booking</th>
                        <th>Can often skip</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">Solo first-timer, phone-only, light bag</td>
                        <td>eSIM · Shinkansen seat if you travel on a weekend or holiday</td>
                        <td>Pocket WiFi · airport transfer</td>
                      </tr>
                      <tr>
                        <td className="scenario">Couple, two phones, medium bags</td>
                        <td>eSIM (one per phone) or one Pocket WiFi · Shinkansen</td>
                        <td>Airport transfer unless arriving late</td>
                      </tr>
                      <tr>
                        <td className="scenario">Family of 4, tablets + laptop</td>
                        <td>Pocket WiFi · Shinkansen (adjacent seats) · airport transfer</td>
                        <td>eSIM juggling on four devices</td>
                      </tr>
                      <tr>
                        <td className="scenario">Luggage-heavy (skis, golf, big cases)</td>
                        <td>Airport transfer · Shinkansen seat with an oversized-baggage area</td>
                        <td>Highway bus (trunk space varies by operator)</td>
                      </tr>
                      <tr>
                        <td className="scenario">Budget-first, flexible on time</td>
                        <td>eSIM · highway bus</td>
                        <td>Airport transfer · Shinkansen</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>

                <div className="section-eyebrow"><span>Section 03 · Stay online</span></div>
                <h2 id="section-03" className="scroll-mt-20">1) Stay online: eSIM or Pocket WiFi?</h2>
                <p>
                  The single most common day-one problem is landing with no working data. You step off the plane, open Maps, and nothing loads. The fix is deciding <em>before</em> you fly whether your phone will carry its own connection (eSIM) or ride on a shared router (Pocket WiFi).
                </p>

                <h3 id="online-decision" className="scroll-mt-20">The decision in one table</h3>
                <HubTable caption="eSIM vs Pocket WiFi">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Traveler type</th>
                        <th>Usually better</th>
                        <th>Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">Solo / couple, eSIM-capable phone</td>
                        <td><strong>eSIM</strong></td>
                        <td>Install before you fly; nothing to pick up or return</td>
                      </tr>
                      <tr>
                        <td className="scenario">Family / 3+ devices</td>
                        <td><strong>Pocket WiFi</strong></td>
                        <td>One router shared across phones, tablets, laptops</td>
                      </tr>
                      <tr>
                        <td className="scenario">Carrier-locked phone</td>
                        <td><strong>Pocket WiFi</strong></td>
                        <td>Sidesteps eSIM hardware and lock restrictions</td>
                      </tr>
                      <tr>
                        <td className="scenario">Work laptop needs data on trains</td>
                        <td><strong>Pocket WiFi</strong> (or an eSIM that allows hotspot use)</td>
                        <td>Laptops can't use an eSIM directly</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>
                <p>
                  Two checks before you decide: (1) confirm your phone model supports eSIM, and (2) confirm it's unlocked.
                </p>

                <h3 id="esim" className="scroll-mt-20">eSIM</h3>
                <p>
                  An eSIM is a digital SIM profile you install by scanning a QR code. No physical card, no shop visit. The Japan eSIM we link to runs on SoftBank (5G) or IIJ (docomo 4G), depending on the plan you choose. The listing says hotspot and tethering are supported, and you can add more data if you run out.
                </p>
                <p><strong>How it works, step by step</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Check that your phone supports eSIM and is unlocked, then buy a plan that covers your dates.</li>
                  <li>Install it through the booking app or by scanning the QR code while you're still on home WiFi — don't leave this for the airport.</li>
                  <li>On landing, select the Japan eSIM as your data line and turn on data roaming for that line.</li>
                  <li>Keep your home SIM active only for calls/SMS if you need them, with its data roaming off.</li>
                </ol>
                <p>
                  <strong>Where people trip up:</strong> installing the profile on the plane with no WiFi; forgetting to enable data roaming on the new line; or picking the eSIM without checking that the phone is unlocked.
                </p>
                <p className="my-8">
                  <AffiliateLink slug="esim" className="btn-outline">
                    Check the Japan eSIM →
                  </AffiliateLink>
                </p>

                <h3 id="pocket-wifi" className="scroll-mt-20">Pocket WiFi</h3>
                <p>
                  One small router, one shared connection. The Ninja WiFi router we link to runs on SoftBank's network, connects up to <strong>5 devices</strong>, and is listed at about 9 hours of battery, with a free power bank. Data is unlimited, but speed drops to 128 kbps after heavy use and resets the next day — fine for maps and messages, slow for video calls. You collect it at an airport counter (Narita, Haneda, Kansai, New Chitose, Naha and more) and can drop it in the return box at any of those airports.
                </p>
                <p><strong>How it works, step by step</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Book online and choose your pickup airport and dates.</li>
                  <li>Show your voucher at the counter on arrival and collect the router and power bank. Counters keep business hours, so check them against your landing time.</li>
                  <li>Switch it on, connect your devices to its network name and password.</li>
                  <li>Charge it every night — the power bank is for the long day out, not a substitute for a wall charger.</li>
                  <li>On your last day, drop it in the return box at the airport before your flight.</li>
                </ol>
                <p>
                  <strong>Where people trip up:</strong> landing after the pickup counter has closed; forgetting the router in a hotel room; or splitting the group for the day and leaving one half with no connection.
                </p>
                <p className="my-8">
                  <AffiliateLink slug="pocket-wifi" className="btn-outline">
                    Check Pocket WiFi →
                  </AffiliateLink>
                </p>

                <h3 id="coverage" className="scroll-mt-20">Coverage note</h3>
                <p>
                  City-only itineraries are forgiving; almost any plan works in Tokyo, Kyoto, or Osaka. Rural, mountain, and island days are where differences between underlying networks show. If your route leaves the main tourist circuit — Japan Alps hiking, Setouchi islands, remote onsen — check which carrier's network your plan uses before you buy — the listings name it.
                </p>

                <div className="section-eyebrow"><span>Section 04 · Shinkansen</span></div>
                <h2 id="section-04" className="scroll-mt-20">2) City to city: Shinkansen</h2>
                <p>
                  Once you're online, the next fixed point is the big intercity hop. The Shinkansen is fast, frequent, and famously punctual — the friction is in getting the ticket, not the ride.
                </p>

                <h3 id="book-ahead" className="scroll-mt-20">Why book ahead</h3>
                <p>
                  At peak times, JR ticket windows can have long queues. On busy weekends, cherry-blossom season, Golden Week, and year-end, reserved seats on popular departures can sell out, and adjacent seats for a family go first.
                </p>
                <p>
                  The booking site we link to sells Shinkansen tickets in English for the Tokaido, Sanyo, Tohoku, Hokuriku, Kyushu and other lines, same-day tickets included. On most routes the QR code you receive is your ticket at the gate; on some, you scan it at a JR ticket machine to print paper tickets, and the booking tells you which. You can change the booking in its app up to an hour before departure (as long as the QR code hasn't been used), but once a ticket is issued it can't be cancelled.
                </p>

                <h3 id="train-vs-bus" className="scroll-mt-20">Train vs bus for the same hop</h3>
                <HubTable caption="Shinkansen vs highway bus">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Priority</th>
                        <th>Take the Shinkansen</th>
                        <th>Take the highway bus</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">Time</td>
                        <td>About 2.5 hours Tokyo–Shin-Osaka (Nozomi)</td>
                        <td>About 8–9 hours overnight</td>
                      </tr>
                      <tr>
                        <td className="scenario">Cost</td>
                        <td>Higher</td>
                        <td>Often a fraction of the train fare</td>
                      </tr>
                      <tr>
                        <td className="scenario">Comfort with big luggage</td>
                        <td>Bags over 160 cm (length + width + height, up to 250 cm) need a seat with an oversized-baggage area on the Tokaido, Sanyo and Kyushu lines</td>
                        <td>Trunk space; limits vary by operator</td>
                      </tr>
                      <tr>
                        <td className="scenario">Arriving fresh for a tour day</td>
                        <td>Yes</td>
                        <td>Overnight buses arrive early but tired</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>

                <p><strong>How it works, step by step</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Book the route, date, and time online; choose reserved seats and how many travelers. If a bag is over 160 cm in total, add the oversized-baggage space at checkout (Tokaido, Sanyo and Kyushu lines).</li>
                  <li>Receive your QR code in the booking app.</li>
                  <li>On most routes, scan the QR code at the Shinkansen gate. If your booking says pickup is required, scan it at a JR ticket machine first to print your tickets.</li>
                  <li>Board your reserved car.</li>
                  <li>Keep the QR code or tickets until you exit at your destination.</li>
                </ol>

                <p><strong>When this helps most</strong></p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>First Japan trip, English UI preferred over SmartEX / eki-net</li>
                  <li>Guaranteed reserved seats on busy weekends, cherry blossom, Golden Week, year-end</li>
                  <li>Family of four who want to sit together</li>
                  <li>Large luggage — the oversized-baggage seat is booked together with your ticket</li>
                  <li>Tight connection: a private tour day in Kyoto starting mid-morning after a Tokyo departure</li>
                </ul>
                <p className="my-8">
                  <AffiliateLink slug="shinkansen" className="btn-outline">
                    Check Shinkansen tickets →
                  </AffiliateLink>
                </p>

                <div className="section-eyebrow"><span>Section 05 · Highway bus</span></div>
                <h2 id="section-05" className="scroll-mt-20">3) Budget longer hops: highway buses</h2>
                <p>
                  If the Shinkansen is the "fast and settled" option, the highway bus is the "slow and cheap" one.
                </p>
                <p>
                  For a Fuji-area day, the Tokyo–Kawaguchiko highway bus tickets we link to are simple: from Shinjuku the ride takes about 1 hour 45 minutes, there are many departures a day, and the e-ticket is all you need, even when you book on the day. For the long Tokyo–Osaka/Kyoto run, overnight buses take roughly 8–9 hours.
                </p>

                <h3 id="bus-who" className="scroll-mt-20">Who it suits</h3>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Solo or couple travelers with time and a daypack rather than a trunk</li>
                  <li>A Fuji-area day (Tokyo–Kawaguchiko), where the bus goes direct from Shinjuku</li>
                  <li>Overnight Tokyo–Osaka/Kyoto to save a hotel night — with the caveat below</li>
                </ul>

                <h3 id="overnight-bus" className="scroll-mt-20">Overnight-bus etiquette and reality</h3>
                <p>
                  Overnight buses are common on the Tokyo–Osaka/Kyoto corridor. Expect rest stops every 2–3 hours, lights-out rules after departure, and quiet expectations. You'll arrive early morning. Bring an eye mask and a neck pillow; check the seat type before booking — three seats across is roomier than four.
                </p>
                <p><strong>How it works, step by step</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Search the route and date; compare departure times and seat types.</li>
                  <li>Book online. For the Tokyo–Kawaguchiko tickets we link to, the e-ticket on your phone is all you need.</li>
                  <li>Find the boarding point — highway bus stops are sometimes a walk from the main station.</li>
                  <li>Show your ticket to the driver, stow large bags in the trunk if there's space, keep valuables with you.</li>
                  <li>Ride, rest-stop, arrive.</li>
                </ol>
                <p className="my-8">
                  <AffiliateLink slug="highway-bus" className="btn-outline">
                    Check Tokyo–Kawaguchiko buses →
                  </AffiliateLink>
                </p>

                <div className="section-eyebrow"><span>Section 06 · Airport transfer</span></div>
                <h2 id="section-06" className="scroll-mt-20">4) Airport run: private transfer</h2>

                <h3 id="train-vs-car" className="scroll-mt-20">Train vs car from the airport</h3>
                <HubTable caption="Airport train vs fixed-fare car">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Situation</th>
                        <th>Train / airport express</th>
                        <th>Pre-booked fixed-fare car</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="scenario">One person, carry-on only</td>
                        <td>Fine</td>
                        <td>Overkill</td>
                      </tr>
                      <tr>
                        <td className="scenario">Couple, two medium cases, arriving mid-day</td>
                        <td>Fine</td>
                        <td>Nice-to-have</td>
                      </tr>
                      <tr>
                        <td className="scenario">Family with kids, jet lag, evening arrival</td>
                        <td>Doable but tiring</td>
                        <td>Usually worth it</td>
                      </tr>
                      <tr>
                        <td className="scenario">3+ large suitcases, or gear (skis, golf)</td>
                        <td>Awkward on platforms and transfers</td>
                        <td>Yes</td>
                      </tr>
                      <tr>
                        <td className="scenario">Late arrival after the last train</td>
                        <td>Not an option</td>
                        <td>Yes</td>
                      </tr>
                    </tbody>
                  </table>
                </HubTable>

                <h3 id="airport-transfers" className="scroll-mt-20">Booking a private transfer</h3>
                <p>
                  The booking site we link to lists private airport transfers from Narita, Haneda and other airports, run by several operators. You search by flight number or arrival time, compare vehicle sizes and prices, and book at the fare shown. Waiting time, extra luggage and cancellation rules differ by operator, so read them on the listing before you pay.
                </p>

                <h3 id="immigration-buffer" className="scroll-mt-20">The immigration buffer</h3>
                <p>
                  For international arrivals, plan roughly 60–90 minutes for immigration, baggage, and customs before your pickup time. Book with your flight number, and check on the listing how the operator handles delays and waiting time.
                </p>
                <p><strong>How it works, step by step</strong></p>
                <ol className="list-decimal pl-6 space-y-2 mb-6">
                  <li>Book online with flight number, arrival date, passenger count, and luggage count.</li>
                  <li>Receive the confirmation with the meeting point and how to contact the driver.</li>
                  <li>Clear immigration and customs; contact the driver if you're delayed.</li>
                  <li>Meet at the arrivals meeting point, load luggage, ride to your hotel.</li>
                  <li>The fare is shown before you book; check on the listing what it includes.</li>
                </ol>
                <p className="my-8">
                  <AffiliateLink slug="airport-transfer" className="btn-outline">
                    Compare airport transfers →
                  </AffiliateLink>
                </p>

                <div className="section-eyebrow"><span>Section 07 · FAQ</span></div>
                <h2 id="section-faq" className="scroll-mt-20">FAQ</h2>
                <div className="faq-block space-y-8">
                  <div>
                    <h3>Do I need both an eSIM and a Pocket WiFi?</h3>
                    <p>
                      Usually no. Solo or couple with eSIM-capable phones: eSIM. Family or several devices: Pocket WiFi. Some families carry one of each so the group can split up for an afternoon.
                    </p>
                  </div>
                  <div>
                    <h3>What if my eSIM doesn't connect when I land?</h3>
                    <p>
                      Check that the Japan eSIM is selected for mobile data and that data roaming is on for that line. If it still won't connect, contact the support team of the site you booked through. Before you fly, the best prevention is installing the profile on home WiFi and confirming your phone is unlocked.
                    </p>
                  </div>
                  <div>
                    <h3>Can I buy Shinkansen tickets on the day?</h3>
                    <p>
                      Often yes, but on holiday weekends reserved seats — especially adjacent ones — can be gone, and window queues can be long at peak times. If your dates are fixed and you're traveling as a group, booking ahead removes the gamble.
                    </p>
                  </div>
                  <div>
                    <h3>Is an overnight bus really worth it?</h3>
                    <p>
                      It saves a fare and a hotel night. It costs sleep quality. If the next morning is a big sightseeing day, many travelers prefer the train and a proper bed.
                    </p>
                  </div>
                  <div>
                    <h3>How early should I schedule the airport pickup after landing?</h3>
                    <p>
                      Around 60–90 minutes after scheduled landing for international flights. Book with your flight number and check the operator's waiting-time policy on the listing.
                    </p>
                  </div>
                  <div>
                    <h3>Does Tanuki Tabi Travel book any of this for me?</h3>
                    <p>
                      No. These are third-party tools you book directly. We shape the private sightseeing days; the logistics around them stay in your hands so you can change them freely.
                    </p>
                  </div>
                </div>

                <div className="section-eyebrow"><span>Section 08 · Closing</span></div>
                <h2 id="section-closing" className="scroll-mt-20">Closing note</h2>
                <p>
                  These are optional third-party tools for <strong>your own</strong> planning. Tanuki Tabi Travel does not arrange transport or lodging on your behalf — and that's deliberate: your flights, trains, and hotels should be yours to change without going through us. Prefer to lock in the memorable days first and fill in logistics afterward? Start with the private tour inquiry at the{" "}
                  <a href="#section-01" className="text-accent hover:underline">top of this page</a>.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Logistics;
