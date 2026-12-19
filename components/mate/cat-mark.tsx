import type * as React from 'react';

// The masthead and the static icon generator share the same 32-pixel drawing.
export function CatMark(): React.ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="44"
      height="44"
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <g data-mio="">
        <path
          fill="#191a18"
          stroke="#fbfaf6"
          strokeWidth="2"
          paintOrder="stroke"
          d="M1 7h3v2h2v2h6V9h2V7h3v11h-2v2H3v-2H1Z"
        />
        <path fill="#fbfaf6" d="M3 10h1v2h2v1h6v-1h2v-2h1v7h-2v1H5v-1H3Z" />
        <path fill="#191a18" d="M4 15h3v1H4zm7 0h3v1h-3Z" />
        <path data-peek="" fill="#191a18" opacity="0" d="M11 13h3v3h-3Z" />
      </g>
      <g data-neo="">
        <path
          fill="#191a18"
          stroke="#fbfaf6"
          strokeWidth="2"
          paintOrder="stroke"
          d="M18 3h2v2h2v2h5V5h2V3h2v13h-2v3h-9v-3h-2Z"
        />
        <g data-gaze="">
          <path data-eyes="" fill="#f59e0b" d="M20 11h3v3h-3zm6 0h3v3h-3Z" />
        </g>
      </g>
      <path fill="#191a18" stroke="#fbfaf6" strokeWidth="2" paintOrder="stroke" d="M1 21h14v8H1Z" />
      <path fill="#fbfaf6" d="M3 23h10v4H3Z" />
      <g data-enter="">
        <path fill="#f59e0b" d="M16 20h15v9H16Z" />
        <path fill="#191a18" d="M28 22v4h-7v1h-1v-1h-1v-1h-1v-1h1v-1h1v-1h1v2h5v-2Z" />
      </g>
      <path data-spark="" opacity="0" fill="#f59e0b" d="M8 3h2v2h2v2h-2v2H8V7H6V5h2Z" />
    </svg>
  );
}
