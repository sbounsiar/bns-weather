// This component is rendered when the user navigates to a route that doesn't exist. It simply displays a 404 message.
const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl">Page not found</p>

      <a href="/" className="btn btn-glass">
        Go Home
      </a>
    </div>
  );
};

export default NotFound;
