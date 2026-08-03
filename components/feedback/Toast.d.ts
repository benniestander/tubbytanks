/**
 * Floating navy toast notification with soft float shadow.
 * @startingPoint section="Feedback" subtitle="Toast notification" viewport="700x120"
 */
export interface ToastProps{message:string;tone?:'primary'|'error';onClose?:()=>void;}
