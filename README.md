# Adhithiyan PV - Portfolio Website

A modern, premium, dark-themed personal portfolio website built for a Web Developer & AI Engineer. The design focuses on minimalism, smooth animations, and a glassmorphic aesthetic to create a highly professional user experience.

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: Custom SVG components (Lucide-inspired)

## 🌟 Key Features

- **Dark Mode & Glassmorphism**: Deep black background (`#0a0a0a`) paired with frosted glass cards and navbars.
- **Dynamic Animations**: Smooth scroll-reveal animations, typing effects, and hover transitions using Framer Motion.
- **Custom Cursor**: An interactive, custom-styled trailing cursor for desktop users.
- **Responsive Layout**: Fully optimized for mobile, tablet, and desktop viewing.
- **Performance Optimized**: Built with the latest Vite and Tailwind v4 for lightning-fast load times.
- **Preloader**: A sleek, animated loading screen that ensures assets load smoothly before displaying the site.

## 📁 Project Structure

The project is modularly structured into reusable React components located in `src/components/`:

- `Loader.tsx`: Initial animated loading screen.
- `Navbar.tsx`: Sticky glassmorphic navigation menu with mobile support.
- `Hero.tsx`: First-fold intro with an animated typing effect, quick bio, and generated imagery.
- `About.tsx`: Biographical information and educational background.
- `Skills.tsx`: Categorized skill tabs (Languages, Frameworks, Tools) with interactive glow effects.
- `Projects.tsx`: A filterable showcase of recent work, including AI/ML and Full Stack projects.
- `Experience.tsx`: A vertical timeline of professional internships and research publications.
- `Stats.tsx`: Animated number counters showcasing project milestones.
- `Testimonials.tsx`: A carousel of client/peer feedback.
- `Contact.tsx`: A sleek contact form paired with direct social links.
- `Footer.tsx`: Minimalist footer branding.

## 💻 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/adithiyanpv6-glitch/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The site will be available locally at `http://localhost:5173/`.

### Building for Production

To create a production-ready optimized build:
```bash
npm run build
```
The output will be placed in the `dist` directory, which can be deployed to any static web hosting service (Vercel, Netlify, GitHub Pages, etc.).

## 📝 License

This project is open-source and available under the MIT License.
