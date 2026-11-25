import type { Product } from "@/lib/products";

// Real Google Flow still when the flavour has one; otherwise a drawn exploded cup
// in that flavour's layer colours. Inside a `group`, hovering pulls the layers apart.
export default function ProductVisual({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  if (product.image) {
    return (
      <div className={`overflow-hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={`A cup of ${product.name}`}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            product.imageExploded ? "group-hover:opacity-0" : ""
          }`}
        />
        {product.imageExploded && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageExploded}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
      </div>
    );
  }

  const [topping, cream, scoop, drink] = product.layers;
  const move = "transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)]";
  const line = "rgba(43,22,11,0.16)";

  return (
    <div className={`grid place-items-center ${className}`}>
      <svg
        viewBox="0 0 200 250"
        role="img"
        aria-label={`Layers of ${product.name}: ${product.layers.map((l) => l.name).join(", ")}`}
        className="h-[82%] w-auto overflow-visible"
      >
        <ellipse cx="100" cy="242" rx="52" ry="5" fill="rgba(43,22,11,0.13)" />

        {/* drink in the cup */}
        <g className={`${move} group-hover:translate-y-2`}>
          <path d="M54 150 L146 150 L137 232 Q136 238 129 238 L71 238 Q64 238 63 232 Z" fill="rgba(255,255,255,0.28)" stroke={line} strokeWidth="1.5" />
          <path d="M57 166 L143 166 L136.5 231 Q136 235 130 235 L70 235 Q64 235 63.5 231 Z" fill={drink.color} />
          <rect x="72" y="172" width="22" height="20" rx="5" fill="rgba(255,255,255,0.35)" transform="rotate(-12 83 182)" />
          <rect x="104" y="190" width="20" height="18" rx="5" fill="rgba(255,255,255,0.3)" transform="rotate(14 114 199)" />
          <path d="M60 170 L66 228" stroke="rgba(255,255,255,0.45)" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* scoop */}
        <g className={`${move} group-hover:-translate-y-1`}>
          <ellipse cx="100" cy="140" rx="31" ry="7" fill={scoop.color} stroke={line} strokeWidth="1.2" />
          <circle cx="100" cy="122" r="27" fill={scoop.color} stroke={line} strokeWidth="1.2" />
          <circle cx="90" cy="113" r="5" fill="rgba(255,255,255,0.4)" />
        </g>

        {/* cream swirl */}
        <g className={`${move} group-hover:-translate-y-4`}>
          <ellipse cx="100" cy="86" rx="33" ry="11" fill={cream.color} stroke={line} strokeWidth="1.2" />
          <ellipse cx="100" cy="76" rx="25" ry="9" fill={cream.color} stroke={line} strokeWidth="1.2" />
          <ellipse cx="100" cy="67" rx="16" ry="7" fill={cream.color} stroke={line} strokeWidth="1.2" />
          <path d="M100 52 Q108 60 100 62 Q93 60 100 52 Z" fill={cream.color} stroke={line} strokeWidth="1.2" />
        </g>

        {/* topping bits */}
        <g className={`${move} group-hover:-translate-y-7`} fill={topping.color}>
          <rect x="74" y="38" width="9" height="7" rx="2" transform="rotate(20 78 41)" />
          <rect x="92" y="31" width="8" height="8" rx="2" transform="rotate(-15 96 35)" />
          <rect x="112" y="36" width="10" height="7" rx="2" transform="rotate(35 117 39)" />
          <circle cx="130" cy="46" r="3.5" />
          <circle cx="66" cy="50" r="3" />
          <circle cx="104" cy="44" r="2.5" />
          <circle cx="84" cy="26" r="2.5" />
          <circle cx="122" cy="24" r="3" />
        </g>

        {/* lid */}
        <g className={`${move} group-hover:-translate-y-10`}>
          <path d="M58 14 C58 -16 142 -16 142 14 Z" fill="rgba(255,255,255,0.3)" stroke={line} strokeWidth="1.5" />
          <rect x="54" y="13" width="92" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" stroke={line} strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}
