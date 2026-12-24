# Open Graph Creation

Design a link preview around the reason someone would open the page. This agent skill creates the image, connects it to the page metadata and checks what a social crawler receives. The project owns the files and rendering code.

## Quick start

```text
npx skills add gvastethecreator/opengraph-creation-skill
```

For a manual install, copy [the skill folder](SKILLS/opengraph-creation) into the directory your agent loads. Try this request in a website project.

> Create a share card for our home page. Use something distinctive from the product, show me the result at phone size and wire it into the site. Check the HTML and image a crawler would receive.

## Published examples

These 1200 × 630 PNGs are the images served by the linked sites. Each uses a different way to tell the reader what to expect.

### [TokenUsage](https://tokenusage.gvaste.dev/)

The app tracks AI coding costs. Its mascot counts translucent tokens beside a curling receipt, turning a spending report into a question a developer might actually ask.

[![The TokenUsage mascot counts mint cubes beside a receipt. Where did my tokens go?](examples/tokenusage.png)](https://tokenusage.gvaste.dev/)

### [Rollercoaster Bench](https://benchmark.gvaste.dev/)

GPT-6.3 Astra and Claude Fable 5.2 received the same prompt. The split frame pairs real views from their rides so readers can pick a favorite before trying both.

[![Which one is better? Astra races past a pagoda while Fable crosses a lake through glowing gates.](examples/rollercoaster-bench.png)](https://benchmark.gvaste.dev/)

### [Cozy Studio](https://gvastethecreator.github.io/cozy-studio/)

Three prints from the studio's gallery show how the same giant cat changes across visual styles. The short line beside them tells readers the studio runs locally.

[![Three overlapping prints of a giant cat above a city illustrate Cozy Studio, a local AI image studio.](examples/cozy-studio.png)](https://gvastethecreator.github.io/cozy-studio/)

## Preview and update the site

The [landing page](docs/) uses plain HTML, CSS and JavaScript. From the repository root, run `python -m http.server 4389 --bind 127.0.0.1 --directory docs` and open [the local preview](http://127.0.0.1:4389/). No build is required.

GitHub Pages serves [the project site](https://gvastethecreator.github.io/opengraph-creation-skill/) from the `/docs` folder on `main`. To update it, edit the files in `docs/`, preview the changes and push to `main`. Keep asset paths relative. When changing an example, refresh its WebP copy in `docs/assets/` and check the printed card, playground and [social image](docs/assets/share.jpg).

See the [skill instructions](SKILLS/opengraph-creation/SKILL.md) and [MIT license](LICENSE).
