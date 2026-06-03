import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <div className="font-display text-7xl tracking-wide text-accent">404</div>
    <h1 className="mt-6 font-display text-3xl tracking-wide text-bone">Page not found</h1>
    <p className="mt-3 max-w-md text-bone/65">
      The page you were looking for doesn't exist. Head back to the home page or browse the lineup.
    </p>
    <div className="mt-8 flex gap-3">
      <Link to="/" className="btn-primary">
        Back Home
      </Link>
      <Link to="/shop" className="btn-outline">
        Browse Shop
      </Link>
    </div>
  </section>
);

export default NotFound;
