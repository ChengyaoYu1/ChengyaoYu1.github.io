# Chengyao Yu

[Jekyll source for the academic homepage](https://chengyaoyu1.github.io/)

## Updating content

- Edit the biography, news, academic services, awards and education in `_pages/about.md`.
- Add a Markdown file in `_publications/` to list a paper. Use an existing record as a template. The list uses the year of `date` and sorts newest first. Set `selected: true` to also show the paper on the homepage.
- Keep the authors in citation order in `citation`. Use commas between authors. The site underlines Chengyao Yu and preserves contribution symbols.
- Use `paperurl` for a PDF and `htmlurl` for a publication page. For an arXiv PDF, the abstract link is automatic. Omit both fields for a paper without a public link.
- Add courses and talks in `_teaching/` and `_talks/`. Edit navigation in `_data/navigation.yml`.
- Contact links and the portrait filename are in `_config.yml`. The portrait is framed by the `.portrait` rules in `assets/css/academic.css`.

## Local development

Install Ruby and Bundler, then run these commands from the root of this repository.

```sh
bundle install
bundle exec jekyll serve --livereload
```

Visit <http://localhost:4000>. The active layout is `_layouts/academic.html`. It loads `assets/css/academic.css` and `assets/js/academic.js` directly. No JavaScript build step is needed.

## Credits

This site retains the [Academic Pages](https://github.com/academicpages/academicpages.github.io) Jekyll collections. Its layout takes inspiration from [Tian Bai’s website](https://tian-bai.github.io/) and [al-folio](https://github.com/alshedivat/al-folio). The locally hosted Roboto files are distributed under the [SIL Open Font License](assets/fonts/roboto-OFL.txt). Profile icons use the existing Font Awesome and Academicons fonts.
