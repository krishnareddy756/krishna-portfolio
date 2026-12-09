# Portfolio Website Recreation Brief

## Goal

Recreate the portfolio at **https://portfolio-six-swart-86.vercel.app/** as closely as possible. The new website should feel like the same product, not a redesign or a loosely inspired portfolio. Preserve the reference's opening experience, page composition, visual hierarchy, spacing, color treatment, animations, responsive behavior, navigation, hover states, and every working interaction.

**Primary rule:** the live reference is the source of truth. Inspect it in a real browser before implementation. Do not fill gaps by inventing a different design.

## Important inspection note

The live URL returns the page title **“Sai Krishna Reddy — Java Full Stack Developer”**, but the available text-only web inspection did not expose its rendered DOM or screenshots. A public GitHub repository under the same account, `krishnareddy756/react-portfolio`, contains a portfolio implementation with a matching owner/name and a closely related feature set. It is useful as a code cross-check, but the repository-to-deployment relationship is **not confirmed** and some repository content appears older than the live page title.

Repository cross-check: https://github.com/krishnareddy756/react-portfolio

Therefore:
- Use the live website to verify the exact visual appearance and startup animation.
- Use the repository only as supporting evidence for the section structure and interactions described below.
- Do not copy old profile text, statistics, dates, projects, or contact details without checking whether they are still current.
- If a detail below conflicts with what is visibly present on the live reference, reproduce the live reference.

---

# 1. Mandatory reference-site inspection before coding

Open the live reference in a normal browser at desktop size and inspect it from a fresh page load. The opening animation is especially important.

### Startup / first-visit inspection

1. Load the website in a new session with no existing theme preference.
2. Watch the complete first-load experience from the first painted frame until the page settles. Record whether there is a separate full-screen intro/preloader, a logo/name reveal, a transition into the hero, or only staggered hero-element entrance animations.
3. Record the exact order, direction, duration, easing, delay, opacity, scale, blur, movement, and exit behavior of each animated element.
4. Reload the page and verify whether the intro repeats on every page load, only once per session, or only on first visit.
5. Observe what continues after the intro settles. Separate one-time entrance effects from continuous effects such as animated gradients, particles, cursor blinking, or rotating typed text.
6. Test the same sequence at desktop and mobile widths.

**Do not skip the intro.** The user specifically called out an initial animation followed by a stable website. Recreate that transition as a first-class feature. If the live page has a distinct splash screen, implement it; do not substitute a generic spinner or a different animation.

### Full-page inspection checklist

- Capture screenshots of the first viewport and every section at a consistent desktop viewport (use approximately 1440 × 900 as the baseline).
- Scroll slowly through the complete page and note section order, section heights, background changes, separators, card arrangement, and spacing.
- Test the navigation links and active-section indicator while scrolling manually.
- Test the theme control in both directions, reload the page, and verify persistence.
- Test all category filters, project links, profile links, resume actions, and contact form states.
- Hover every visible card, button, badge, navigation item, icon, and social link.
- Open the mobile navigation, navigate to multiple sections, and confirm it closes as expected.
- Inspect tablet and narrow mobile breakpoints, including horizontal overflow and card stacking.
- Check keyboard focus and the reduced-motion setting.
- Confirm whether the page has any floating widgets, scroll-to-top control, custom cursor, loading indicators, modals, tooltips, or hidden sections that are not represented in the source cross-check.

Keep a reference screenshot set. Compare the implementation against it during development, not just at the end.

---

# 2. Page structure and section order

The code cross-check contains this single-page section order. Confirm it against the live page before locking it in:

1. Home / Hero
2. About Me
3. Education
4. Experience / My Journey
5. Skills & Technologies
6. Featured Projects
7. GitHub Portfolio
8. LeetCode Journey
9. Certifications
10. Achievements
11. Contact / Get In Touch
12. Footer

The header navigation should link to the main content sections. The full page should remain one continuous scroll experience rather than becoming a set of unrelated pages unless the live site proves otherwise.

---

# 3. Global visual language

The related source implementation uses a developer/IDE-inspired visual system. Verify the current site visually, then match the exact values and appearance rather than assuming every value below is unchanged.

### Typography

- Main UI font: **Inter** (weights 300–800).
- Monospace accent font: **Fira Code** for typing text, terminal-like labels, and code-inspired details.
- Strong heading hierarchy, responsive `clamp()` sizing, readable line-height, and generous whitespace.
- Hero name is substantially larger and heavier than supporting copy.
- Section headings use gradient text, with a short centered gradient divider underneath.

### Theme and color direction

The cross-check defaults to dark mode and uses a VS Code / terminal-inspired palette:

| Token | Dark reference value |
|---|---|
| Primary | `#4fc3f7` |
| Secondary | `#29b6f6` |
| Accent | `#ff9800` |
| Main background | `#1e1e1e` |
| Secondary background | `#252526` |
| Tertiary background | `#2d2d30` |
| Card background | `#252526` |
| Main text | `#e4e4e7` |
| Secondary text | `#a1a1aa` |
| Muted text | `#71717a` |
| Border | `#3f3f46` |

The related light theme uses a white/near-white background, dark text, blue primary (`#007acc`), and orange accent (`#ff6b35`). Both themes must look intentionally designed; do not simply invert colors.

### Layout and reusable elements

- Centered content container, approximately 1200 px wide for normal sections and up to 1400 px for wide layouts.
- Consistent section spacing; the cross-check uses about 4 rem vertical padding on desktop and 3 rem on smaller screens.
- Reusable rounded cards with a subtle border, soft shadow, and a short accent-gradient top edge that animates into view on hover.
- Primary buttons use a blue-to-accent gradient; secondary buttons use a transparent/outlined treatment.
- Rounded chips/badges for technologies, categories, statuses, and metadata.
- Use consistent icon sizing and alignment. The cross-check uses Lucide icons.
- Scrollbar styling is customized and should match the live reference.

### Motion language

- Smooth section scrolling.
- Scroll-triggered reveal for section headers and content groups.
- Staggered entrance for repeated cards/items.
- Small upward movement and shadow changes on card hover.
- Short color/border transitions on links and buttons.
- Respect `prefers-reduced-motion`; essential content must remain visible without animation.

---

# 4. Header and navigation

Recreate the exact logo treatment, dimensions, spacing, and behavior visible in the live page.

The related implementation contains:

- A fixed top navigation bar with translucent card-colored background, backdrop blur, and a thin bottom border.
- A code-bracket/code-themed icon and text logo on the left.
- Desktop/tablet horizontal navigation with links for the main page sections.
- The current section is highlighted while the user scrolls (scroll spy).
- Clicking a nav item scrolls smoothly to its section and updates the active state.
- The nav row can overflow horizontally on smaller desktop/tablet widths. When it does, left/right arrow controls scroll the nav strip smoothly.
- A circular theme toggle at the right side.
- Mobile navigation uses a menu icon that opens a dropdown/panel. Selecting an item navigates to its section and closes the menu.
- The mobile header keeps the theme toggle accessible.

The related code uses a 4 rem header height, a high stacking order, and breakpoints around 768 px and 1024 px. Match the actual live breakpoints if they differ.

### Navigation behavior

- Active navigation item follows the viewport as the visitor scrolls.
- Use a consistent offset so the active state changes near the top of the visible section, accounting for the fixed header.
- Prevent the mobile dropdown from covering or trapping the user unexpectedly.
- Keyboard users must be able to focus and activate all links and controls.

---

# 5. Home / Hero section

This is the visual centerpiece. Match its first-load state and settled state precisely.

### Layout

- Near/full viewport-height hero section.
- Centered content column with a constrained maximum width.
- Dark or theme-aware background with subtle animated gradient/pattern layers.
- Large two-line greeting/name hierarchy: a gradient greeting line and a strong name line.
- Rotating role text in a centered, lightly bordered or glass-like container.
- Short professional summary below the animated role.
- Main calls to action, resume controls, and social links underneath.

### Copy and content slots

Use the current portfolio owner's updated profile information. Keep all content data-driven so it can be changed without editing the layout.

The related source implementation rotates through role labels similar to:
- Full Stack Developer
- MERN Stack Developer
- Problem Solver
- AI/ML Enthusiast
- Tech Enthusiast

These are reference examples, not mandatory current profile copy. Use the current professional identity and relevant role labels for the new site.

### Hero controls

- **View My Work**: scrolls to Featured Projects.
- **Contact Me**: scrolls to Contact.
- **Resume**: downloads the current PDF resume.
- **Print**: opens the resume/print view and invokes the browser print flow where supported.
- Social icons/links for GitHub, LinkedIn, email/contact, and coding profile(s). Open external profiles in a new tab; use internal scrolling for contact actions.

### Animation requirements

The related source implementation has these active hero effects:

- Hero content is initially hidden and enters with staggered fade-up animations.
- Greeting/name starts first (about 0.2 s delay), followed by typed role text (about 0.4 s), summary (about 0.6 s), CTA buttons (about 0.8–1.0 s), resume controls (about 1.0 s), and social links (about 1.2 s onward).
- Individual hero entrance transitions are about 0.8 s, with ease-out/cubic-bezier motion.
- Role typewriter effect types characters, pauses after completing a phrase, deletes them, and moves to the next phrase. A visible blinking cursor follows the text.
- The typewriter uses slightly variable typing speed; the related implementation is roughly 100–150 ms per typed character, with a longer pause after each complete phrase.
- Hero background gradient shifts slowly (about 15 s loop); gradient text moves slowly (about 8 s loop).
- A subtle geometric/pattern layer drifts slowly behind content.
- Social links appear with a separate staggered fade/scale effect.
- After the entrance animations complete, temporary animation-performance hints (`will-change`) are removed. The page should not keep running one-time entrance effects.

**Important source distinction:** the related repository includes a `MatrixBackground` canvas component with falling green characters, but that component is not imported by the inspected app entry point. Do not automatically add a full-screen Matrix rain effect just because the component exists in the repository. Only implement it if the live reference visibly uses it. The live opening animation must be visually verified.

---

# 6. About Me section

- Centered section heading: **About Me**, short gradient divider, and a brief subtitle.
- Two-column desktop layout.
- Left column: a rounded card titled **My Journey** containing a concise personal/professional narrative, usually split into two paragraphs.
- Right column: **Experience** heading and a vertical timeline/list of experience cards.
- Experience items use clear visual hierarchy for organization, role, dates, and supporting detail.
- The subtitle may reveal word-by-word as it enters the viewport.
- On mobile, stack the two columns vertically with consistent spacing.

Do not duplicate a full detailed experience section here if the live reference only shows a short timeline summary; match the reference's actual information density.

---

# 7. Education section

The related implementation presents each education entry as a prominent card with:

- Education/graduation icon and an education/status badge.
- Institution name.
- Degree/program name.
- Duration and location metadata with small icons.
- CGPA/grade displayed prominently in a distinct badge or highlight.
- Short description.
- An academic highlights list.

Below the education card, show a row/grid of academic summary metrics (for example CGPA, graduation year, program duration, and major). These values must come from current data, not copied blindly from old source constants.

Use a responsive card/grid layout and preserve the live site's exact card styling and section background.

---

# 8. Experience / My Journey section

- Section heading **My Journey** with a small professional/briefcase tag and descriptive subtitle.
- Each experience appears as a detailed card.
- Card header has an organization icon/badge, organization name, and employment/program type.
- Role/title is visually prominent.
- Dates/duration and location appear as icon-led metadata.
- A **Key Responsibilities** area lists the work or training responsibilities.
- A **Technologies** area uses compact chips.
- An **Achievements** area highlights outcomes or completed milestones.
- Cards use subtle patterned details, borders, and hover interactions.

A separate **Training Highlights** summary area follows the experience card(s), presenting four statistic cards with icons. Recreate the same hierarchy and presentation, but populate the metric values with current, verified information.

---

# 9. Skills & Technologies section

- Centered heading and subtitle.
- Three main category cards in the related implementation:
  1. Programming Languages
  2. Frameworks & Libraries
  3. Tools & Technologies
- Each category card has a colored icon tile, heading, and a wrap-friendly list of skill chips.
- Cards align to a consistent grid on desktop and stack on narrow screens.
- Each skill is a compact label/chip rather than a long prose description.
- Preserve hover feedback and color accents.

Use current technical skills and remove obsolete or irrelevant skills. Keep the category structure separate from the content data.

---

# 10. Featured Projects section

- Heading **Featured Projects**, divider, and a short explanatory subtitle.
- A category filter area labelled **Filter by Category**.
- An **All** option plus the available project categories.
- The active category is visually distinct. Clicking a category filters the project cards immediately without a page reload.
- Project cards appear in a responsive grid with staggered entrance effects.

Each project card should support:

1. Category label/tag.
2. Current status indicator and text (for example Completed or In Progress).
3. Project title and subtitle.
4. Short description.
5. A **Key Features** list (the related source shows up to three bullets).
6. Technology chips.
7. **Code** link to the source repository.
8. **Live Demo** link when a real deployment exists.

A footer action links to the full GitHub project list/profile. Cards lift slightly and gain a stronger shadow on hover. Use real project thumbnails only if the live page contains them; do not introduce a new screenshot-heavy card layout if the reference uses text-first cards.

### Project filter behavior

- Filters are derived from the actual categories in the project data.
- The All filter restores every card.
- Switching categories updates the grid cleanly and preserves the same card styling.
- Links must be real and must not point to placeholder `#` URLs.

---

# 11. GitHub Portfolio section

- Dedicated section titled **GitHub Portfolio** with a short coding-journey/contributions subtitle.
- Developer/terminal-inspired visual treatment.
- A dashboard-style stat group with four summary metrics:
  - Public repositories
  - Contributions
  - Stars earned
  - Languages used
- The related styling uses dark, GitHub-like surfaces, gradient accents, and code/terminal visual cues. A terminal prompt/header may show a git-log-style command.
- A clear **View GitHub Profile** action links to the actual profile.
- If repository cards or a contribution activity view are visible on the live site, reproduce every displayed item and its layout; confirm this during browser inspection.

Do not use hard-coded outdated GitHub counts. Prefer live profile data where a reliable public API is available, with a graceful fallback to curated values if necessary.

---

# 12. LeetCode Journey section

- Section heading **LeetCode Journey** with a problem-solving subtitle.
- A code-inspired header treatment (class/function syntax) in the related source.
- A prominent animated counter for total problems solved.
- A secondary metric grid showing:
  - Global ranking
  - Current streak
  - Maximum streak
  - Contest rating
- A **View LeetCode Profile** action.
- The metric cards use a separate LeetCode-inspired gradient palette (warm orange, teal, and red/pink accents), while remaining consistent with the overall portfolio theme.
- The main solved count should animate into view when the section is revealed.

Use verified, current values. If a value cannot be fetched reliably, clearly keep it configurable rather than inventing it.

---

# 13. Certifications section

- Section heading **Certifications**, divider, and short descriptive subtitle.
- Responsive card grid.
- Each certification card can contain:
  - Category label.
  - Issuer/organization icon and name.
  - Certificate title.
  - Date/year.
  - Verified badge when applicable.
  - Short description.
  - Covered-skill chips.
  - **View Certificate** external link when an actual certificate URL exists.
- Certificate cards can use subtle category-specific accent colors, but should maintain shared spacing, border, typography, and hover treatment.
- Do not display a View Certificate button for missing or placeholder URLs.

---

# 14. Achievements section

- Section heading **Achievements**, divider, and descriptive subtitle.
- Responsive grid of achievement cards (the related implementation uses one column on mobile, two on medium screens, and three on wide screens).
- Each card includes:
  - Contextual icon.
  - Category badge.
  - Achievement title.
  - Numeric/short metric highlight.
  - Description.
  - Year/date.
- Important or highlighted achievements have slightly elevated card styling and a visual highlight marker.
- Cards use the same reusable card system and hover treatment as the rest of the site.

---

# 15. Contact / Get In Touch section

- Centered heading **Get In Touch**, divider, and collaboration-oriented subtitle.
- Two-column desktop layout.

### Contact information card

- Heading such as **Let's Connect**.
- Short invitation paragraph.
- Email, phone, and location rows with matching icons.
- Email uses a `mailto:` link; phone uses a `tel:` link; location is plain text unless the reference makes it clickable.
- A **Follow Me** area with social links/icons.

### Contact form card

- Heading **Send a Message**.
- Fields for Name, Email, Subject, and Message.
- Required-field validation and valid-email validation.
- Submit action changes to a disabled/loading state while sending.
- Visible success and error feedback states.
- Form values clear after successful submission.
- If the live reference sends email through a provider, preserve the integration pattern but place credentials/configuration in environment variables; never hard-code secrets in the frontend.
- If no backend/email integration is available in the new project, implement a real safe submission path or clearly configure the provider rather than showing a fake success message.

Test the form's empty, invalid email, submitting, success, and failure states.

---

# 16. Footer

- Top border separating footer from the contact section.
- Brand/code icon and portfolio owner's display name.
- Social links for GitHub, LinkedIn, and email.
- Copyright with the current year generated automatically.
- Short build/technology note underneath.
- Desktop layout places brand and social links on one row; mobile stacks/centers them.

---

# 17. Interaction inventory / acceptance criteria

The rebuild is not complete unless all relevant interactions work:

- [ ] Exact first-visit intro animation and correct transition into the settled hero.
- [ ] Hero title/role typewriter loop and cursor behavior.
- [ ] Hero primary CTA scrolls to Projects.
- [ ] Hero secondary CTA scrolls to Contact.
- [ ] Resume downloads the correct PDF.
- [ ] Print action opens the correct print target.
- [ ] Social links open the correct destinations.
- [ ] Fixed navbar stays visible and does not obscure section headings.
- [ ] Scroll spy highlights the visible section.
- [ ] Navbar links use smooth scrolling.
- [ ] Desktop navigation overflow arrows work when required.
- [ ] Mobile menu opens, selects an item, then closes.
- [ ] Theme switch toggles between light and dark.
- [ ] Theme preference persists after reload.
- [ ] Section content reveals when scrolled into view.
- [ ] Repeated cards use staggered reveal where the reference does.
- [ ] Project category filters work, including All.
- [ ] Project Code and Live Demo links work.
- [ ] GitHub profile link works.
- [ ] LeetCode profile link works.
- [ ] Certification links work where configured.
- [ ] Contact form validates and exposes loading/success/error states.
- [ ] Footer social links work.
- [ ] No horizontal overflow at mobile sizes.
- [ ] Reduced-motion preference disables non-essential animation without hiding content.
- [ ] Keyboard navigation and visible focus states work.

---

# 18. Recommended implementation structure

Build the new site in modular components so the layout is maintainable and easy to update. A React + Vite + TypeScript implementation is suitable; keep all portfolio content in typed data/config files rather than hard-coding it inside visual components.

Suggested structure:

```text
src/
  app/
    App.tsx
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      Hero.tsx
      About.tsx
      Education.tsx
      Experience.tsx
      Skills.tsx
      Projects.tsx
      GitHub.tsx
      LeetCode.tsx
      Certifications.tsx
      Achievements.tsx
      Contact.tsx
    ui/
      ThemeToggle.tsx
      DownloadResume.tsx
      ProjectCard.tsx
      CertificationCard.tsx
      StatCard.tsx
      ExperienceCard.tsx
    animations/
      IntroSequence.tsx
      AnimatedSection.tsx
      StaggeredGrid.tsx
  data/
    profile.ts
    navigation.ts
    education.ts
    experience.ts
    skills.ts
    projects.ts
    certifications.ts
    achievements.ts
    codingStats.ts
  styles/
    tokens.css
    global.css
    animations.css
```

### Implementation rules

- Make section and card components reusable.
- Store theme colors as CSS custom properties.
- Keep external URLs, profile links, resume path, and contact endpoints in configuration.
- Use semantic HTML and accessible labels.
- Keep animations transform/opacity-based where possible.
- Avoid layout shifts during the intro sequence.
- Do not block access to the page longer than the reference does.
- Lazy-load non-critical images and heavy widgets, but do not delay the hero content.
- Use real current profile data and working links; do not leave placeholder buttons or dead `#` links.
- Keep responsive states intentional rather than merely shrinking desktop content.

---

# 19. Visual validation and delivery

After implementation:

1. Run the new website and the reference side by side at the same viewport size.
2. Compare the opening animation frame by frame, then compare the settled hero.
3. Compare every section's top edge, heading size, content width, card count, column layout, spacing, and background.
4. Compare hover, active, focus, mobile-menu, theme, filter, and form states.
5. Correct visual differences before adding optional improvements.
6. Confirm all external destinations and resume/contact actions work.
7. Test desktop, tablet, and mobile; test reduced motion.
8. Do not add new features or redesign elements that are absent from the reference.

**Definition of done:** the new portfolio should be recognizably the same website at first glance and should preserve the reference's complete visible feature set and interaction behavior, while using the owner's current professional information and valid links.
