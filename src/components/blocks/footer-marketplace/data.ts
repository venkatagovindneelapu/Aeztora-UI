/** Every department by name, with how much is in it. */
export const index: [name: string, count: number][] = [
  ["Armchairs", 1240], ["Awnings", 310], ["Baking", 2980], ["Barometers", 86], ["Bed linen", 4120], ["Brushes", 940],
  ["Camp stoves", 215], ["Candles", 1830], ["Coffee", 3180], ["Cutting boards", 460], ["Desk lamps", 1120], ["Dining chairs", 2060],
  ["Drills", 780], ["Enamelware", 390], ["Filters", 270], ["Frames", 2410], ["Gas and fuel", 140], ["Glass jars", 520],
  ["Hand tools", 5230], ["Headlamps", 330], ["Hiking packs", 610], ["Kettles", 480], ["Knives", 1390], ["Lanterns", 260],
  ["Laundry", 1670], ["Mirrors", 1510], ["Mugs and cups", 3240], ["Napkins", 340], ["Oven dishes", 870], ["Paint", 4460],
  ["Pans and pots", 2190], ["Plates", 1720], ["Radios", 290], ["Rugs", 2630], ["Shelves", 1980], ["Sleeping bags", 420],
  ["Soap", 1150], ["Speakers", 960], ["Tables", 2870], ["Teapots", 240], ["Tents", 540], ["Throws", 890],
  ["Tiles", 3310], ["Towels", 1460], ["Umbrellas", 370], ["Vases", 1040], ["Wallpaper", 2270], ["Weather stations", 95],
]

export const columns = [
  {
    title: "Your order",
    links: [
      { name: "Follow a parcel", href: "#orders" },
      { name: "Send something back", href: "#orders" },
      { name: "Repair or replace", href: "#orders" },
      { name: "Invoices", href: "#account" },
    ],
  },
  {
    title: "Your account",
    links: [
      { name: "Addresses", href: "#account" },
      { name: "Shopping lists", href: "#account" },
      { name: "Payment methods", href: "#account" },
      { name: "Your cart", href: "#cart" },
    ],
  },
  {
    title: "Good to know",
    links: [
      { name: "Offers of the day", href: "#offers" },
      { name: "Delivery and prices", href: "#checkout" },
      { name: "60 days to return", href: "#orders" },
      { name: "How we pick makers", href: "#home" },
    ],
  },
]
