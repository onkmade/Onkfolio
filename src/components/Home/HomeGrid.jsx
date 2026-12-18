import { useEffect, useState } from "react"
import { Link } from "react-router"
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from "framer-motion"

const MotionLink = motion.create(Link)
const COUNT = 16
const SPEED = 0.0002

const items = [
    { title: "Projects", to: "/projects", bg: "linear-gradient(150deg,#2b4c7e,#8fb8c9)" },
    { title: "Case study", to: "/projects", bg: "linear-gradient(150deg,#3b2a63,#a58ad0)" },
    { title: "Experiments", to: "/projects", bg: "linear-gradient(150deg,#7a3b24,#e2a46f)" },
    { title: "About me", to: "/about", bg: "linear-gradient(150deg,#1f4d3a,#9cc5a1)" },
    { title: "Anime", to: "/about", bg: "linear-gradient(150deg,#151515,#666)" },
    { title: "Design", to: "/about", bg: "linear-gradient(150deg,#4c2863,#c68bd0)" },
    { title: "Instrument Serif", to: "/about", bg: "linear-gradient(150deg,#693844,#d58e87)" },
    { title: "Hobbies", to: "/about", bg: "linear-gradient(150deg,#214d50,#8fc9bd)" },
    { title: "Skills", to: "/skills", bg: "linear-gradient(150deg,#70511e,#d5b66e)" },
    { title: "React", to: "/skills", bg: "linear-gradient(150deg,#16465a,#62bdd2)" },
    { title: "Tailwind", to: "/skills", bg: "linear-gradient(150deg,#174f4c,#69c9b8)" },
    { title: "Motion", to: "/skills", bg: "linear-gradient(150deg,#45306e,#ab8bd8)" },
    { title: "Contact", to: "/contact", bg: "linear-gradient(150deg,#2b4c7e,#8fb8c9)" },
    { title: "Say hello", to: "/contact", bg: "linear-gradient(150deg,#3b2a63,#a58ad0)" },
    { title: "Collaborate", to: "/contact", bg: "linear-gradient(150deg,#1f4d3a,#9cc5a1)" },
    { title: "Get in touch", to: "/contact", bg: "linear-gradient(150deg,#7a3b24,#e2a46f)" },
]

const mobileItems = [
    items[0],
    items[4],
    items[9],
    items[12],
    items[1],
    items[5],
    items[8],
    items[14],
]

function getOrbitLayout() {
    const isMobile = window.innerWidth < 640
    const tileWidth = isMobile ? 112 : 144
    const tileHeight = isMobile ? 64 : 84

    return {
        isMobile,
        count: isMobile ? mobileItems.length : COUNT,
        items: isMobile ? mobileItems : items,
        radius: isMobile
            ? Math.max(0, Math.min(window.innerWidth * 0.32, (window.innerWidth - tileWidth * 1.15) / 2 - 8))
            : Math.min(window.innerWidth * 0.42, 460),
        spread: isMobile
            ? Math.min(window.innerHeight * 0.25, 190)
            : Math.min(window.innerHeight * 0.28, 320),
        tileWidth,
        tileHeight,
        padding: isMobile ? "0.75rem" : "1.5rem",
        fontSize: isMobile ? "1.125rem" : "1.25rem",
    }
}

function useOrbitLayout() {
    const [layout, setLayout] = useState(getOrbitLayout)

    useEffect(() => {
        const updateLayout = () => setLayout(getOrbitLayout())
        window.addEventListener("resize", updateLayout)
        return () => window.removeEventListener("resize", updateLayout)
    }, [])

    return layout
}

function Tile({ index, angle, layout }) {
    const { count, items: orbitItems, radius, spread } = layout
    const item = orbitItems[index % orbitItems.length]
    const verticalPosition = 1 - (2 * (index + 0.5)) / count
    const ringRadius = Math.sqrt(1 - verticalPosition * verticalPosition)

    const z = useTransform(angle, value => Math.sin(index * 2.4 + value) * ringRadius)
    const x = useTransform(angle, value => Math.cos(index * 2.4 + value) * ringRadius * radius)
    const scale = useTransform(z, [-1, 1], [0.75, 1.15])
    const opacity = useTransform(z, [-1, 1], [0.25, 1])
    const filter = useTransform(z, [-1, 0], ["blur(4px)", "blur(0px)"])
    const zIndex = useTransform(z, value =>
        layout.isMobile ? (value < 0 ? 0 : 20) : Math.round(value * 100) + 100
    )

    return (
        <MotionLink
            to={item.to}
            aria-label={`Go to ${item.title}`}
            style={{
                x,
                y: verticalPosition * spread,
                scale,
                opacity,
                filter,
                zIndex,
                background: item.bg,
                translate: "-50% -50%",
                boxSizing: "border-box",
                display: "grid",
                width: `${layout.tileWidth}px`,
                height: `${layout.tileHeight}px`,
                padding: layout.padding,
                fontSize: layout.fontSize,
                placeItems: "center",
            }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 1.05 }}
            className="pointer-events-auto absolute left-1/2 top-1/2 grid h-[92px] w-32 place-items-center cursor-pointer rounded-xl p-3 text-center font-instrument text-xl italic text-white shadow-lg shadow-black/20 outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
            {item.title}
        </MotionLink>
    )
}

export default function Grid() {
    const angle = useMotionValue(0)
    const layout = useOrbitLayout()
    const prefersReducedMotion = useReducedMotion()

    useAnimationFrame((_, delta) => {
        if (!prefersReducedMotion) {
            angle.set(angle.get() + delta * SPEED)
        }
    })

    return (
        <nav
            aria-label="Portfolio projects and interests"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            {Array.from({ length: layout.count }, (_, index) => (
                <Tile
                    key={index}
                    index={index}
                    angle={angle}
                    layout={layout}
                />
            ))}
        </nav>
    )
}
