import { useClerk } from '@clerk/clerk-react'
import { useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'
import { Button } from '@/components/ui/button'

export default function LogoutButton() {
  const { signOut } = useClerk()
  const dispatch = useDispatch()

  // console.log('logout');

  const handleLogout = async () => {
    await signOut()        //  logout (session + token)
    dispatch(logout())     // clear redux (optional cleanup)
  }

  return <Button size={'sm'} variant={'destructive'} className='w-full' onClick={handleLogout}>Logout</Button>
}
