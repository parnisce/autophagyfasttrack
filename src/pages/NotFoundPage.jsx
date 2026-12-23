import { Navigate } from 'react-router-dom'

// Unknown URLs send visitors to the homepage. The host still answers these requests with a
// real 404 status (see 404.html), so search engines do not index them as duplicate pages.
export default function NotFoundPage() {
  return <Navigate to="/" replace />
}
