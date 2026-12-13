// CAP=1 produces a static bundle in out/ for the Android app; the Vercel build is unchanged.
export default process.env.CAP ? { output: "export" } : {};
