import { Link } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'

export function Footer() {
  const { content } = useContent()
  const { siteMeta } = content

  return (
    <footer className="site-footer section-pad">
      <div className="site-footer__row">
        <p>
          © {siteMeta.name} {new Date().getFullYear()}. All rights reserved.
        </p>
        <ul className="site-footer__links">
          <li>
            <Link to="/contact">Leave Feedback</Link>
          </li>
          <li>
            <Link to="/contact">Privacy Policy</Link>
          </li>
          <li>
            <Link to="/contact">Terms &amp; Conditions</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
