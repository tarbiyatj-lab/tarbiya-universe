# Tarbiya's cartoon universe

    npm install
    npm run dev      # local
    npm run build    # static site in dist/, deploy anywhere (Vercel: framework preset "Vite")

- **What she says, links, map positions:** `src/data.js`
- **How she looks:** the `LOOK` colours at the top of `src/Tarbiya.jsx`
- **Each island:** `src/islands/`
- **CV button:** save your PDF as `public/Tarbiya_Jamil_Technical_PM_CV.pdf` and restart or rebuild. Until that file exists the button emails you a CV request, so it never leads to a 404.

- **Three front doors:** `/` general, `/travel` for Agoda and other travel firms, `/games` for game studios. Openings and quests are in `FRONT` in `src/data.js`.
- **Link to one island:** add its name, like `/games#payrail`.

Keyboard: 0 to 6 teleport, arrows pan, + and - zoom, M shows the whole map.
