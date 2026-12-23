
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({ role, setRole, theme, onThemeChange }) {
    return (
        <div className={`app-shell ${theme}-theme`}>
            <Sidebar role={role} />

            <main className="main-area">
                <Header
                    role={role}
                    setRole={setRole}
                    theme={theme}
                    onThemeChange={onThemeChange}
                />

                <div className="page-container">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
