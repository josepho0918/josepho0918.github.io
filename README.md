# Joseph Chen

Personal site built with [Hugo](https://gohugo.io/) and [Blowfish](https://blowfish.page/).

## Preview on Windows

Install Git and Hugo (CI uses Hugo 0.173.2). Clone the site with its pinned
Blowfish submodule. Keep LF line endings in the theme's Go templates on Windows.

```powershell
git -c core.autocrlf=false clone --recurse-submodules https://github.com/josepho0918/josepho0918.github.io.git website
cd website
git -C themes/blowfish config core.autocrlf false
```

For an existing checkout, run these commands from the site root after pulling changes.

```powershell
git -c core.autocrlf=false submodule update --init --recursive
git -C themes/blowfish config core.autocrlf false
```

Start the preview at <http://localhost:1313/> with `hugo server -D`.
Run `hugo --minify` to build the production site in `public/`.

## Edit the site

- Edit the profile and menu in `hugo.toml` and the introduction in `content/_index.md`.
- Update the résumé in `content/cv.md` and the portrait in `assets/img/profile.png`.
- Keep icons and the web app manifest in `static/`.
- Create a post with `hugo new content posts/my-post.md`. Set `draft: false` when ready.

## Update Blowfish

Renovate tracks release tags using the `branch` field in `.gitmodules`.
Review the tag and submodule commit together. For a manual update, fetch the
desired tag in `themes/blowfish`, check it out with `git checkout --detach <tag>`,
and update the tag in `.gitmodules`. Commit both paths together.
Use `git submodule update --init --recursive` to restore the pinned commit.

## Deployment

GitHub Actions builds pull requests and deploys successful builds from `main`
to <https://josepho0918.github.io/>. The Pages source should be GitHub Actions.
