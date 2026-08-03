/**
 * Rounded modal dialog with backdrop blur, for quote requests / confirmations.
 * @startingPoint section="Overlay" subtitle="Modal dialog" viewport="700x360"
 */
export interface DialogProps{open:boolean;title:string;children:React.ReactNode;onClose?:()=>void;}
