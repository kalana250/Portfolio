# Kalana Heshan Portfolio

Personal portfolio website for Kalana Heshan, built with Angular. The site presents profile information, tools, technical skills, services, recent projects, downloadable CV, and a contact form.

## Features

- Responsive single-page portfolio layout
- Smooth navigation between Home, About, Tools, Skills, Services, Projects, and Contact sections
- Downloadable CV from `src/assets/doc/cv.pdf`
- Project showcase with GitHub links
- Contact form powered by Web3Forms
- Angular SSR-ready build configuration
- Font Awesome icons and skill/tool icons from skillicons.dev

## Tech Stack

- Angular 20
- TypeScript
- Angular Reactive Forms
- Angular SSR
- Express
- Font Awesome
- CSS

## Getting Started

### Prerequisites

Install Node.js and npm, then install the Angular CLI if you do not already have it:

```bash
npm install -g @angular/cli
```

### Installation

Install project dependencies:

```bash
npm install
```

### Development Server

Start the local development server:

```bash
npm start
```

Open `http://localhost:4200/` in your browser. The app reloads automatically when source files change.

## Available Scripts

```bash
npm start
```

Runs the Angular development server.

```bash
npm run build
```

Builds the application for production.

```bash
npm run watch
```

Builds the application in development mode and watches for changes.

```bash
npm test
```

Runs unit tests with Karma and Jasmine.

```bash
npm run serve:ssr:portfolio
```

Serves the built SSR application from `dist/portfolio/server/server.mjs`.

## Project Structure

```text
src/
  app/
    about-me/          About section
    contact/           Contact details and contact form
    footer/            Footer component
    home/              Hero section and CV action
    latest-project/    Project showcase
    my-service/        Services section
    navbar/            Navigation menu
    skills/            Technical skills
    tools/             Development tools
  assets/
    doc/               CV document
    images/            Portfolio and project images
  index.html
  styles.css
```

## Customization

- Update hero text in `src/app/home/home.ts`.
- Replace the CV at `src/assets/doc/cv.pdf`.
- Edit skills in `src/app/skills/skills.ts`.
- Edit tools in `src/app/tools/tools.ts`.
- Update services in `src/app/my-service/my-service.html`.
- Update projects in `src/app/latest-project/latest-project.html`.
- Update contact details and form behavior in `src/app/contact/contact.html` and `src/app/contact/contact.ts`.

## Build

Create a production build:

```bash
npm run build
```

The build output is generated in the `dist/portfolio/` directory.

## License

This project is private and intended for personal portfolio use.
