import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { ValueComparison } from "@/components/tours/ValueComparison";
import { StickyBookingBar } from "@/components/tours/StickyBookingBar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { TourInclusions } from "@/components/tours/TourInclusions";
import { TourCommonFaq } from "@/components/tours/TourCommonFaq";
import { siteDisplayPrice, fixedTourAmount, peakSeasonLine, withFrom, perGroupNote } from "@/data/tourPrices";
import { customTokyoLine, largeGroupLine } from "@/data/bookingRules";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { TourHero } from "@/components/jh/TourHero";
import { BookingCard } from "@/components/jh/BookingCard";
import { Gallery } from "@/components/jh/Gallery";
import { RelatedTours } from "@/components/jh/RelatedTours";
import { CtaBand } from "@/components/jh/CtaBand";
import { Arrow } from "@/components/jh/Arrow";
import { trackBookNowClick, trackTourPageView } from "@/lib/ga4";
import tourYanaka from "@/assets/tour-yanaka.webp";
import tourUeno from "@/assets/tour-ueno.webp";
import uenoNight from "@/assets/ueno-night.webp";
import imperialPalace from "@/assets/imperial-palace.webp";
import imperialBridge from "@/assets/imperial-bridge.webp";
import tokyoStation from "@/assets/tokyo-station.webp";
import hamarikyu from "@/assets/hamarikyu.webp";
import nikkoToshogu from "@/assets/nikko-toshogu.webp";
import yanakaGinzaStairs from "@/assets/yanaka-ginza-stairs.webp";
import yanakaCandyShop from "@/assets/yanaka-candy-shop.webp";

const tourSEO: Record<string, { title: string; description: string; h1: string }> = {
  asakusa: {
    title: "Private Asakusa Walking Tour 2026: Senso-ji & Hidden Spots",
    description: `Private Asakusa walk with a licensed guide. Senso-ji, Nakamise Street, hidden alleys & local food. Beyond the tourist trail. 3 hours, groups 1-6, ${siteDisplayPrice("asakusa", "en")}.`,
    h1: "Asakusa Private Walking Tour: Senso-ji & Hidden Old Tokyo",
  },
  yanaka: {
    title: `Private Yanaka Walking Tour 2026: Hidden Old Tokyo (${siteDisplayPrice("yanaka", "en")}~)`,
    description: `Private 4-hour Yanaka & Ueno walk with a licensed guide. Tokyo's most nostalgic neighborhood: temples, vintage shops, local life. Groups 1-6 from ${siteDisplayPrice("yanaka", "en")}.`,
    h1: "Yanaka Private Walking Tour: Discover Tokyo's Hidden Old Town",
  },
  "shibuya-harajuku": {
    title: "Private Shibuya & Harajuku Tour 2026: Pop Culture Walk",
    description: `Private Shibuya & Harajuku walk with a licensed guide. Shibuya Crossing, Takeshita Street, Meiji Shrine. Pop culture explained. 3h, groups 1-6, ${siteDisplayPrice("shibuya-harajuku", "en")}.`,
    h1: "Shibuya & Harajuku Private Walking Tour: Pop Culture & Meiji Shrine",
  },
  "tsukiji-ginza": {
    title: "Private Tsukiji & Ginza Tour 2026: Outer Market & Ginza Food",
    description: `Private Tsukiji Outer Market & Ginza food tour with a licensed guide. Street food stalls, sushi tasting, Ginza walk. 3 hours, groups 1-6, from ${siteDisplayPrice("tsukiji-ginza", "en")}.`,
    h1: "Tsukiji & Ginza Private Walking Tour: Outer Market Food & Tasting",
  },
  "imperial-palace": {
    title: "Private Imperial Palace Tour 2026: Tokyo History & Gardens",
    description: `Private walk through Imperial Palace East Gardens & Marunouchi with a licensed guide. Tokyo's historical heart in 2.5 hours. Groups 1-6 from ${siteDisplayPrice("imperial-palace", "en")}.`,
    h1: "Imperial Palace Private Walking Tour: Tokyo's Historical Heart",
  },
  custom: {
    title: "Custom Private Tokyo Tour 2026: Design Your Own Itinerary",
    description: "Custom private Tokyo tour designed around your interests with a licensed guide. Half-day or full-day, groups 1-6, priced to your plan. 500+ tours completed.",
    h1: "Custom Private Tour: Your Tokyo, Your Way",
  },
  "kamakura-day-trip": {
    title: "Private Kamakura Day Trip from Tokyo 2026: Buddha & Temples",
    description: `Private Kamakura day trip from Tokyo with a licensed guide. Great Buddha, ancient temples, Enoshima views. Full day, groups 1-6, from ${siteDisplayPrice("kamakura-day-trip", "en")}.`,
    h1: "Kamakura Day Trip from Tokyo: Private Tour with Great Buddha & Temples",
  },
  "hakone-day-trip": {
    title: "Private Hakone Day Trip from Tokyo 2026: Mt. Fuji & Onsen",
    description: `Private full-day Hakone tour from Tokyo with a licensed guide. Mt. Fuji views, Lake Ashi cruise, onsen experience. Groups 1-6 from ${siteDisplayPrice("hakone-day-trip", "en")}/group.`,
    h1: "Hakone Day Trip from Tokyo: Private Tour with Mt. Fuji Views & Onsen",
  },
  "nikko-day-trip": {
    title: "Private Nikko Day Trip from Tokyo 2026: UNESCO Shrines",
    description: `Private Nikko day trip from Tokyo with a licensed guide. UNESCO Toshogu Shrine, Edo-era temples, mountain scenery. Full day, groups 1-6, from ${siteDisplayPrice("nikko-day-trip", "en")}.`,
    h1: "Nikko Day Trip from Tokyo: Private Tour with UNESCO Toshogu Shrine",
  },
};

const tourSchemaData: Record<string, { name: string; area: string; price?: string }> = {
  asakusa: { name: "Asakusa Private Walking Tour", area: "Asakusa", price: String(fixedTourAmount("asakusa", "en")) },
  yanaka: { name: "Yanaka Private Walking Tour", area: "Yanaka", price: String(fixedTourAmount("yanaka", "en")) },
  "shibuya-harajuku": { name: "Shibuya & Harajuku Private Walking Tour", area: "Shibuya & Harajuku", price: String(fixedTourAmount("shibuya-harajuku", "en")) },
  "tsukiji-ginza": { name: "Tsukiji & Ginza Private Walking Tour", area: "Tsukiji & Ginza", price: String(fixedTourAmount("tsukiji-ginza", "en")) },
  "imperial-palace": { name: "Imperial Palace Private Walking Tour", area: "Imperial Palace & Marunouchi", price: String(fixedTourAmount("imperial-palace", "en")) },
  custom: { name: "Custom Private Tokyo Tour", area: "Tokyo" },
  "kamakura-day-trip": { name: "Kamakura Day Trip from Tokyo", area: "Kamakura", price: String(fixedTourAmount("kamakura-day-trip", "en")) },
  "hakone-day-trip": { name: "Hakone Day Trip from Tokyo", area: "Hakone", price: String(fixedTourAmount("hakone-day-trip", "en")) },
  "nikko-day-trip": { name: "Nikko Day Trip from Tokyo", area: "Nikko", price: String(fixedTourAmount("nikko-day-trip", "en")) },
};

const tourData = {
  asakusa: {
    title: "Asakusa Walking Tour",
    subtitle: "Discover the heart of old Tokyo",
    description: "Experience the magic of Tokyo's oldest and most traditional district. This immersive walking tour takes you through the iconic Senso-ji Temple, the bustling Nakamise shopping street, and hidden corners that only locals know.",
    duration: "3 hours",
    price: siteDisplayPrice("asakusa", "en"),
    difficulty: "Easy",
    groupSize: "1-6 people",
    startTime: "10:00 AM or 2:00 PM",
    meetingPoint: "Asakusa Station, Exit 1",
    images: [
      { src: "/images/tours/asakusa-kaminarimon-morning.webp", alt: "Kaminarimon Gate Asakusa - private walking tour starting point", position: "center" },
      { src: "/images/tours/asakusa-nakamise-street.webp", alt: "Nakamise-dori shopping street leading to Senso-ji Temple", position: "center" },
      { src: "/images/tours/senso-ji-temple-tokyo.webp", alt: "Senso-ji Temple main hall - oldest temple in Tokyo", position: "center" },
      { src: "/images/tours/asakusa-backstreet-local.webp", alt: "Hidden backstreet in Asakusa away from tourist crowds", position: "center" },
    ],
    highlights: [
      "Senso-ji Temple - Tokyo's oldest and most famous temple",
      "Kaminarimon Gate - The iconic Thunder Gate",
      "Nakamise Shopping Street - Traditional snacks and souvenirs",
      "Hidden back streets and local spots",
      "Sumida River views and Skytree photo spots",
    ],
    itinerary: [
      { time: "10:00", activity: "Meet at Asakusa Station" },
      { time: "10:15", activity: "Kaminarimon Gate & Nakamise Street" },
      { time: "10:45", activity: "Senso-ji Temple exploration" },
      { time: "11:30", activity: "Hidden back streets & local shops" },
      { time: "12:15", activity: "Sumida River walk & photo spots" },
      { time: "13:00", activity: "Tour ends at Asakusa Station" },
    ],
    includes: [
      "English & Spanish-speaking guide",
      "Cultural commentary and local stories",
      "Photo assistance at key spots",
      "Temple etiquette guidance",
      "Local food recommendations",
    ],
    suitableFor: [
      "First-time visitors to Tokyo",
      "Families with children",
      "Seniors (easy walking pace)",
      "Photography enthusiasts",
      "History and culture lovers",
    ],
  },
  yanaka: {
    title: "Ueno & Yanaka Discovery",
    subtitle: "Step back in time to old Tokyo",
    description: "Escape the modern city and discover Tokyo's most nostalgic neighborhood. Yanaka survived the war and earthquakes, preserving the atmosphere of old Tokyo with its wooden houses, traditional shops, and peaceful temples.",
    duration: "4 hours",
    price: siteDisplayPrice("yanaka", "en"),
    difficulty: "Easy",
    groupSize: "1-6 people",
    startTime: "9:30 AM or 1:30 PM",
    meetingPoint: "Nippori Station, North Exit",
    images: [
      { src: yanakaGinzaStairs, alt: "Yanaka Ginza shopping street viewed from Yuyake Dandan stairs", position: "center" },
      { src: tourYanaka, alt: "Yanaka Ginza retro shopping street with local shops", position: "center" },
      { src: yanakaCandyShop, alt: "Goto no Ame traditional candy shop in Yanaka", position: "center" },
    ],
    highlights: [
      "Yanaka Ginza - Charming retro shopping street",
      "Historic temples and graveyards",
      "Traditional craft shops and cafes",
      "Cat-watching in Japan's cat neighborhood",
      "Stunning sunset views from Yuyake Dandan steps",
    ],
    itinerary: [
      { time: "9:30", activity: "Meet at Nippori Station" },
      { time: "9:45", activity: "Yanaka Cemetery & historic temples" },
      { time: "10:30", activity: "Traditional craft shops exploration" },
      { time: "11:15", activity: "Yanaka Ginza shopping street" },
      { time: "12:00", activity: "Local lunch break (optional)" },
      { time: "13:00", activity: "Ueno Park highlights" },
      { time: "13:30", activity: "Tour ends at Ueno Station" },
    ],
    includes: [
      "English & Spanish-speaking guide",
      "Deep cultural insights and history",
      "Local cafe and food recommendations",
      "Temple and shrine etiquette guidance",
      "Photography tips and assistance",
    ],
    suitableFor: [
      "Repeat visitors to Tokyo",
      "Those seeking authentic experiences",
      "Cat lovers",
      "Photography enthusiasts",
      "Anyone who loves quiet, charming neighborhoods",
    ],
  },
  "shibuya-harajuku": {
    title: "Shibuya & Harajuku Tour",
    subtitle: "Experience Tokyo's vibrant youth culture",
    description: "Dive into the heart of modern Tokyo where fashion, technology, and tradition coexist. From the world's busiest crossing to peaceful shrine grounds, this tour showcases Tokyo's dynamic energy and cultural contrasts.",
    duration: "3.5 hours",
    price: siteDisplayPrice("shibuya-harajuku", "en"),
    difficulty: "Easy",
    groupSize: "1-6 people",
    startTime: "10:30 AM or 2:30 PM",
    meetingPoint: "Shibuya Station, Hachiko Exit",
    images: [
      { src: "/images/tours/shibuya-scramble-crossing.webp", alt: "Shibuya Scramble Crossing - Tokyo's most famous intersection", position: "center" },
      { src: "/images/tours/harajuku-takeshita-street.webp", alt: "Takeshita Street Harajuku - center of Tokyo youth culture", position: "center" },
      { src: "/images/tours/meiji-shrine-torii-gate.webp", alt: "Main courtyard of Meiji Shrine, a peaceful contrast to busy Harajuku", position: "center" },
    ],
    highlights: [
      "Shibuya Crossing - The world's busiest pedestrian crossing",
      "Hachiko Statue - Tokyo's most famous meeting spot",
      "Harajuku's Takeshita Street - Teen fashion paradise",
      "Meiji Shrine - Peaceful oasis in the city",
      "Omotesando - Tokyo's Champs-Élysées",
    ],
    itinerary: [
      { time: "10:30", activity: "Meet at Hachiko Statue, Shibuya Station" },
      { time: "10:45", activity: "Experience Shibuya Crossing & observation points" },
      { time: "11:15", activity: "Walk to Harajuku via Omotesando" },
      { time: "11:45", activity: "Explore Takeshita Street & Harajuku fashion" },
      { time: "12:30", activity: "Meiji Shrine visit & forest walk" },
      { time: "13:45", activity: "Omotesando architecture & boutiques" },
      { time: "14:00", activity: "Tour ends at Harajuku/Omotesando Station" },
    ],
    includes: [
      "English & Spanish-speaking guide",
      "Youth culture & fashion insights",
      "Shrine etiquette guidance",
      "Photo opportunities at famous spots",
      "Trendy cafe and restaurant recommendations",
    ],
    suitableFor: [
      "First-time visitors to Tokyo",
      "Fashion and pop culture enthusiasts",
      "Families with teenagers",
      "Photography lovers",
      "Those interested in modern Japanese culture",
    ],
  },
  "tsukiji-ginza": {
    title: "Tsukiji & Ginza Tour",
    subtitle: "From market delights to upscale elegance",
    description: "Experience two sides of Tokyo in one tour. Start at the bustling Tsukiji Outer Market for fresh seafood and local delicacies, then stroll through sophisticated Ginza with its luxury shops, art galleries, and architectural gems.",
    duration: "3 hours",
    price: siteDisplayPrice("tsukiji-ginza", "en"),
    difficulty: "Easy",
    groupSize: "1-6 people",
    startTime: "9:00 AM or 1:00 PM",
    meetingPoint: "Tsukiji Market Station, Exit A1",
    images: [
      { src: "/images/blog/tokyo-sushi-nigiri-platter.webp", alt: "Assorted nigiri sushi platter at a Tokyo sushi counter — Tsukiji & Ginza tour highlight", position: "center" },
      { src: "/images/tours/tsukiji-outer-market.webp", alt: "Tsukiji Outer Market grilled skewers display - private food tour", position: "center" },
      { src: "/images/tours/tsukiji-street-food.webp", alt: "Tsukiji's iconic golden tamagoyaki on a stick", position: "center" },
      { src: "/images/tours/ginza-shopping-district.webp", alt: "Kabukiza theater facade in Ginza — upscale district paired with Tsukiji", position: "center" },
    ],
    highlights: [
      "Tsukiji Outer Market - Fresh seafood and street food",
      "Local food tastings - Seasonal Japanese delicacies",
      "Ginza shopping district - From luxury brands to traditional shops",
      "Historic Kabuki-za Theatre",
      "Hidden alleys and local izakayas",
    ],
    itinerary: [
      { time: "9:00", activity: "Meet at Tsukiji Market Station" },
      { time: "9:15", activity: "Tsukiji Outer Market exploration & tastings" },
      { time: "10:15", activity: "Walk through Tsukiji Honganji Temple" },
      { time: "10:45", activity: "Ginza main street architecture tour" },
      { time: "11:15", activity: "Traditional shops & department stores" },
      { time: "11:45", activity: "Hidden backstreets & local gems" },
      { time: "12:00", activity: "Tour ends at Ginza Station" },
    ],
    includes: [
      "English & Spanish-speaking guide",
      "Help choosing and ordering at the market stalls",
      "Shopping and dining recommendations",
      "Cultural insights on Japanese cuisine",
      "Photo assistance at key locations",
    ],
    notIncluded: [
      "Food and drinks at the market (pay at each stall, usually ¥3,000–5,000 per person)",
    ],
    suitableFor: [
      "Food lovers and culinary enthusiasts",
      "Shopping enthusiasts",
      "Those interested in Japanese cuisine",
      "Photography enthusiasts",
      "Culture and history lovers",
    ],
  },
  "imperial-palace": {
    title: "Imperial Palace & Marunouchi",
    subtitle: "Discover Tokyo's historical and modern heart",
    description: "Walk through centuries of history at the Imperial Palace East Gardens, then contrast it with the gleaming skyscrapers of Marunouchi. This tour perfectly balances Tokyo's imperial heritage with its role as a modern business capital.",
    duration: "2.5 hours",
    price: siteDisplayPrice("imperial-palace", "en"),
    difficulty: "Easy",
    groupSize: "1-6 people",
    startTime: "10:00 AM or 2:00 PM",
    meetingPoint: "Tokyo Station, Marunouchi North Exit",
    images: [
      { src: imperialPalace, alt: "Imperial Palace East Gardens with traditional Japanese landscaping", position: "center" },
      { src: imperialBridge, alt: "Nijubashi Bridge at the Imperial Palace, iconic Tokyo landmark", position: "center" },
      { src: tokyoStation, alt: "Historic red brick Tokyo Station building in Marunouchi", position: "center" },
    ],
    highlights: [
      "Imperial Palace East Gardens - Beautiful Japanese gardens",
      "Historic castle foundations and moats",
      "Nijubashi Bridge - Iconic double bridge",
      "Marunouchi business district architecture",
      "Tokyo Station's restored red brick building",
    ],
    itinerary: [
      { time: "10:00", activity: "Meet at Tokyo Station Marunouchi North Exit" },
      { time: "10:15", activity: "Imperial Palace Plaza & Nijubashi Bridge" },
      { time: "10:45", activity: "East Gardens exploration & history" },
      { time: "11:30", activity: "Former castle grounds & stone walls" },
      { time: "12:00", activity: "Marunouchi district & modern architecture" },
      { time: "12:20", activity: "Tokyo Station building tour" },
      { time: "12:30", activity: "Tour ends at Tokyo Station" },
    ],
    includes: [
      "English & Spanish-speaking guide",
      "Japanese history and imperial culture insights",
      "Garden and architecture photography tips",
      "Local lunch spot recommendations",
      "Seasonal highlights (cherry blossoms, autumn leaves)",
    ],
    suitableFor: [
      "History enthusiasts",
      "First-time visitors to Tokyo",
      "Those seeking peaceful urban gardens",
      "Architecture lovers",
      "Photography enthusiasts",
    ],
  },
  custom: {
    title: "Custom Private Tour",
    subtitle: "Your perfect Tokyo experience",
    description: "Tell me your interests, and I'll create a personalized itinerary just for you. Whether you're passionate about food, history, anime, photography, or something completely unique, let's design your dream Tokyo day together.",
    duration: "Flexible (3-8 hours)",
    price: siteDisplayPrice("custom", "en"),
    difficulty: "Customizable",
    groupSize: "1-6 people",
    startTime: "Flexible",
    meetingPoint: "Your choice",
    images: [
      { src: hamarikyu, alt: "Hamarikyu Gardens tea house overlooking Tokyo skyline", position: "center" },
    ],
    highlights: [
      "Personalized itinerary based on your interests",
      "Flexible timing and pace",
      "Access to local spots not in guidebooks",
      "Special interests: food, anime, photography, history",
      "Combination of multiple areas possible",
    ],
    itinerary: [
      { time: "Flexible", activity: "Meet at your preferred location" },
      { time: "", activity: "Explore based on your custom itinerary" },
      { time: "", activity: "Lunch at hand-picked local spots" },
      { time: "", activity: "Continue exploring your interests" },
      { time: "", activity: "Tour ends at convenient location" },
    ],
    includes: [
      "English & Spanish-speaking guide",
      "Custom itinerary planning",
      "Local insider recommendations",
      "Flexible pace and schedule",
      "Restaurant reservations assistance",
    ],
    suitableFor: [
      "Anyone with specific interests",
      "Those wanting off-the-beaten-path experiences",
      "Special occasions and celebrations",
      "Business travelers with limited time",
      "Families with unique needs",
    ],
  },
  "kamakura-day-trip": {
    title: "Kamakura Day Trip",
    subtitle: "Ancient temples, Great Buddha & coastal charm",
    description: "Escape Tokyo for a day and explore Kamakura, Japan's first military capital. This private day trip takes you to the iconic Great Buddha, serene temples with ocean views, and the charming Komachi-dori shopping street, all with a licensed guide who brings 800 years of samurai history to life.",
    duration: "7-8 hours",
    price: siteDisplayPrice("kamakura-day-trip", "en"),
    difficulty: "Easy to moderate",
    groupSize: "1-6 people",
    startTime: "8:30 AM",
    meetingPoint: "Your hotel in Tokyo",
    images: [
      { src: "/images/tours/kamakura-great-buddha.webp", alt: "Great Buddha of Kamakura - day trip from Tokyo with guide", position: "center" },
      { src: "/images/tours/kamakura-coast-enoden.webp", alt: "Kamakura coastal view - seaside day trip from Tokyo", position: "center" },
      { src: "/images/tours/kamakura-hasedera-temple.webp", alt: "Hasedera Temple gardens in Kamakura", position: "center" },
    ],
    highlights: [
      "Great Buddha at Kotoku-in: 13th century bronze statue, one of Japan's most iconic landmarks",
      "Hasedera Temple: ocean views, Kannon statue, hydrangeas in June",
      "Tsurugaoka Hachimangu Shrine: Kamakura's most important shrine",
      "Komachi-dori shopping street: local snacks, souvenirs, artisan crafts",
      "Optional: Hokokuji Temple bamboo grove + matcha experience",
    ],
    itinerary: [
      { time: "8:30 AM", activity: "Meet at your hotel in Tokyo" },
      { time: "9:30 AM", activity: "Arrive Kamakura by train (~1 hour from Tokyo)" },
      { time: "10:00 AM", activity: "Tsurugaoka Hachimangu Shrine" },
      { time: "11:00 AM", activity: "Hokokuji Temple bamboo grove (optional matcha)" },
      { time: "12:00 PM", activity: "Lunch at a local restaurant (guide recommends based on your preferences)" },
      { time: "1:30 PM", activity: "Great Buddha at Kotoku-in" },
      { time: "2:30 PM", activity: "Hasedera Temple (ocean views from observation deck)" },
      { time: "3:30 PM", activity: "Komachi-dori street: street food, shopping" },
      { time: "4:30 PM", activity: "Return to Tokyo by train" },
      { time: "5:30 PM", activity: "Arrive back in Tokyo" },
    ],
    includes: [
      "Licensed English-speaking guide for the full day",
      "Custom itinerary planning based on your interests",
      "Navigation of trains and local transport",
      "Restaurant recommendations and booking assistance",
      "Cultural context and historical explanations at each site",
    ],
    notIncluded: [
      "Train fares (approx. ¥2,100 round trip per person)",
      "Lunch and snacks",
      "Temple admission fees (approx. ¥200-400 per site)",
    ],
    practicalInfo: {
      duration: "7-8 hours (flexible)",
      bestSeason: "Year-round. June for hydrangeas, November-December for autumn leaves",
      difficulty: "Easy to moderate walking on mostly flat terrain",
      goodFor: "Families, couples, history enthusiasts, first-time Japan visitors",
    },
    whyGuide: "Kamakura has over 65 temples and shrines. A guide helps you prioritize and understand the rich history of Japan's first military capital. Skip the confusion of train connections and navigate crowds efficiently, especially at popular sites. Your guide provides cultural context that transforms temple visits from sightseeing into meaningful experiences.",
    suitableFor: [
      "Families with children",
      "Couples seeking a romantic day out",
      "History and culture enthusiasts",
      "First-time visitors to Japan",
      "Anyone wanting to escape the city for a day",
    ],
  },
  "hakone-day-trip": {
    title: "Hakone Day Trip",
    subtitle: "Mt. Fuji views, hot springs & volcanic valleys",
    description: "Experience the best of Hakone in a single day. Cruise across Lake Ashi with Mt. Fuji as your backdrop, ride the aerial ropeway over steaming volcanic valleys, and discover the iconic lakeside torii gate of Hakone Shrine. Your guide navigates the complex transport system so you can focus on the views.",
    duration: "8-10 hours",
    price: siteDisplayPrice("hakone-day-trip", "en"),
    difficulty: "Easy",
    groupSize: "1-6 people",
    startTime: "8:00 AM",
    meetingPoint: "Your hotel in Tokyo",
    images: [
      { src: "/images/tours/hakone-lake-ashi-fuji.webp", alt: "Lake Ashi with Mt Fuji view - Hakone day trip from Tokyo", position: "center" },
      { src: "/images/tours/hakone-ropeway-owakudani.webp", alt: "Hakone Ropeway over Owakudani volcanic valley", position: "center" },
      { src: "/images/tours/hakone-pirate-ship-ashi.webp", alt: "Pirate ship cruise on Lake Ashi Hakone", position: "center" },
    ],
    highlights: [
      "Lake Ashi pirate ship cruise with Mt. Fuji views (weather permitting)",
      "Hakone Ropeway: aerial views over Owakudani volcanic valley",
      "Owakudani: volcanic hot springs, famous black eggs",
      "Hakone Shrine: iconic torii gate on the lake",
      "Optional: Hakone Open-Air Museum or onsen (hot spring) experience",
    ],
    itinerary: [
      { time: "8:00 AM", activity: "Meet at your hotel in Tokyo" },
      { time: "9:30 AM", activity: "Arrive Hakone-Yumoto by Romancecar (scenic express train)" },
      { time: "10:00 AM", activity: "Hakone Ropeway to Owakudani" },
      { time: "11:00 AM", activity: "Owakudani volcanic valley (try the famous black eggs!)" },
      { time: "12:00 PM", activity: "Continue ropeway to Togendai (replacement bus from January 12 to February 26, 2027)" },
      { time: "12:30 PM", activity: "Lake Ashi cruise (Mt. Fuji views on clear days)" },
      { time: "1:30 PM", activity: "Hakone Shrine (walk the lakeside torii gate path)" },
      { time: "2:30 PM", activity: "Lunch at a local restaurant" },
      { time: "3:30 PM", activity: "Option: Open-Air Museum OR onsen foot bath" },
      { time: "5:00 PM", activity: "Return to Tokyo by Romancecar" },
      { time: "6:30 PM", activity: "Arrive back in Tokyo" },
    ],
    includes: [
      "Licensed English-speaking guide for the full day",
      "Custom itinerary planning",
      "Hakone transport navigation (ropeway, cruise, buses; it's complex!)",
      "Restaurant and onsen recommendations",
      "Cultural and geological explanations",
    ],
    notIncluded: [
      "Hakone Free Pass (¥7,100 for 2 days; round trip from Shinjuku by regular train + the main Hakone transport)",
      "Lunch",
      "Museum admission / onsen fees",
      "Romancecar supplement (¥1,200 each way, optional)",
    ],
    practicalInfo: {
      duration: "8-10 hours",
      bestSeason: "October-February for Mt. Fuji visibility. Year-round for hot springs",
      difficulty: "Easy. Mostly transport-based with short walks",
      goodFor: "Nature lovers, photographers, couples, anyone wanting to escape the city",
    },
    whyGuide: "Hakone's transport system (trains, cable cars, ropeways, buses, boats) can be overwhelming for first-time visitors. A guide navigates the famous \"Hakone Loop\" efficiently, saving you time and confusion. More importantly, Mt. Fuji visibility changes by the hour, so your guide adjusts the itinerary in real-time to maximize your chances of that iconic view.",
    suitableFor: [
      "Nature lovers and photographers",
      "Couples seeking a scenic getaway",
      "Hot spring enthusiasts",
      "First-time visitors wanting to see Mt. Fuji",
      "Anyone wanting variety (mountains, lakes, volcanoes)",
    ],
  },
  "nikko-day-trip": {
    title: "Nikko Day Trip",
    subtitle: "UNESCO shrines, waterfalls & mountain scenery",
    description: "Journey to Nikko, home to Japan's most ornate shrine complex and breathtaking mountain scenery. Discover the UNESCO World Heritage Toshogu Shrine with its 5,000+ intricate carvings, witness the powerful Kegon Falls, and enjoy the serene beauty of Lake Chuzenji, all with expert historical commentary from your guide.",
    duration: "9-10 hours",
    price: siteDisplayPrice("nikko-day-trip", "en"),
    difficulty: "Moderate",
    groupSize: "1-6 people",
    startTime: "7:30 AM",
    meetingPoint: "Tokyo Station",
    images: [
      { src: nikkoToshogu, alt: "Stone torii gate and shrine buildings at Toshogu Shrine in Nikko", position: "center" },
    ],
    highlights: [
      "Toshogu Shrine: UNESCO World Heritage, Japan's most ornate shrine complex",
      "\"See no evil, speak no evil, hear no evil\" original carvings",
      "Shinkyo Bridge: sacred vermillion bridge over the Daiya River",
      "Kegon Falls: one of Japan's most famous waterfalls (97m drop)",
      "Lake Chuzenji: mountain lake at 1,269m elevation",
    ],
    itinerary: [
      { time: "7:30 AM", activity: "Meet at Tokyo Station" },
      { time: "9:30 AM", activity: "Arrive Nikko by Shinkansen + local train (~2 hours)" },
      { time: "10:00 AM", activity: "Shinkyo Bridge (photo stop)" },
      { time: "10:30 AM", activity: "Toshogu Shrine complex (allow 1.5-2 hours)" },
      { time: "12:30 PM", activity: "Lunch (try local specialty: yuba, tofu skin dishes)" },
      { time: "1:30 PM", activity: "Drive/bus to Chuzenji area" },
      { time: "2:00 PM", activity: "Kegon Falls observation platform" },
      { time: "2:30 PM", activity: "Lake Chuzenji lakeside walk" },
      { time: "3:30 PM", activity: "Return to Nikko Station" },
      { time: "4:00 PM", activity: "Train back to Tokyo" },
      { time: "6:00 PM", activity: "Arrive Tokyo" },
    ],
    includes: [
      "Licensed English-speaking guide for the full day",
      "Custom itinerary planning",
      "Train and bus navigation",
      "Detailed explanations of Toshogu's intricate carvings and Shinto/Buddhist history",
      "Local food recommendations",
    ],
    notIncluded: [
      "Train fares (approx. ¥5,000-8,000 round trip depending on train type)",
      "Toshogu Shrine admission (¥1,600)",
      "Lunch",
      "Kegon Falls elevator (¥570, optional)",
      "Bus fares within Nikko area",
    ],
    practicalInfo: {
      duration: "9-10 hours (Nikko is further from Tokyo)",
      bestSeason: "October-November for spectacular autumn foliage. May for spring greenery",
      difficulty: "Moderate. Some uphill walking and stairs at Toshogu",
      goodFor: "History buffs, nature lovers, UNESCO heritage enthusiasts, photographers",
    },
    whyGuide: "Toshogu Shrine has over 5,000 intricate carvings. Without a guide, you'll walk past 90% of them without understanding their meaning. The shrine complex is a masterpiece of Tokugawa-era craftsmanship, and a knowledgeable guide transforms the visit from \"pretty buildings\" into a deep dive into Japanese political and spiritual history. The guide also handles the complex transport logistics between Nikko town and the mountain lake area. Note: Nikko is partially accessible with the JR Pass — see our JR Pass guide for details.",
    suitableFor: [
      "History buffs and culture enthusiasts",
      "Nature lovers and photographers",
      "UNESCO heritage enthusiasts",
      "Those seeking less-crowded destinations",
      "Travelers who enjoy deeper cultural experiences",
    ],
  },
};

const tourFAQs: Record<string, { question: string; answer: string }[]> = {
  "tsukiji-ginza": [
    { question: "What time should I book the Tsukiji & Ginza tour?", answer: "The morning session starting at 9:00 AM is strongly recommended. Tsukiji Outer Market is at its freshest and liveliest early in the morning, with most stalls closing by 2:00 PM." },
    { question: "Is Tsukiji Outer Market still open?", answer: "Yes! Only the inner wholesale market moved to Toyosu in 2018. The outer market with 460+ shops, restaurants, and food stalls remains fully open." },
    { question: "What dietary restrictions can you accommodate?", answer: "We can accommodate most dietary restrictions including vegetarian, pescatarian, halal, and common allergies. Let us know when booking and we'll plan the food stops accordingly." },
    { question: "Is food included in the price?", answer: "No. The tour price covers your guide, and you pay for what you eat at each stall, usually about ¥3,000–5,000 per person. That way you can eat as much or as little as you like. If you'd rather have all the food included in one price, the Tokyo Food Tour is built that way." },
    { question: "How many people can join the tour?", answer: `The listed price covers 1-6 people per group, so larger groups get better value per person. ${largeGroupLine("en")}` },
  ],
  "nikko-day-trip": [
    { question: "How do we get to Nikko from Tokyo?", answer: "We take the JR Tohoku Shinkansen to Utsunomiya, then transfer to the JR Nikko Line. Total journey is about 2 hours. Your guide handles all navigation and tickets." },
    { question: "Is the Nikko day trip suitable for children?", answer: "Yes, though there are some stairs and uphill walking at Toshogu Shrine. Children usually love the ornate carvings (especially the sleeping cat and three monkeys) and the waterfall." },
    { question: "What is the best season to visit Nikko?", answer: "October to November offers spectacular autumn foliage. May brings lush spring greenery. Summer is cooler than Tokyo, making it a pleasant escape. Winter has fewer crowds but some facilities may be closed." },
    { question: "What does the tour cost not include?", answer: "Train fares (approx. ¥5,000-8,000 round trip), Toshogu Shrine admission (¥1,600), lunch, Kegon Falls elevator (¥570, optional), and local bus fares are not included in the guide fee." },
  ],
  "kamakura-day-trip": [
    { question: "How far is Kamakura from Tokyo?", answer: "Kamakura is about 1 hour from Tokyo by train. We typically take the JR Yokosuka Line from Tokyo Station directly to Kamakura Station." },
    { question: "Can we customize the Kamakura itinerary?", answer: "Absolutely. Kamakura has over 65 temples and shrines. Your guide will tailor the route to your interests — whether that's history, hiking trails, zen gardens, or beach views." },
    { question: "Is Kamakura worth visiting with kids?", answer: "Yes! Children love the Great Buddha (you can go inside the statue), the beach, and the street food on Komachi-dori. The walking is mostly flat and manageable." },
    { question: "What should I wear to Kamakura?", answer: "Comfortable walking shoes are essential. Some temple grounds have gravel paths and stairs. Dress modestly for temple visits (shoulders and knees covered). Bring a hat and sunscreen in summer." },
  ],
  "hakone-day-trip": [
    { question: "Will I see Mt. Fuji from Hakone?", answer: "Mt. Fuji visibility depends on weather. Clearest views are typically October through February. Your guide monitors conditions and adjusts the itinerary to maximize your chances." },
    { question: "What is the Hakone Free Pass?", answer: "The Hakone Free Pass (¥7,100 for 2 days, adult) covers a round trip from Shinjuku by regular Odakyu train plus unlimited rides on the Hakone Tozan train, cable car, ropeway, sightseeing cruise and designated buses. The Romancecar express costs ¥1,200 extra each way. It's not included in the guide fee but highly recommended." },
    { question: "Can we visit an onsen (hot spring) during the tour?", answer: "Yes! We can include a public foot bath (free) or a day-use onsen facility. Let your guide know your preference when booking." },
    { question: "Is the Hakone day trip too long for elderly travelers?", answer: "The tour is mostly transport-based with short walks, so it's manageable for most fitness levels. We can adjust the pace and skip more strenuous segments if needed." },
    { question: "Is the whole Hakone Ropeway running this winter?", answer: "Not from January 12 to February 26, 2027. The Togendai–Ubako–Owakudani section is closed for scheduled maintenance, and replacement buses run about every 15 minutes. Sounzan–Owakudani runs as usual, so you can still visit the volcanic valley. On those dates your guide plans the day around the bus." },
  ],
  asakusa: [
    { question: "How long is the Asakusa walking tour?", answer: "The tour is approximately 3 hours. We cover Senso-ji Temple, Nakamise Street, hidden backstreets, and Sumida River views at a comfortable pace." },
    { question: "Is the Asakusa tour suitable for young children?", answer: "Yes! The route is flat and pram-friendly. Children enjoy the colorful temple, the fortune-telling (omikuji), and the street food on Nakamise." },
    { question: "What's the best time of day for the Asakusa tour?", answer: "Morning (10:00 AM start) is ideal for fewer crowds and better photos. The afternoon session works well too, especially for catching the evening illumination of Senso-ji." },
  ],
  "shibuya-harajuku": [
    { question: "Will we see the Shibuya Crossing from above?", answer: "Yes! Your guide will take you to the best observation points for watching and photographing the famous scramble crossing from above." },
    { question: "Is this tour suitable for teenagers?", answer: "Absolutely — this is one of our most popular tours for families with teens. Harajuku's fashion scene, crepe shops, and pop culture make it a highlight." },
    { question: "Do we visit Meiji Shrine on this tour?", answer: "Yes. Meiji Shrine is a peaceful contrast to busy Harajuku and a highlight of the tour. We walk through the forested approach and explain the Shinto rituals." },
  ],
  yanaka: [
    { question: "What makes Yanaka different from other Tokyo neighborhoods?", answer: "Yanaka is one of the few areas that survived the WWII bombings and post-war redevelopment. It retains its pre-war atmosphere with narrow lanes, traditional wooden houses, over 70 Buddhist temples, and a genuine local community. It feels like stepping back to 1950s Tokyo." },
    { question: "Is the Yanaka tour suitable for elderly travelers?", answer: "Yes. The route is mostly flat with gentle slopes. We walk at a relaxed pace through quiet residential streets. There are plenty of rest stops at temples, cafes, and parks along the way." },
    { question: "What is Yanaka Ginza shopping street?", answer: "Yanaka Ginza is a charming 170-meter shopping street with about 60 small shops — traditional snack sellers, craft shops, and local eateries. It's a living local shopping street, not a tourist attraction, which is exactly what makes it special." },
    { question: "Can we combine Yanaka with Ueno on the same tour?", answer: "Yes! Our Yanaka tour includes parts of Ueno. The two areas are adjacent, and combining them gives you the contrast between Tokyo's cultural museum district and its most nostalgic residential neighborhood." },
  ],
  custom: [
    { question: "How do I tell you what I want to see?", answer: "After booking, we'll exchange messages about your interests, pace, food preferences, and any specific places you want to visit. Your guide then designs a custom itinerary." },
    { question: "What's the minimum booking time for a custom tour?", answer: "The minimum is 3 hours. Most guests book 4-6 hours for a half-day experience or 7-8 hours for a full day." },
    { question: "How much does a custom Tokyo tour cost?", answer: `${customTokyoLine("en")} (1-6 people). Day trips outside Tokyo and trips of several days are quoted separately.` },
    { question: "Can you combine multiple neighborhoods?", answer: "Yes! A custom tour can cover 2-3 areas depending on the duration. Your guide plans efficient routes using Tokyo's excellent train network." },
  ],
};

const relatedTours: Record<string, string[]> = {
  asakusa: ["yanaka", "tsukiji-ginza", "kamakura-day-trip"],
  yanaka: ["asakusa", "imperial-palace", "nikko-day-trip"],
  "shibuya-harajuku": ["tsukiji-ginza", "asakusa", "hakone-day-trip"],
  "tsukiji-ginza": ["asakusa", "imperial-palace", "kamakura-day-trip"],
  "imperial-palace": ["asakusa", "tsukiji-ginza", "nikko-day-trip"],
  custom: ["asakusa", "shibuya-harajuku", "hakone-day-trip"],
  "kamakura-day-trip": ["hakone-day-trip", "nikko-day-trip", "custom"],
  "hakone-day-trip": ["kamakura-day-trip", "nikko-day-trip", "custom"],
  "nikko-day-trip": ["kamakura-day-trip", "hakone-day-trip", "custom"],
};

const tourNames: Record<string, string> = {
  asakusa: "Asakusa Walking Tour",
  yanaka: "Yanaka Walking Tour",
  "shibuya-harajuku": "Shibuya & Harajuku Tour",
  "tsukiji-ginza": "Tsukiji & Ginza Tour",
  "imperial-palace": "Imperial Palace Tour",
  custom: "Custom Private Tour",
  "kamakura-day-trip": "Kamakura Day Trip",
  "hakone-day-trip": "Hakone Day Trip",
  "nikko-day-trip": "Nikko Day Trip",
};

const tourCategory: Record<string, string> = {
  asakusa: "Culture",
  yanaka: "Old Tokyo",
  "shibuya-harajuku": "Pop culture",
  "tsukiji-ginza": "Food",
  "imperial-palace": "History",
  custom: "Your plan",
  "kamakura-day-trip": "Day trip",
  "hakone-day-trip": "Day trip",
  "nikko-day-trip": "Day trip",
};

type TourEntry = (typeof tourData)[keyof typeof tourData] & {
  notIncluded?: string[];
  whyGuide?: string;
  practicalInfo?: { duration: string; bestSeason: string; difficulty: string; goodFor: string };
};

const TourDetail = () => {
  const { id = "" } = useParams<{ id: string }>();
  const tour = tourData[id as keyof typeof tourData] as TourEntry | undefined;
  const seo = tourSEO[id as keyof typeof tourSEO];
  const schema = tourSchemaData[id as keyof typeof tourSchemaData];

  useEffect(() => {
    if (seo) {
      trackTourPageView(seo.h1);
    }
  }, [id, seo]);

  if (!tour || !seo) {
    return (
      <Layout>
        <JhPage>
          <PageHero crumbs={[{ name: "Home", path: "/" }, { name: "Tours", path: "/tours" }]} eyebrow="Tours" title="Tour not found" />
          <div className="jh-container jh-sec">
            <Link to="/tours" className="jh-pill jh-pill--dark">View all tours <Arrow /></Link>
          </div>
        </JhPage>
      </Layout>
    );
  }

  const related = relatedTours[id] || [];
  const faqs = tourFAQs[id] || [];
  const bookHref = getTourContactHref("en", id);
  const areaName = tour.title.replace(/ (Day Trip|Walking Tour|Tour|Discovery)$/, "");
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Tours", path: "/tours" },
    { name: tour.title, path: `/tours/${id}` },
  ];
  const facts = [
    { label: "Duration", value: tour.duration },
    { label: "Group size", value: tour.groupSize },
    { label: "Start time", value: tour.startTime },
    { label: "Meeting point", value: tour.meetingPoint },
  ];

  return (
    <Layout>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath={`/tours/${id}`}
        hreflang={
          ["asakusa", "yanaka", "shibuya-harajuku", "tsukiji-ginza", "imperial-palace", "kamakura-day-trip", "hakone-day-trip", "nikko-day-trip", "custom"].includes(id || "")
            ? [
                { lang: "en", path: `/tours/${id}` },
                { lang: "es", path: `/es/tours/${id}` },
                { lang: "x-default", path: `/tours/${id}` },
              ]
            : undefined
        }
        breadcrumbs={crumbs}
      />

      <JhPage>
        <TourHero
          crumbs={crumbs}
          eyebrow={`${tourCategory[id] ?? "Private tour"} · ${tour.duration}`}
          title={seo.h1}
          sub={tour.subtitle}
          image={tour.images[0]}
          facts={[
            { label: "Price", value: `${withFrom(tour.price, "en")}${perGroupNote(tour.price, "en") ? " per group" : ""}` },
            facts[0],
            facts[1],
            facts[2],
          ]}
        />

        <section className="jh-detail">
          <div className="jh-container jh-detail__grid">
            <div className="jh-detail__main">
              <section>
                <h2 className="jh-h2">About this tour</h2>
                <p className="jh-text">{tour.description}</p>
              </section>

              <section>
                <h2 className="jh-h2">Highlights</h2>
                <ol className="jh-numlist">
                  {tour.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ol>
              </section>

              {tour.images.length > 2 && (
                <section>
                  <Gallery images={tour.images.slice(1, 4)} />
                </section>
              )}

              <section>
                <h2 className="jh-h2">Itinerary</h2>
                <ol className={tour.itinerary.some((i) => i.time) ? "jh-timeline" : "jh-timeline jh-timeline--untimed"}>
                  {tour.itinerary.map((item, index) => (
                    <li key={index}>
                      {item.time && <span className="jh-timeline__time">{item.time}</span>}
                      <span>{item.activity}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <TourInclusions lang="en" tourIncluded={tour.includes} tourExcluded={tour.notIncluded} />
              </section>

              {tour.whyGuide && (
                <section>
                  <h2 className="jh-h2">Why go with a private guide?</h2>
                  <p className="jh-text">{tour.whyGuide}</p>
                </section>
              )}

              {tour.practicalInfo && (
                <section>
                  <h2 className="jh-h2">Practical information</h2>
                  <dl className="jh-facts-list">
                    <div><dt>Duration</dt><dd>{tour.practicalInfo.duration}</dd></div>
                    <div><dt>Best season</dt><dd>{tour.practicalInfo.bestSeason}</dd></div>
                    <div><dt>Difficulty</dt><dd>{tour.practicalInfo.difficulty}</dd></div>
                    <div><dt>Good for</dt><dd>{tour.practicalInfo.goodFor}</dd></div>
                  </dl>
                </section>
              )}

              <section>
                <h2 className="jh-h2">This tour is perfect for</h2>
                <ul className="jh-tags">
                  {tour.suitableFor.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="jh-detail__aside">
              <BookingCard
                price={tour.price}
                lang="en"
                peakLine={peakSeasonLine(id, "en")}
                facts={facts}
                ctaHref={bookHref}
                ctaLabel="Check availability"
                dataCta="book-now-tour-sidebar"
                onCtaClick={() => trackBookNowClick("Check availability", "tour-sidebar")}
                note="Private tour · Licensed guide · English or Spanish"
              />
            </aside>
          </div>
        </section>

        {schema?.price && (
          <ValueComparison
            tourPrice={parseInt(schema.price, 10)}
            tourName={schema.name}
          />
        )}

        <TourCommonFaq lang="en" extraFaqs={faqs} />

        {related.length > 0 && (
          <RelatedTours
            eyebrow="Keep exploring"
            heading="You might also like"
            allLabel="View all tours"
            allHref="/tours"
            tours={related.flatMap((tourId) => {
              const relatedTour = tourData[tourId as keyof typeof tourData];
              if (!relatedTour) return [];
              const thumb = relatedTour.images[0];
              return [{
                key: tourId,
                to: `/tours/${tourId}`,
                image: thumb.src,
                imageAlt: thumb.alt,
                category: tourCategory[tourId] ?? "Private tour",
                title: tourNames[tourId],
                meta: `${relatedTour.duration} · English · Spanish`,
                price: withFrom(relatedTour.price, "en"),
                priceNote: perGroupNote(relatedTour.price, "en"),
              }];
            })}
          />
        )}

        <CtaBand
          heading={id === "custom" ? "Ready to plan your day in Tokyo?" : `Ready to see ${areaName}?`}
          text="Tell us your dates and group size. We typically reply within 24 hours."
          ctaLabel="Check availability"
          to={bookHref}
          imageAlt="Sunlight on a quiet moss garden in Kyoto"
        />
      </JhPage>


      {/* JSON-LD Structured Data */}
      {schema && tour && (
        <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TouristTrip",
              "name": schema.name,
              "description": seo.description,
              "url": `https://tanuki-tabi-travel.com/tours/${id}`,
              "touristType": "Cultural Tourism",
              "itinerary": {
                "@type": "ItemList",
                "itemListElement": tour.highlights.map((h: string, i: number) => ({
                  "@type": "ListItem",
                  "position": i + 1,
                  "name": h,
                })),
              },
              ...(schema.price
                ? {
                    offers: {
                      "@type": "Offer",
                      price: schema.price,
                      priceCurrency: "JPY",
                      name: `From ¥${Number(schema.price).toLocaleString("en-US")} per group`,
                      availability: "https://schema.org/InStock",
                    },
                  }
                : {}),
              "provider": {
                "@type": "LocalBusiness",
                "name": "Tanuki Tabi Travel",
                "url": "https://tanuki-tabi-travel.com",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              "name": schema.name,
              "description": seo.description,
              "url": `https://tanuki-tabi-travel.com/tours/${id}`,
              "brand": {
                "@type": "Organization",
                "name": "Tanuki Tabi Travel",
              },
              ...(schema.price
                ? {
                    offers: {
                      "@type": "Offer",
                      price: schema.price,
                      priceCurrency: "JPY",
                      name: `From ¥${Number(schema.price).toLocaleString("en-US")} per group`,
                      availability: "https://schema.org/InStock",
                      validFrom: "2026-12-02",
                      priceValidUntil: "2027-12-31",
                      url: `https://tanuki-tabi-travel.com/tours/${id}`,
                    },
                  }
                : {}),
              "areaServed": {
                "@type": "Place",
                "name": schema.area,
              },
              "provider": {
                "@type": "LocalBusiness",
                "name": "Tanuki Tabi Travel",
                "url": "https://tanuki-tabi-travel.com",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Tokyo",
                  "addressCountry": "JP",
                },
              },
              "additionalProperty": [
                { "@type": "PropertyValue", "name": "Duration", "value": tour.duration },
                { "@type": "PropertyValue", "name": "Group Size", "value": tour.groupSize },
                { "@type": "PropertyValue", "name": "Languages", "value": "English, Spanish" },
              ],
            }),
          }}
        />
        </>
      )}

      <StickyBookingBar lang="en" tourSlug={id} tourName={tour.title} price={tour.price} />
    </Layout>
  );
};

export default TourDetail;
