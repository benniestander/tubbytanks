/**
 * Pill-shaped brand button with Sun Glow shadow on primary variant.
 * @startingPoint section="Forms" subtitle="Primary, secondary, outline, ghost pill buttons" viewport="700x200"
 */
export interface ButtonProps{
variant?:'primary'|'secondary'|'outline'|'ghost';
size?:'sm'|'md'|'lg';
children:React.ReactNode;
disabled?:boolean;
onClick?:()=>void;
type?:'button'|'submit';
}
