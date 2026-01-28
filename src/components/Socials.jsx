export default function Socials() {
  const iconStyle = {
    width: "20px",
    height: "20px",
    fill: "#f5efe6"
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "1.5rem",
        marginTop: "1.5rem"
      }}
    >
      {/* Instagram */}
      <a href="#" aria-label="Instagram">
        <svg style={iconStyle} viewBox="0 0 24 24">
          <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 3.5A4.5 4.5 0 1 0 12 17a4.5 4.5 0 0 0 0-9zm0 2A2.5 2.5 0 1 1 9.5 12 2.5 2.5 0 0 1 12 9.5zm4.8-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/>
        </svg>
      </a>

      {/* LinkedIn */}
      <a href="#" aria-label="LinkedIn">
        <svg style={iconStyle} viewBox="0 0 24 24">
          <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 8.98h3.96V21H3V8.98zM9.98 8.98H14v1.64h.06c.56-1.06 1.94-2.18 3.98-2.18 4.26 0 5.04 2.8 5.04 6.44V21h-3.96v-5.6c0-1.34-.02-3.06-1.86-3.06-1.86 0-2.14 1.46-2.14 2.96V21H9.98V8.98z"/>
        </svg>
      </a>

      {/* Twitter / X */}
      <a href="#" aria-label="Twitter">
        <svg style={iconStyle} viewBox="0 0 24 24">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43.36a9 9 0 0 1-2.88 1.1A4.48 4.48 0 0 0 16.11 0c-2.63 0-4.51 2.46-3.93 5.02A12.94 12.94 0 0 1 1.64.89a4.48 4.48 0 0 0 1.39 5.98A4.41 4.41 0 0 1 .96 6v.06a4.48 4.48 0 0 0 3.6 4.39 4.52 4.52 0 0 1-2.02.08 4.48 4.48 0 0 0 4.18 3.11A9 9 0 0 1 0 19.54a12.7 12.7 0 0 0 6.88 2.02c8.3 0 12.84-7 12.55-13.25A9.22 9.22 0 0 0 23 3z"/>
        </svg>
      </a>
    </div>
  );
}
