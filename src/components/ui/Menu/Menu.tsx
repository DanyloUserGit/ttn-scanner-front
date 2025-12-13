import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface MenuProps {
    children?: ReactNode;
}

interface MenuItemProps {
    to: string;
    label: string;
}

export function MenuItem({ to, label }: MenuItemProps) {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={`
        px-3 py-2 rounded-md text-sm font-medium
        ${isActive ? "bg-primary text-white" : "text-dark hover:bg-primary hover:text-white"}
      `}
        >
            {label}
        </Link>
    );
}

export default function Menu({ children }: MenuProps) {
    return (
        <nav className="bg-neutral shadow-sm">
            <div className="w-full flex gap-3 px-2 py-2">
                {children}
            </div>
        </nav>
    );
}
