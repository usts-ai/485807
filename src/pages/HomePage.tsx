import { motion } from 'framer-motion';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import NearbyVenues from '../components/NearbyVenues';
import EventsSection from '../components/EventsSection';
import LoyaltySection from '../components/LoyaltySection';
import AppShowcase from '../components/AppShowcase';
import StatsBar from '../components/StatsBar';
import Footer from '../components/Footer';

const CTASection = () => (
  <section className="relative py-24 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-[#0a0a12] to-cyan-900/30" />
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1920&q=80"
        alt="Événement nocturne"
        className="w-full h-full object-cover opacity-20"
      />
    </div>

    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
          Prêt à illuminer vos{' '}
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            nuits ?
          </span>
        </h2>
        <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
          Rejoignez des milliers de noctambules et découvrez les meilleures expériences
          nocturnes de votre ville dès maintenant.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-purple-500/30 hover:scale-105 transition-all duration-300">
            Créer mon compte gratuit
          </button>
          <button className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300">
            Je suis un professionnel
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const HomePage = () => {
  return (
    <div className="bg-[#0a0a12] text-white min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <NearbyVenues />
        <EventsSection />
        <LoyaltySection />
        <StatsBar />
        <AppShowcase />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
