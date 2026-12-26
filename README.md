# Joseph Chen

Personal site built with [Hugo](https://gohugo.io/) and [Blowfish](https://blowfish.page/).

## Preview on Windows

Install Git and Hugo (CI uses Hugo 0.173.0). On a fresh checkout, run this in
PowerShell from the repository root. Skip it if the theme is already installed.

```powershell
git clone --depth 1 --branch (Get-Content .blowfish-version) https://github.com/nunocoracao/blowfish.git themes/blowfish
```

Start the preview at <http://localhost:1313/> with `hugo server -D`.
Run `hugo --minify` to build the production site in `public/`.

## Edit the site

- Edit the profile and menu in `hugo.toml` and the introduction in `content/_index.md`.
- Update the résumé in `content/cv.md` and the portrait in `assets/img/profile.png`.
- Keep icons and the web app manifest in `static/`.
- Create a post with `hugo new content posts/my-post.md`. Set `draft: false` when ready.
- For a ZIP installation, replace the contents of `themes/blowfish` with the
  matching release when updating `.blowfish-version`. For a Git installation,
  update `.blowfish-version`, then run
  `git -C themes/blowfish fetch --depth 1 origin (Get-Content .blowfish-version)`
  and `git -C themes/blowfish checkout --detach FETCH_HEAD`.

GitHub Actions builds pull requests and deploys successful builds from `main`
to <https://josepho0918.github.io/>. The Pages source should be GitHub Actions.
