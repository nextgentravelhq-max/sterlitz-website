export interface MenuItem {
  id: string
  name: string
  description?: string
  price: string
  tag?: 'neu' | 'empfehlung' | 'klassiker' | 'vegan' | 'vegetarisch'
}

export interface MenuCategory {
  id: string
  label: string
  icon: string
  group: 'getraenke' | 'speisen'
  items: MenuItem[]
}

export const menuGroups: Record<'getraenke' | 'speisen', string> = {
  getraenke: 'Getränke',
  speisen: 'Speisen',
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'heissgetraenke',
    label: 'Heißgetränke',
    icon: '☕',
    group: 'getraenke' as const,
    items: [
      { id: 'h1', name: 'Espresso', price: '2,20 €', tag: 'klassiker' },
      { id: 'h2', name: 'Doppio', description: 'Doppelter Espresso', price: '3,00 €' },
      { id: 'h3', name: 'Cappuccino', price: '3,20 €' },
      { id: 'h4', name: 'Latte Macchiato', price: '3,80 €' },
      { id: 'h5', name: 'Café Crème', price: '2,80 €' },
      { id: 'h6', name: 'Schwarzer Tee', price: '2,60 €' },
      { id: 'h7', name: 'Pfefferminztee', price: '2,60 €', tag: 'vegan' },
      { id: 'h8', name: 'Heiße Schokolade', price: '3,50 €' },
    ],
  },
  {
    id: 'softdrinks',
    label: 'Softdrinks',
    icon: '🥤',
    group: 'getraenke' as const,
    items: [
      { id: 's1', name: 'Coca-Cola', description: '0,2 l', price: '2,80 €' },
      { id: 's2', name: 'Coca-Cola Zero', description: '0,2 l', price: '2,80 €' },
      { id: 's3', name: 'Sprite', description: '0,2 l', price: '2,80 €' },
      { id: 's4', name: 'Fanta', description: '0,2 l', price: '2,80 €' },
      { id: 's5', name: 'Mineralwasser', description: '0,25 l', price: '2,50 €', tag: 'vegan' },
      { id: 's6', name: 'Apfelschorle', description: '0,3 l', price: '2,80 €', tag: 'vegan' },
      { id: 's7', name: 'Mate', description: '0,33 l', price: '3,20 €' },
      { id: 's8', name: 'Fritz-Cola', description: '0,33 l', price: '3,20 €' },
    ],
  },
  {
    id: 'saefte',
    label: 'Säfte & Nektare',
    icon: '🍊',
    group: 'getraenke' as const,
    items: [
      { id: 'saf1', name: 'Orangensaft', description: 'frisch gepresst, 0,2 l', price: '3,80 €', tag: 'vegan' },
      { id: 'saf2', name: 'Apfelsaft', description: '0,2 l', price: '2,80 €', tag: 'vegan' },
      { id: 'saf3', name: 'Multivitamin', description: '0,2 l', price: '2,80 €', tag: 'vegan' },
      { id: 'saf4', name: 'Tomatensaft', description: '0,2 l', price: '2,80 €', tag: 'vegan' },
      { id: 'saf5', name: 'Traubensaft', description: '0,2 l', price: '2,80 €', tag: 'vegan' },
    ],
  },
  {
    id: 'bier-fass',
    label: 'Bier vom Fass',
    icon: '🍺',
    group: 'getraenke' as const,
    items: [
      { id: 'bf1', name: 'Pils', description: '0,3 l', price: '3,50 €', tag: 'klassiker' },
      { id: 'bf2', name: 'Pils', description: '0,5 l', price: '4,50 €', tag: 'klassiker' },
      { id: 'bf3', name: 'Weizen', description: '0,5 l', price: '4,80 €' },
      { id: 'bf4', name: 'Alkoholfrei vom Fass', description: '0,3 l', price: '3,50 €' },
    ],
  },
  {
    id: 'flaschenbier',
    label: 'Flaschenbier',
    icon: '🍻',
    group: 'getraenke' as const,
    items: [
      { id: 'fb1', name: 'Becks', description: '0,33 l', price: '3,50 €' },
      { id: 'fb2', name: 'Heineken', description: '0,33 l', price: '3,50 €' },
      { id: 'fb3', name: 'Erdinger Weizen', description: '0,5 l', price: '4,50 €' },
      { id: 'fb4', name: 'Corona', description: '0,33 l', price: '4,00 €' },
      { id: 'fb5', name: 'Alkoholfrei', description: '0,33 l', price: '3,50 €' },
    ],
  },
  {
    id: 'wein',
    label: 'Wein',
    icon: '🍷',
    group: 'getraenke' as const,
    items: [
      { id: 'w1', name: 'Hauswein Rot', description: '0,2 l', price: '4,50 €', tag: 'empfehlung' },
      { id: 'w2', name: 'Hauswein Weiß', description: '0,2 l', price: '4,50 €', tag: 'empfehlung' },
      { id: 'w3', name: 'Rosé', description: '0,2 l', price: '4,80 €' },
      { id: 'w4', name: 'Prosecco', description: '0,1 l', price: '4,00 €' },
      { id: 'w5', name: 'Flasche Rotwein', description: '0,75 l – Auswahl auf Anfrage', price: 'ab 22,00 €' },
    ],
  },
  {
    id: 'aperitife',
    label: 'Aperitife',
    icon: '🥂',
    group: 'getraenke' as const,
    items: [
      { id: 'ap1', name: 'Aperol Spritz', description: 'Aperol, Prosecco, Soda', price: '7,50 €', tag: 'empfehlung' },
      { id: 'ap2', name: 'Campari Soda', price: '6,50 €' },
      { id: 'ap3', name: 'Hugo', description: 'Holunderblüte, Prosecco, Minze', price: '7,50 €' },
      { id: 'ap4', name: 'Martini Bianco', description: 'on the rocks', price: '5,50 €' },
      { id: 'ap5', name: 'Lillet Blanc', description: 'mit Tonic', price: '7,00 €' },
    ],
  },
  {
    id: 'longdrinks',
    label: 'Longdrinks',
    icon: '🍹',
    group: 'getraenke' as const,
    items: [
      { id: 'ld1', name: 'Gin Tonic', description: 'Tanqueray, Fever-Tree Tonic', price: '9,00 €', tag: 'empfehlung' },
      { id: 'ld2', name: 'Vodka Lemon', description: 'Absolut Vodka, Zitronensaft, Soda', price: '8,00 €' },
      { id: 'ld3', name: 'Cuba Libre', description: 'Havana Club, Cola, Limette', price: '8,00 €' },
      { id: 'ld4', name: 'Rum Cola', description: 'Bacardi, Cola', price: '7,50 €' },
      { id: 'ld5', name: 'Whiskey Sour', description: 'Bourbon, Zitronensaft, Sirup', price: '9,00 €', tag: 'neu' },
      { id: 'ld6', name: 'Tequila Sunrise', description: 'Tequila, Orangensaft, Grenadine', price: '8,50 €' },
      { id: 'ld7', name: 'Moscow Mule', description: 'Vodka, Ginger Beer, Limette', price: '9,00 €' },
    ],
  },
  {
    id: 'spirituosen',
    label: 'Spirituosen',
    icon: '🥃',
    group: 'getraenke' as const,
    items: [
      { id: 'sp1', name: 'Wodka', description: '4 cl', price: '4,00 €' },
      { id: 'sp2', name: 'Gin', description: '4 cl', price: '4,50 €' },
      { id: 'sp3', name: 'Rum', description: '4 cl', price: '4,00 €' },
      { id: 'sp4', name: 'Tequila Silver', description: '4 cl', price: '4,50 €' },
      { id: 'sp5', name: 'Tequila Gold', description: '4 cl', price: '4,50 €' },
      { id: 'sp6', name: 'Sambuca', description: '4 cl', price: '4,00 €' },
    ],
  },
  {
    id: 'whiskey',
    label: 'Whiskey',
    icon: '🥃',
    group: 'getraenke' as const,
    items: [
      { id: 'wh1', name: "Jack Daniel's", description: '4 cl', price: '5,50 €', tag: 'klassiker' },
      { id: 'wh2', name: 'Johnnie Walker Red', description: '4 cl', price: '5,50 €' },
      { id: 'wh3', name: 'Johnnie Walker Black', description: '4 cl', price: '7,00 €', tag: 'empfehlung' },
      { id: 'wh4', name: 'Glenfiddich 12', description: '4 cl', price: '8,00 €' },
      { id: 'wh5', name: 'Jameson', description: '4 cl', price: '5,50 €' },
      { id: 'wh6', name: 'Bulleit Bourbon', description: '4 cl', price: '6,50 €' },
    ],
  },
  {
    id: 'likoere',
    label: 'Liköre',
    icon: '🍶',
    group: 'getraenke' as const,
    items: [
      { id: 'li1', name: 'Baileys', description: '4 cl', price: '4,50 €' },
      { id: 'li2', name: 'Amaretto', description: '4 cl', price: '4,00 €' },
      { id: 'li3', name: 'Jägermeister', description: '4 cl', price: '4,00 €' },
      { id: 'li4', name: 'Limoncello', description: '4 cl', price: '4,00 €' },
      { id: 'li5', name: 'Malibu', description: '4 cl', price: '4,00 €' },
    ],
  },
  {
    id: 'pasta',
    label: 'Pasta',
    icon: '🍝',
    group: 'speisen' as const,
    items: [
      {
        id: 'pa1',
        name: 'Spaghetti Bolognese',
        description: 'Hausgemachte Hackfleischsauce, Parmesan',
        price: '13,50 €',
        tag: 'klassiker',
      },
      {
        id: 'pa2',
        name: 'Spaghetti Carbonara',
        description: 'Speck, Ei, Parmesan',
        price: '13,50 €',
      },
      {
        id: 'pa3',
        name: 'Spaghetti Arrabbiata',
        description: 'Tomatensauce, Knoblauch, Chili',
        price: '12,00 €',
        tag: 'vegetarisch',
      },
      {
        id: 'pa4',
        name: 'Penne al Forno',
        description: 'Überbacken mit Mozzarella',
        price: '13,00 €',
      },
      {
        id: 'pa5',
        name: 'Tortellini in Sahnesauce',
        description: 'Gefüllte Nudeln, Kräutersahne, Pilze',
        price: '13,50 €',
        tag: 'vegetarisch',
      },
    ],
  },
  {
    id: 'flammkuchen',
    label: 'Flammkuchen',
    icon: '🫓',
    group: 'speisen' as const,
    items: [
      {
        id: 'fl1',
        name: 'Classic',
        description: 'Crème fraîche, Speck, Zwiebeln',
        price: '12,00 €',
        tag: 'klassiker',
      },
      {
        id: 'fl2',
        name: 'Lachs',
        description: 'Crème fraîche, Räucherlachs, Dill, Kapern',
        price: '14,00 €',
        tag: 'empfehlung',
      },
      {
        id: 'fl3',
        name: 'Vegetarisch',
        description: 'Pesto, Zucchini, Paprika, Kirschtomaten, Mozzarella',
        price: '12,50 €',
        tag: 'vegetarisch',
      },
      {
        id: 'fl4',
        name: 'Salami',
        description: 'Tomaten, Salami, Mozzarella, Oliven',
        price: '13,00 €',
      },
    ],
  },
  {
    id: 'snacks',
    label: 'Snacks & warme Speisen',
    icon: '🍟',
    group: 'speisen' as const,
    items: [
      {
        id: 'sn1',
        name: 'Nachos mit Dip',
        description: 'Salsa, Guacamole, Sour Cream',
        price: '7,50 €',
        tag: 'vegetarisch',
      },
      {
        id: 'sn2',
        name: 'Knoblauchbaguette',
        description: 'Mit Kräuterbutter überbacken',
        price: '5,50 €',
        tag: 'vegetarisch',
      },
      {
        id: 'sn3',
        name: 'Tapas del Sterlitz',
        description: 'Wechselnde Auswahl – heute auf Anfrage',
        price: '9,50 €',
        tag: 'empfehlung',
      },
      {
        id: 'sn4',
        name: 'Pommes Frites',
        description: 'Mit Ketchup und Mayo',
        price: '5,00 €',
        tag: 'vegan',
      },
      {
        id: 'sn5',
        name: 'Käseplatte',
        description: 'Drei Sorten, Weintrauben, Brot',
        price: '12,00 €',
        tag: 'vegetarisch',
      },
    ],
  },
]
