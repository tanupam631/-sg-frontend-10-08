import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import DashboardContent from '../components/DashboardContent'

export const DashboardPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [linkedinUser, setLinkedinUser] = useState(null)

  useEffect(() => {
    // Check if this is a LinkedIn authentication callback
    const linkedinAuth = searchParams.get('linkedin_auth')
    const userId = searchParams.get('user_id')
    
    if (linkedinAuth === 'success' && userId) {
      console.log('LinkedIn authentication successful for user:', userId)
      
      // Store LinkedIn user data (you can extend this to store in Supabase)
      const userData = {
        id: userId,
        authProvider: 'linkedin',
        authenticatedAt: new Date().toISOString()
      }
      
      setLinkedinUser(userData)
      
      // Store in localStorage for now (replace with proper session management)
      localStorage.setItem('linkedinUser', JSON.stringify(userData))
      
      // Clean up the URL parameters
      navigate('/dashboard', { replace: true })
      
      // TODO: Here you would typically:
      // 1. Send user data to your backend to create/update user record
      // 2. Create a proper session/JWT token
      // 3. Update the authentication context
      // 4. Redirect to appropriate onboarding or main dashboard
    }
  }, [searchParams, navigate])

  return (
    <div className="flex-1 bg-[#040715]">
      <DashboardContent linkedinUser={linkedinUser} />
    </div>
  )
}

export default DashboardPage
