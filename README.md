
# GameGear Astro Web

GameGear is a modern Astro-based web app for gaming peripheral recommendations. Features include:

- Responsive layout with separate category pages (Headset, Controller, Monitor, Keyboard, Mouse, PC Build)
- Animated dark/light mode toggle with custom switch (sun/moon, stars, clouds)
- Smooth, high-FPS animations using [motion.dev](https://motion.dev/) (`@motionone/dom`, Framer Motion API)
- Product data loaded from JSON
- Tailwind CSS for utility-first styling

## 🚀 Project Structure

```
astro.config.mjs
package.json
postcss.config.cjs
tailwind.config.cjs
tsconfig.json
public/
src/
	assets/
	components/
		Navbar.astro
		ProductCard.astro
		CategoryHeader.astro
		Footer.astro
	data/
		peripherals.json
	layouts/
		BaseLayout.astro
	pages/
		index.astro
		headset.astro
		controller.astro
		monitor.astro
		keyboard.astro
		mouse.astro
		pc.astro
	styles/
		global.css
```

## 🧞 Commands

All commands are run from the root of the project:

| Command            | Action                                           |
|--------------------|-------------------------------------------------|
| `npm install`      | Installs dependencies                            |
| `npm run dev`      | Starts local dev server at `localhost:4321`      |
| `npm run build`    | Build your production site to `./dist/`          |
| `npm run preview`  | Preview your build locally, before deploying     |
| `npm run astro ...`| Run CLI commands like `astro add`, `astro check` |

## ✨ Features

- **Dark/Light Mode**: Custom animated toggle with sun, moon, stars, and clouds. Theme is persisted and respects system preference.
- **Motion Animations**: All content and UI elements use [motion.dev](https://motion.dev/) (Framer Motion API for the web) for smooth, spring-based, 60fps animations.
- **Responsive Design**: Fully mobile and desktop friendly.
- **Category Routing**: Each product category has its own page and layout.

## 📦 Dependencies

- [Astro](https://astro.build/) ^5.17.0
- [@motionone/dom](https://motion.dev/) ^10.18.0
- [Tailwind CSS](https://tailwindcss.com/) ^3.3.5

---

For more, see [Astro documentation](https://docs.astro.build) and [motion.dev docs](https://motion.dev/).
