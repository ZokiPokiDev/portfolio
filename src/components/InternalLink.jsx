import { Link } from 'react-router-dom';

const InternalLink = ({ href, children, ...props }) => (
  (href.startsWith('/') && !href.startsWith('//')) || href.startsWith('#')
    ? <Link to={href.startsWith('#') ? `/${href}` : href} {...props}>{children}</Link>
    : <a href={href} {...props}>{children}</a>
);

export default InternalLink;
