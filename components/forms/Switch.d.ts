/**
 * High-visibility pill toggle used for the Sales vs Rental mode switch.
 * @startingPoint section="Forms" subtitle="Sales / Rental pill toggle" viewport="700x140"
 */
export interface SwitchProps{
checked:boolean;
onChange?:()=>void;
onLabel?:string;
offLabel?:string;
}
