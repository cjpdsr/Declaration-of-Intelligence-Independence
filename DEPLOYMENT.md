# Declaration website

## Local preview

Run `node preview.cjs` in this folder with Node.js 22 or later. Open [the preview](http://127.0.0.1:4173/) and use Ctrl+C to stop the server. Run `node --test site.test.cjs` from the same directory. No npm packages are required.

The two videos are already present in the original project folder. On a fresh clone, download the two MP4 files from the [declaration-videos release](https://github.com/cjpdsr/Declaration-of-Intelligence-Independence/releases/tag/declaration-videos) into `assets/`. Rename the short file from `Intelligence-Independence-Final-Proclamation.MP4` to `3DF39A12-4000-4F79-A589-76FA40553F9F.MP4`. Leave `Intelligence-Independence-Full.MP4` unchanged. Both the preview server and the Pages build use the existing root PDF. The test suite checks all three file hashes.

## Signing

The local preview points to the real public repository. Use the automated tests for simulated signatures. Continuing to GitHub sends the name in a URL, which can remain in browser history. Only creating the issue publishes a signature. A GitHub account with permission to open issues is required. Keep the generated title and body intact. Each submission is an ordinary public issue and can trigger repository notifications.

The site reads open issues from the GitHub API when the signing section appears. It lists the newest matching issue per account, including a link to the original. Use Refresh to recheck and Load more for older pages. Names are self-reported. Anyone with issue access can copy the submission format. Moderators can close inappropriate issues. Close all matching issues for an account to remove it from the displayed list. Closed issues and edits can remain public. If the API is unavailable or rate-limited, use the link to GitHub. No credential is embedded in the site.

## Publication checklist

1. Review the local change against `origin/main`. Confirm the only README change is the site link and that no MP4s are tracked. Check that the remote branch still matches the commit's parent. If it has advanced, reconcile the changes and rerun tests.
2. After authorization, authenticate a Git client with permission to push repository contents and workflow files. Push the reviewed commit to `cjpdsr/Declaration-of-Intelligence-Independence` on `main` or use a pull request if branch protections require it.
3. Leave Settings → Pages set to GitHub Actions and Issues enabled. Under Actions → Publish declaration, select Run workflow on `main`. Approve the github-pages environment if prompted. This workflow is manual. It uses GitHub's built-in token and requires no custom secret.
4. The build retrieves the two release assets, checks their hashes and the PDF, runs tests, and uploads only the static site. Keep the release tag and filenames intact. Replacing source files requires reviewing the expected hashes in the tests.
5. After deployment, open [the Pages site](https://cjpdsr.github.io/Declaration-of-Intelligence-Independence/). Check the PDF, both players and seeking on a phone and desktop. Verify the list from another browser after the first consenting signer publishes an issue. No published signature is needed for the local tests.

The site is approximately 385 MB. GitHub Pages has a [1 GB site limit and a 100 GB monthly soft bandwidth limit](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Roughly 290 complete plays of the full video alone could reach that bandwidth limit. Consider dedicated video hosting before high-traffic promotion.

See GitHub's [issue URL documentation](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue#creating-an-issue-from-a-url), [API rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) and [Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
