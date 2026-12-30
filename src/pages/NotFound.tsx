const NotFound = () => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-start justify-center px-5 sm:px-8">
    <h1 className="title-lg">This page doesn't exist</h1>
    <p className="mt-4 text-lg text-muted-foreground">The link may be old, or the address mistyped.</p>
    <a href="/" className="btn btn-main mt-8">
      Go to the home page
    </a>
  </main>
);

export default NotFound;
