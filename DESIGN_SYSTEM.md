# Design System — Guide de Réimplémentation

## 🎨 Variables CSS (Design Tokens)

```css
:root {
  /* Colors - Green Nature Palette */
  --color-primary: #6b9080;        /* Main green (titles, accents) */
  --color-secondary: #a4c3b2;      /* Medium green (hover borders) */
  --color-light: #cce3de;          /* Light green (borders, separators) */
  --color-lighter: #eaf4f4;        /* Very light green (secondary backgrounds) */
  --color-bg: #f6fff8;             /* Main background (uniform) */
  --color-text: #4a5d55;           /* Main text (dark green-grey) */
  
  /* Typography */
  --font-system: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  --font-size-base: 16px;
  --line-height-base: 1.6;
  
  /* Spacing Scale */
  --spacing-xs: 8px;
  --spacing-sm: 12px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;
  
  /* Layout */
  --container-max-width: 1000px;
  --border-radius: 8px;
  --border-width: 1px;
  
  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(107, 144, 128, 0.1);
  --shadow-md: 0 4px 12px rgba(107, 144, 128, 0.15);
  --shadow-lg: 0 6px 16px rgba(107, 144, 128, 0.2);
  
  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
}
```

## 📐 Structure HTML Sémantique

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profile</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Sticky Header -->
  <header class="header">
    <div class="header-inner container">
      <nav>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
        <!-- ... -->
      </nav>
      <button class="lang-btn">FR/EN</button>
    </div>
  </header>

  <main>
    <!-- Hero Section -->
    <section class="hero" id="hero">
      <div class="container">
        <div class="hero-header">
          <img src="profile.jpg" alt="" class="profile-pic">
          <div>
            <h1 class="hero-name">Name</h1>
            <p class="hero-title">Tagline</p>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="section" id="about">
      <div class="container">
        <h2 class="section-heading">About</h2>
        <div class="pillars">
          <div class="pillar">...</div>
        </div>
      </div>
    </section>

    <!-- Experience Section -->
    <section class="section" id="experience">
      <div class="container">
        <h2 class="section-heading">Experience</h2>
        <div class="experience-list">
          <article class="experience-item">
            <div class="experience-visual">
              <div class="experience-media">
                <!-- Image or Video -->
              </div>
            </div>
            <div class="experience-content">
              <div class="experience-header">
                <div>
                  <h3 class="experience-role">Role</h3>
                  <p class="experience-company">Company</p>
                </div>
                <span class="experience-period">Period</span>
              </div>
              <p class="experience-description">Description</p>
              <p class="experience-narrative">Narrative</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section" id="contact">
      <div class="container">
        <h2 class="section-heading">Contact</h2>
        <div class="contact-info">
          <div class="contact-item">
            <span>Email</span>
            <button class="copy-btn">Copy</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container">
      <p>© 2025</p>
    </div>
  </footer>

  <script src="i18n.js"></script>
</body>
</html>
```

## 🔧 Composants Clés

### 1. Header Sticky
```css
.header {
  position: sticky;
  top: 0;
  background-color: var(--color-bg);
  border-bottom: var(--border-width) solid var(--color-light);
  z-index: 100;
}

.header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-md) var(--spacing-lg);
}
```

### 2. Hero avec Photo Profil
```css
.hero-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.profile-pic {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--color-light);
  box-shadow: var(--shadow-md);
  flex-shrink: 0;
}
```

### 3. Experience Cards avec Visuels
```css
.experience-item {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: var(--spacing-xl);
  padding-bottom: var(--spacing-2xl);
  border-bottom: var(--border-width) solid var(--color-light);
}

.experience-media {
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--border-radius);
  overflow: hidden;
  background-color: var(--color-bg);
  border: var(--border-width) solid var(--color-light);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.experience-media:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
```

### 4. Responsive Breakpoints
```css
/* Mobile First */
@media (max-width: 640px) {
  .container {
    padding: 0 var(--spacing-md);
  }
  
  .experience-item {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .header-inner {
    flex-direction: column;
    gap: var(--spacing-md);
  }
}

@media (min-width: 1200px) {
  .container {
    max-width: 1200px;
  }
}
```

## 🌐 Adaptation pour Différents Frameworks

### React / Next.js

**1. Créer un fichier `design-tokens.css` ou `theme.ts`:**

```typescript
// theme.ts
export const theme = {
  colors: {
    primary: '#6b9080',
    secondary: '#a4c3b2',
    light: '#cce3de',
    lighter: '#eaf4f4',
    bg: '#f6fff8',
    text: '#4a5d55',
  },
  spacing: {
    xs: '8px',
    sm: '12px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },
  // ...
};
```

**2. Utiliser styled-components ou CSS Modules:**

```tsx
// ExperienceItem.tsx
import styled from 'styled-components';

const ExperienceItem = styled.article`
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: ${props => props.theme.spacing.xl};
  padding-bottom: ${props => props.theme.spacing['2xl']};
  border-bottom: 1px solid ${props => props.theme.colors.light};
`;
```

**3. i18n avec next-i18next ou react-i18next:**

```tsx
// _app.tsx (Next.js)
import { appWithTranslation } from 'next-i18next';

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default appWithTranslation(MyApp);
```

### Vue.js / Nuxt

**1. CSS Variables dans `nuxt.config.js`:**

```js
export default {
  css: ['~/assets/css/main.css'],
  // ...
}
```

**2. Composant Vue:**

```vue
<template>
  <article class="experience-item">
    <div class="experience-visual">
      <div class="experience-media">
        <img :src="experience.image" :alt="experience.company">
      </div>
    </div>
    <div class="experience-content">
      <h3>{{ experience.role }}</h3>
      <p>{{ experience.company }}</p>
    </div>
  </article>
</template>

<style scoped>
.experience-item {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: var(--spacing-xl);
}
</style>
```

**3. i18n avec @nuxtjs/i18n:**

```js
// nuxt.config.js
export default {
  modules: ['@nuxtjs/i18n'],
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    vueI18n: {
      fallbackLocale: 'fr',
    },
  },
}
```

### Astro

**1. CSS Variables dans `src/styles/global.css`:**

```css
@layer base {
  :root {
    --color-primary: #6b9080;
    /* ... */
  }
}
```

**2. Composant Astro:**

```astro
---
// ExperienceItem.astro
export interface Props {
  experience: {
    role: string;
    company: string;
    image?: string;
  };
}
const { experience } = Astro.props;
---

<article class="experience-item">
  <div class="experience-visual">
    {experience.image && (
      <div class="experience-media">
        <img src={experience.image} alt={experience.company}>
      </div>
    )}
  </div>
  <div class="experience-content">
    <h3>{experience.role}</h3>
    <p>{experience.company}</p>
  </div>
</article>

<style>
  .experience-item {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: var(--spacing-xl);
  }
</style>
```

**3. i18n avec astro-i18next:**

```bash
npm install astro-i18next
```

## 📦 Fichiers à Réutiliser

### 1. `i18n.js` (Logique de traduction)
- Fonctionne avec n'importe quel framework
- Utilise `data-i18n` attributes
- Peut être adapté pour React/Vue avec des hooks/composables

### 2. Structure des fichiers `locales/*.json`
- Format standard JSON
- Compatible avec toutes les libs i18n

### 3. CSS Variables
- Portables entre frameworks
- Peuvent être converties en:
  - Tailwind config
  - SCSS variables
  - JavaScript objects
  - Design tokens JSON

## 🎯 Principes de Design à Conserver

1. **Minimalisme**: Typographie + espacements, pas de décorations
2. **Cohérence**: Palette uniforme, spacing scale respecté
3. **Responsive**: Mobile-first, breakpoints clairs
4. **Accessibilité**: Contrastes, focus states, sémantique HTML
5. **Performance**: Images lazy-load, CSS optimisé
6. **i18n**: Tous les textes externalisés, pas de hardcoding

## 🔄 Migration Checklist

- [ ] Extraire les variables CSS
- [ ] Adapter la structure HTML au framework
- [ ] Convertir les composants (si nécessaire)
- [ ] Migrer la logique i18n
- [ ] Tester responsive (640px, 900px, 1200px)
- [ ] Vérifier accessibilité
- [ ] Optimiser les images
- [ ] Tester les interactions (hover, modals, etc.)

## 📝 Notes Importantes

- **Pas de dépendances lourdes**: Le design fonctionne en vanilla
- **System fonts**: Pas besoin de Google Fonts
- **CSS Variables**: Facilite la personnalisation
- **Semantic HTML**: Meilleure accessibilité et SEO
- **Mobile-first**: Toujours commencer par mobile
