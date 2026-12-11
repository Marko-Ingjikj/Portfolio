const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <div className="bg-color-surface border-color-border border-b px-10 py-2 flex items-center justify-center">
      <span>© {currentYear} Marko Ingjikj</span>

      <div>
        <span>Github</span>
        <span>LinkedIn</span>
        <span>Email</span>
      </div>
    </div>
  );
}
