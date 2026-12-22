# blah blah blah

Brand website for the blah blah blah makgeolli brewing kit. Static site, served with GitHub Pages.

- `index.html`: English site (`/`). English only, no Korean text.
- `ko/index.html`: Korean site (`/ko/`). Korean only, apart from the brand name.
- `site.css`, `site.js`: shared by both. The page's `lang` picks the inquiry form's wording in `site.js`.
- (Not linked for now: they still show the old bottle, three-night method.) `howto.mp4` and `img/poster.jpg` (English), `howto-ko.mp4` and `img/poster-ko.jpg` (Korean).
- `img/need-en.jpg`, `img/need-ko.jpg`: the "what you need" posters.

When a fact changes (recipe, price, kit contents), change it in both pages.

To set the inquiry email, edit `CONTACT` in `site.js`.
