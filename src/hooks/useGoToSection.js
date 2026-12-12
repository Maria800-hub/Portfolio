import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToId } from '../lib/scroll'

/**
 * Returns goTo(id). On the home route it smooth-scrolls to the section;
 * from any other route it navigates home (ScrollManager then scrolls to the hash).
 */
export default function useGoToSection() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return useCallback(
    (id) => {
      if (pathname === '/') scrollToId(id)
      else navigate({ pathname: '/', hash: id === 'home' ? '' : `#${id}` })
    },
    [pathname, navigate],
  )
}
