import { registerHooks } from 'node:module';

const aliases = {
  '@services/': new URL('../src/scripts/services/', import.meta.url).href,
  '@scripts/': new URL('../src/scripts/', import.meta.url).href,
};

registerHooks({
  resolve(specifier, context, nextResolve) {
    const alias = Object.keys(aliases).find((key) => specifier.startsWith(key));
    return nextResolve(alias ? aliases[alias] + specifier.slice(alias.length) : specifier, context);
  },
});
