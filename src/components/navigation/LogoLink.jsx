import { Link } from 'react-router-dom';

function LogoLink({ className = 'h-11 md:h-[50px]' }) {
  return (
    <Link to="/" className="pressable shrink-0" aria-label="Hollingshead Harbor Home">
      <img
        src="/logo.png"
        srcSet="/logo-380.png 380w, /logo.png 760w"
        sizes="190px"
        alt="Hollingshead Harbor"
        width="760"
        height="200"
        className={`w-auto ${className}`}
      />
    </Link>
  );
}

export default LogoLink;
