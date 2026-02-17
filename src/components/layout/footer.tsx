"use client";

export function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-slate-200/50 dark:border-slate-800/50">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-slate-500 dark:text-slate-500">
          &copy; {new Date().getFullYear()} Om Bhambale. Built with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
