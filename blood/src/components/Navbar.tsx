
import { Link } from 'react-router-dom'
import { Logo } from '../assets'
/*import Connection from '../pages/auth/Connection'*/
/*import Inscription from '../pages/auth/Inscription'*/
import { useNavigate } from 'react-router-dom'


const Navbar = () => {
  const navigate = useNavigate()
  
  return (
    <div className='navbar'>
        <img src={Logo} alt="logo" width={80} height={80} />
      <ul>
       <Link to='/'> <li>Home</li></Link>
        <Link to='/Patient'><li>Patient</li></Link>
        <Link to='/Donneur'><li>Donneur</li></Link>
        <Link to='/Hopital'><li>Hopital</li></Link>
        
      </ul>
      <div  className='flex gap-6 '>
         <button  onClick={()=> navigate("/Inscription")} className='bg-red-600 text-white px-4 py-2 rounded-2xl font-bold cursor-pointer '>Inscription </button>
      <button  onClick={()=> navigate("/connection")} className='bg-amber-600 text-white px-4 py-2 rounded-2xl font-bold cursor-pointer'>Connection </button>
      
      </div>
      
       </div>
    
  )
}

export default Navbar