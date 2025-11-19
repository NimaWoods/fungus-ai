import { Component, signal } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  // Define the icon for use in the template
  faPaperPlane = faPaperPlane;

  protected readonly title = signal('mushroom-ai');

  constructor(library: FaIconLibrary) {
    // Add the icon to the library for use in the template
    library.addIcons(faPaperPlane);
  }

  sendMessage() {
    const textarea = document.querySelector('textarea');
    if (textarea && textarea.value.trim() !== '') {
      console.log('Sending message:', textarea.value);
      // Here you can add your logic to send the message
      textarea.value = ''; // Clear the textarea after sending
    }
  }
}
