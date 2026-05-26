import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './Core/auth.service';
import { Header } from './header/header';
import { Admin } from './admin/admin';
@Component({
  selector: 'app-root',
standalone: true,
  imports: [RouterOutlet,Header],
  templateUrl: './app.html',
  styleUrls:['./app.scss']
})
export class App {
  protected readonly title = signal('Airplane2');

}
