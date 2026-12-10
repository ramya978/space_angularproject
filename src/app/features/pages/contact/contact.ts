import { AfterViewInit, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import {
  EMAIL_RE,
  NAME_RE,
  errorFor,
  phoneMaxLength,
  phoneValidator,
  requiredSelect,
  restartAnimation,
  siteLists,
  textRule,
} from '../../../core/forms/form-validation';
import { FormApiService } from '../../../core/services/form-api.service';
import { ToastService } from '../../../core/services/toast.service';

const PAGE_SCRIPTS = ['assets/js/video-lazy.js', 'assets/js/animations.js'];
const DEFAULT_PHONE_CODE = '+91';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class ContactComponent implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(FormApiService);
  private readonly toast = inject(ToastService);
  private readonly panelBody = viewChild<ElementRef<HTMLElement>>('panelBody');

  readonly lists = siteLists();
  readonly submitted = signal(false);
  readonly sending = signal(false);

  readonly form = this.fb.nonNullable.group({
    enquiryType: ['', requiredSelect('Please choose an enquiry type.')],
    name: [
      '',
      textRule({
        label: 'Full name', required: true, min: 2, max: 250,
        requiredMsg: 'Please enter your full name.',
        pattern: NAME_RE, patternMsg: "Full name can contain only letters, spaces and . ' -",
      }),
    ],
    email: [
      '',
      textRule({
        label: 'Email', required: true, min: 6, max: 250,
        requiredMsg: 'Please enter your email address.',
        pattern: EMAIL_RE, patternMsg: 'Please enter a valid email address (e.g. name@example.com).',
      }),
    ],
    phoneCode: [DEFAULT_PHONE_CODE],
    phone: ['', phoneValidator],
    occupation: [
      '',
      textRule({ label: 'Occupation', required: true, min: 2, max: 50, requiredMsg: 'Please enter your occupation.' }),
    ],
    message: [
      '',
      textRule({ label: 'Message', required: true, min: 10, max: 250, requiredMsg: 'Please enter your message.' }),
    ],
  });

  readonly messageMin = 10;
  readonly messageMax = 250;

  constructor() {
    this.form.controls.phoneCode.valueChanges.subscribe(() => {
      const phone = this.form.controls.phone;
      const max = this.phoneMax;
      if (phone.value.length > max) phone.setValue(phone.value.slice(0, max));
      phone.updateValueAndValidity();
    });
    this.form.controls.enquiryType.valueChanges.subscribe(() => restartAnimation(this.panelBody()?.nativeElement));
  }

  get phoneMax(): number {
    return phoneMaxLength(this.form.controls.phoneCode.value);
  }

  error(name: string): string {
    return errorFor(this.form, name, this.submitted());
  }

  onPhoneInput(): void {
    const phone = this.form.controls.phone;
    const clean = phone.value.replace(/\D/g, '');
    if (clean !== phone.value) phone.setValue(clean);
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      this.toast.show('Please fix the highlighted fields.', 'error');
      this.focusFirstInvalid();
      return;
    }

    const v = this.form.getRawValue();
    this.sending.set(true);
    this.api
      .submitEnquiry({
        enquiryType: v.enquiryType,
        fullName: v.name.trim(),
        email: v.email.trim(),
        phone: v.phoneCode + v.phone.replace(/\D/g, ''),
        occupation: v.occupation.trim(),
        message: v.message.trim(),
      })
      .pipe(finalize(() => this.sending.set(false)))
      .subscribe({
        next: (res) => {
          this.toast.show(res?.message || 'Thank you! Your enquiry has been submitted successfully.', 'success');
          this.form.reset();
          this.submitted.set(false);
        },
        error: (err: Error) => {
          console.error('Submission error:', err);
          this.toast.show(err.message || 'Sorry, something went wrong. Please try again.', 'error');
        },
      });
  }

  private focusFirstInvalid(): void {
    const el = this.host.nativeElement.querySelector<HTMLElement>('#contact-form .ng-invalid:not(form)');
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.focus({ preventScroll: true });
  }

  ngAfterViewInit(): void {
    this.host.nativeElement.querySelectorAll('video').forEach((video) => {
      video.muted = true;
      if (video.autoplay && !video.classList.contains('lazy-video')) {
        video.play().catch(() => { });
      }
    });
    document.querySelectorAll('script[data-page-script]').forEach((s) => s.remove());
    for (const src of PAGE_SCRIPTS) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.dataset['pageScript'] = '';
      document.body.appendChild(script);
    }
  }
}
