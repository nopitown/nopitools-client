# Personal generation dashboard implementation plan

Build a local dashboard with two tools. **Icon Me** turns an icon description into an image preview. **Post Me** takes the slug of an existing local post and shows the text and image returned by the API, ready to use together.

## Required stack

Build the React and TypeScript app with [TanStack Start](https://tanstack.com/start/latest) and use `@ui-sdk/react` in the dashboard. Apply all styling exclusively through Tailwind CSS utilities, including responsive layout, typography, image sizing, focus indicators and loading states.

## Dashboard layout

Open the dashboard on Icon Me. A sidebar links to Icon Me and Post Me, with a compact navigation row on narrow screens. Each tool has its own URL, a labeled input, a submit button and a result area immediately below the form.

| Tool | What you enter | What you get |
| --- | --- | --- |
| Icon Me | A description such as “a blue notebook with a bookmark” | A preview of the icon returned for that description |
| Post Me | A local post slug such as `building-my-dashboard` | Selectable text with its original line breaks, a **Copy text** button and the accompanying image |

## Desktop mockup

Both views use the same dashboard shell. The examples show a successful response from the local API. The arrow marks the active tool.

**Icon Me**

```text
┌─────────────┬──────────────────────────────────────┐
│ Dashboard   │ Icon Me                              │
│             │                                      │
│ › Icon Me   │ Describe your icon                   │
│   Post Me   │ ┌──────────────────────────────────┐ │
│             │ │ A sun with eight golden rays     │ │
│             │ └──────────────────────────────────┘ │
│             │ [ Generate icon ]                    │
│             │                                      │
│             │ Generated icon                       │
│             │ ┌─────────────┐                      │
│             │ │      ☀      │                      │
│             │ └─────────────┘                      │
└─────────────┴──────────────────────────────────────┘
```

**Post Me**

```text
┌─────────────┬──────────────────────────────────────┐
│ Dashboard   │ Post Me                              │
│             │                                      │
│   Icon Me   │ Local post slug                      │
│ › Post Me   │ ┌──────────────────────────────────┐ │
│             │ │ first-light                      │ │
│             │ └──────────────────────────────────┘ │
│             │ [ Generate post ]                    │
│             │                                      │
│             │ Post text               [ Copy text ]│
│             │ ┌──────────────────────────────────┐ │
│             │ │ First light on the ridge.        │ │
│             │ │                                  │ │
│             │ │ We reached the summit at dawn.   │ │
│             │ └──────────────────────────────────┘ │
│             │ Post image                           │
│             │ ┌──────────────────────────────────┐ │
│             │ │                    ☀             │ │
│             │ │       /\        /\               │ │
│             │ │ _____/  \______/  \_____________ │ │
│             │ └──────────────────────────────────┘ │
└─────────────┴──────────────────────────────────────┘
```

## Implementation checklist

- [ ] **Set up the app.** Scaffold TanStack Start for React, integrate `@ui-sdk/react` using its documented exports and configure Tailwind CSS.
- [ ] **Connect the local API.** Confirm the service address, request methods, endpoint paths, field names and image format against an example response from each endpoint. Set the API address in local configuration. Keep request and response handling in `src/features/generation/generate.ts` so both screens use the same connection and error handling. If the service returns relative image URLs, resolve them against the API address.
- [ ] **Build the dashboard shell.** Add shared navigation in `src/components/DashboardLayout.tsx` and routes for `/icon-me` and `/post-me`. Verify that each tool opens directly and browser back and forward switch between them.
- [ ] **Build Icon Me.** Send the description when the user selects **Generate icon**. Show progress while waiting and display the returned image at its original aspect ratio.
- [ ] **Build Post Me.** Submit the slug to the post endpoint and render both parts of its response. Copy the exact returned text to the clipboard and show **Copied** after a successful copy. Keep the text selectable for manual copying if clipboard access fails.
- [ ] **Handle unsuccessful requests.** Prevent blank and duplicate submissions while a request is pending. Preserve the input on failure and allow retry. Show a clear message for an unavailable API, unknown slug or failed image load. Keep returned post text usable if its image fails.
- [ ] **Verify the finished app.** Run type checking and the production build. Exercise each workflow against the local API, paste a multiline post into a plain-text editor and compare it with the response. Check keyboard navigation, narrow-screen layout and retry after a failed request.

## Integration details still needed

The API lives separately from this client. Its address, endpoint definitions and sample responses are the remaining inputs for live integration. Until those are available, sample responses can be used to verify the dashboard interactions.
