// sync clerk user with db

import { useEffect } from 'react'
import { useUser } from '@clerk/clerk-react'
import { useDispatch } from 'react-redux'
import { createUserThunk, fetchAuthUserThunk } from '../features/auth/authThunks'
import { type AppDispatch } from '../app/store'
import { Spinner } from '@/components/ui/spinner'

export default function AfterAuth() {
  const { user: clerkUser, isLoaded: isCheckComplete } = useUser()  // user is undefined, isLoaded is false by default, after check complete it becomes true

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    // console.log('AfterAuth effect triggered');
    // console.log(isCheckComplete, clerkUser);
    
    // below line works only if clerk not complete checking auth status && user is not loaded/authenticated
    if (!isCheckComplete || !clerkUser) return

    // used to connect db with clerk
    const syncUser = async () => {
      try {
          const dbUser = await dispatch(
            fetchAuthUserThunk(clerkUser.id)
          ).unwrap()   

          // console.log(Object.keys(dbUser));

          if (!dbUser) {
            await dispatch(
              createUserThunk({
                clerkUserId: clerkUser.id as string,
                email: clerkUser.primaryEmailAddress?.emailAddress as string,
              })
            ).unwrap()
          }
      } catch (error) {
          console.log(error);
      }
    }

    if(isCheckComplete && clerkUser.id) {
      // console.log('syncing user...');
      syncUser()
    }
  }, [isCheckComplete, clerkUser]) // eslint-disable-line react-hooks/exhaustive-deps

  return <div className='h-dvh w-dvw flex justify-center items-center text-xl'> <Spinner className='me-3' /> <p>Setting up your account...</p></div>
}


/* 
  By default, isLoaded is false
    isLoaded: false = checking
    isLoaded: true = check completed
*/

/* 
  email - user?.primaryEmailAddress?.emailAddress
  id - user?.id
  name - user?.fullName
*/

/* 
  flow

  user         isLoaded   status
  undefined    false      App loading, clerk checking
  null         true       App loaded, clerk checked
  data/true    true       After login/registration

*/