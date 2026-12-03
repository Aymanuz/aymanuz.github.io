---
title: "Making an Arabic magazine feel native on mobile"
client: "Arageek"
product: "Online magazine redesign"
# Previous title: "Arageek Redesign"
date: 2023-09-12
order: 3
description: "Redesigned one of the Arab world's leading tech magazines as a single web app that reads like a native app on mobile, where most of its readers are."
cover: "../../assets/work/arageek.png"
thumb: "../../assets/work/thumbs/arageek.png"
---

<div class="case-stats">
  <div><strong>+50%</strong><span>average session time, from 2 to 3 minutes</span></div>
  <div><strong>60% → 45%</strong><span>bounce rate</span></div>
  <div><strong>5s → 2s</strong><span>page load time</span></div>
  <div><strong>+30%</strong><span>ad revenue</span></div>
</div>

## The problem

Arageek is one of the first Arabic online magazines, covering technology, social media, gaming, science and entrepreneurship for young Arab readers. It reaches millions of readers, with over 3 million followers across Facebook, Twitter and Instagram.

The redesign had four goals:

- More engagement with the content
- Faster performance
- Better ad engagement
- A better-looking magazine

The hardest part: delivering all of it as a single web app (React on Next.js) that still feels like a native app to browse, especially on mobile, where most readers are.

## Key decisions

### 1. Start with an inventory of the whole site

Before designing anything, we broke the website down: every page, section and widget, and whether it needed to be added, removed or improved to give readers a better experience.

<figure class="img-wrapper">
    <img src="/work/arageek/breakdown.png" alt="Spreadsheet listing every page, section and widget of the Arageek site and its status" class="max-w-[1100px] w-[90vw]"/>
</figure>

### 2. Explore widely before committing

I sketched freely and tried early interactions to see what would stick, testing possible structures and layouts for key views before deciding the final order of anything.

<figure class="img-wrapper">
    <img src="/work/arageek/ideas.png" alt="Canvas of early sketches and wireframe explorations" class="max-w-[900px] w-[90vw]"/>
</figure>

<figure class="img-wrapper">
    <video playsinline="" autobuffer="" autoplay="" muted="" loop="" poster="" aria-label="Early prototype of the new navigation" class="max-w-[800px] w-[90vw]">
    <source src="/work/arageek/nav.mp4" type="video/mp4">
    </video>
</figure>

### 3. Rebuild navigation around what readers actually visit

The old navigation packed every category and subcategory into one place, which made moving between pages hard and pulled engagement down. With new pages coming anyway, we restructured it from scratch, putting the most-visited categories first and cutting everything else back.

<figure class="img-wrapper">
    <img src="/work/arageek/nav.png" alt="Old navigation with every category stacked in one long menu, next to the new, simplified navigation" class="max-w-[1500px] w-[90vw]"/>
</figure>

### 4. Bring depth and motion to a magazine

Arageek was already a departure from conventional magazine design, which gave us room for patterns magazines rarely use: depth, animation and better accessibility, introduced gradually across the site.

<figure class="img-wrapper">
    <video playsinline="" autobuffer="" autoplay="" muted="" loop="" poster="" aria-label="Animated article cards with depth" class="max-w-[1500px] w-[90vw]">
    <source src="/work/arageek/Cards.mp4" type="video/mp4">
    </video>
</figure>

<figure class="img-wrapper">
    <video playsinline="" autobuffer="" autoplay="" muted="" loop="" poster="" aria-label="Animated author bio card" class="max-w-[400px] w-[90vw]">
    <source src="/work/arageek/bio-card.mp4" type="video/mp4">
    </video>
</figure>

### 5. Give mobile readers variety, not one repeated layout

Most readers arrive on mobile, and one or two article layouts made browsing feel monotonous. We built a set of modular components so each section can present its stories differently.

<figure class="img-wrapper">
    <img src="/work/arageek/Home.png" alt="Mobile home page built from varied modular sections" class="max-w-[600px] w-[90vw]"/>
</figure>

### 6. Design ads in, instead of bolting them on

Advertising is Arageek's main source of revenue. Rather than fitting ads in after the fact, we designed where, when and how they appear as part of the layout.

<figure class="img-wrapper">
    <img src="/work/arageek/ads.png" alt="Article page with an inline ad slot and a sticky ad designed into the layout" class="max-w-[900px] w-[90vw]"/>
</figure>

## The outcome

The redesign met all four goals:

- **Engagement:** average session time grew from 2 to 3 minutes (+50%), and bounce rate fell from 60% to 45%.
- **Performance:** page load time dropped from 5 seconds to 2, and the mobile PageSpeed score rose from 60 to 90.
- **Ads:** click-through rate went from 0.5% to 1.2%, and ad revenue grew 30%.
- **Mobile:** session time on mobile grew 30%, and mobile bounce rate fell 20%.
- **Search and social:** organic search traffic grew 40%, with key terms moving from page 3 into Google's top 5; social traffic grew 25%, and followers 5%.
