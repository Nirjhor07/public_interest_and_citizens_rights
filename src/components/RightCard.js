function RightIllustration({ iconType }) {
  const iconProps = {
    className: "right-glyph",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (iconType) {
    case "scale":
      return (
        <svg {...iconProps}>
          <path d="M12 3v18m-7-4h14M5 7l3 6H2l3-6zm14 0 3 6h-6l3-6zM5 7h14" />
        </svg>
      );
    case "shield":
      return (
        <svg {...iconProps}>
          <path d="m12 3 7 4v5c0 4.5-3 8.4-7 9.9-4-1.5-7-5.4-7-9.9V7l7-4z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...iconProps}>
          <path d="M12 21s-7-4.5-9-9.5C1.5 7.8 4.2 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5.9-1.5 2.5-2.5 4.5-2.5 3.3 0 6 3.3 4.5 7-2 5-9 9.5-9 9.5z" />
        </svg>
      );
    case "document":
      return (
        <svg {...iconProps}>
          <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" />
        </svg>
      );
    case "speech":
      return (
        <svg {...iconProps}>
          <path d="M8 10h8m-8 4h5m-9 6 2.5-3H19a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1v3z" />
        </svg>
      );
    case "peace":
    default:
      return (
        <svg {...iconProps}>
          <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 0v18m0-9 6.36 6.36M12 12l-6.36 6.36" />
        </svg>
      );
  }
}

export default function RightCard({ right, index }) {
  return (
    <article className="right-card">
      <div>
        <div className="right-card-top">
          <div className="right-icon">
            <RightIllustration iconType={right.iconType} />
          </div>
          <span className="right-number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3>{right.title}</h3>
        <p className="right-card-description">{right.description}</p>
      </div>

      <div className="right-card-footer">
        <span className="right-article">{right.article}</span>
      </div>
    </article>
  );
}
