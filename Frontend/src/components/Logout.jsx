import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'

export default function Logout() {
    const [,setAuthUser] = useAuth()
    const handleLogout= ()=>{
        try {
            localStorage.removeItem('User')
            setAuthUser(null)
            toast.success('Logout Successfully')
            setTimeout(()=>{
                window.location.reload()
            },1500)
        } catch (error) {
            toast.error('Error'+error.message)
            setTimeout(()=>{},1500)
        }
    }
    return (
        <div>
            <button className='px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer' onClick={handleLogout}>Logout</button>
        </div>
    )
}
