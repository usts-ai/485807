export const navLinks = [
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Établissements', href: '#etablissements' },
  { label: 'Événements', href: '#evenements' },
  { label: 'Fidélité', href: '#fidelite' },
  { label: 'Application', href: '#application' },
];

export const features = [
  {
    id: 'geo',
    title: 'Géolocalisation intelligente',
    description:
      'Trouvez les bars, clubs et événements les plus proches de vous en temps réel grâce à notre carte interactive.',
    icon: 'map',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'social',
    title: 'Réseau social nocturne',
    description:
      'Partagez vos soirées, consultez les avis authentiques et découvrez les promotions exclusives de vos lieux favoris.',
    icon: 'users',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'pay',
    title: 'Paiement & abonnements',
    description:
      'Réservez, payez en ligne et gérez vos abonnements premium en toute sécurité via notre intégration Stripe.',
    icon: 'card',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'loyalty',
    title: 'Programme de fidélité',
    description:
      'Cumulez des points à chaque sortie, débloquez des récompenses et profitez d\'avantages VIP dans vos établissements.',
    icon: 'star',
    color: 'from-emerald-400 to-teal-500',
  },
];

export const venues = [
  {
    id: 1,
    name: 'Le Comptoir Électrique',
    type: 'Bar & Club',
    distance: '0,3 km',
    rating: 4.8,
    reviews: 324,
    image: 'https://images.unsplash.com/photo-1566737237661-acffdf702fcd?w=600&q=80',
    tag: 'Tendance',
    open: true,
  },
  {
    id: 2,
    name: 'Rooftop Horizon',
    type: 'Lounge & Terrasse',
    distance: '0,8 km',
    rating: 4.6,
    reviews: 198,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&q=80',
    tag: 'Vue panoramique',
    open: true,
  },
  {
    id: 3,
    name: 'Basement Sessions',
    type: 'Club électro',
    distance: '1,2 km',
    rating: 4.9,
    reviews: 512,
    image: 'https://images.unsplash.com/photo-1571266028243-e68f857f258a?w=600&q=80',
    tag: 'DJ Live',
    open: false,
  },
  {
    id: 4,
    name: 'Jazz & Soul Bar',
    type: 'Bar musical',
    distance: '1,5 km',
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0ba35e28b?w=600&q=80',
    tag: 'Live Music',
    open: true,
  },
];

export const events = [
  {
    id: 1,
    title: 'Nuit Électro — DJ Set Marathon',
    venue: 'Basement Sessions',
    date: 'Sam. 5 Juil.',
    time: '23h00',
    attendees: 847,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80',
    price: '15 €',
  },
  {
    id: 2,
    title: 'Soirée Rooftop Sunset',
    venue: 'Rooftop Horizon',
    date: 'Ven. 4 Juil.',
    time: '19h30',
    attendees: 312,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80',
    price: 'Gratuit',
  },
  {
    id: 3,
    title: 'Open Mic & Cocktails',
    venue: 'Jazz & Soul Bar',
    date: 'Jeu. 3 Juil.',
    time: '20h00',
    attendees: 124,
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80',
    price: '8 €',
  },
];

export const loyaltyTiers = [
  { name: 'Explorateur', points: '0 - 500', perks: ['Offres découverte', 'Accès anticipé aux événements'] },
  { name: 'Noctambule', points: '500 - 2000', perks: ['Réductions 10%', 'Entrée prioritaire', 'Cocktail offert'] },
  { name: 'VIP', points: '2000+', perks: ['Réductions 25%', 'Table réservée', 'Accès backstage', 'Concierge dédié'] },
];

export const stats = [
  { value: '2 400+', label: 'Établissements partenaires' },
  { value: '180K', label: 'Utilisateurs actifs' },
  { value: '12M', label: 'Points fidélité échangés' },
  { value: '4,9/5', label: 'Note moyenne des avis' },
];

export const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com' },
  { name: 'TikTok', href: 'https://tiktok.com' },
  { name: 'Twitter', href: 'https://twitter.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com' },
];
