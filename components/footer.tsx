export const Footer = () => {
  return (
    <footer className="mt-20 bg-zinc-900/50  text-gray-300 px-6 md:px-16 py-10 text-sm">
      <div className="flex flex-col md:flex-row justify-between gap-10 mb-8">

        <div className="max-w-xs">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 flex items-center justify-center bg-white/10 rounded">
              ▶
            </div>
            <span className="text-white font-semibold text-lg">
              Rec Sys
            </span>
          </div>

          <p className="text-gray-400">
            Ваша система рекомендаций
          </p>
        </div>

        {/* Discover */}
        <div>
          <h4 className="text-white font-medium mb-3">Discover</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer transition">
              New Releases
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Popular
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Genres
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Collections
            </li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h4 className="text-white font-medium mb-3">Community</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer transition">
              Profile
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Friends
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Ratings
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Forums
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-4 text-gray-500 text-xs gap-2">
        <span>© 2024 Rec Sys. All rights reserved.</span>
        <span>Data provided by TMDB</span>
      </div>
    </footer>
  );
};