import { motion } from 'framer-motion';
import { venues } from '../data/mockData';

const NearbyVenues = () => {
  return (
    <section id="etablissements" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#0f0a1a] to-[#0a0a12]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-cyan-400 uppercase tracking-widest">Géolocalisation</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
              Près de{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                vous
              </span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-md">
              Les établissements les mieux notés à proximité, mis à jour en temps réel.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10"
          >
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-gray-300">Position : Paris 11e</span>
            <button className="text-xs text-purple-400 hover:text-purple-300 ml-2">Modifier</button>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue, i) => (
            <motion.article
              key={venue.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 text-xs font-medium bg-purple-600/80 backdrop-blur-sm text-white rounded-full">
                  {venue.tag}
                </span>
                <span
                  className={`absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full backdrop-blur-sm ${
                    venue.open
                      ? 'bg-emerald-500/80 text-white'
                      : 'bg-gray-600/80 text-gray-200'
                  }`}
                >
                  {venue.open ? 'Ouvert' : 'Fermé'}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">
                    {venue.name}
                  </h3>
                  <span className="text-xs text-cyan-400 whitespace-nowrap">{venue.distance}</span>
                </div>
                <p className="text-sm text-gray-500 mb-3">{venue.type}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm text-white font-medium">{venue.rating}</span>
                    <span className="text-xs text-gray-500">({venue.reviews})</span>
                  </div>
                  <button className="text-xs text-purple-400 hover:text-purple-300 font-medium group-hover:underline">
                    Voir →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NearbyVenues;
