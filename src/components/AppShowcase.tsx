import { motion } from 'framer-motion';

const AppShowcase = () => {
  return (
    <section id="application" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a12]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-purple-400 uppercase tracking-widest">Application & Espace Pro</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6">
            Une expérience{' '}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              sur tous les écrans
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
            <div className="relative w-[280px] sm:w-[300px]">
              <div className="rounded-[2.5rem] border-4 border-gray-800 bg-[#12121a] overflow-hidden shadow-2xl shadow-purple-900/30">
                <div className="h-6 bg-[#0a0a12] flex items-center justify-center">
                  <div className="w-20 h-4 bg-gray-800 rounded-full" />
                </div>
                <div className="relative h-[520px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80"
                    alt="Application mobile Nocturne"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a12] via-transparent to-[#0a0a12]/30" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20">
                      <p className="text-xs text-cyan-400 mb-1">À proximité</p>
                      <p className="text-white font-bold text-sm">Le Comptoir Électrique</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-amber-400">★ 4.8</span>
                        <span className="text-xs text-gray-400">· 0,3 km</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 sm:-right-8 top-20 px-4 py-3 rounded-xl bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-medium shadow-lg"
              >
                +50 pts gagnés !
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">Application mobile</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Recherchez des établissements, consultez les événements, gérez vos abonnements
              et cumulez des points de fidélité — le tout depuis votre smartphone.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {['Géolocalisation', 'Réservations', 'Paiement Stripe', 'Notifications'].map((item) => (
                <div key={item} className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-purple-400" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#0a0a12] font-semibold rounded-xl hover:bg-gray-100 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                App Store
              </button>
              <button className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.26 1.26 0 01-.395-.907V2.721a1.26 1.26 0 01.394-.907zM14.5 12.707l2.302 2.302-10.937 6.333 8.635-8.637zm3.202-3.202l2.807 1.626a1.26 1.26 0 010 2.185l-2.808 1.626L15.206 12l2.496-2.495zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                </svg>
                Google Play
              </button>
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-purple-900/30 to-cyan-900/20 border border-purple-500/20">
              <h4 className="text-lg font-bold text-white mb-2">Espace Professionnel</h4>
              <p className="text-sm text-gray-400 mb-4">
                Dashboard dédié aux établissements : statistiques, gestion des événements,
                modération des avis et administration des programmes de fidélité.
              </p>
              <button className="text-sm text-purple-400 hover:text-purple-300 font-medium flex items-center gap-1 group">
                Découvrir l&apos;espace pro
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
