import { Data } from '@angular/router';
import { Component, Inject, Optional } from '@angular/core';
import { DatePipe } from "@angular/common";
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import {
  MatDialogRef,
  MatDialogActions,
  MatDialogClose,
  MatDialogTitle,
  MatDialogContent,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';
import { MatLabel, MatFormField, MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { HttpClient } from '@angular/common/http';
import { PostService } from 'src/app/services/postservice';
import Swal from 'sweetalert2';
import { Post } from 'src/app/models/post/post';

// 1
@Component({
  selector: 'dialog-overview',
  imports: [
    FormsModule,
    MatDialogContent,
    MatButtonModule,
    MatFormFieldModule, // ✅ mat-form-field
    MatInputModule // ✅ matInput
  ],
  providers: [DatePipe],
  templateUrl: 'blog-dialog.html'
})
export class AppDialogBlogOverviewComponent {

  local_data: any;
  selectedImage: any = '';
  joiningDate: any = '';
  action: any;
  post: Post;
  // Ruta que se enviará al servicio
  imageRoute: string = '';
  // Archivo seleccionado
  selectedFile: File | null = null;
  imagePreview: string | null = null;
  imageRouteImag: string = '';

  constructor(
    public datePipe: DatePipe,
    public dialogRef: MatDialogRef<AppDialogBlogOverviewComponent>,

    @Optional() @Inject(MAT_DIALOG_DATA) public data: Post
  ) {

    this.local_data = { ...data };
    this.action = this.local_data.action;
  }


  selectFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      alert('Solo se permiten archivos de imagen.');
      input.value = '';
      return;
    }

    this.selectedFile = file;

    // Ruta deseada: todavía no existe físicamente por este código.
    this.imageRoute =
      `/assets/images/products/${file.name}`;

    this.imageRoute = file.name;
    // Vista previa de la imagen seleccionada.
    const reader = new FileReader();

    reader.onload = () => {
      this.local_data.imagePath = reader.result;
    };

    reader.readAsDataURL(file);
  }


  doAction(): void {
    //this.addPost(event);
    //this.dialogRef.close({ event: this.action, data:{ ...this.local_data,  imagePath: this.imageRoute}, file : this.selectFile });
    this.dialogRef.close({
      event: this.action,
      data: { ...this.local_data },
      file: this.selectedFile
    });
  }

  closeDialog(): void {
    this.dialogRef.close({ event: 'Cancel' });
  }

}
