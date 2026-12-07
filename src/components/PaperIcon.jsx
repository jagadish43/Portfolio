const sketches = {
  about: [
    "M8 13q0-5 5-5l35 1q5 0 5 5l-1 31q0 5-5 5l-35-1q-5 0-5-5Z",
    "M14 44q1-12 6-12t6 12M31 18l14 1m-14 9 10-1m-10 9 13 1",
    "M20 21h.2",
  ],
  experience: [
    "M29 11l25 1-1 22-24-1m0-22v8",
    "M6 48l21 1m-16-2 5-15 6 6 5-9 10-4m-21 8-3 15",
    "M38 20q3-6 7-3 4 3-3 7l-1 2m0 4h.1M19 24h.1",
  ],
  projects: [
    "M8 22q0-4 5-5l33-1q5 0 5 5l-1 22q0 4-4 4l-34 1q-4 0-4-5Z",
    "M9 25l40-1m-27 7-6 5 6 5m15-10 6 5-6 5m-7-11-4 12",
    "M14 21h.1m5 0h.1M48 5l1 6m6-2-3 4",
  ],
  certificates: [
    "M10 11l39 1-1 29-16 1m-8 0-15-1 1-30Z",
    "M17 19h24m-24 7 16 1m-4 11q6-3 8 3 1 6-5 7-7 1-7-5 0-3 4-5Z",
    "M27 47l-3 9 7-3 4 3 1-10",
  ],
  contact: [
    "M8 31q-6-15 8-22 13-7 28 0 14 8 7 23l6 11-13-5q-12 7-25 1",
    "M8 51l4-13 8-4 10-7m-18 12 7 8M9 33h.1m15-13h.1m7 0h.1m7 0h.1",
  ],
};

export default function PaperIcon({ name }) {
  return (
    <svg className="paper-icon" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      {sketches[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}
