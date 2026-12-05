// Wrangler importa los .md como texto (regla «Text» de wrangler.toml).
declare module '*.md' {
  const texto: string;
  export default texto;
}
