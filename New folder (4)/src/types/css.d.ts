// Tells TypeScript that *.css side-effect imports are valid.
// Next.js processes them at build time via its own CSS pipeline;
// the TS language server doesn't know about them without this declaration.
declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}
