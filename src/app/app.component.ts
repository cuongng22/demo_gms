import {Component} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'demo';

  constructor(private router: Router) {
  }

  chuyenTrang(i:number) {
    this.router.navigate([ i===1 ? '/student' : '/employee' ]);
  }
}
