import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[inputFormat]'
})
export class InputFormatDirective {
  constructor(private el: ElementRef<HTMLInputElement>) {}

  @HostListener('blur')
  onBlur(): void {
    const value = this.el.nativeElement.value || '';
    this.el.nativeElement.value = value.toUpperCase();
  }
}