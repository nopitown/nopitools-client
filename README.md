# Nopitools Client

A local dashboard for generating icons and posts with the Nopitools API. Use it along with [nopitools](https://github.com/nopitown/nopitools), which provides the API. All assets are meant to be served from local files: the dashboard reads the images the API writes to disk instead of fetching them from a remote host.

It is built with TanStack Start, React, and TypeScript. It uses `@ui-sdk/react` for controls, Tailwind CSS for styling, and TanStack Query for mutations.

![Post Me dashboard with the post ID field, template choices, generated posts, and the infographic assets panel](docs/images/post-me.png)

![Icon Me dashboard with the icon description field and a gallery of generated icons](docs/images/icon-me.png)

## Run locally

The client has been tested with Node.js 26 and npm. Start the [nopitools](https://github.com/nopitown/nopitools) API separately. The dashboard server needs read access to the directory where the API stores images.

1. Run `nvm install` and `nvm use` to select the Node.js version in `.nvmrc`, then install dependencies with `npm ci`. This also installs the Lefthook pre-commit hook.
2. If you don't have a `.env` file yet, copy the template with `cp .env.example .env`.
3. Set the three variables in `.env`.

   | Variable        | Value                                                                                      |
   | --------------- | ------------------------------------------------------------------------------------------ |
   | `LOCAL_API_URL` | Base URL of the API, for example `http://localhost:8000`.                                  |
   | `API_SECRET`    | Secret shared with the API. The dashboard server sends it in the `X-Client-Secret` header. |
   | `API_DATA_DIR`  | Absolute path to the API data directory that contains the `output/` folder.                |

4. Run `npm run dev` and open the URL that Vite prints in the terminal.

## Routes

### Dashboard

| Path       | Purpose                  |
| ---------- | ------------------------ |
| `/`        | Redirects to `/icon-me`. |
| `/icon-me` | Icon Me dashboard.       |
| `/post-me` | Post Me dashboard.       |

### Dashboard API

The browser sends requests to the dashboard's same-origin API routes. The dashboard server forwards requests to Nopitools using `LOCAL_API_URL` and adds the `X-Client-Secret` header server-side, so the secret stays out of browser code and requests. The server also converts API output paths into browser URLs and serves the generated images from the shared local output directory.

| Method | Path                  | Purpose                                     |
| ------ | --------------------- | ------------------------------------------- |
| GET    | `/api/icon-me`        | List generated icon runs.                   |
| POST   | `/api/icon-me`        | Generate icons.                             |
| GET    | `/api/post-me`        | List generated post runs.                   |
| POST   | `/api/post-me`        | Generate a post draft and infographic.      |
| GET    | `/api/post-me/assets` | List infographic templates and accessories. |
| GET    | `/api/files/<path>`   | Serve a generated image from local storage. |

## Use the dashboard

- **Icon Me** (`/icon-me`). Describe the icons you want to generate, one per line, and click **Generate icons**. Each line is one variation and uses one unit of quota. The API limits how many variations it accepts per request. Below the form, **Generated icons** lists the generated icons, newest first, with the description of each one.
- **Post Me** (`/post-me`). Enter the post ID in Directus, choose an infographic template, and click **Generate post**. If the collection uses the slug as its primary key, enter the slug. Each template comes with its own design, instructions, and the accessories it needs. The dashboard shows the draft and the infographic. **Copy text** copies the draft with its line breaks. Below, **Generated posts** lists the generated posts, newest first. Opening one shows the template and accessories used, the draft (which you can also copy), and the infographic. In the collapsible right side panel, **Infographic assets** shows what Post Me uses to create the infographic: the general instructions, the templates with their instructions, and the accessories.

## Update the API client

When the API changes, update the [OpenAPI contract](src/api/openapi.json) and run `npm run codegen`. The generator writes and formats the HTTP client and the TanStack Query hooks in [src/api/generated/](src/api/generated/). You can check that they match the contract with `npm run codegen -- --check`.

## Development commands

| Command                                   | Purpose                                                  |
| ----------------------------------------- | -------------------------------------------------------- |
| `npm run lint` / `npm run lint:fix`       | Check the code with ESLint or apply its automatic fixes. |
| `npm run format` / `npm run format:check` | Apply Prettier formatting or check it.                   |
| `npm run typecheck`                       | Check types with TypeScript.                             |
| `npm run build`                           | Build the client and server for production.              |

Lefthook runs ESLint and Prettier before each commit. Google Cloud Build runs both checks from `cloudbuild.yaml`. Configure a Cloud Build trigger for the GitHub repository to run the checks on pull requests.
