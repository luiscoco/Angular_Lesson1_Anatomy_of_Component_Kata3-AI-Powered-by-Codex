import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <main class="kata">
      <h1>Kata 3: Metadata vs Runtime Code</h1>
      <p>Valid: selector and template stay in @Component.</p>
    </main>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('kata3');
}

/*
Invalid attempt: Angular compiler errors because selector/template must be in @Component metadata.

@Component({
  // selector: 'app-invalid',
  // template: '<p>Invalid placement</p>'
})
export class InvalidApp {
  selector = 'app-invalid';
  template = '<p>Invalid placement</p>';
}
*/

// Reflection: Angular reads metadata before runtime to generate compiled render instructions.
