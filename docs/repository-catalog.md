# Repository catalog & maintenance plan

Updated: 2026-12-01

This is a **proposed** GitHub metadata plan, not a record of applied GitHub Topics or renamed repositories. Existing repository paths, visibility, branches, source files and deployment URLs are retained. The connected GitHub interface supports content updates, but not repository-name or Topics administration.

## Naming principles

- Keep `Ryemso` (profile README) and `Portpolio` (published GitHub Pages URLs).
- Keep active application/deployment names, including `The-Liquidation-of-Penny`, `cat_hero_boss_reward`, and `my_little_office`, until a separate migration with URL and integration checks.
- Favor descriptive README titles instead of renaming established repository paths.
- Consider renaming confusing legacy repositories only after checking Pages, remotes, automation and incoming links. In particular, verify BaekjoonHub before changing `code_test`.
- Preserve existing Topics when adding the suggestions below. Do not change visibility or recreate old repository names to force redirects.

## Repository metadata recommendations

| Repository (current) | Category | Name recommendation | Suggested Topics (not yet applied) |
|---|---|---|---|
| Ryemso | Profile / Learning | Keep | portfolio, data-analytics, machine-learning, learning-notes |
| R | Empty / Private | Keep; no initialization or deletion | r, learning |
| tableau-cardgame | Application | Keep | tableau, javascript, memory-game, web-development |
| descarte_word | Application | Consider hidden-word-game | javascript, word-game, web-development |
| - | Application | Consider number-sequence-memory-game | javascript, memory-game, web-development |
| heat-demand-forecasting | AI/ML | Keep | time-series, forecasting, deep-learning, tensorflow, data-validation |
| cognitive-impairment-prediction | AI/ML | Keep | machine-learning, classification, imbalanced-data, optuna, scikit-learn |
| code_test | Learning | Keep pending BaekjoonHub check; coding-test-practice candidate | algorithms, python, sql, coding-test, problem-solving |
| The-Liquidation-of-Penny | Application | Keep | game-development, javascript, roguelite, game-analytics, browser-game |
| Portpolio | Portfolio | Keep | portfolio, resume, github-pages, data-analytics, machine-learning |
| Binance_Auto | Research / Automation | Keep | backtesting, quantitative-research, python, paper-trading, data-engineering |
| olist-ecommerce-analytics | Analytics | Keep | data-analysis, ecommerce, pandas, tableau, business-analytics |
| lendingclub-credit-risk | AI/ML / Analytics | Keep | credit-risk, machine-learning, classification, xgboost, shap |
| Hanwoo_ranke | AI/ML | Consider hanwoo-grade-prediction after link audit | machine-learning, catboost, xgboost, feature-engineering, classification |
| cat_hero_boss_reward | Applied AI / Data | Keep | ocr, computer-vision, data-collection, supabase, python |
| my_little_office | AI Agent | Keep | ai-agents, workflow-automation, sqlite, python, codex |
| Port-Problem-Solving | AI/ML Research | Keep; public case study remains canonical | entity-matching, information-retrieval, embeddings, reranking, machine-learning |

## Evidence links

Private repositories must not be described as publicly reviewable. Their existing links may be retained with an access-required label. The public vessel and DARE case studies remain the preferred evidence for recruiters. Do not publish private source files or change visibility as part of metadata maintenance.

## Verification checklist

Before a rename: inspect Pages settings, external references, local remotes, CI workflow dependencies, integrations, and current repository permissions. After a rename: verify repository redirect, Pages URLs, archive/resume links, remotes and automated integrations. Test application pages; keep old URLs documented. For Topics, merge proposed tags with current tags instead of replacing unrelated ones.

README updates are separate from repository metadata changes. Original experiment documentation and source histories remain in the original repositories.
