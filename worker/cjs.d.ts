declare module "*/inquiryGate.cjs" {
  const m: { assessSubmission(data: Record<string, string>): { ok: true } | { ok: false; reason: string } };
  export default m;
}
declare module "*/inquirySubject.cjs" {
  const m: { buildNotificationSubject(id: string, formName: string): string };
  export default m;
}
declare module "*/autoReply.cjs" {
  const m: {
    buildAutoReply(data: Record<string, string>, isSpanish: boolean): { from: string; to: string; subject: string; html: string };
    tourInfo: Record<string, { name: string; duration: string }>;
  };
  export default m;
}
