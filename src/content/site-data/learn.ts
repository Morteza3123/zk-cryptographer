// Content for the Learning Hub (/learn) and track overview pages.
// Track metadata itself lives in the `tracks` content collection
// (src/content/tracks/*.json); this file holds page copy plus the
// full per-track lesson manifest used to render the sidebar/curriculum
// list — most of these lessons aren't written as real content yet, so
// they're plain data here rather than entries in the `lessons` collection.

export const learnHero = {
  kicker: "THE LEARNING HUB",
  heading: "A curriculum, not a video dump.",
  sub: "Four tracks, in order, each building on the last — from the math underneath ZK to shipping proof systems in production.",
  stats: [
    { num: "4", label: "Tracks" },
    { num: "82", label: "Lessons" },
    { num: "0 → Prod", label: "Outcome" },
  ],
};

// Hero visual (TrackStack) — order matches the track cards below, and each
// chip's `id` matches its entry in `trackOrder` so the chip can link straight
// to that track's page.
export const trackStack = [
  { num: "01", sym: "&#931;", title: "Math", level: "BEGINNER – INTERMEDIATE", id: "math" },
  { num: "02", sym: "&#9670;", title: "Cryptography", level: "INTERMEDIATE", id: "cryptography" },
  { num: "03", sym: "&#9678;", title: "Fundamentals", level: "BEGINNER", id: "fundamentals" },
  { num: "04", sym: "&#11041;", title: "ZK Development", level: "ADVANCED", id: "zk-development" },
];

export const fitTogether = {
  kicker: "HOW IT FITS TOGETHER",
  title: "Four tracks, one path to production",
  steps: [
    { num: "01", label: "Math" },
    { num: "02", label: "Cryptography" },
    { num: "03", label: "Fundamentals" },
    { num: "04", label: "ZK Development" },
  ],
};

export const allTracks = {
  kicker: "ALL TRACKS",
  title: "Pick a track, or follow them in order",
};

// Order here is the track id (filename in src/content/tracks/), matched
// against each track's `num` field.
export const trackOrder = ["math", "cryptography", "fundamentals", "zk-development"];

interface LessonManifestItem {
  num: string;
  title: string;
  duration: string;
  slug?: string; // present only for lessons that are actually written
}
interface LessonModule {
  module: string;
  items: LessonManifestItem[];
}

// The full sidebar curriculum per track. Only items with a `slug` have a
// real lesson page (src/content/lessons/<slug>.mdx) — the rest render as
// inert "coming soon" rows so the curriculum reads as complete even though
// only the first lesson is fully migrated so far.
export const lessonManifest: Record<string, LessonModule[]> = {
  math: [
    {
      module: "Foundations",
      items: [
        { num: "00", title: "ZK Math — Introduction", duration: "8:04", slug: "zk-math-introduction" },
        { num: "01", title: "Variables, Expressions & Equations", duration: "5:11", slug: "variables-expressions-equations" },
        { num: "02", title: "Exponents and Powers", duration: "5:25", slug: "exponents-and-powers" },
        { num: "03", title: "Divisibility, Factors & Primes", duration: "6:46", slug: "divisibility-factors-primes" },
      ],
    },
    {
      module: "Modular Arithmetic",
      items: [
        { num: "04", title: "Modular Arithmetic", duration: "5:22", slug: "modular-arithmetic" },
        { num: "05", title: "Modular Inverses & Fermat's", duration: "4:02", slug: "modular-inverses-fermats" },
        { num: "06", title: "Finite Fields", duration: "4:08", slug: "finite-fields" },
      ],
    },
    {
      module: "Algebra for ZK",
      items: [
        { num: "07", title: "Polynomials", duration: "4:25", slug: "polynomials" },
        { num: "08", title: "Polynomial Arithmetic", duration: "3:41", slug: "polynomial-arithmetic" },
        { num: "09", title: "Lagrange Interpolation", duration: "3:33", slug: "lagrange-interpolation" },
        { num: "10", title: "Schwartz-Zippel Lemma", duration: "3:38", slug: "schwartz-zippel-lemma" },
      ],
    },
    {
      module: "Groups & Curves",
      items: [
        { num: "11", title: "Groups & Cyclic Groups", duration: "3:23", slug: "groups-cyclic-groups" },
        { num: "12", title: "Elliptic Curves", duration: "3:47", slug: "elliptic-curves" },
        { num: "13", title: "Bilinear Pairings", duration: "3:28", slug: "bilinear-pairings" },
      ],
    },
    {
      module: "Hash Functions",
      items: [
        { num: "14", title: "Hash Functions & Random Oracles", duration: "3:59", slug: "hash-functions-random-oracles" },
      ],
    },
    {
      module: "Commitments",
      items: [
        { num: "15", title: "Commitment Schemes", duration: "5:58", slug: "commitment-schemes" },
      ],
    },
    {
      module: "Merkle Trees",
      items: [
        { num: "16", title: "Merkle Trees & Vector Commitments", duration: "12:43", slug: "merkle-trees-vector-commitments" },
      ],
    },
    {
      module: "Entropy",
      items: [
        { num: "17", title: "Information Theory & Entropy", duration: "7:07", slug: "information-theory-entropy" },
      ],
    },
    {
      module: "The Bridge",
      items: [
        { num: "18", title: "Euclid, CRT & Euler", duration: "13:28", slug: "euclid-crt-euler" },
      ],
    },
    {
      module: "Roots of Unity",
      items: [
        { num: "19", title: "Subgroups, Cosets & Roots of Unity", duration: "12:14", slug: "subgroups-cosets-roots-of-unity" },
      ],
    },
    {
      module: "Quadratic Residues",
      items: [
        { num: "20", title: "Quadratic Residues & Square Roots", duration: "15:45", slug: "quadratic-residues-square-roots" },
      ],
    },
    {
      module: "Extension Fields",
      items: [
        { num: "21", title: "Extension Fields & Towers", duration: "10:50", slug: "extension-fields-towers" },
      ],
    },
    {
      module: "Linear Algebra",
      items: [
        { num: "22", title: "Linear Algebra over Finite Fields", duration: "13:00", slug: "linear-algebra-finite-fields" },
      ],
    },
    {
      module: "FFT & NTT",
      items: [
        { num: "23", title: "FFT and NTT", duration: "13:00", slug: "fft-ntt" },
      ],
    },
    {
      module: "Multivariate Polynomials",
      items: [
        { num: "24", title: "Multivariate & Multilinear Polynomials", duration: "13:00", slug: "multivariate-multilinear-polynomials" },
      ],
    },
    {
      module: "Coding Theory",
      items: [
        { num: "25", title: "Coding Theory & Reed–Solomon Codes", duration: "13:00", slug: "reed-solomon-coding-theory" },
      ],
    },
  ],
  cryptography: [
    {
      module: "Getting started",
      items: [
        { num: "00", title: "Cryptography for Zero Knowledge — Introduction", duration: "5:31", slug: "introduction" },
      ],
    },
    {
      module: "How cryptographers reason",
      items: [
        { num: "01", title: "Complexity & NP Relations", duration: "13:53", slug: "complexity-and-np-relations" },
        { num: "02", title: "Probability for Cryptography", duration: "8:36", slug: "probability-for-cryptography" },
      ],
    },
  ],
  fundamentals: [],
  "zk-development": [],
};
