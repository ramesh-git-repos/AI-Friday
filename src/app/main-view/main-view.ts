import { Component } from '@angular/core';
import { ApiService } from '../api-service';


@Component({
  selector: 'app-main-view',
  imports: [],
  templateUrl: './main-view.html',
  styleUrl: './main-view.css'
})
export class MainView {

  constructor(private apiService :ApiService) { }

  result :any
  ngOnInit(): void {


  }

 selectedFile: File | null = null;


  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.selectedFile = input.files[0];
    }
  }

  uploadFile() {
    if (this.selectedFile) {
       const formData = new FormData();
       formData.append('file', this.selectedFile);

      this.apiService.post('url',formData, { observe: 'response'}).subscribe((data:any)=>{
        console.log(data)
      })
     
    }
  }


  

}
