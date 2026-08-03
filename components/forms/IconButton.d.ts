/**
 * Round 42px icon-only button, matches the brand's rounded icon containers.
 * @startingPoint section="Forms" subtitle="Round icon-only action button" viewport="700x140"
 */
export interface IconButtonProps{
icon:string;
label:string;
variant?:'ghost'|'filled'|'subtle';
onClick?:()=>void;
}
