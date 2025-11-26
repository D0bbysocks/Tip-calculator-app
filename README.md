# Frontend Mentor - Tip calculator app solution

This is a solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)


**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Calculate the correct tip and total cost of the bill per person

### Screenshot

![](./screenshot.jpg)


### Links

- Solution URL: [Add solution URL here](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX)
- Live Site URL: [Add live site URL here](https://d0bbysocks.github.io/Tip-calculator-app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow



### What I learned

This project reinforced that even seemingly simple layouts can have tricky details. A specific challenge was positioning the logo directly above the main card while ensuring the card itself remained mathematically centered vertically in the viewport.

Instead of using absolute positioning (which often causes responsiveness issues), I solved this using a CSS Grid approach with three rows. The top and bottom rows share the available space (`1fr`), naturally pushing the card (middle row) into the center.

Here is the CSS solution I implemented for the desktop layout:

```css
body {
  display: grid;
  grid-template-rows: 1fr auto 1fr; 
  grid-template-columns: 100%;
  min-height: 100dvh;
}

header {
  grid-row: 1;
  align-self: end; 
  padding-bottom: 5rem; 
}

main {
  grid-row: 2; 
}
```

The JavaScript part was relatively straightforward and a good exercise in DOM manipulation and handling calculation logic without too much complexity.

### Continued development

I want to continue focusing on advanced CSS Grid and Flexbox patterns. Finding the most robust solution for layout problems-like the 3-row grid used here instead of absolute positioning-is something I aim to refine in future projects. I also want to keep my CSS code modular and maintainable using custom properties (variables).

### Useful resources

    MDN Web Docs - CSS Grid Layout - This is always my go-to reference when I need to verify grid properties. It helped me confirm the behavior of fractional units (fr) for centering.