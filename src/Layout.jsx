import { Outlet } from "react-router"
import { motion, AnimatePresence, easeIn } from "framer-motion"
import { useLocation } from "react-router"


export default function Layout(){
    const location = useLocation();
    return (
        <div
            className="px-4 md:px-[10%] py-1 bg-canvas text-ink min-h-svh scroll-smooth"
        >
            <AnimatePresence>
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: 'easeInOut'}}
                >
                    <Outlet />
                </motion.div>
            </AnimatePresence>
        </div>
    )
}