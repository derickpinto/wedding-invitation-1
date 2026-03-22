import { Navigate, Route, Routes } from 'react-router-dom'
import { DEFAULT_INVITATION_SLUG } from './data/invitations'
import { InvitationPage } from './pages/InvitationPage'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={`/invite/${DEFAULT_INVITATION_SLUG}`} replace />}
      />
      <Route path="/invite/:slug" element={<InvitationPage />} />
      <Route
        path="*"
        element={<Navigate to={`/invite/${DEFAULT_INVITATION_SLUG}`} replace />}
      />
    </Routes>
  )
}

export default App
