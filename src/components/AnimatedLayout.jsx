import { motion } from 'framer-motion'

const variants = {
    hidden: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
}

const AnimatedLayout = ({ children }) => {
    return (
        <motion.div
            initial="hidden"
            animate="enter"
            exit="exit"
            variants={variants}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            style={{ width: '100%', height: '100%' }}
        >
            {children}
        </motion.div>
    )
}

export default AnimatedLayout
