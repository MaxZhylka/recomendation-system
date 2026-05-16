export const Footer = () => {
  return (
    <footer className="mt-20 border-t border-zinc-200 bg-zinc-50/50 text-zinc-600 dark:border-white/10 dark:bg-zinc-900/50 dark:text-zinc-300 px-6 md:px-16 py-10 text-sm transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between gap-10 mb-8">

        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 flex items-center justify-center bg-zinc-200 text-zinc-900 rounded dark:bg-white/10 dark:text-white">
              ▶
            </div>
            <span className="text-zinc-900 font-semibold text-lg dark:text-white">
              Rec Sys
            </span>
          </div>

          <p className="text-zinc-500 dark:text-zinc-400">
            Ваша система рекомендацій
          </p>
        </div>

        {/* Discover */}
        <div>
          <h4 className="text-zinc-900 font-medium mb-3 dark:text-white">Discover</h4>
          <ul className="space-y-2 text-zinc-500 dark:text-zinc-400">
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              New Releases
            </li>
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Popular
            </li>
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Genres
            </li>
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Collections
            </li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h4 className="text-zinc-900 font-medium mb-3 dark:text-white">Community</h4>
          <ul className="space-y-2 text-zinc-500 dark:text-zinc-400">
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Profile
            </li>
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Friends
            </li>
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Ratings
            </li>
            <li className="hover:text-zinc-900 dark:hover:text-white cursor-pointer transition-colors">
              Forums
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="flex flex-col md:flex-row justify-between items-center border-t border-zinc-200 pt-4 text-zinc-400 text-xs gap-2 dark:border-white/10 dark:text-zinc-500">
        <span>© 2026 Rec Sys. All rights reserved.</span>
        <span>Data provided by TMDB</span>
      </div>
    </footer>
  );
};