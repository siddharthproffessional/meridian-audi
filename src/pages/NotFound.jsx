import Seo from '../hooks/useSeo.jsx';
import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
        <p className="font-display text-display-xl font-700 text-electric-300">404</p>
        <h1 className="mt-4 text-display-md">This road doesn’t lead anywhere</h1>
        <p className="mt-3 max-w-md text-mist">
          The page you’re looking for may have moved or sold. Let’s get you back to the showroom.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/" size="lg">Back to home</Button>
          <Button to="/inventory" size="lg" variant="secondary">Browse inventory</Button>
        </div>
      </Container>
    </>
  );
}
