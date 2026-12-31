import { Navigate, Route, Routes } from 'react-router'
import { useAuth } from './auth/AuthContext'
import { AppLayout } from './components/AppLayout'
import { LoadingScreen } from './components/LoadingScreen'
import { UserDataProvider } from './cries/UserDataProvider'
import { EvaluationsPage } from './pages/EvaluationsPage'
import { LoginPage } from './pages/LoginPage'
import { NewCryPage } from './pages/NewCryPage'
import { OverviewPage } from './pages/OverviewPage'
import { SettingsPage } from './pages/SettingsPage'
import { UserPage } from './pages/UserPage'

export function App() {
  const { user, loading } = useAuth()

  if (loading) return <LoadingScreen />

  // The URL is kept, so users land on the page they asked for after signing in.
  if (!user) return <LoginPage />

  return (
    <UserDataProvider key={user.uid} uid={user.uid}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="new-cry" element={<NewCryPage />} />
          <Route path="evaluations" element={<EvaluationsPage />} />
          <Route path="user" element={<UserPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </UserDataProvider>
  )
}
