import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowLeft, ChevronDown, ChevronUp, Trophy, Target, Calendar, Plus, Trash2, Edit2, X, Zap, Layout, Award, Star, Crown, Medal, Download, Upload, Save } from 'lucide-react';
import { Link } from 'react-router-dom';
import { dashboardData } from '../data/dashboardData';

const Dashboard = () => {
    // State for the full roadmap data (persisted)
    const [roadmap, setRoadmap] = useState(() => {
        const saved = localStorage.getItem('career-dashboard-roadmap-v2');
        return saved ? JSON.parse(saved) : dashboardData.roadmap;
    });

    const [profile, setProfile] = useState(() => {
        const saved = localStorage.getItem('career-dashboard-profile-v2');
        return saved ? JSON.parse(saved) : dashboardData.profile;
    });

    const [expandedQuarters, setExpandedQuarters] = useState({});
    const [editingTask, setEditingTask] = useState(null); // { yearId, qId, weekId, taskIndex, text }
    const [newTaskInput, setNewTaskInput] = useState({}); // { [weekId]: text }
    const [isEditingDate, setIsEditingDate] = useState(false);
    const [newStartDate, setNewStartDate] = useState(profile.startDay);

    // Save to LocalStorage
    useEffect(() => {
        localStorage.setItem('career-dashboard-roadmap-v2', JSON.stringify(roadmap));
    }, [roadmap]);

    useEffect(() => {
        localStorage.setItem('career-dashboard-profile-v2', JSON.stringify(profile));
    }, [profile]);

    // --- Helper Functions ---

    const calculateCurrentWeek = () => {
        const start = new Date(profile.startDay);
        const now = new Date();
        const diffTime = now - start;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const weekNum = Math.ceil(diffDays / 7);
        return weekNum > 0 ? weekNum : 1;
    };

    const getCurrentWeekData = () => {
        const currentWeekNum = calculateCurrentWeek();
        let weekCounter = 0;

        for (const year of roadmap) {
            for (const quarter of year.quarters) {
                const quarterWeeks = quarter.weeks.length > 0 ? quarter.weeks.length : 12;

                if (currentWeekNum <= weekCounter + quarterWeeks) {
                    const weekIndex = currentWeekNum - weekCounter - 1;
                    if (quarter.weeks[weekIndex]) {
                        return {
                            ...quarter.weeks[weekIndex],
                            yearTitle: year.yearTitle,
                            qId: quarter.qId,
                            yearId: year.yearId
                        };
                    }
                    // Week falls in this quarter but no data defined
                    return {
                        weekId: `temp-w${currentWeekNum}`,
                        weekLabel: `Week ${currentWeekNum}`,
                        focus: "Planning Phase",
                        tasks: [],
                        yearTitle: year.yearTitle,
                        qId: quarter.qId,
                        yearId: year.yearId,
                        isPlaceholder: true
                    };
                }
                weekCounter += quarterWeeks;
            }
        }
        return null;
    };

    const toggleQuarter = (qId) => {
        setExpandedQuarters(prev => ({ ...prev, [qId]: !prev[qId] }));
    };

    const handleDateSave = () => {
        // Calculate new D-Day (Start Date + 3 Years)
        const start = new Date(newStartDate);
        const dDayDate = new Date(start);
        dDayDate.setFullYear(dDayDate.getFullYear() + 3);
        const dDayString = dDayDate.toISOString().split('T')[0];

        setProfile(prev => ({ ...prev, startDay: newStartDate, dDay: dDayString }));
        setIsEditingDate(false);
    };

    const exportData = () => {
        const data = {
            profile,
            roadmap,
            version: 'v2',
            exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `career-dashboard-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const importData = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.profile && data.roadmap) {
                    if (window.confirm('This will overwrite your current progress. Are you sure?')) {
                        setProfile(data.profile);
                        setRoadmap(data.roadmap);
                        setNewStartDate(data.profile.startDay);
                        alert('Data restored successfully!');
                    }
                } else {
                    alert('Invalid backup file format.');
                }
            } catch (error) {
                alert('Error reading backup file.');
            }
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset input
    };

    const getActiveSprintWeek = () => {
        // Find the first week that has tasks and is NOT fully completed
        let weekCounter = 0;

        for (const year of roadmap) {
            for (const quarter of year.quarters) {
                // If quarter has no weeks defined, skip or count as placeholder?
                // Let's assume we only track defined weeks for "Sprint Mode"
                if (quarter.weeks.length === 0) continue;

                for (const week of quarter.weeks) {
                    weekCounter++;
                    const isWeekDone = week.tasks.length > 0 && week.tasks.every(t => t.done);

                    if (!isWeekDone) {
                        return {
                            ...week,
                            yearTitle: year.yearTitle,
                            qId: quarter.qId,
                            yearId: year.yearId,
                            weekNum: weekCounter // Global week number
                        };
                    }
                }
            }
        }

        // If all done, return null or a "All Complete" state
        return null;
    };

    // Use getActiveSprintWeek for the Sprint Mode display
    // But fallback to currentWeekData if we want to show "Current Time" when everything is done?
    // User asked: "If checked, move to next". So priority is the first incomplete week.
    const activeSprintWeek = getActiveSprintWeek();
    // We still calculate currentWeekNum for reference or if we want to show "You are ahead/behind"
    const currentWeekNum = calculateCurrentWeek();

    // --- CRUD Operations ---

    const toggleTask = (yearId, qId, weekId, taskIndex) => {
        setRoadmap(prev => prev.map(year => {
            if (year.yearId !== yearId) return year;
            return {
                ...year,
                quarters: year.quarters.map(q => {
                    if (q.qId !== qId) return q;
                    return {
                        ...q,
                        weeks: q.weeks.map(w => {
                            if (w.weekId !== weekId) return w;
                            const newTasks = [...w.tasks];
                            newTasks[taskIndex] = { ...newTasks[taskIndex], done: !newTasks[taskIndex].done };
                            return { ...w, tasks: newTasks };
                        })
                    };
                })
            };
        }));
    };

    const addTask = (yearId, qId, weekId) => {
        const text = newTaskInput[weekId];
        if (!text || !text.trim()) return;

        setRoadmap(prev => prev.map(year => {
            if (year.yearId !== yearId) return year;
            return {
                ...year,
                quarters: year.quarters.map(q => {
                    if (q.qId !== qId) return q;
                    return {
                        ...q,
                        weeks: q.weeks.map(w => {
                            if (w.weekId !== weekId) return w;
                            return {
                                ...w,
                                tasks: [...w.tasks, { text, done: false, tag: "Custom" }]
                            };
                        })
                    };
                })
            };
        }));
        setNewTaskInput(prev => ({ ...prev, [weekId]: '' }));
    };

    const deleteTask = (yearId, qId, weekId, taskIndex) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        setRoadmap(prev => prev.map(year => {
            if (year.yearId !== yearId) return year;
            return {
                ...year,
                quarters: year.quarters.map(q => {
                    if (q.qId !== qId) return q;
                    return {
                        ...q,
                        weeks: q.weeks.map(w => {
                            if (w.weekId !== weekId) return w;
                            const newTasks = w.tasks.filter((_, i) => i !== taskIndex);
                            return { ...w, tasks: newTasks };
                        })
                    };
                })
            };
        }));
    };

    const startEditing = (yearId, qId, weekId, taskIndex, text) => {
        setEditingTask({ yearId, qId, weekId, taskIndex, text });
    };

    const saveEdit = () => {
        if (!editingTask) return;
        const { yearId, qId, weekId, taskIndex, text } = editingTask;

        setRoadmap(prev => prev.map(year => {
            if (year.yearId !== yearId) return year;
            return {
                ...year,
                quarters: year.quarters.map(q => {
                    if (q.qId !== qId) return q;
                    return {
                        ...q,
                        weeks: q.weeks.map(w => {
                            if (w.weekId !== weekId) return w;
                            const newTasks = [...w.tasks];
                            newTasks[taskIndex] = { ...newTasks[taskIndex], text };
                            return { ...w, tasks: newTasks };
                        })
                    };
                })
            };
        }));
        setEditingTask(null);
    };

    const planWeeks = (yearId, qId) => {
        setRoadmap(prev => prev.map(year => {
            if (year.yearId !== yearId) return year;
            return {
                ...year,
                quarters: year.quarters.map(q => {
                    if (q.qId !== qId) return q;
                    // Generate 12 empty weeks
                    const newWeeks = Array.from({ length: 12 }, (_, i) => ({
                        weekId: `${qId}-w${i + 1}`,
                        weekLabel: `Week ${i + 1}`,
                        focus: "To be planned",
                        tasks: []
                    }));
                    return { ...q, weeks: newWeeks };
                })
            };
        }));
        setExpandedQuarters(prev => ({ ...prev, [qId]: true }));
    };

    // --- Progress & Achievements ---
    const calculateTotalProgress = () => {
        let total = 0;
        let completed = 0;
        roadmap.forEach(year => {
            year.quarters.forEach(q => {
                q.weeks.forEach(w => {
                    total += w.tasks.length;
                    completed += w.tasks.filter(t => t.done).length;
                });
            });
        });
        return total === 0 ? 0 : Math.round((completed / total) * 100);
    };

    const getYearProgress = (year) => {
        let total = 0;
        let completed = 0;
        year.quarters.forEach(q => {
            q.weeks.forEach(w => {
                total += w.tasks.length;
                completed += w.tasks.filter(t => t.done).length;
            });
        });
        return total === 0 ? 0 : Math.round((completed / total) * 100);
    };

    const getQuarterProgress = (quarter) => {
        let total = 0;
        let completed = 0;
        quarter.weeks.forEach(w => {
            total += w.tasks.length;
            completed += w.tasks.filter(t => t.done).length;
        });
        return total === 0 ? 0 : Math.round((completed / total) * 100);
    };

    const getWeekProgress = (week) => {
        if (week.tasks.length === 0) return 0;
        const completed = week.tasks.filter(t => t.done).length;
        return Math.round((completed / week.tasks.length) * 100);
    };

    const getTypeColor = (tag) => {
        const colors = {
            Data: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
            Code: 'bg-green-500/20 text-green-300 border-green-500/30',
            Infra: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
            Arch: 'bg-red-500/20 text-red-300 border-red-500/30',
            AI: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
            Review: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
            Custom: 'bg-gray-500/20 text-gray-300 border-gray-500/30'
        };
        return colors[tag] || colors.Custom;
    };

    const getAchievementTitle = (yearId) => {
        switch (yearId) {
            case 1: return "Core Developer";
            case 2: return "System Architect";
            case 3: return "Technical Leader";
            default: return "Novice";
        }
    };

    const getAchievementIcon = (yearId) => {
        switch (yearId) {
            case 1: return <Medal className="w-6 h-6 text-hana-gold" />;
            case 2: return <Crown className="w-6 h-6 text-hana-gold" />;
            case 3: return <Trophy className="w-6 h-6 text-hana-gold" />;
            default: return <Star className="w-6 h-6 text-gray-500" />;
        }
    };

    return (
        <div className="min-h-screen bg-premium-dark text-white p-6 md:p-12 font-sans selection:bg-hana-green selection:text-black">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="mb-16 relative">
                    <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors group">
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Guidebook
                    </Link>

                    <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
                        <div className="relative z-10">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-5xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-4 tracking-tight"
                            >
                                {profile.name}
                            </motion.h1>

                            <div className="flex items-center gap-4 text-gray-400 bg-white/5 inline-flex px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                                <Calendar className="w-4 h-4 text-hana-green" />
                                <span className="text-sm font-medium">Start Date:</span>
                                {isEditingDate ? (
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="date"
                                            value={newStartDate}
                                            onChange={(e) => setNewStartDate(e.target.value)}
                                            className="bg-slate-800 border border-white/20 rounded px-2 py-0.5 text-sm text-white focus:outline-none focus:border-hana-green"
                                        />
                                        <button onClick={handleDateSave} className="p-1 hover:text-hana-green"><Check className="w-4 h-4" /></button>
                                        <button onClick={() => setIsEditingDate(false)} className="p-1 hover:text-red-400"><X className="w-4 h-4" /></button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setIsEditingDate(true)}>
                                        <span className="text-white font-mono">{profile.startDay}</span>
                                        <Edit2 className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                )}
                                <span className="text-gray-600">|</span>
                                <span className="text-sm">D-Day: {profile.dDay}</span>
                            </div>
                        </div>

                        {/* Total Progress Card */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-6 rounded-3xl border border-white/10 w-full lg:w-96 backdrop-blur-xl shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-gray-400 font-medium flex items-center gap-2">
                                    <Target className="w-4 h-4 text-hana-green" /> Overall Progress
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={exportData}
                                        className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                                        title="Export Data (Backup)"
                                    >
                                        <Download className="w-4 h-4" />
                                    </button>
                                    <label className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer" title="Import Data (Restore)">
                                        <Upload className="w-4 h-4" />
                                        <input type="file" accept=".json" onChange={importData} className="hidden" />
                                    </label>
                                </div>
                            </div>
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-3xl font-black text-white">{calculateTotalProgress()}%</span>
                            </div>
                            <div className="w-full bg-slate-700/50 h-4 rounded-full overflow-hidden p-0.5">
                                <motion.div
                                    className="bg-gradient-to-r from-hana-green to-hana-gold h-full rounded-full shadow-[0_0_15px_rgba(0,148,144,0.5)]"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${calculateTotalProgress()}%` }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Sprint Mode: This Week */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-20 relative group"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-hana-green to-hana-gold rounded-[2rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
                    <div className="relative bg-slate-900 rounded-[1.9rem] p-8 md:p-10 border border-white/10 overflow-hidden">
                        {/* Background Decoration */}
                        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                            <Zap className="w-64 h-64 text-white" />
                        </div>

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="bg-hana-green/20 text-hana-green p-3 rounded-2xl">
                                        <Zap className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-sm font-bold text-hana-green tracking-wider uppercase mb-1">Current Sprint</h2>
                                        <h3 className="text-3xl font-bold text-white">
                                            {activeSprintWeek ? activeSprintWeek.weekLabel : "All Goals Achieved!"}
                                        </h3>
                                    </div>
                                </div>
                                {activeSprintWeek && (
                                    <div className="text-right hidden md:block">
                                        <p className="text-gray-400 text-sm">Quarter Goal</p>
                                        <p className="text-white font-medium">{activeSprintWeek.theme}</p>
                                    </div>
                                )}
                            </div>

                            {activeSprintWeek ? (
                                <div>
                                    <div className="mb-8">
                                        <h4 className="text-4xl md:text-5xl font-black text-white mb-2 leading-tight">
                                            {activeSprintWeek.focus}
                                        </h4>
                                        <p className="text-gray-400 text-lg flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-hana-gold"></span>
                                            {activeSprintWeek.yearTitle} / {activeSprintWeek.qId}
                                        </p>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        {activeSprintWeek.tasks.length > 0 ? (
                                            activeSprintWeek.tasks.map((task, index) => (
                                                <motion.div
                                                    key={index}
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    onClick={() => toggleTask(activeSprintWeek.yearId, activeSprintWeek.qId, activeSprintWeek.weekId, index)}
                                                    className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 group/task ${task.done
                                                        ? 'bg-hana-green/5 border-hana-green/20'
                                                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                                                        }`}
                                                >
                                                    <div className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${task.done
                                                        ? 'bg-hana-green border-hana-green text-black scale-110'
                                                        : 'border-gray-600 group-hover/task:border-hana-green'
                                                        }`}>
                                                        {task.done && <Check className="w-4 h-4" />}
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className={`text-lg font-medium transition-colors ${task.done ? 'text-gray-500 line-through' : 'text-white'}`}>
                                                            {task.text}
                                                        </p>
                                                        <span className={`inline-block mt-2 text-xs px-2.5 py-1 rounded-md border font-medium ${getTypeColor(task.tag)}`}>
                                                            {task.tag}
                                                        </span>
                                                    </div>
                                                </motion.div>
                                            ))
                                        ) : (
                                            <div className="col-span-2 text-center py-8 border-2 border-dashed border-white/10 rounded-2xl">
                                                <p className="text-gray-500">No tasks defined for this week yet.</p>
                                                <button
                                                    onClick={() => document.getElementById(`quarter-${activeSprintWeek.qId}`)?.scrollIntoView({ behavior: 'smooth' })}
                                                    className="mt-4 text-hana-green hover:underline"
                                                >
                                                    Go to Roadmap to Plan
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-gray-400 text-xl">Congratulations! You have completed all planned tasks.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Roadmap Years */}
                <div className="space-y-24">
                    {roadmap.map((year, yearIndex) => {
                        const yearProgress = getYearProgress(year);
                        const isYearCompleted = yearProgress === 100;
                        const title = getAchievementTitle(year.yearId);

                        return (
                            <div key={year.yearId} className="relative">
                                {/* Year Header with Achievement */}
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-white/10 pb-8">
                                    <div>
                                        <div className="flex items-center gap-4 mb-2">
                                            <span className="text-hana-green font-mono text-sm tracking-widest uppercase">Level {year.yearId}</span>
                                            {isYearCompleted && (
                                                <span className="bg-hana-gold/20 text-hana-gold text-xs px-2 py-0.5 rounded border border-hana-gold/30 flex items-center gap-1">
                                                    <Crown className="w-3 h-3" /> COMPLETED
                                                </span>
                                            )}
                                        </div>
                                        <h2 className="text-4xl font-bold text-white mb-2">{year.yearTitle}</h2>
                                        <div className="flex items-center gap-2 text-gray-400">
                                            {getAchievementIcon(year.yearId)}
                                            <span>Achievement Unlock: <span className={isYearCompleted ? "text-hana-gold font-bold" : "text-gray-500"}>{title}</span></span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <span className="text-3xl font-bold text-white">{yearProgress}%</span>
                                            <p className="text-xs text-gray-500 uppercase tracking-wider">Year Progress</p>
                                        </div>
                                        <div className="w-16 h-16 relative">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-800" />
                                                <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className={isYearCompleted ? "text-hana-gold" : "text-hana-green"} strokeDasharray={175.9} strokeDashoffset={175.9 - (175.9 * yearProgress) / 100} />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Quarters Grid */}
                                <div className="grid gap-8">
                                    {year.quarters.map((quarter) => {
                                        const isExpanded = expandedQuarters[quarter.qId];
                                        const progress = getQuarterProgress(quarter);
                                        const isMaster = progress === 100 && quarter.weeks.length > 0;

                                        return (
                                            <motion.div
                                                id={`quarter-${quarter.qId}`}
                                                key={quarter.qId}
                                                initial={false}
                                                className={`bg-slate-900/40 border rounded-3xl overflow-hidden transition-all duration-300 ${isExpanded ? 'border-hana-green/30 bg-slate-900/60 shadow-2xl' : 'border-white/5 hover:border-white/10'
                                                    }`}
                                            >
                                                <div
                                                    onClick={() => toggleQuarter(quarter.qId)}
                                                    className="p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6"
                                                >
                                                    <div className="flex items-start gap-6">
                                                        <div className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center border transition-colors ${isMaster
                                                            ? 'bg-hana-gold/10 border-hana-gold text-hana-gold shadow-[0_0_15px_rgba(255,215,0,0.2)]'
                                                            : 'bg-slate-800 border-white/5 text-gray-400'
                                                            }`}>
                                                            <span className="font-bold text-2xl">{quarter.qId.split('-')[1]}</span>
                                                            <span className="text-xs font-mono mt-1">{progress}%</span>
                                                        </div>
                                                        <div>
                                                            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                                                                {quarter.theme}
                                                                {isMaster && <Award className="w-6 h-6 text-hana-gold animate-bounce" />}
                                                            </h3>
                                                            <p className="text-gray-400 mt-2 flex items-center gap-2">
                                                                <Calendar className="w-4 h-4" /> {quarter.period}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className={`p-3 rounded-full transition-colors ${isExpanded ? 'bg-white/10 text-white' : 'bg-transparent text-gray-500'}`}>
                                                        {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                                                    </div>
                                                </div>

                                                <AnimatePresence>
                                                    {isExpanded && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="border-t border-white/5 bg-black/20"
                                                        >
                                                            <div className="p-8">
                                                                {quarter.weeks.length > 0 ? (
                                                                    <div className="grid gap-6">
                                                                        {quarter.weeks.map((week) => {
                                                                            const weekProgress = getWeekProgress(week);
                                                                            const isWeekDone = weekProgress === 100;

                                                                            return (
                                                                                <div key={week.weekId} className={`rounded-2xl p-6 border transition-all ${isWeekDone ? 'bg-hana-green/5 border-hana-green/20' : 'bg-slate-800/30 border-white/5'
                                                                                    }`}>
                                                                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                                                                                        <div className="flex items-center gap-4">
                                                                                            <div className="relative w-14 h-14 flex items-center justify-center">
                                                                                                <svg className="w-full h-full transform -rotate-90">
                                                                                                    <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-700" />
                                                                                                    <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="transparent" className={isWeekDone ? "text-hana-green" : "text-blue-500"} strokeDasharray={150.8} strokeDashoffset={150.8 - (150.8 * weekProgress) / 100} />
                                                                                                </svg>
                                                                                                <span className="absolute text-xs font-bold text-gray-300">{weekProgress}%</span>
                                                                                            </div>
                                                                                            <div>
                                                                                                <h4 className={`font-bold text-xl ${isWeekDone ? 'text-hana-green' : 'text-white'}`}>{week.weekLabel}</h4>
                                                                                                <p className="text-sm text-gray-400">{week.focus}</p>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>

                                                                                    <div className="space-y-3 pl-4 border-l-2 border-white/5">
                                                                                        {week.tasks.map((task, idx) => (
                                                                                            <div key={idx} className="group flex items-start gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors">
                                                                                                <div
                                                                                                    onClick={() => toggleTask(year.yearId, quarter.qId, week.weekId, idx)}
                                                                                                    className={`mt-1 w-5 h-5 rounded border flex-shrink-0 flex items-center justify-center cursor-pointer transition-all ${task.done ? 'bg-hana-green border-hana-green text-black' : 'border-gray-600 hover:border-gray-400'
                                                                                                        }`}
                                                                                                >
                                                                                                    {task.done && <Check className="w-3 h-3" />}
                                                                                                </div>

                                                                                                <div className="flex-1">
                                                                                                    {editingTask && editingTask.weekId === week.weekId && editingTask.taskIndex === idx ? (
                                                                                                        <div className="flex gap-2">
                                                                                                            <input
                                                                                                                type="text"
                                                                                                                value={editingTask.text}
                                                                                                                onChange={(e) => setEditingTask({ ...editingTask, text: e.target.value })}
                                                                                                                className="flex-1 bg-slate-900 border border-white/20 rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-hana-green"
                                                                                                                autoFocus
                                                                                                            />
                                                                                                            <button onClick={saveEdit} className="p-1.5 bg-hana-green/20 text-hana-green rounded hover:bg-hana-green/30"><Check className="w-4 h-4" /></button>
                                                                                                            <button onClick={() => setEditingTask(null)} className="p-1.5 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30"><X className="w-4 h-4" /></button>
                                                                                                        </div>
                                                                                                    ) : (
                                                                                                        <div className="flex justify-between items-start group/item">
                                                                                                            <p
                                                                                                                className={`text-base leading-relaxed cursor-pointer transition-colors ${task.done ? 'text-gray-500 line-through' : 'text-gray-200 hover:text-white'}`}
                                                                                                                onClick={() => toggleTask(year.yearId, quarter.qId, week.weekId, idx)}
                                                                                                            >
                                                                                                                {task.text}
                                                                                                            </p>
                                                                                                            <div className="flex gap-2 opacity-0 group-hover/item:opacity-100 transition-opacity">
                                                                                                                <button onClick={() => startEditing(year.yearId, quarter.qId, week.weekId, idx, task.text)} className="text-gray-500 hover:text-blue-400 transition-colors">
                                                                                                                    <Edit2 className="w-4 h-4" />
                                                                                                                </button>
                                                                                                                <button onClick={() => deleteTask(year.yearId, quarter.qId, week.weekId, idx)} className="text-gray-500 hover:text-red-400 transition-colors">
                                                                                                                    <Trash2 className="w-4 h-4" />
                                                                                                                </button>
                                                                                                            </div>
                                                                                                        </div>
                                                                                                    )}
                                                                                                    {!editingTask && (
                                                                                                        <span className={`inline-block mt-2 text-[10px] px-2 py-0.5 rounded border font-medium tracking-wide ${getTypeColor(task.tag)}`}>
                                                                                                            {task.tag}
                                                                                                        </span>
                                                                                                    )}
                                                                                                </div>
                                                                                            </div>
                                                                                        ))}

                                                                                        {/* Add Task Input */}
                                                                                        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/5 pl-2">
                                                                                            <Plus className="w-4 h-4 text-gray-500" />
                                                                                            <input
                                                                                                type="text"
                                                                                                placeholder="Add a new task..."
                                                                                                value={newTaskInput[week.weekId] || ''}
                                                                                                onChange={(e) => setNewTaskInput({ ...newTaskInput, [week.weekId]: e.target.value })}
                                                                                                onKeyDown={(e) => e.key === 'Enter' && addTask(year.yearId, quarter.qId, week.weekId)}
                                                                                                className="flex-1 bg-transparent text-sm text-white placeholder-gray-600 focus:outline-none"
                                                                                            />
                                                                                            {newTaskInput[week.weekId] && (
                                                                                                <button
                                                                                                    onClick={() => addTask(year.yearId, quarter.qId, week.weekId)}
                                                                                                    className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full text-gray-300 transition-colors"
                                                                                                >
                                                                                                    Add Task
                                                                                                </button>
                                                                                            )}
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            );
                                                                        })}
                                                                    </div>
                                                                ) : (
                                                                    <div className="text-center py-16 bg-slate-800/20 rounded-3xl border border-dashed border-white/10">
                                                                        <Layout className="w-16 h-16 text-gray-700 mx-auto mb-6" />
                                                                        <h4 className="text-xl font-bold text-white mb-2">Ready to Plan?</h4>
                                                                        <p className="text-gray-400 mb-8 max-w-md mx-auto">This quarter is currently empty. Initialize it with a 12-week structure to start tracking your progress.</p>
                                                                        <button
                                                                            onClick={() => planWeeks(year.yearId, quarter.qId)}
                                                                            className="px-8 py-4 bg-hana-green hover:bg-hana-green/90 text-black rounded-full font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(0,148,144,0.3)]"
                                                                        >
                                                                            Initialize Weekly Plan
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
