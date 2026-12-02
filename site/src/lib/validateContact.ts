export interface ContactValues {
  name: string;
  email: string;
  message: string;
  website: string;
}

export type ContactErrorCode =
  | 'nameRequired'
  | 'nameLength'
  | 'emailRequired'
  | 'emailInvalid'
  | 'messageRequired'
  | 'messageLength';

export type ContactErrors = Partial<Record<'name' | 'email' | 'message', ContactErrorCode>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Same rules as contact.php: name 2–80, valid email, message 10–2000 characters. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'nameRequired';
  else if ([...name].length < 2 || [...name].length > 80) errors.name = 'nameLength';

  if (!email) errors.email = 'emailRequired';
  else if (!EMAIL_RE.test(email) || email.length > 254) errors.email = 'emailInvalid';

  if (!message) errors.message = 'messageRequired';
  else if ([...message].length < 10 || [...message].length > 2000) errors.message = 'messageLength';

  return errors;
}
