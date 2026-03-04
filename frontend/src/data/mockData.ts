export const mockProperties = [
  {
    _id: "prop1",
    title: "The Glass Pavilion",
    location: "Montecito, California",
    price: 12500000,
    image: ["/src/images/The Glass Pavilion.jpg"],
    beds: 6,
    baths: 8,
    sqft: 8200,
    type: "Villa",
    availability: "buy",
    description:
      "A breathtaking architectural masterpiece featuring seamlessly integrated indoor and outdoor living spaces, offering unparalleled ocean and mountain views.",
    amenities: [
      "Pool",
      "Smart Home",
      "Ocean View",
      "Gated Compound",
      "Home Theater",
    ],
    phone: "+1-555-0198",
    googleMapLink: "https://maps.google.com",
  },
  {
    _id: "prop2",
    title: "Skyline Penthouse",
    location: "New York, NY",
    price: 8950000,
    image: ["/src/images/Skyline Penthouse.jpg"],
    beds: 4,
    baths: 4.5,
    sqft: 4500,
    type: "Apartment",
    availability: "buy",
    description:
      "Luxurious penthouse living in the heart of Manhattan with panoramic skyline views, private terrace, and bespoke finishes throughout.",
    amenities: [
      "Doorman",
      "Private Elevator",
      "Terrace",
      "Fitness Center",
      "Wine Cellar",
    ],
    phone: "+1-555-0199",
  },
  {
    _id: "prop3",
    title: "Desert Oasis",
    location: "Joshua Tree, CA",
    price: 3200000,
    image: ["/src/images/Desert Oasis.jpg"],
    beds: 3,
    baths: 3,
    sqft: 2800,
    type: "House",
    availability: "buy",
    description:
      "A modern desert retreat designed to blend seamlessly with the breathtaking natural landscape. Features expansive glass walls, a sunken fire pit, and a zero-edge pool.",
    amenities: [
      "Pool",
      "Fire Pit",
      "Mountain View",
      "Solar Panels",
      "Star-Gazing Deck",
    ],
    phone: "+1-555-0200",
  },
  {
    _id: "prop4",
    title: "Coastal Retreat",
    location: "Malibu, California",
    price: 15000000,
    image: ["/src/images/Coastal Retreat.jpg"],
    beds: 5,
    baths: 6,
    sqft: 6500,
    type: "Villa",
    availability: "buy",
    description:
      "An exquisite beachfront estate in Malibu offering direct beach access, a private tennis court, and a resort-style infinity pool.",
    amenities: [
      "Beach Access",
      "Pool",
      "Tennis Court",
      "Guest House",
      "Oceanfront",
      "Spa",
    ],
    phone: "+1-555-0201",
  },
  {
    _id: "prop5",
    title: "Modern Loft Estate",
    location: "Austin, Texas",
    price: 450000, // 4.5L equivalent for "rent" scale if we want
    image: ["/src/images/Modern Loft Estate.jpg"], // Ensure image exists or replace with generic
    beds: 2,
    baths: 2,
    sqft: 1800,
    type: "Apartment",
    availability: "rent",
    description:
      "A trendy downtown loft with exposed brick walls, towering ceilings, and industrial-chic styling.",
    amenities: ["Gym", "Concierge", "City View"],
    phone: "+1-555-0202",
  },
];

export const mockAppointments = [];

export const mockLocationTrends = {
  trends: [
    {
      location: "Downtown",
      price_per_sqft: "₹18,500/sqft",
      yearly_change_pct: "+12.5%",
      rental_yield_pct: "4.2%",
      outlook: "Highly Positive",
    },
    {
      location: "Suburbs",
      price_per_sqft: "₹8,200/sqft",
      yearly_change_pct: "+8.1%",
      rental_yield_pct: "3.5%",
      outlook: "Steady Growth",
    },
  ],
  top_appreciation: { location: "Downtown", reason: "New metro line opening" },
  best_rental_yield: {
    location: "University District",
    reason: "High student demand",
  },
  investment_tips: [
    "Focus on properties near upcoming transit hubs",
    "Consider mixed-use developments",
  ],
};

export const mockAiAnalysis = {
  overview: [
    {
      name: "The Glass Pavilion",
      price: "12500000",
      area: "8200 sqft",
      location: "Montecito",
      highlight: "Incredible design",
    },
  ],
  best_value: {
    name: "Desert Oasis",
    reason:
      "Excellent price per square foot for the architectural significance.",
  },
  recommendations: [
    "Expand search to neighboring areas for better deals",
    "Consider off-plan properties",
  ],
};
