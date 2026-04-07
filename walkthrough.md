# FrameForge Website Walkthrough

I have built a production-ready, Vercel-deployable website for **FrameForge**, an AI-native platform for converting natural language prompts into animated characters.

## Features Delivered

- **Modern AI Aesthetic**: Dark-first theme with glassmorphism, animated gradients, and high-quality typography.
- **Interactive Character Demo**: A live prompt input that simulates character synthesis with an animated preview, real-time animation timeline, and sprite grid.
- **Technical Credibility**: Detailed architecture diagram and product deep-dives highlighting innovations like Latent Consistency Enforcement (LCE).
- **Comprehensive Dashboard**: A functional UI mock for Character Studio, Animation Timeline, Agent Behavior Editor, and Asset Export.
- **Responsive & Performant**: Built with Next.js 15 (App Router), TailwindCSS v4, and optimized for Vercel deployment.

## Visual Verification

### System Demo Recording
![FrameForge Verification Recording](file:///home/dinu/.gemini/antigravity/brain/4bc0c070-ab92-4289-be5e-6a696e74e798/verify_frameforge_site_1775582162631.webp)

### Key Page Snapshots

````carousel
![Landing Page - Hero & Demo](file:///home/dinu/.gemini/antigravity/brain/4bc0c070-ab92-4289-be5e-6a696e74e798/.system_generated/click_feedback/click_feedback_1775582204659.png)
<!-- slide -->
![System Architecture Diagram](file:///home/dinu/.gemini/antigravity/brain/4bc0c070-ab92-4289-be5e-6a696e74e798/.system_generated/click_feedback/click_feedback_1775582264276.png)
<!-- slide -->
![Pricing Tiers](file:///home/dinu/.gemini/antigravity/brain/4bc0c070-ab92-4289-be5e-6a696e74e798/.system_generated/click_feedback/click_feedback_1775582302639.png)
<!-- slide -->
![Dashboard - Character Studio](file:///home/dinu/.gemini/antigravity/brain/4bc0c070-ab92-4289-be5e-6a696e74e798/.system_generated/click_feedback/click_feedback_1775582324481.png)
<!-- slide -->
![Dashboard - Agent Editor](file:///home/dinu/.gemini/antigravity/brain/4bc0c070-ab92-4289-be5e-6a696e74e798/.system_generated/click_feedback/click_feedback_1775582367477.png)
````

## Implementation Details

- **Framework**: Next.js 15 (App Router)
- **Styling**: TailwindCSS v4 with custom dark-palette design tokens.
- **UI Components**: shadcn/ui (Button, Card, Badge, Tabs, Input, Separator, Slider).
- **Icons**: Lucide-React.
- **Animations**: Custom CSS animations (`animate-float`, `animate-bounce-sprite`, `animate-glow`).

## Deployment

The project is structured according to Vercel's best practices. Run `npm run build` locally to verify before pushing to your repository. The build currently completes with zero errors or lint warnings.
