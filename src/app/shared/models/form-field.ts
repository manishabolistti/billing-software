export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'dropdown' | 'file' | 'select';
  placeholder?: string;
  required?: boolean;
  options?: { label: string; value: any }[]; // for dropdown
}
