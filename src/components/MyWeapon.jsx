import React from 'react';
import { motion } from 'framer-motion';
import { Sword, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const MyWeapon = () => {
    const { language } = useLanguage();
    const t = translations[language].weapon;

    return (
        <section className="py-20 px-4 relative overflow-hidden">
            <div className="container mx-auto max-w-6xl relative z-10">
                <h2 className="text-4xl font-bold text-center mb-16">{t.title}</h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Plan A Weapon */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="group relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-hana-green to-hana-silver opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl blur-xl" />
                        <div className="glass-card p-8 rounded-2xl h-full border-l-4 border-hana-green relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Shield className="w-32 h-32 text-hana-green" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-hana-green mb-4">{t.planA.title}</h3>
                                <p className="text-3xl font-extrabold mb-6">{t.planA.quote}</p>
                                <p className="text-gray-300 leading-relaxed">
                                    {t.planA.desc}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Plan B Weapon */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="group relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-kakao-yellow to-kakao-brown opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl blur-xl" />
                        <div className="glass-card p-8 rounded-2xl h-full border-l-4 border-kakao-yellow relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Sword className="w-32 h-32 text-kakao-yellow" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-kakao-yellow mb-4">{t.planB.title}</h3>
                                <p className="text-3xl font-extrabold mb-6">{t.planB.quote}</p>
                                <p className="text-gray-300 leading-relaxed">
                                    {t.planB.desc}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default MyWeapon;
