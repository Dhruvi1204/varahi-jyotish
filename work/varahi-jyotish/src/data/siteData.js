import {
  BadgeCheck,
  BookOpenText,
  Flame,
  Gem,
  HeartHandshake,
  Home,
  Landmark,
  Leaf,
  MessageCircle,
  MoonStar,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
} from 'lucide-react';

import havanImg from '../assets/services/havan.jpg';
import satyanarayanImg from '../assets/services/SatyanarayanKatha.jpg';
import laghuRudriImg from '../assets/services/LaghuRudriPuja.jpg';
import abhishekamImg from '../assets/services/Abhishekam.jpg';
import vastuHavanImg from '../assets/services/VastuHavan.jpg';
import spiritualProductsImg from '../assets/services/Spiritualproducts.jpg';

export const phone = '+91 75671 54799';
export const tel = '+917567154799';
export const whatsappUrl = 'https://wa.me/917567154799';

export const services = [
  { icon: BookOpenText, en: 'Satyanarayan Katha', gu: 'સત્યનારાયણ કથા', descEn: 'Devotional katha with complete vidhi for family harmony and blessings.', descGu: 'પરિવારની સુખ-શાંતિ માટે સંપૂર્ણ વિધિ સાથે ભક્તિપૂર્ણ કથા.' },
  { icon: Flame, en: 'Navchandi Yagna', gu: 'નવચંડી યજ્ઞ', descEn: 'Powerful Vedic yagna performed with discipline and sacred mantras.', descGu: 'શાસ્ત્રીય મંત્રોચ્ચાર અને નિયમ સાથે શક્તિશાળી વૈદિક યજ્ઞ.' },
  { icon: ScrollText, en: 'Laghurudra', gu: 'લઘુરુદ્ર', descEn: 'Traditional Rudra worship for peace, protection and spiritual upliftment.', descGu: 'શાંતિ, રક્ષા અને આધ્યાત્મિક ઉન્નતિ માટે પરંપરાગત રુદ્ર ઉપાસના.' },
  { icon: MoonStar, en: 'Astrology Consultation', gu: 'જ્યોતિષ પરામર્શ', descEn: 'Personal guidance based on birth chart, grah positions and remedies.', descGu: 'જન્મકુંડળી, ગ્રહસ્થિતિ અને ઉપાયોના આધારે વ્યક્તિગત માર્ગદર્શન.' },
  { icon: Home, en: 'Vastu Consultation', gu: 'વાસ્તુ માર્ગદર્શન', descEn: 'Practical Vastu advice for homes, shops and workspaces.', descGu: 'ઘર, દુકાન અને કાર્યસ્થળ માટે ઉપયોગી વાસ્તુ માર્ગદર્શન.' },
  { icon: ShieldCheck, en: 'Grah Shanti Pooja', gu: 'ગ્રહ શાંતિ પૂજા', descEn: 'Rituals and remedies to reduce planetary obstacles and invite peace.', descGu: 'ગ્રહબાધા ઘટાડવા અને શાંતિ માટે ઉપચારાત્મક પૂજા.' },
  { icon: HeartHandshake, en: 'Marriage Rituals', gu: 'લગ્નવિધિ', descEn: 'Sacred wedding ceremonies performed with cultural authenticity.', descGu: 'પરંપરા અને સંસ્કૃતિના સન્માન સાથે પવિત્ર લગ્નવિધિ.' },
  { icon: Landmark, en: 'Griha Pravesh', gu: 'ગૃહ પ્રવેશ', descEn: 'Auspicious housewarming vidhi for a blessed beginning.', descGu: 'નવા ગૃહમાં શુભ શરૂઆત માટે મંગલમય વિધિ.' },
  { icon: Star, en: 'Naming Ceremony', gu: 'નામકરણ સંસ્કાર', descEn: 'Meaningful naamkaran sanskar with family prayers and blessings.', descGu: 'પરિવારની પ્રાર્થના અને આશીર્વાદ સાથે અર્થપૂર્ણ નામકરણ સંસ્કાર.' },
  { icon: Leaf, en: 'Pitru Karya', gu: 'પિતૃ કાર્ય', descEn: 'Respectful ancestral rituals performed as per tradition.', descGu: 'પરંપરા અનુસાર સન્માનપૂર્ણ પિતૃ કાર્ય.' },
  { icon: Sun, en: 'Havan', gu: 'હવન', descEn: 'Sacred fire rituals for cleansing, prosperity and devotion.', descGu: 'શુદ્ધિ, સમૃદ્ધિ અને ભક્તિ માટે પવિત્ર અગ્નિ વિધિ.' },
  { icon: Sparkles, en: 'Other Religious Ceremonies', gu: 'તમામ પ્રકારની ધાર્મિક વિધિઓ', descEn: 'Custom ceremonies for festivals, family occasions and spiritual needs.', descGu: 'તહેવારો, પરિવારિક પ્રસંગો અને ધાર્મિક જરૂરિયાતો માટે વિધિઓ.' },
];

export const products = [
  { icon: Leaf, en: 'Rudraksha Mala', gu: 'રુદ્રાક્ષની માળા', descEn: 'Sacred malas for japa, protection and devotion.', descGu: 'જપ, રક્ષા અને ભક્તિ માટે પવિત્ર માળા.' },
  { icon: Sparkles, en: 'Akik Mala', gu: 'અકીકની માળા', descEn: 'Traditional malas selected for spiritual remedies.', descGu: 'આધ્યાત્મિક ઉપાય માટે પરંપરાગત માળા.' },
  { icon: ScrollText, en: 'Sacred Yantras', gu: 'વિવિધ યંત્ર', descEn: 'Yantras for worship, focus and auspicious energy.', descGu: 'ઉપાસના, એકાગ્રતા અને શુભ ઉર્જા માટે યંત્ર.' },
  { icon: Gem, en: 'Natural Gemstones', gu: 'કુદરતી રત્નો', descEn: 'Gemstones recommended after careful guidance.', descGu: 'વિચારપૂર્વકના માર્ગદર્શન પછી સૂચિત રત્નો.' },
  { icon: Flame, en: 'Spiritual Accessories', gu: 'ધાર્મિક સામગ્રી', descEn: 'Selected pooja and sadhana essentials.', descGu: 'પૂજા અને સાધના માટે પસંદગીની સામગ્રી.' },
];

export const whyChoose = [
  { icon: BadgeCheck, en: 'Authentic Vedic rituals', gu: 'પ્રમાણિક વૈદિક વિધિઓ' },
  { icon: Star, en: 'Experienced guidance', gu: 'અનુભવી માર્ગદર્શન' },
  { icon: MessageCircle, en: 'Personalized consultations', gu: 'વ્યક્તિગત પરામર્શ' },
  { icon: ScrollText, en: 'Traditional practices', gu: 'પરંપરાગત પદ્ધતિઓ' },
  { icon: ShieldCheck, en: 'Honest and respectful service', gu: 'પ્રમાણિક અને સન્માનપૂર્ણ સેવા' },
  { icon: Users, en: 'Family-oriented approach', gu: 'પરિવારકેન્દ્રિત અભિગમ' },
];

export const gallery = [
  {
    titleEn: 'Havan ceremony',
    titleGu: 'હવન વિધિ',
    image: havanImg,
  },
  {
    titleEn: 'Satyanarayan Katha',
    titleGu: 'સત્યનારાયણ કથા',
    image: satyanarayanImg,
  },
  {
    titleEn: 'Laghu Rudri Puja',
    titleGu: 'લઘુ રુદ્ર પૂજા',
    image: laghuRudriImg,
  },
  {
    titleEn: 'Abhishekam',
    titleGu: 'અભિષેક',
    image: abhishekamImg,
  },
  {
    titleEn: 'Vastu Havan',
    titleGu: 'વાસ્તુ હવન',
    image: vastuHavanImg,
  },
  {
    titleEn: 'Spiritual products',
    titleGu: 'ધાર્મિક સામગ્રી',
    image: spiritualProductsImg,
  },
];

export const testimonials = [
  { name: 'Patel Family', city: 'Ahmedabad', en: 'The pooja was performed with great devotion and every step was explained respectfully.', gu: 'પૂજા ખૂબ શ્રદ્ધા સાથે કરવામાં આવી અને દરેક વિધિ સમજાવીને કરાવવામાં આવી.' },
  { name: 'Mehta Family', city: 'Vadodara', en: 'Astrology guidance was practical, calm and honest. We felt truly heard.', gu: 'જ્યોતિષ માર્ગદર્શન વ્યવહારુ, શાંત અને પ્રમાણિક હતું. અમને ખૂબ વિશ્વાસ મળ્યો.' },
  { name: 'Joshi Family', city: 'Surat', en: 'Our Griha Pravesh ceremony was organized beautifully with traditional vidhi.', gu: 'અમારી ગૃહ પ્રવેશ વિધિ પરંપરાગત રીતે સુંદર રીતે કરવામાં આવી.' },
];

export const faqs = [
  { qEn: 'How do I book a pooja?', qGu: 'પૂજા કેવી રીતે બુક કરવી?', aEn: 'Call or send a WhatsApp message with the ceremony type, date, place and family details.', aGu: 'વિધિનો પ્રકાર, તારીખ, સ્થળ અને પરિવારની વિગતો સાથે કૉલ અથવા વોટ્સએપ કરો.' },
  { qEn: 'Do you travel for ceremonies?', qGu: 'શું તમે વિધિઓ માટે ઘરે આવો છો?', aEn: 'Yes, travel can be discussed based on the ceremony location and schedule.', aGu: 'હા, સ્થળ અને સમય મુજબ વિધિ માટે આવવાની વ્યવસ્થા અંગે ચર્ચા કરી શકાય છે.' },
  { qEn: 'Can I consult online?', qGu: 'શું ઑનલાઇન પરામર્શ મળી શકે?', aEn: 'Online astrology consultation is available by phone or WhatsApp when suitable.', aGu: 'જરૂર મુજબ ફોન અથવા વોટ્સએપ દ્વારા ઑનલાઇન જ્યોતિષ પરામર્શ ઉપલબ્ધ છે.' },
  { qEn: 'Which poojas are suitable for Grah Shanti?', qGu: 'ગ્રહ શાંતિ માટે કઈ પૂજા યોગ્ય છે?', aEn: 'The right vidhi depends on the birth chart and concern. A consultation helps decide the pooja.', aGu: 'યોગ્ય વિધિ જન્મકુંડળી અને સમસ્યા પર આધારિત હોય છે. પરામર્શથી યોગ્ય પૂજા નક્કી થાય છે.' },
  { qEn: 'Do you provide Vastu guidance?', qGu: 'શું વાસ્તુ માર્ગદર્શન આપો છો?', aEn: 'Yes, Vastu guidance is available for homes, shops and workplaces.', aGu: 'હા, ઘર, દુકાન અને કાર્યસ્થળ માટે વાસ્તુ માર્ગદર્શન આપવામાં આવે છે.' }
];
