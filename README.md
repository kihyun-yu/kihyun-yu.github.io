# Kihyun Yu

Personal academic homepage built with Next.js and Tailwind CSS.

## Content

- Personal/site metadata and navigation: `data/website.config.ts`
- About text: `data/home/About.mdx`
- Home page lists: `data/home/*.ts`
- Publications: `data/publications/Publications.bib`
- Profile image: `data/assets/profile.jpg`
- CV: [LaTeX source](cv/cv.tex) and [published PDF](cv.pdf)

## Updating the CV

Edit `cv/cv.tex`, including the revision date in `\cvheader`. The CV has its own
publication list, independent of the website's BibTeX file. Layout and typography
are in `cv/cvstyle.sty`.

With Make and a TeX distribution that includes pdfLaTeX and latexmk (such as
MacTeX or TeX Live), run this from the repository root.

```bash
make cv
```

The build runs in `cv/build/` and replaces the root `cv.pdf` only on success.
Review the PDF and commit it alongside the source changes. GitHub Pages serves
the committed PDF.

## Development

```bash
pnpm install
pnpm run dev
```

## Deployment

The GitHub Pages workflow builds the static site and copies `cv.pdf` to the exported site root.
