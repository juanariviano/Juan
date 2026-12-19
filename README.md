## Portfolio Website

This is a personal portfolio website built with **React.js** and
**Tailwind CSS**.

## Installation

1.  Clone the repository:

    ``` bash
    git clone https://github.com/juanariviano/Juan.git
    ```

2.  Navigate into the project directory:

    ``` bash
    cd Juan
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Start the development server:

    ``` bash
    npm start
    ```

## Build for Production

``` bash
npm run build
```

## Folder structure

```text
src/
  components/
    decor/                 Notebook artwork and pencil cursor
    dialogs/               Shared CV and README dialogs
    layout/                Navigation and footer
    motion/                Shared entrance animations
    sections/              Portfolio sections, including Hackathon Stories
    ui/                    Shared UI components
  context/                 Theme and dialog providers
  data/                    Editable portfolio content
  hooks/                   React hooks
  styles/                  Global styles and Tailwind layers
  utils/                   Shared utilities
public/
  experience/              Employer logos
  hackathons/              Hackathon screenshots
  projects/                Project screenshots and demo videos
  readmes/                 README content shown in portfolio dialogs
archive/                   Earlier prototype and retired project files
```

## Editing content

The main portfolio content is managed in `src/data/`.

| File | What it controls |
|---|---|
| `profile.json` | Name, role, links, CV path, hero bio and hero social chips |
| `availability.json` | Wording for each availability status (`open`, `intern`, `working`, `closed`) |
| `experience.json` | Experience section heading and entries |
| `projects.json` | Project section heading, cards, and their technology tags |
| `hackathons.json` | Hackathon entries, results and Story popup copy |
| `about.json` | About heading, sticky-note stats, facts and the toolbox labels |
| `contact.json` | Contact heading, stamp text, button labels and social links |
| `site.json` | Navbar links, clock time zone, footer text and the wall doodles/posters |

A few conventions:

- Wrap words in `==double equals==` inside `profile.json` → `hero.bio` to give them a highlighter mark.
- Set `profile.json` → `availability` to one of the keys in `availability.json`.
- Project screenshots and optional demo videos belong in `public/projects/`. Set `"image"` and `"video"` to paths such as `"/projects/tally.png"` and `"/projects/tally.mp4"`.
- Hackathon screenshots go in `public/hackathons/`, and employer logos go in `public/experience/`.
- A project's or hackathon entry's `"readme"` value maps to `public/readmes/<readme>.md`.
- Set an optional `badges` list in `projects.json` to show a project's distinctive features on its card. Cards use `tech` for badges by default.
- `{year}` in `site.json` is replaced with the current year.
- A fact in `about.json` with an empty `"value"` is hidden.
