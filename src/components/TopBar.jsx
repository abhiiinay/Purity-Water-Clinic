import { contact } from '../data/content';
import './TopBar.css';

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <span>Working hours: {contact.hours}</span>
        <span>
          24/7 support: <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
        </span>
      </div>
    </div>
  );
}
