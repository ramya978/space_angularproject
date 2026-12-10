import { AbstractControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';

/* Shared validation for the Join and Contact forms.
   Every validator returns { msg: '...' } so the template can show one message. */

export const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u; // letters, spaces, . ' -
export const PLACE_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.,'()-]*$/u; // letters, spaces, . , ' ( ) -
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface TextRule {
  label: string;
  required?: boolean;
  requiredMsg?: string;
  min?: number;
  max?: number;
  pattern?: RegExp;
  patternMsg?: string;
}

export function textRule(rule: TextRule): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();
    let msg = '';
    if (!value) {
      if (rule.required) msg = rule.requiredMsg ?? `Please enter your ${rule.label.toLowerCase()}.`;
    } else if (rule.min && value.length < rule.min) {
      msg = `${rule.label} must be at least ${rule.min} characters (currently ${value.length}).`;
    } else if (rule.max && value.length > rule.max) {
      msg = `${rule.label} must be no more than ${rule.max} characters (currently ${value.length}).`;
    } else if (rule.pattern && !rule.pattern.test(value)) {
      msg = rule.patternMsg ?? `Please enter a valid ${rule.label.toLowerCase()}.`;
    }
    return msg ? { msg } : null;
  };
}

export function requiredSelect(msg: string): ValidatorFn {
  return (control) => (control.value ? null : { msg });
}

/** Phone validator: rules depend on the sibling `phoneCode` control (+91 = Indian mobile). */
export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const code = control.parent?.get('phoneCode')?.value as string;
  const digits = String(control.value ?? '').replace(/[\s-]/g, '');
  let msg = '';
  if (!digits) msg = 'Please enter your phone number.';
  else if (!/^\d+$/.test(digits)) msg = 'Phone number can contain only digits.';
  else if (code === '+91') {
    if (digits.length !== 10) msg = `Indian mobile numbers must be exactly 10 digits (you entered ${digits.length}).`;
    else if (!/^[6-9]/.test(digits)) msg = 'Indian mobile numbers start with 6, 7, 8 or 9.';
  } else if (digits.length < 6) msg = 'Phone number must be at least 6 digits.';
  else if (digits.length > 14) msg = 'Phone number must be no more than 14 digits.';
  return msg ? { msg } : null;
}

/** Error message for a control, shown after submit or once the user has edited and left the field. */
export function errorFor(form: FormGroup, name: string, submitted: boolean): string {
  const c = form.get(name);
  if (!c || !c.errors) return '';
  if (!submitted && !(c.touched && c.dirty)) return '';
  return (c.errors['msg'] as string) ?? '';
}

/** Keeps only digits and trims to the allowed length for the chosen country code. */
export function phoneMaxLength(code: string): number {
  return code === '+91' ? 10 : 14;
}

/** Restart a CSS animation class on an element (used for the panel swap effect). */
export function restartAnimation(el: HTMLElement | undefined, cls = 'is-swapping'): void {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

/** Lists that still live in assets/js/site-config.js (window.SITE). */
export interface SiteLists {
  countryCodes: { name: string; code: string }[];
  enquiryTypes: { value: string; label: string }[];
  joinTypes: { value: string; label: string }[];
}

export function siteLists(): SiteLists {
  const site = (globalThis as { SITE?: Partial<SiteLists> }).SITE ?? {};
  return {
    countryCodes: site.countryCodes ?? [],
    enquiryTypes: site.enquiryTypes ?? [],
    joinTypes: site.joinTypes ?? [],
  };
}
