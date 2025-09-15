import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomerImagesComponentComponent } from './customer-images-component/customer-images-component.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CustomerImagesComponentComponent,HttpClientModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'LeadImageUpload';
}
