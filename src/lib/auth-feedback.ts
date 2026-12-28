import type { AuthError, User } from '@supabase/supabase-js';

export const duplicateEmailMessage = 'ეს ელფოსტა უკვე გამოყენებულია. შედი არსებული ანგარიშით ან გამოიყენე GitHub, თუ პირველად ამ გზით დარეგისტრირდი.';

export function duplicateSignup(user: User | null, error: AuthError | null) {
  return error?.code === 'user_already_exists' || error?.code === 'email_exists' ||
    Boolean(user && Array.isArray(user.identities) && user.identities.length === 0);
}
export function authErrorMessage(error: unknown) {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
  switch (code) {
    case 'user_already_exists': case 'email_exists': return duplicateEmailMessage;
    case 'invalid_credentials': return 'ელფოსტა ან პაროლი არასწორია.';
    case 'email_not_confirmed': return 'ჯერ დაადასტურე ელფოსტა მიღებული ბმულით.';
    case 'weak_password': return 'პაროლი ზედმეტად მარტივია. აირჩიე უფრო ძლიერი პაროლი.';
    case 'over_email_send_rate_limit': case 'over_request_rate_limit': return 'ძალიან ბევრი მცდელობაა. ცოტა ხანში სცადე თავიდან.';
    case 'provider_disabled': return 'GitHub-ით შესვლა ჯერ არ არის გააქტიურებული.';
    default: return 'მოთხოვნა ვერ შესრულდა. შეამოწმე ინტერნეტი და სცადე თავიდან.';
  }
}
