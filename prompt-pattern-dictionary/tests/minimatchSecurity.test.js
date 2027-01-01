import { createRequire } from 'node:module';

const requireFromJest = createRequire(require.resolve('jest-config'));
const consumers = [
  ['typescript-estree', createRequire(require.resolve('@typescript-eslint/typescript-estree'))],
  // Exercise glob's declared dependency; its bundled default export is separate.
  ['jest-config-glob', createRequire(requireFromJest.resolve('glob'))],
  ['test-exclude', createRequire(require.resolve('test-exclude'))],
];

describe.each(consumers)('modern minimatch boundaries via %s', (name, requireFromConsumer) => {
  const { minimatch, Minimatch, escape } = requireFromConsumer('minimatch');

  it('keeps trusted cache results consistent after a non-finite JSON limit (GHSA-49wm-jrhm-7jr8)', () => {
    const pattern = `${name}-{a,b}`;
    const filename = `${name}-a`;
    const trustedOptions = { braceExpandMax: null };
    const expected = new Minimatch(pattern, trustedOptions).match(filename);
    const trustedMatch = minimatch.defaults(trustedOptions);

    trustedMatch(filename, pattern, JSON.parse('{"braceExpandMax":1e999}'));

    expect(trustedMatch(filename, pattern)).toBe(expected);
    expect(minimatch(filename, pattern, { braceExpandMax: 2 })).toBe(true);
    expect(minimatch(`${name}-c`, pattern, { braceExpandMax: 2 })).toBe(false);
  });

  it('escapes leading negation and comment characters as literal filenames (GHSA-c859-jr93-m5j4)', () => {
    for (const filename of ['!secret.txt', '#notes.md']) {
      const pattern = escape(filename);
      expect(minimatch(filename, pattern)).toBe(true);
      expect(minimatch('unrelated.txt', pattern)).toBe(false);
    }
  });
});
