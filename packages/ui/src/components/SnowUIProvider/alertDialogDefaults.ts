// These first two namespaces also form the start of defaultMessages.
// AlertDialog can read the same mutable object without importing every
// other translation. Keep its keys in the public dictionary's original order.
export const alertDefaults = {
  alert: {
    dismiss: 'Dismiss',
    info: 'Information',
    success: 'Success',
    warning: 'Warning',
    error: 'Error',
  },
  alertDialog: { cancel: 'Cancel' },
}
