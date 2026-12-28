import { Data, Event } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { TablerIconsModule } from 'angular-tabler-icons';
import { AppDialogOverviewComponent } from './change-detection-strategy';
import { MatDialog } from '@angular/material/dialog';
import { AppDialogBlogOverviewComponent } from '../blog-dialog/blog-dialog';
import { PostService } from 'src/app/services/postservice';
import Swal from 'sweetalert2';

// ecommerce card
interface productCards {
  id: number;
  imgSrc: string;
  title: string;
  price: string;
  rprice: string;
}

@Component({
  selector: 'app-blog-card',
  imports: [MatCardModule, TablerIconsModule, MatButtonModule],
  templateUrl: './blog-card.component.html',
})
export class AppBlogCardsComponent implements OnInit {
  productcards: productCards[] = [];
  selectedFiles: any[];
  constructor(
    private dialog: MatDialog,
    private postService: PostService

  ) { }

  openDialog(action: string, post: any): void {
    post.action = action;
    const dialogRef = this.dialog.open(AppDialogBlogOverviewComponent, {
      width: '400px',
      data: { ...post, action }
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log("Para update : " + result.event)
      if (!result) {
        return;
      }

      if (result.event === 'Update') {

        const file: File | null = result.file;

        if (!file) {
          Swal.fire({
            icon: 'warning',
            title: 'Imagen requerida',
            text: 'Selecciona una imagen antes de guardar.'
          });
          return;
        }

        const postRequest = {
          id: result.data.id,
          imgSrc: file.name,
          title: result.data.title,
          price: result.data.price,
          rprice: result.data.rprice
        };


        // Crear formulario multipart
        const formData = new FormData();
        // Enviar el JSON como texto, no como Blob
        formData.append('file', file, file.name);
        formData.append('postRequest', JSON.stringify(postRequest));

        console.log('Archivo:', file);
        console.log('Nombre:', file.name);
        console.log('JSON:', JSON.stringify(postRequest));

        console.log('Campos del formulario:');


        this.postService.updatePostWithImage(formData).subscribe({
          next: response => {
            console.log('Producto actualizado:', response);

            Swal.fire({
              icon: 'success',
              title: 'Success',
              text: 'Post updated successfully!'
            });

            this.ngOnInit();
          },
          error: error => {
            console.error('Error al actualizar producto e imagen:', error);

            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to update post. Please try again.'
            });
          }
        });

      }

    });

  }



  openDialogDialog(action: string, post: any): void {
    post.action = action;

    const dialogRef = this.dialog.open(AppDialogBlogOverviewComponent, {
      width: '400px',
      data: { ...post, action }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) {
        return;
      }

      if (result.event === 'Add') {
        const file: File | null = result.file;

        if (!file) {
          Swal.fire({
            icon: 'warning',
            title: 'Imagen requerida',
            text: 'Selecciona una imagen antes de guardar.'
          });
          return;
        }

        // Datos que se enviarán al backend
        const postRequest = {
          imgSrc: file.name,
          title: result.data.title,
          price: result.data.price,
          rprice: result.data.rprice
        };

        // Crear formulario multipart
        const formData = new FormData();
        // Enviar el JSON como texto, no como Blob
        formData.append('file', file, file.name);
        formData.append('postRequest', JSON.stringify(postRequest));

        console.log('Archivo:', file);
        console.log('Nombre:', file.name);
        console.log('JSON:', JSON.stringify(postRequest));

        console.log('Campos del formulario:');

        // Verificar el contenido
        formData.forEach((value, key) => {
          console.log(
            key,
            value instanceof File ? value.name : value
          );
        });

        this.postService.addPostWithImage(formData).subscribe({
          next: response => {
            console.log('Producto creado:', response);

            Swal.fire({
              icon: 'success',
              title: 'Success',
              text: 'Post added successfully!'
            });

            this.ngOnInit();
          },
          error: error => {
            console.error('Error al guardar producto e imagen:', error);

            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to add post. Please try again.'
            });
          }
        });
      }

    });
  }

  addPost(data: any) {
    console.log("Dato request : " + data)
    const dataPost = {
      imgSrc: data.imagePath,
      title: data.title,
      price: data.price,
      rprice: data.rprice
    }
    console.log("Dato salida = " + dataPost)

    this.postService.addPost(dataPost).subscribe(
      (response) => {
        console.log('Post added successfully:', response);
        // Guardar la ruta real devuelta por el backend.
        //result.data.imagePath = response.imagePath;
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Post added successfully!',
        });
        this.ngOnInit(); // Refresh the list of posts after adding a new one
      },
      (error) => {
        console.error('Error adding post:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to add post. Please try again.',
        });
      }
    );

  }

  // 1
  openDialogDown(
    enterAnimationDuration: string,
    exitAnimationDuration: string
  ): void {
    this.dialog.open(AppDialogOverviewComponent, {
      width: '290px',
      enterAnimationDuration,
      exitAnimationDuration,
    });
  }

  ngOnInit(): void {
    this.postService.getAllPosts().subscribe(
      (data: any) => {
        this.productcards = data;
      },
      (error) => {
        console.error('Error fetching posts:', error);

      }
    );
  }

}
