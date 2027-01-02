// GHSA-wp8c-jm64-5g84. Exercise the parser used by the Jest environment.
describe('HTML parsing preserves UTF-16 text', () => {
  const cases = [
    ['consecutive low surrogates', '\uDC00\uDC00'],
    ['mixed low surrogates within text', 'before\uDC01\uDFFFafter'],
    ['valid supplementary character', 'safe 🦘 label'],
  ];

  it.each(cases)('parses a document with %s', (_, text) => {
    const doc = new DOMParser().parseFromString(`<p>${text}</p>`, 'text/html');
    expect(doc.body.textContent).toBe(text);
  });

  it.each(cases)('parses a fragment with %s', (_, text) => {
    const container = document.createElement('div');
    container.innerHTML = `<p>${text}</p>`;
    expect(container.textContent).toBe(text);
  });
});
