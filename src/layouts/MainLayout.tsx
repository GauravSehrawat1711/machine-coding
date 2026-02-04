import { Outlet, NavLink, useLocation } from 'react-router-dom';
import Dashboard from '../pages/Dasboard';

const MainLayout = () => {
    const location = useLocation();
    const isLanding = location.pathname === '/';

    return (
        <>
            <header style={styles.header}>
                <h1 style={styles.title}>Machine Coding</h1>

                <nav>
                    <NavLink
                        to="/"
                        style={({ isActive }) =>
                            isActive ? styles.activeLink : styles.link
                        }
                    >
                        Dashboard
                    </NavLink>

                </nav>
            </header>

            <main style={styles.main}>
                {isLanding ? <Dashboard /> : <Outlet />}
            </main>
        </>
    );
};

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: '#fff',
    },
    title: {
        margin: 0,
        fontSize: '20px',
        fontWeight: 600,
    },
    link: {
        marginLeft: '16px',
        textDecoration: 'none',
        color: '#374151',
        fontWeight: 500,
    },
    activeLink: {
        marginLeft: '16px',
        textDecoration: 'none',
        color: '#2563eb',
        fontWeight: 600,
    },
    main: {
        padding: '24px',
    },
};
export default MainLayout;
