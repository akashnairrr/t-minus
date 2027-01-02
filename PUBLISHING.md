# Publishing

Work goes to `dev` first, is tried on the test copy, and then goes to `main`, which is the live game.

## Normal work

1. Open a pull request with base `dev`, and merge it. The test copy publishes itself.
2. Try it at the test address.
3. **Actions → Publish dev to live → Run workflow** (branch `main`). It checks `dev` merged into `main`, then
   opens a pull request from `dev`, or refreshes the open one. If a check fails, it opens nothing.
4. Read the pull request and merge it with **Create a merge commit**. That publishes the live site and judge.

## Urgent fix (hotfix)

1. Branch from `main`, with `hotfix` in the branch name, and open a pull request into `main` with `hotfix` in
   its title. Merging it publishes.
2. Bring it back: open a pull request with base `dev` and compare `main`, and merge it with **Create a merge
   commit**, so that `dev` has the fix too.

## What holds the rule up

- `.github/workflows/main-rule.yml` fails any other pull request into `main`.
- It blocks nothing by itself. The branch ruleset on `main` has to require the check named `main-rule`, allow
  only merge commits and not require a linear history.
- The check is read from the pull request's own copy of the file, so look twice at a change under `.github/`.
- **Settings → Actions → General → Allow GitHub Actions to create and approve pull requests** has to be on,
  or step 3 cannot open the pull request.
