const PagePlaceholder = ({ title, description }) => {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-600">{description}</p>
    </section>
  );
};

export default PagePlaceholder;
