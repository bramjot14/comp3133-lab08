# COMP 3133 - Lab 08

# Name: Bramjot Singh

# Student ID: 101511990

This package contains a clean solution for:

- Exercise 1: Angular data binding and structural directives
- Exercise 2: Custom pipe `remove-spaces`
- Exercise 3: Custom directive `inputFormat`
- Homework prep: nested child component structure (`HeroDetailComponent`)

## Included files

```text
src/app/app.module.ts
src/app/app.component.ts
src/app/app.component.html
src/app/app.component.css
src/app/heroes/hero.ts
src/app/heroes/mock-heroes.ts
src/app/heroes/hero.service.ts
src/app/heroes/heroes.component.ts
src/app/heroes/heroes.component.html
src/app/heroes/heroes.component.css
src/app/heroes/hero-detail.component.ts
src/app/heroes/hero-detail.component.html
src/app/heroes/hero-detail.component.css
src/app/remove-spaces.pipe.ts
src/app/input-format.directive.ts
docs/Lab08_Submission_Report.docx
```

## Angular CLI commands used

```bash
ng generate pipe remove-spaces
ng generate directive inputFormat
```

## What was completed

1. Used `*ngFor`, `*ngIf`, interpolation, property binding, event binding, and two-way binding.
2. Added extra hero names containing dashes in `mock-heroes.ts`.
3. Built `remove-spaces` pipe to replace every `-` with a space.
4. Applied the custom pipe in the hero list and detail view.
5. Built `inputFormat` directive using `ElementRef` and `HostListener`.
6. Converted textbox value to uppercase on blur.
7. Used `HeroDetailComponent` as a nested child component.

## GitHub link

https://github.com/bramjot14/comp3133-lab08
