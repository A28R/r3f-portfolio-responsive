# Ayaan Rege's portfolio

My personal site, live at [ayaanrege.com](https://ayaanrege.com). It is a scrolling 3D page built with React Three Fiber, where an animated avatar follows you through each section.

![The intro section, with a 3D room and the avatar at a desk](docs/preview.webp)

## Sections

About, Skills and Education, Experience, Projects, and Contact.

## Built with

- [React](https://react.dev) and [Vite](https://vitejs.dev)
- [three.js](https://threejs.org), [React Three Fiber](https://github.com/pmndrs/react-three-fiber) and [drei](https://github.com/pmndrs/drei) for the 3D scene
- [Framer Motion](https://www.framer.com/motion/) and [GSAP](https://gsap.com) for animation
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Formspree](https://formspree.io) for the contact form
- [Netlify](https://www.netlify.com) for hosting

## Run it locally

You need [Node.js](https://nodejs.org).

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist`, and `npm run preview` serves that build locally.

## Where things are

| To change | Edit |
| --- | --- |
| Skills, education, experience, projects and social links | The lists in `src/components/Interface.jsx` |
| Menu items | `src/components/Menu.jsx` |
| Avatar position in each section, and the background shapes | `src/components/Experience.jsx` |
| The avatar and its animations | `src/components/Avatar.jsx` |
| The 3D room | `src/components/Office.jsx` |
| Images, models and textures | `public/` |

`blender/` holds the source file for the 3D room. The site doesn't load it.

Adding or removing a section means updating `pages` in `src/App.jsx`, the menu, and the section numbers in `src/components/Experience.jsx`.

## Keeping it fast

- Save images as WebP and resize them first. Phone screenshots are 720 px wide, computer screenshots up to 1440 px, and logos 256 px.
- Keep the color profile when converting a screenshot, or its colors will shift.
- The avatar's five animations are packed in `public/animations/avatar.glb`. The original Mixamo FBX files are in the Git history.
