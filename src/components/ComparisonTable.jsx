import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const ComparisonTable = () => {
    const { language } = useLanguage();
    const t = translations[language].comparison;

    return (
        <section className="py-16 px-4">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card rounded-2xl overflow-hidden"
                >
                    <div className="grid grid-cols-3 bg-slate-900/50 p-6 border-b border-white/10 text-lg font-bold">
                        <div className="text-gray-400">{t.category}</div>
                        <div className="text-hana-green">{t.planA}</div>
                        <div className="text-kakao-yellow">{t.planB}</div>
                    </div>

                    {t.items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="grid grid-cols-3 p-6 border-b border-white/5 hover:bg-white/5 transition-colors"
                        >
                            <div className="font-semibold text-gray-300">{item.category}</div>
                            <div className="text-gray-200">{item.planA}</div>
                            <div className="text-gray-200">{item.planB}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ComparisonTable;
