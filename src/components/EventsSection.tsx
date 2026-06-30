import { motion } from 'framer-motion';
import { events } from '../data/mockData';

const EventsSection = () => {
  return (
    <section id="evenements" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a12]" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-pink-400 uppercase tracking-widest">Événements & Social</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6">
            Les soirées{' '}
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              à ne pas manquer
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Découvrez, partagez et rejoignez les événements les plus populaires de votre ville.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {events.map((event, i) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className={`group relative rounded-2xl overflow-hidden border border-white/10 hover:border-pink-500/30 transition-all duration-500 ${
                i === 0 ? 'md:col-span-1 md:row-span-1' : ''
              }`}
            >
              <div className="relative h-56 md:h-64 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-[#0a0a12]/40 to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 text-xs font-medium bg-white/10 backdrop-blur-md text-white rounded-full border border-white/20">
                    {event.date}
                  </span>
                  <span className="px-3 py-1 text-xs font-medium bg-purple-600/80 backdrop-blur-md text-white rounded-full">
                    {event.price}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs text-cyan-400 mb-1">{event.venue} · {event.time}</p>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                  {event.title}
                </h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((n) => (
                        <div
                          key={n}
                          className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-[#0a0a12]"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">+{event.attendees} participants</span>
                  </div>
                  <button className="px-4 py-2 text-xs font-semibold bg-white text-[#0a0a12] rounded-full hover:bg-pink-400 hover:text-white transition-colors">
                    Participer
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {['Avis vérifiés', 'Partage social', 'Promos exclusives', 'Notifications push'].map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 text-sm text-gray-400 bg-white/5 rounded-full border border-white/10 hover:border-purple-500/30 hover:text-white transition-all cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;
