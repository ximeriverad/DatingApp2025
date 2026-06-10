import { inject, Injectable } from '@angular/core';
import { AccountService } from './account-service';
<<<<<<< Updated upstream
import { Observable, of } from 'rxjs';
=======
import { tap } from 'rxjs';
>>>>>>> Stashed changes

@Injectable({
  providedIn: 'root'
})
export class InitService {
  private accountService = inject(AccountService);

<<<<<<< Updated upstream
  init(): Observable<null> {
    const userString = localStorage.getItem("user");

    if (userString) {
      const user = JSON.parse(userString);
      this.accountService.currentUser.set(user);
    }

    return of(null);
=======
  init() {
    return this.accountService.refreshToken().pipe(
      tap(user => {
        if (user) {
          this.accountService.setCurrentUser(user);
          this.accountService.startTokenRefreshInterval();
        }
      })
    );
>>>>>>> Stashed changes
  }
}
