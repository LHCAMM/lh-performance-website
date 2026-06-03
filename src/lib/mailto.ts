export interface MailtoArgs {
  to: string;
  subject?: string;
  body?: string;
  cc?: string;
  bcc?: string;
}

export const buildMailto = ({ to, subject, body, cc, bcc }: MailtoArgs): string => {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  if (cc) params.set('cc', cc);
  if (bcc) params.set('bcc', bcc);
  const qs = params.toString().replace(/\+/g, '%20');
  return `mailto:${to}${qs ? `?${qs}` : ''}`;
};
