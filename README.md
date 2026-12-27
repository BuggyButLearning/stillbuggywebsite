# Still Buggy Games

Static site for `stillbuggy.com`. The homepage is `index.html`. The game pages are `furvivors/index.html` and `gravity-prism/index.html`. GitHub Pages can publish the repository root directly. Visitors need no JavaScript to read the site, navigate, open Discord, or play the silent gameplay clips.

## GitHub Pages

1. Put these files in the website repository. Keep the game projects and the private review brief in their existing locations.
2. Under **Settings → Pages**, select **Deploy from a branch**, then choose the publishing branch and `/ (root)`. The `.nojekyll` file lets GitHub publish the static files as-is.
3. Verify ownership of `stillbuggy.com` in GitHub. Set it as the repository's custom domain if it is missing in **Settings → Pages**. The repository's `CNAME` contains the bare domain.
4. At the DNS provider, configure GitHub Pages records for `stillbuggy.com` and point the `www` CNAME to `buggybutlearning.github.io`. Once GitHub accepts the DNS configuration, check both hosts and turn on **Enforce HTTPS**.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Custom domain DNS and HTTPS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Content updates

Each game links to the same public Discord. Add a wishlist link to a game page once its official Steam URL is public. Gameplay clips are silent and use native controls. The videos load on demand. Relative asset and navigation URLs support both a GitHub project path and the custom domain.

Game media comes from the local Furvivors campaign kit and Gravity Prism materials. The bundled Archivo font is covered by [its included license](media/archivo-OFL.txt).
