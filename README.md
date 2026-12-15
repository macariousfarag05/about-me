# About Me | Macarious Farag

![MF monogram](img/logo.svg)

**Author:** Macarious Farag  
**Live website:** [View my About Me portfolio](https://macariousfarag05.github.io/about-me/)

## Description

This project is a personal portfolio created for IDMX-225. Its purpose is to introduce my interests, explain my goals, and demonstrate the development skills I have practiced throughout the semester. The site combines personal content with practical examples of HTML, CSS, responsive layouts and accessible navigation. It also provides a foundation that I can continue improving as I develop additional technical skills.

The initial assignments focused on understanding file organization, semantic HTML, and linking external stylesheets. I used CSS to establish a consistent color palette, typography, spacing, and the box model. The photo gallery provided practice with preparing images, alternative text, captions, and organizing media. The embedded video introduced another way of presenting a project through an accessible, responsive layout.

Responsive design was an important part of the development process. Flexbox centers the hobbies section, while CSS Grid changes the gallery from a stacked mobile layout to more spacious arrangements on larger screens. Media queries allow the page to adapt instead of relying on a fixed-width design. The contact form uses labeled controls and Web3Forms to submit information to an email address; delivery should be verified through a live test.

The final research article explores CSS animations, including keyframes, timing, performance, and reduced-motion preferences. Its interactive example demonstrates a short animation that the visitor controls. The final design also introduces a personal monogram and favicon, a mobile navigation toggle, and a link back to the source repository. These changes are intended to make the project easier to use and more suitable for a portfolio.

## Color scheme

![Five color swatches](img/palette.svg)

| Color | Hex | RGB | Role |
|---|---|---|---|
| Navy | #152238 | 21, 34, 56 | Header, text, buttons |
| Blue | #29496B | 41, 73, 107 | Headings and accents |
| Pale blue | #EAF1F8 | 234, 241, 248 | Page and form backgrounds |
| White | #FFFFFF | 255, 255, 255 | Cards and header text |
| Gold | #D4A85B | 212, 168, 91 | Borders and monogram |
| Light gold | #F1CF91 | 241, 207, 145 | Footer and header links |

Calculated WCAG contrast ratios for major text pairings: navy/white 15.94:1, blue/white 9.29:1, navy/pale blue 13.99:1, navy/gold 7.25:1, and light gold/navy 10.68:1. Each exceeds 4.5:1. Gold is not used as normal text on white.

## Typography and navigation

Poppins is used for headings and Roboto for body text, with system fallbacks. Navigation links connect to Bio, Gallery, Blog, and Contact Me. Below 60em, a button with a hamburger icon toggles the menu and reports its expanded state through ARIA. The links remain available if JavaScript is disabled. On larger screens the navigation is displayed in a row. Keyboard focus styles, descriptive labels and reduced-motion rules support usability.

## Testing and maintenance

Check the layout at 375px, 768px, and desktop widths using browser developer tools. Verify the contact form with an actual email, and confirm all images and fragment links. A confirmed personal portrait should be added to the Bio section. The existing gallery photos are retained; their ownership and captions should be reviewed by the author.

## Citations

- [MDN — Using CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using)
- [web.dev — High-performance CSS animations](https://web.dev/articles/animations-guide)
- [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion)
- [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins) and [Roboto](https://fonts.google.com/specimen/Roboto)
- [Web3Forms](https://web3forms.com/) — contact form service
- [IDMX-225 navigation example](https://gist.github.com/cynthiateeters/4e8bf8cc129d057cdb3c924447253ef2) — course reference
- [Midterm video](https://youtu.be/-o8CXtfUEJc) — existing project screencast
- [GitHub Markdown documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)

## License

Original content: all rights reserved, Macarious Farag, 2026. Third-party materials retain their respective licenses. This is the proposed copyright choice for the author's review.

