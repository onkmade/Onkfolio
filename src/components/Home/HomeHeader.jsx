import { NavLink } from "react-router"
import { ThemeToggle } from "../ToggleTheme"

export function Header({brandName, navLists}){
    return(
        <header
            className="flex justify-between items-center"
        >
            <h1>{brandName}</h1>
            <nav
                className="flex gap-2 items-center space-x-3"
            >
                {navLists.map( link => <NavLink key={link.name}>{link.name}</NavLink> )}
                <ThemeToggle />
            </nav>
        </header>
    )
}