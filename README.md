# CogBioAV Lab website

A static website: no server, no database and no admin login.
To see it on your computer, double-click `index.html`. It works without internet.

## Put it online free with GitHub Pages

1. Create a free account at github.com and turn on two-factor authentication.
2. Create a new **public** repository. If your username is `cogbioavlab`, name it `cogbioavlab.github.io`.
3. Choose **uploading an existing file**, then drag in everything **inside** this folder (not the folder itself). `index.html` must be at the top level.
4. Press **Commit changes**.
5. Open **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
6. After a few minutes the site opens at `https://cogbioavlab.github.io`.

To use cogbioavlab.com, first change the domain account's password and check its DNS records for anything you didn't add. Then enter the domain in **Settings > Pages > Custom domain** and follow GitHub's DNS instructions.

## Change the content

On GitHub, open a file, press the pencil, edit, and commit. Each file starts with instructions.

| To change | Edit |
|---|---|
| Members, alumni, collaborators | `data/members.js` (photos go in `images/members/`) |
| Publications | `data/publications.js` |
| "What you can explore", news, resources, teaching (courses), album | `data/updates.js` (album photos go in `images/album/`) |
| Email, Social menu, hiding empty pages | `data/config.js` |
| About text and research areas | `index.html` |
| Logo | replace `images/logo.png` (full logo) and `images/logo-small.png` (brain only, used in the shrunken menu); both square with transparent corners. `images/favicon.png` is the browser-tab icon |

If a page's lists disappear after an edit, a comma or quotation mark is probably missing. In GitHub, open the file's **History** to restore the last version.

## Credits

Poppins font: SIL Open Font License (`fonts/Poppins-LICENSE.txt`). Icons: Font Awesome Free, CC BY 4.0.
