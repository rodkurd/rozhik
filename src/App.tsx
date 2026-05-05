/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Gift, Cake, Star, Music, Camera, Calendar, Sparkles } from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; left: string; size: number; delay: number }[]>([]);

  useEffect(() => {
    const colors = ['text-pink-300', 'text-red-300', 'text-rose-200', 'text-pink-200'];
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 1.2 + 0.5,
      delay: Math.random() * 8,
      duration: Math.random() * 4 + 6,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden font-sans bg-[#fffcfc]" dir="rtl">
      {/* Background Floating Hearts */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className={`heart-float ${heart.color} opacity-40`}
            style={{
              left: heart.left,
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`,
              fontSize: `${heart.size}rem`,
            }}
          >
            ❤
          </div>
        ))}
      </div>

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-12 flex flex-col items-center">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="inline-block mb-4"
          >
            <Heart className="w-16 h-16 text-red-500 fill-red-500" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#832c2c] mb-4">
            جەژنی لەدایکبوونت پیرۆز بێت
          </h1>
          <p className="text-2xl font-romantic text-pink-600 italic">
            بۆ ئازیزی دڵم، بۆ جوانترین دیاری ژیانم
          </p>
        </motion.div>

        {/* Interactive Gift Reveal */}
        <div className="mb-20 perspective-1000">
          {!isOpen ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              className="group relative bg-white p-12 rounded-3xl shadow-xl flex flex-col items-center cursor-pointer border-4 border-dashed border-pink-200"
            >
              <Gift className="w-24 h-24 text-pink-500 mb-4 group-hover:rotate-12 transition-transform" />
              <span className="text-xl font-medium text-pink-700">کلیک بکە بۆ سوپرایزەکە</span>
              <div className="absolute -top-4 -right-4">
                <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
              </div>
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotateX: -90 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border-2 border-red-100 max-w-2xl"
            >
              <div className="flex justify-center mb-6">
                <div className="flex gap-2">
                  <Star className="text-yellow-400 fill-yellow-400" />
                  <Star className="text-yellow-400 fill-yellow-400" />
                  <Star className="text-yellow-400 fill-yellow-400" />
                </div>
              </div>
              <h2 className="text-3xl font-serif text-[#832c2c] mb-6 text-center leading-relaxed">
                هەموو ساڵێک بە خۆشی و کامەرانی بژیت
              </h2>
              <p className="text-lg text-[#5a4040] leading-loose text-center mb-8">
                تۆ ئەو کەسەیت کە رەنگت داوە بە ژیانم. سوپاسی خودا دەکەم کە تۆ لە ژیانمدایت. هیوادارم ئەم ساڵە پڕ بێت لە پێکەنین و سەرکەوتن بۆ تۆ. تۆ شایەنی باشترینەکانیت لەم جیهانەدا.
              </p>
              <div className="flex justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Cake className="w-12 h-12 text-[#832c2c]" />
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Love Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-20">
          <FeatureCard 
            icon={<Camera className="w-8 h-8 text-indigo-500" />}
            title="ساتە جوانەکان"
            desc="هەر ساتێکی لەگەڵ تۆدا، یادەوەرییەکی هەمیشەییە لە دڵمدا."
          />
          <FeatureCard 
            icon={<Calendar className="w-8 h-8 text-emerald-500" />}
            title="بۆ هەتا هەتایە"
            desc="پەیمان بێت هەموو ساڵێک پێکەوە پیرۆزی بکەین."
          />
          <FeatureCard 
            icon={<Music className="w-8 h-8 text-purple-500" />}
            title="ئاوازی دڵ"
            desc="دەنگی تۆ ئارامی دەبەخشێت بە رۆحم."
          />
        </div>

        {/* Footer Message */}
        <motion.footer 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center py-10"
        >
          <div className="flex justify-center space-x-4 space-x-reverse mb-4">
            {[...Array(5)].map((_, i) => (
              <Heart key={i} className="w-4 h-4 text-red-400 fill-red-400" />
            ))}
          </div>
          <p className="text-[#832c2c] font-medium">بە ئەشقەوە دروست کراوە بۆ جەژنی لەدایکبوونت</p>
          <p className="text-sm text-pink-400 mt-2">٢٠٢٦ • سوپرایزی تایبەت</p>
        </motion.footer>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-pink-100 shadow-sm text-center"
    >
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-[#832c2c] mb-2">{title}</h3>
      <p className="text-[#6b5252] text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}
