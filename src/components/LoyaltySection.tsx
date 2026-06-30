import { motion } from 'framer-motion';
import { loyaltyTiers } from '../data/mockData';

const LoyaltySection = () => {
  return (
    <section id="fidelite" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#120a1e] to-[#0a0a12]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-medium text-amber-400 uppercase tracking-widest">Fidélité & Paiement</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-6">
              Chaque sortie vous{' '}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                récompense
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Cumulez des points à chaque visite, paiement ou partage. Échangez-les contre des
              réductions, des entrées VIP et des expériences exclusives dans vos lieux préférés.
            </p>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-400">Vos points actuels</span>
                <span className="text-xs text-emerald-400 font-medium">+120 cette semaine</span>
              </div>
              <div className="text-4xl font-bold text-white mb-3">2 847 <span className="text-lg text-amber-400">pts</span></div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '72%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">1 153 points avant le statut VIP</p>
            </div>
          </motion.div>

          <div className="space-y-4">
            {loyaltyTiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ x: 8 }}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-default ${
                  i === 2
                    ? 'bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/30'
                    : 'bg-white/[0.03] border-white/10 hover:border-purple-500/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">{tier.name}</h3>
                  <span className="text-xs text-gray-500">{tier.points} pts</span>
                </div>
                <ul className="space-y-2">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-sm text-gray-400">
                      <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {perk}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoyaltySection;
