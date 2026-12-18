// Shared MathJax setup for every Coral article.
window.MathJax = {
  tex: {
    inlineMath: [['\\\\(', '\\\\)'], ['$', '$']],
    displayMath: [['\\\\[', '\\\\]'], ['$$', '$$']]
  }
};

const mathJaxScript = document.createElement("script");
mathJaxScript.src = "https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js";
mathJaxScript.async = true;
document.head.append(mathJaxScript);
