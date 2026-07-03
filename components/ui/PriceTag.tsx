import { formatPrice } from "@/lib/formatPrice";

interface PriceTagProps {
  price: number;
  compareAtPrice?: number;
  className?: string;
}

export function PriceTag({ price, compareAtPrice, className = "" }: PriceTagProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="font-medium text-ink-800">{formatPrice(price)}</span>
      {compareAtPrice && compareAtPrice > price && (
        <span className="text-ink-300 line-through">
          {formatPrice(compareAtPrice)}
        </span>
      )}
    </div>
  );
}
