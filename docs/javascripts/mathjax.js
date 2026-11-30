window.MathJax = {
  tex: {
    inlineMath: [["$", "$"], ["\\(", "\\)"]],
    displayMath: [["$$", "$$"], ["\\[", "\\]"]],
    processEscapes: true
  },
  options: {
    ignoreHtmlClass: "tex2jax_ignore|md-search-result",
    processHtmlClass: "arithmatex"
  }
};

document$.subscribe(() => {
  MathJax.typesetClear();
  MathJax.typesetPromise([
    document.body,
    ...document.querySelectorAll('.md-nav--secondary')
  ]);
})
