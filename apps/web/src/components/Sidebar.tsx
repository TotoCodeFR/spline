import { type ReactNode } from "react";
import styles from "./Sidebar.module.css";

interface SidebarProps {
    children: ReactNode;
    className?: string;
}

export function Sidebar({ children, className = "" }: SidebarProps) {
    return <div className={`${styles.Sidebar} ${className}`}>{children}</div>;
}
