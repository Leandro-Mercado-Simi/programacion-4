import { Outlet } from 'react-router-dom'
import Navbar from '../../widgets/header/Navbar'

const MainLayout = () => {
    return (
        <div className='min-h-screen flex flex-col'>
            <Navbar />
            <main className='flex1 flex flex-col'>
                <Outlet />
            </main>
        </div>
    )
}

export default MainLayout