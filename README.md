# Wide Band International - Technology Consulting Website

## GitHub Copilot Prompt — WB Tech Website (VS Code Version)

### Goal:
Generate a complete, production-ready website for Wide Band International, a professional technology consulting company.
Use modern web development best practices and follow all branding, layout, and content rules below.

---

## ✅ PROJECT REQUIREMENTS

### 1. Tech Stack
Use:
- **Next.js**
- **Tailwind CSS** for styling
- **TypeScript** (optional but preferred)
- Fully responsive design
- Clean, modular components

Copilot should generate:
- Pages
- Components
- Layouts
- Styles
- Dummy assets if needed

---

## ✅ 2. BRANDING GUIDELINES

### Company Name:
**Wide Band International** 
(WB International for short) 

### Brand Tone:
Professional, clean, enterprise-grade, trustworthy, modern.

### Color Palette
- **Primary:**   `#003366`   (Deep Tech Blue)
- **Secondary:** `#0055A5`   (Bright Corporate Blue)
- **Accent:**    `#00AEEF`   (Cyan Accent)
- **Dark:**      `#1A1A1A`
- **Light:**     `#F5F7FA`
- **White:**     `#FFFFFF`

### Fonts
- **Headings:** Inter or Poppins (600–700 weight)
- **Body:** Inter or Open Sans (300–400 weight)
- Large spacing, clean layout, minimalistic.

### Design Style
- Enterprise-style like NetsolTech & Systems Ltd (inspiration only)
- Abstract tech visuals
- Subtle animations (fade/slide)
- Rounded corners (8–12px)
- Soft shadows
- High readability
- Clean grid layout

---

## ✅ 3. WEBSITE STRUCTURE

Create the following sections as modular React components, used inside a main page layout.

### 3.1 Header
- Sticky top bar
- WB Tech logo (text logo OK)
- Navigation links: Home, Services, Solutions, Case Studies, About, Contact
- CTA button: "Book Consultation"
- White background, shadow on scroll

### 3.2 Announcement Bar (optional)
- Message: "Transform your business with AI-powered technology solutions."
- Background: Primary deep blue
- Light text

### 3.3 Hero Section
**Elements:**
- **Headline:** "Accelerating Digital Transformation with Intelligent Technology Solutions."
- **Subheadline:** "WB Tech delivers AI-driven consulting, software engineering, and cloud modernization that empower organizations to scale and innovate."
- **CTA buttons:**
  - Get Started
  - Explore Services
- **Background:** Abstract tech gradient / illustration - Responsive to hover
- **Layout:** 50/50 split with text + graphic.

### 3.4 Services / Features Section
Create cards for these services:
- Digital Transformation Consulting
- Custom Software Development
- Cloud Migration & Modernization
- AI & Machine Learning Solutions
- Data Analytics & BI
- Enterprise Automation

Each card:
- Icon
- Title
- Short description
- Hover animation

### 3.5 Solutions Section
4 items with icons + benefit bullets:
- Financial Services Technology
- Workflow Automation
- AI-Powered Decision Systems
- DevOps & Cloud Enablement

### 3.6 About Section
Include:
- WB International mission
- Company overview

**Create card for "Meet the team"**
Add following Roles:
- CEO
- Director IT & Infrastructure
- Head of Software Development

Each card should:
- Image
- Title
- LinkedIn icon
- Email 

**Create card for "Advisory Board"**
Add following Advisory Roles:
- Financial Advisor
- Technology Advisor
- Management advisor

Each card should:
- Image
- Advisory Role
- Current position and affiliation
- Geographical Location
- LinkedIn icon

**Why choose us**

Stats:
- "10+ Years of Technology Leadership"
- "50+ Projects Delivered"
- "Global Client Portfolio"

### 3.7 Testimonials
At least 3 testimonials with:
- Client name
- Role/company
- Testimonial text

### 3.8 Case Studies (optional)
Cards with:
- Title
- Summary
- Metrics
- CTA: "Read Full Case Study"

### 3.9 FAQ Section
Include 6 common questions about services, process, engagement, timelines, technology stack.

### 3.10 CTA Banner
Full-width call-to-action:
- **Headline:** "Ready to Accelerate Your Digital Transformation?"
- **Buttons:** Book Consultation, Contact Us
- Background gradient using primary + accent colors

### 3.11 Footer
Dark background
Include:
- Logo
- Quick links (Home, Services, About, Contact)
- Services list
- Contact info
- Social icons
- Copyright

---

## ✅ 4. TECHNICAL REQUIREMENTS

Copilot should generate:

### Responsive Layout
- Mobile-first
- Flex and grid
- Collapsible mobile menu

### Component Architecture
- `/components/*` for UI parts
- `/pages/*` or `/app/*` depending on framework
- Reusable button, card, and layout components

### Accessibility
- Semantic HTML
- ARIA attributes
- High color contrast

### Performance
- Optimized images
- Lazy loading where appropriate
- Clean code with no duplication

---

## ✅ 5. OUTPUT INSTRUCTIONS FOR GITHUB COPILOT

When generating code, Copilot should:
- ✅ Produce complete components (not partial stubs)
- ✅ Include JSX/TSX + TailwindCSS classes
- ✅ Automatically apply the color theme
- ✅ Use clean layouts inspired by enterprise tech sites
- ✅ Generate sample content where needed
- ✅ Create a fully navigable, functional front-end

---

## ✅ 6. FIRST TASK FOR COPILOT

Generate the full folder structure and starter files for this website project using Next.js + Tailwind CSS. Add all the text in this file in the README.md file. Then create all the components according to the spec.

---

## Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
wb-int/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Solutions.tsx
│   ├── About.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   └── CTABanner.tsx
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

---

✅ END OF PROMPT
