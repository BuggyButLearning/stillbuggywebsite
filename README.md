# Still Buggy Games

Static site for `stillbuggy.com`. The homepage is `index.html`. The game pages are `furvivors/index.html` and `gravity-prism/index.html`. GitHub Pages can publish the repository root directly. The homepage shows the two games side by side, stacked on phones. Keep the cover art distinct from the full-screen game page artwork at every breakpoint so navigation is obvious. Visitors can browse both games, switch campaign regions, expand game details and open Discord with JavaScript disabled.

## GitHub Pages

1. Put these files in the website repository. Keep the game projects and the private review brief in their existing locations.
2. Under **Settings → Pages**, select **Deploy from a branch**, then choose the publishing branch and `/ (root)`. The `.nojekyll` file lets GitHub publish the static files as-is.
3. Verify ownership of `stillbuggy.com` in GitHub. Set it as the repository's custom domain if it is missing in **Settings → Pages**. The repository's `CNAME` contains the bare domain.
4. At the DNS provider, configure GitHub Pages records for `stillbuggy.com` and point the `www` CNAME to `buggybutlearning.github.io`. Once GitHub accepts the DNS configuration, check both hosts and turn on **Enforce HTTPS**.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Custom domain DNS and HTTPS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Content updates

Each game links to the same public Discord. Add a wishlist link to a game page once its official Steam URL is public. Relative asset and navigation URLs support both a GitHub project path and the custom domain.

Game media comes from the local Furvivors campaign kit and Gravity Prism materials. The bundled Archivo font is covered by [its included license](media/archivo-OFL.txt).

### Updating the cat lineup

Check each character’s sheet, frame and starting relic in the Furvivors character configuration. Equal image boxes can hide different transparent margins. In [site.css](css/site.css), set each portrait height to 82% times the file height divided by the visible height. Subtract the scaled transparent bottom margin from 6% for the bottom offset. At 1440px and 390px, compare the first and last nontransparent rows across all three cats. Both should align within one CSS pixel.

### Checking the campaign and domain

Keep the region selector in campaign order from PrismFall’s levels/wings.ts. Verify that all twelve labels select the matching illustration and rule with JavaScript disabled. Use the arrow keys to move between regions. When changing the hero copy, check the actions at 320 × 700 as well as desktop widths.

For a certificate warning, check the Pages certificate state and the DNS health of both hosts. A successful HTTP request does not confirm that HTTPS works. Follow [GitHub’s troubleshooting steps](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) if provisioning stalls. Verify both hostnames redirect to the secure canonical URL without losing the page path.
