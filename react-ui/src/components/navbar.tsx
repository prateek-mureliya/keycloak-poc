import { Link, NavLink } from "react-router-dom"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const isAuthenticated = false

export function Navbar() {
    return <header className="border-b bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
                <img
                    src="/vite.svg"
                    alt="Logo"
                    className="h-8 w-8"
                />
                <span className="text-lg font-semibold">
                    React App
                </span>
            </Link>

            {/* Nav Links */}
            <div className="flex items-center gap-6">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-primary ${
                        isActive ? "text-primary" : "text-muted-foreground"
                    }`
                    }
                >
                    Home
                </NavLink>
                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-primary ${
                        isActive ? "text-primary" : "text-muted-foreground"
                    }`
                    }
                >
                    About
                </NavLink>
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-primary ${
                        isActive ? "text-primary" : "text-muted-foreground"
                    }`
                    }
                >
                    Dashboard
                </NavLink>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
                <ThemeToggle />

                {!isAuthenticated ? (
                    <>
                    <Button variant="ghost">Login</Button>
                    <Button>Sign up</Button>
                    </>
                ) : (
                    <DropdownMenu>
                    <DropdownMenuTrigger>
                        <Avatar>
                            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                            <AvatarFallback>
                                Prateek Kumar
                            </AvatarFallback>
                        </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </div>
        </div>
    </header>
}