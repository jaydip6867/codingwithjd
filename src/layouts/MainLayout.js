import React, { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import './MainLayout.css'
import Footer from '../components/Footer'

function MainLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app">
            <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
            <div className="layout">
                <Sidebar
                    open={sidebarOpen}
                    closeSidebar={() => setSidebarOpen(false)}
                />
                <main className='content'>
                    <Outlet />
                </main>
            </div>
            <Footer />
        </div>
    )
}

export default MainLayout;