import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { LibraryService } from '../services/library.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private libraryService: LibraryService,
    private router: Router
  ) {}

  login(): void {
    this.errorMessage = '';
    this.authService.login(this.username, this.password);

    this.libraryService.getBooks().subscribe({
      next: () => {
        this.authService.markAuthenticated();
        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/books']);
        }
      },
      error: () => {
        this.authService.logout();
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}
