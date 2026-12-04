import {
  BicepsFlexed, BookOpen, CaseSensitive, GraduationCap, Hash, House, Shapes, CakeSlice, Dog, Handshake, Heart, HeartHandshake, Music, Palette,
  Rabbit, Rocket, Shirt, Soup, Sparkles, Star, Sun, Toothbrush, ToyBrick, TrainFront, Trees, Turtle,
} from 'lucide-react'
import {
  Bandage, Bath, BedDouble, CalendarClock, CirclePause, Footprints, Gamepad2, GlassWater, HandHelping,
  MessageCircle, PencilRuler, School, Sofa, Stethoscope, Toilet, Utensils, VolumeX, Wind,
} from 'lucide-react'
import { Grenouille, Lion, Pieuvre, Renard } from './Animaux'

const icones = {
  tortue: Turtle, renard: Renard, pieuvre: Pieuvre, lapin: Rabbit, lion: Lion, grenouille: Grenouille,
  animaux: Dog, dessin: Palette, musique: Music, espace: Rocket,
  trains: TrainFront, nature: Trees, cuisine: CakeSlice, lecture: BookOpen,
  lever: Sun, dents: Toothbrush, habiller: Shirt, manger: Soup, ranger: ToyBrick,
  emotions: Heart, routine: Star, quiz: Palette, amis: Handshake,
  apprendre: GraduationCap, compter: Hash, lettres: CaseSensitive, formes: Shapes, quotidien: House,
  soif: GlassWater, faim: Utensils, toilettes: Toilet, bruit: VolumeX, pause: CirclePause, aide: HandHelping, mal: Bandage,
  ecole: School, repas: Utensils, jeu: Gamepad2, devoirs: PencilRuler, bain: Bath, dodo: BedDouble,
  medecin: Stethoscope, sortie: Footprints, repos: Sofa,
  dire: MessageCircle, planning: CalendarClock, calme: Wind,
  bravo: Sparkles, fier: Heart, courage: BicepsFlexed, calin: HeartHandshake,
}

export default function Icone({ nom, size = '1em', className = '' }) {
  const Dessin = icones[nom]
  if (!Dessin) return null
  return <Dessin size={size} className={`inline-block shrink-0 ${className}`} aria-hidden="true" />
}
