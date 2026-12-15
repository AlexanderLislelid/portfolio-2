export default function Footer() {
  return (
    <footer className="border-t [border-image:linear-gradient(to_right,var(--color-secondary),var(--color-primary))_1] font-mono text-sm text-muted">
      <div className="max-w-300 mx-auto mt-8 mb-4 flex sm:flex-row flex-col sm:justify-between gap-4 px-4 ">
        <p>&copy; 2026 Alexander Lislelid</p>
        <p>Built with Next.js + Tailwind</p>
      </div>
    </footer>
  );
}
