import { motion } from "framer-motion";
import { FiAlertCircle, FiInfo, FiBell, FiArrowRight } from "react-icons/fi";

// Added a few more items so the scrollbar effect is obvious
const notices = [
    {
        type: "Important",
        title: "Annual General Meeting 2026",
        date: "15 July 2026",
        desc: "All members are requested to attend the AGM at the main office auditorium. We will be discussing the yearly report, upcoming elections, and major strategic goals for the next 5 years.",
        pinned: true,
    },
    {
        type: "Update",
        title: "Loan Application Process Improved",
        date: "10 July 2026",
        desc: "We’ve simplified the loan approval system for faster processing. You can now track your application status directly through the member portal.",
    },
    {
        type: "Notice",
        title: "Office Holiday Announcement",
        date: "05 July 2026",
        desc: "Office will remain closed due to national holiday. ATM and digital banking services will remain fully active.",
    },
    {
        type: "Notice",
        title: "New Savings Scheme Launched",
        date: "01 July 2026",
        desc: "A new high-yield interest savings plan is now available for long-term members.",
    },
    {
        type: "Update",
        title: "Branch Expansion Update",
        date: "28 June 2026",
        desc: "A new branch is opening in the northern district soon. Stay tuned for the inauguration dates.",
    },
    {
        type: "Notice",
        title: "System Maintenance Warning",
        date: "25 June 2026",
        desc: "Our mobile app and web portal will undergo scheduled maintenance from 2 AM to 4 AM this Sunday.",
    },
    {
        type: "Important",
        title: "Submit KYC Documents",
        date: "20 June 2026",
        desc: "Please update your KYC documents by the end of the month to avoid account suspension.",
    }
];

const iconMap = {
    Important: FiAlertCircle,
    Update: FiBell,
    Notice: FiInfo,
};

export default function Notice() {
    return (
        <section id="notice" className="py-16 md:py-24 px-4 sm:px-6 md:px-12 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto">

                {/* HEADER */}
                <div className="text-center mb-12">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block text-xs font-semibold uppercase tracking-widest text-brand mb-3"
                    >
                        Stay Informed
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 }}
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-main"
                    >
                        Latest <span className="text-brand">Notices</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-main/60 max-w-2xl mx-auto text-sm sm:text-base"
                    >
                        Important announcements, organizational updates, and news for our cooperative members.
                    </motion.p>
                </div>

                {/* LIST CONTAINER */}
                <div className="w-full">
                    {/* SCROLL AREA */}
                    <div className="max-h-[520px] overflow-y-auto pr-2 sm:pr-4 space-y-4 scrollbar-thin scrollbar-thumb-brand/30 scrollbar-track-transparent">
                        
                        {notices.map((item, i) => {
                            const Icon = iconMap[item.type as keyof typeof iconMap] || FiInfo;
                            const isPinned = item.pinned;

                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05, duration: 0.4 }}
                                    className={`group relative p-5 sm:p-6 rounded-2xl border border-gray-200/60 bg-white flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center hover:shadow-xl hover:shadow-brand/5 transition-all duration-300 ${
                                        isPinned ? "border-l-[6px] border-l-brand bg-gradient-to-r from-brand/[0.02] to-transparent" : "border-l-[6px] border-l-transparent hover:border-l-brand/30"
                                    }`}
                                >
                                    
                                    {/* INFO BLOCK */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-2.5">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-bold uppercase tracking-wider ${
                                                item.type === 'Important' ? 'bg-red-50 text-red-600' : 
                                                item.type === 'Update' ? 'bg-blue-50 text-blue-600' : 
                                                'bg-brand/10 text-brand'
                                            }`}>
                                                <Icon size={12} className={item.type === 'Important' ? "animate-pulse" : ""} />
                                                {item.type}
                                            </span>
                                            <span className="text-xs font-medium text-main/40 whitespace-nowrap">
                                                {item.date}
                                            </span>
                                        </div>

                                        <h3 className="text-lg sm:text-xl font-bold text-main truncate group-hover:text-brand transition-colors duration-300">
                                            {item.title}
                                        </h3>
                                        
                                        <p className="text-sm text-main/60 mt-1.5 line-clamp-2">
                                            {item.desc}
                                        </p>
                                    </div>

                                    {/* ARROW ICON */}
                                    <div className="hidden sm:flex w-12 h-12 rounded-full bg-gray-50 flex-shrink-0 items-center justify-center text-main/30 group-hover:bg-brand group-hover:text-white transition-all duration-300 transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-hover:rotate-[-45deg] shadow-sm">
                                        <FiArrowRight size={20} />
                                    </div>
                                    
                                </motion.div>
                            );
                        })}
                    </div>
                    
                    {/* BOTTOM GRADIENT FOR SCROLL HINT */}
                    <div className="h-12 bg-gradient-to-t from-gray-50 to-transparent w-full -mt-12 relative z-10 pointer-events-none rounded-b-xl" />
                </div>

            </div>
        </section>
    );
}