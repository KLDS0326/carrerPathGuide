import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Server, Database, Layers, Cloud, Shield, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const Roadmap = () => {
    const [activePlan, setActivePlan] = useState('A');
    const { language } = useLanguage();
    const t = translations[language].roadmap;

    const getIcon = (index) => {
        const icons = [<BookOpen className="w-6 h-6" />, <Database className="w-6 h-6" />, <Layers className="w-6 h-6" />, <Cloud className="w-6 h-6" />];
        return icons[index] || <Server className="w-6 h-6" />;
    };

    const plans = {
        A: {
            title: t.planA,
            color: "from-hana-green to-hana-silver",
            description: t.planADesc,
            steps: t.steps.A.map((step, i) => ({ ...step, icon: getIcon(i) }))
        },
        B: {
            title: t.planB,
            color: "from-kakao-yellow to-kakao-brown",
            description: t.planBDesc,
            steps: t.steps.B.map((step, i) => ({ ...step, icon: getIcon(i) }))
        }
    };

    return (
        <section className="py-16 px-4 bg-slate-900/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-4xl font-bold text-center mb-12">{t.title}</h2>

                <div className="flex justify-center mb-12">
                    <div className="bg-slate-800 p-1 rounded-xl flex">
                        <button
                            onClick={() => setActivePlan('A')}
                            className={`px-8 py-3 rounded-lg font-bold transition-all ${activePlan === 'A' ? 'bg-hana-green text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            {t.planA}
                        </button>
                        <button
                            onClick={() => setActivePlan('B')}
                            className={`px-8 py-3 rounded-lg font-bold transition-all ${activePlan === 'B' ? 'bg-kakao-yellow text-kakao-brown shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            {t.planB}
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activePlan}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="grid md:grid-cols-2 gap-8"
                    >
                        <div className={`p-8 rounded-2xl bg-gradient-to-br ${plans[activePlan].color} bg-opacity-10 glass-card`}>
                            <h3 className="text-3xl font-bold mb-4">{plans[activePlan].title}</h3>
                            <p className="text-lg opacity-90 mb-8">{plans[activePlan].description}</p>
                            <div className="space-y-6">
                                {plans[activePlan].steps.map((step, index) => (
                                    <div key={index} className="flex gap-4 p-4 bg-black/20 rounded-xl">
                                        <div className="mt-1 text-white">{step.icon}</div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">{step.title}</h4>
                                            <p className="text-sm opacity-80">{step.details}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Visual/Context Column */}
                        <div className="flex flex-col justify-center items-center p-8 glass-card rounded-2xl">
                            <div className="text-center">
                                <h4 className="text-2xl font-bold mb-6">Key Focus Area</h4>
                                <div className="w-48 h-48 rounded-full border-4 border-white/10 flex items-center justify-center relative mx-auto">
                                    <div className={`absolute inset-0 rounded-full opacity-20 bg-gradient-to-r ${plans[activePlan].color} blur-xl animate-pulse`} />
                                    <span className="text-5xl font-bold">{activePlan}</span>
                                </div>
                                <p className="mt-8 text-gray-400 mb-8">
                                    {activePlan === 'A'
                                        ? t.focusA
                                        : t.focusB}
                                </p>

                                <Link to="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-bold transition-all hover:scale-105">
                                    <Layout className="w-5 h-5" />
                                    View Detailed Dashboard
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Roadmap;
