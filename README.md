# Coding Ninjas frontend replica

Extract the ZIP, then open dist/preview.html in a browser. Keep its assets folder and numbered images beside it.

For development use Node 22, run npm install and npm run dev. Run npm run build to generate dist, then npm test to verify the rendered pages and generate the file-based preview. Use npm run preview to serve the production build.

The React components in main.jsx handle navigation, course selection, the catalog and course details. sections.jsx has the gallery, learning tabs and footer. Edit courses.js for course data. Tailwind 4 is integrated through Vite with additional layout styles in style.css.

This is an unofficial study project based on https://www.codingninjas.com/. The numbered images in public are from the reference website. Branding and images belong to their respective owners. Mulish loads from Google Fonts with a system fallback.

Recommendations use the selected audience and topic. No contact information is saved or submitted. Saved course indicators use local storage. Login opens the official homepage where users can sign in. Enrollment, external resources and reviews open the provider's website. The topic lists are illustrative. The project does not include private dashboards, payments, original videos, or backend services.
