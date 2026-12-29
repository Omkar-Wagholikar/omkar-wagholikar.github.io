<div align="center">
<img alt="Portfolio" src="https://github.com/dillionverma/portfolio/assets/16860528/57ffca81-3f0a-4425-b31d-094f61725455" width="90%">
</div>

# Portfolio [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdillionverma%2Fportfolio)

Built with next.js, [shadcn/ui](https://ui.shadcn.com/), and [magic ui](https://magicui.design/), deployed on Vercel.

# Features

- Setup only takes a few minutes by editing the [single config file](./src/data/resume.tsx)
- Built using Next.js 14, React, Typescript, Shadcn/UI, TailwindCSS, Framer Motion, Magic UI
- Includes a blog
- Responsive for different devices
- Optimized for Next.js and Vercel

## Achievement photos

To download Nexus 2.0 and Impetus and Concepts photos from
[Shantanu Wable’s portfolio](https://shxntanu.vercel.app/), run

```sh
python3 -m pip install "Pillow>=11.3" beautifulsoup4
npm run photos:download
```

Review the originals under `achievement-photos/` and run `npm run photos`
to generate the site images. To supply copied image URLs from that site
directly, use `npm run photos:download -- --event nexus-2025 'URL1' 'URL2'`.
Use `impetus-2025` for Impetus and Concepts. Repeat downloads of identical
images reuse the same files.

### Local photos

Install Pillow once with `python3 -m pip install "Pillow>=11.3"`. Run
`npm run photos` to create a local folder for each `photoFolder` entry in
`src/data/resume.tsx`. Put the original files in the appropriate folder.

- `achievement-photos/impetus-2025/`
- `achievement-photos/nexus-2025/`
- `achievement-photos/foss-2026/`
- `achievement-photos/indiafoss-2026/`
- `achievement-photos/indiafoss-2025/`
- `achievement-photos/sih-2023/`
- `achievement-photos/codebreak-4/`
- `achievement-photos/innovation-2025/`

Run `npm run photos` again to generate optimized WebP photos and previews.
JPEG, PNG, WebP and AVIF files are processed in filename order. Each nonempty
folder replaces its gallery, so keep all photos for the event together.
Empty folders leave existing galleries unchanged.

Commit the generated files in `public/achievements/`. Originals stay out of
Git. To remove an entire gallery, delete its generated folder and move the
originals out of the input folder.

# Getting Started Locally

1. Clone this repository to your local machine:

   ```bash
   git clone https://github.com/dillionverma/portfolio
   ```

2. Move to the cloned directory

   ```bash
   cd portfolio
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start the local Server:

   ```bash
   pnpm dev
   ```

5. Open the [Config file](./src/data/resume.tsx) and make changes

# License

Licensed under the [MIT license](https://github.com/dillionverma/portfolio/blob/main/LICENSE.md).
