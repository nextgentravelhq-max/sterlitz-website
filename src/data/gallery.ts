export type GalleryCategory =
  | 'alle'
  | 'bar'
  | 'lounge'
  | 'billard'
  | 'dart'
  | 'essen'
  | 'drinks'
  | 'aussen'
  | 'historie'
  | 'team'

export interface GalleryItem {
  id: string
  category: Exclude<GalleryCategory, 'alle'>
  alt: string
  placeholder: string
  aspectRatio?: 'square' | 'landscape' | 'portrait'
}

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'bar', label: 'Bar' },
  { id: 'lounge', label: 'Lounge' },
  { id: 'billard', label: 'Billard' },
  { id: 'dart', label: 'Dart' },
  { id: 'essen', label: 'Speisen' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'aussen', label: 'Außenbereich' },
  { id: 'team', label: 'Cem & Can' },
  { id: 'historie', label: 'Geschichte' },
]

export const galleryItems: GalleryItem[] = [
  // Bar
  { id: 'g1', category: 'bar', alt: 'Die Sterlitz Bar bei Nacht', placeholder: 'Foto: Bar – Abendatmosphäre', aspectRatio: 'landscape' },
  { id: 'g2', category: 'bar', alt: 'Blick auf die schwarze Theke', placeholder: 'Foto: Bar – Theke Detailaufnahme', aspectRatio: 'square' },
  { id: 'g3', category: 'bar', alt: 'Bartresen mit Beleuchtung', placeholder: 'Foto: Bar – Lichtambiente', aspectRatio: 'portrait' },

  // Lounge
  { id: 'g4', category: 'lounge', alt: 'Lounge-Bereich mit weißen Sitzgruppen', placeholder: 'Foto: Lounge – Sitzbereich vorne', aspectRatio: 'landscape' },
  { id: 'g5', category: 'lounge', alt: 'Warme Beleuchtung im Nichtraucherbereich', placeholder: 'Foto: Lounge – Lichtambiente', aspectRatio: 'square' },
  { id: 'g6', category: 'lounge', alt: 'Tische und Stühle im vorderen Bereich', placeholder: 'Foto: Lounge – Gesamtansicht', aspectRatio: 'landscape' },

  // Billard
  { id: 'g7', category: 'billard', alt: 'Billardtisch im hinteren Raucherbereich', placeholder: 'Foto: Billardtisch – Sterlitz', aspectRatio: 'landscape' },
  { id: 'g8', category: 'billard', alt: 'Billard-Abend unter Freunden', placeholder: 'Foto: Billard – Spielabend', aspectRatio: 'square' },

  // Dart
  { id: 'g9', category: 'dart', alt: 'Steel-Dart-Scheibe', placeholder: 'Foto: Steel-Dart', aspectRatio: 'portrait' },
  { id: 'g10', category: 'dart', alt: 'Darts-Abend im Sterlitz', placeholder: 'Foto: Dart-Atmosphäre', aspectRatio: 'landscape' },

  // Speisen
  { id: 'g11', category: 'essen', alt: 'Flammkuchen classic', placeholder: 'Foto: Flammkuchen', aspectRatio: 'square' },
  { id: 'g12', category: 'essen', alt: 'Spaghetti Bolognese', placeholder: 'Foto: Pasta', aspectRatio: 'square' },
  { id: 'g13', category: 'essen', alt: 'Tapas und Snacks', placeholder: 'Foto: Snacks & Tapas', aspectRatio: 'landscape' },

  // Drinks
  { id: 'g14', category: 'drinks', alt: 'Gin Tonic mit Garnitur', placeholder: 'Foto: Gin Tonic', aspectRatio: 'portrait' },
  { id: 'g15', category: 'drinks', alt: 'Aperol Spritz', placeholder: 'Foto: Aperol Spritz', aspectRatio: 'portrait' },
  { id: 'g16', category: 'drinks', alt: 'Whiskey on the rocks', placeholder: 'Foto: Whiskey', aspectRatio: 'square' },

  // Außenbereich
  { id: 'g17', category: 'aussen', alt: 'Außenbereich im Sommer', placeholder: 'Foto: Außenbereich Sommer', aspectRatio: 'landscape' },
  { id: 'g18', category: 'aussen', alt: 'Terrasse bei Sonnenschein', placeholder: 'Foto: Terrasse', aspectRatio: 'landscape' },

  // Cem & Can
  { id: 'g19', category: 'team', alt: 'Cem hinter der Theke', placeholder: 'Foto: Cem – Porträt oder Action-Shot', aspectRatio: 'portrait' },
  { id: 'g20', category: 'team', alt: 'Can im Gespräch mit Gästen', placeholder: 'Foto: Can – Porträt oder Action-Shot', aspectRatio: 'portrait' },
  { id: 'g21', category: 'team', alt: 'Cem und Can gemeinsam', placeholder: 'Foto: Cem & Can – gemeinsames Bild', aspectRatio: 'landscape' },

  // Geschichte
  { id: 'g22', category: 'historie', alt: 'Historisches Bild – Sterlitz früher', placeholder: 'Historisches Foto – Sterlitz aus den Anfangsjahren', aspectRatio: 'landscape' },
  { id: 'g23', category: 'historie', alt: 'Die frühen Jahre', placeholder: 'Historisches Foto – innen oder außen', aspectRatio: 'square' },
]
