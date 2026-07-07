# Bryan Zhang Portfolio

Simple static personal website for Bryan Zhang. No framework, build step, or
package install is required.

## Update Content

Project and contact content lives in:

```text
assets/content.js
```

Edit these sections when your work changes:

- `projects`
- `links`

Main page copy lives directly in:

```text
index.html
```

## Update Resume

Replace this file with the latest resume PDF:

```text
assets/BryanZhangResume.pdf
```

Keep the same filename if you want the existing resume links to keep working.

The resume lives in `assets/` because this is a static site. Anything the browser
needs to download directly, such as PDFs, images, scripts, and other files, can
live there.

## Update Images

The hero portrait is:

```text
assets/portrait.jpg
```

The browser tab icon, also called a favicon, is:

```text
assets/favicon.svg
```

## Open Locally

Open `index.html` in a browser, or run a local server from this folder:

```text
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```
