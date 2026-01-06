import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],           // Router works now
  templateUrl: './header.html',      // ✅ correct spelling
  styleUrls: ['./header.css'],       // ✅ correct spelling
})
export class HeaderComponent {}
