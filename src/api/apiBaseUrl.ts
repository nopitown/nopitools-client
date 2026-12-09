/** The dashboard's own server routes, which add the API secret. Browser only. */
export const apiBaseUrl = () =>
  typeof window === 'undefined' ? '' : `${window.location.origin}/api`
