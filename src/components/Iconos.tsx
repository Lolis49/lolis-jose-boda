export const  ProgramIcon=({
  type,
}: {
  type: "ceremony" | "reception" | "dinner" | "toast" | "dance";
}) =>{
  const icons = {
    ceremony: (
      <>
        <path d="M8 21V10l4-5 4 5v11M4 21h16M6 12h12M12 5V2M10 16h4M12 14v4" />
        <path d="M3 21h18" />
      </>
    ),
    reception: (
      <>
        <circle cx="9" cy="12" r="5" />
        <circle cx="15" cy="12" r="5" />
        <path d="M9 7.8c1.6-2 4.4-2 6 0M7 4l2 2M17 4l-2 2" />
      </>
    ),
    dinner: (
      <>
        <path d="M5 7h14l-1.2 11H6.2L5 7ZM3 7h18M9 4h6M12 4V2M9 12h6M12 9v6" />
        <path d="M8 21h8" />
      </>
    ),
    toast: (
      <>
        <path d="M6 4h5l-1 8-2 3-2-3-1-8ZM13 4h5l-1 8-2 3-2-3-1-8ZM8 15v6M16 15v6M5 21h6M13 21h6" />
      </>
    ),
    dance: (
      <>
        <path d="M6 20c3-2 9-2 12 0M9 16c1-3 5-3 6 0M12 3v8M9 6l3-3 3 3M8 12l4-1 4 1M6 8l2 4M18 8l-2 4" />
        <path d="M4 4l1 1M19 4l-1 1" />
      </>
    ),
  };
  return (
    <span className="program-icon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icons[type]}
      </svg>
    </span>
  );
}

export const DetailIcon=({
  type,
}: {
  type: "ceremony" | "reception" | "dress" | "gift" | "padrinos" |
   "envelope"|"flower"|"heart"|"rings"|"cross"|"parents"|"church";
}) =>{
  const paths = {
    church: (
      <>
        <path d="M12 2v5M10 4h4M7 21V11l5-4 5 4v10M3 21V15l4-3M21 21V15l-4-3M2 21h20" />
        <path d="M10 21v-4a2 2 0 0 1 4 0v4" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    parents: (
      <>
        <circle cx="8" cy="7" r="3" />
        <circle cx="17" cy="8" r="2.5" />
        <path d="M2 21v-2a6 6 0 0 1 12 0v2M16 13a5 5 0 0 1 6 5v3" />
      </>
    ),
    ceremony: (
      <>
        <path d="M5 18h14M7 18V9l5-4 5 4v9M4 21h16M10 12h4M12 10v4" />
      </>
    ),
    reception: (
      <>
        <path d="M4 7h16M6 7v4a6 6 0 0 0 12 0V7M12 17v4M8 21h8" />
      </>
    ),
    dress: (
      <>
        <path d="m8 5 4 3 4-3 4 5-3 3v8H7v-8l-3-3 4-5Z" />
        <path d="M12 8v13" />
      </>
    ),
    gift: (
      <>
        <path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C7 7 7 3 9 3c2 0 3 4 3 4Zm0 0c5 0 5-4 3-4-2 0-3 4-3 4Z" />
      </>
    ),
    padrinos: (
      <>
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21c0-4 3-7 7-7s7 3 7 7M4 6h2M18 6h2" />
      </>
    ),
    envelope: (
      <>
        <path d="M4 6h16v12H4z" />
        <path d="m4 7 8 6 8-6" />
        <circle cx="12" cy="13" r="2.3" />
      </>
    ),
    flower: <><circle cx="12" cy="12" r="1.8" /><path d="M12 10.2C10 7.5 10 4.5 12 3c2 1.5 2 4.5 0 7.200ZM12 13.800c2 2.700 2 5.700 0 7.200-2-1.500-2-4.500 0-7.200ZM10.200 12C7.500 14 4.500 14 3 12c1.500-2 4.500-2 7.200 0ZM13.800 12c2.700-2 5.700-2 7.200 0-1.500 2-4.500 2-7.200 0Z" /></>,
    heart: <><path d="M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.600-7 10-7 10Z" /></>,
    rings: <><circle cx="9" cy="14" r="5" /><circle cx="15" cy="14" r="5" /><path d="m12 3 1.500 2L12 7 10.500 5 12 3Z" /></>,
    cross: <><path d="M12 3v18M7 8h10" /></>,
  };
  return (
    <span className="detail-icon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[type]}
      </svg>
    </span>
  );
}
