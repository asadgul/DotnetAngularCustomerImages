import { Component,OnInit } from '@angular/core';
import { CustomerService } from '../customer.service';
import { CommonModule } from '@angular/common';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-customer-images-component',
  standalone: true,
  imports: [CommonModule,NgbCarouselModule],
  templateUrl: './customer-images-component.component.html',
  styleUrl: './customer-images-component.component.scss',
 providers:[CustomerService]
})
export class CustomerImagesComponentComponent implements OnInit{
images: string[] = [];
  customerId = 1; // Example

  constructor(private service: CustomerService) {

    
  }
  ngOnInit(): void {
    this.loadImages();
  }


  onFileSelected(event: any) {
    const files: FileList = event.target.files;
    const readers = [];

    for (let i = 0; i < files.length; i++) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.service.uploadImages(this.customerId, [e.target.result]).subscribe(res => {
          this.images = res.map((img: any) => img.base64Data);
        });
      };
      reader.readAsDataURL(files[i]);
    }
  }
  loadImages() {
    this.service.getImages(this.customerId).subscribe(res => {
      this.images = res.map(img => img.base64Data);
    });
  }

  deleteImage(imageId: number) {
    this.service.deleteImage(imageId).subscribe(() => {
      this.loadImages();
    });
  }
}
