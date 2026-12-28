import { CommonModule, DatePipe } from '@angular/common';
import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatNativeDateModule } from '@angular/material/core';
import { TablerIconsModule } from 'angular-tabler-icons';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { MaterialModule } from 'src/app/material.module';
import { AppAddBackendComponent } from './add/add.component';
import { Client } from './model/client';
import { ClientService } from './service/client.service';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import Swal from 'sweetalert2';
import { AppBackendDialogClientContent } from './dialogclient';

@Component({
  selector: 'app-client',
  imports: [
    MaterialModule,
    TablerIconsModule,
    MatNativeDateModule,
    NgScrollbarModule,
    CommonModule,
  ],
  providers: [DatePipe],
  templateUrl: './client.component.html',
  styleUrl: './client.component.scss',
})
export class ClientComponent implements AfterViewInit {
  displayedColumn = ['id', 'firstName', 'lastName', 'surname', 'phone', 'email', 'actions'];

  public clients = new MatTableDataSource<Client>()
  dataSource = new MatTableDataSource<Client>();
  @ViewChild(MatTable, { static: true }) table: MatTable<any> =
    Object.create(null);
  searchText: any;
  dialogData!: Client;
  constructor(
    public clientService: ClientService,
    public dialog: MatDialog,
    public dataPipe: DatePipe
  ) { }
  ngAfterViewInit(): void {
    this.getAllClients();
  }

  deleteClient(id: number) {
    // Implement the logic to delete a client
    // Example: this.clientService.deleteClient(id).subscribe();
  }
  doFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.clients.filter = filterValue.trim().toLowerCase();
  }
  applyFilter(filterValue: string) {
    this.clients.filter = filterValue.trim().toLowerCase();
  }
  getAllClients() {
    this.clientService.getAllClients().subscribe((clients) => {
      console.log(clients);
      this.clients.data = clients as Client[];
    });
  }
  getClientById(id: number) {
    this.clientService.getClientById(id).subscribe((client) => {
      console.log(client);
      this.clients.data = client as Client[];
    });
  }
/*   addClient(client: Client) {
    const modelProducto = {
      firstName: client.firstName,
      lastName: client.lastName,
      surname: client.surname,
      phone: client.phone,
      email: client.email
    };
    this.clientService.addClient(client).subscribe(
      (response) => {
        console.log('Client added successfully:', response);
        this.dialogData = client;
        Swal.fire(
          'Good job!',
          'You clicked the button!',
          'success'
        )
        this.getAllClients();
      },
      (error) => {
        console.error('Error adding client:', error);
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Something went wrong!' + "\n" + error.message.toString,
          footer: '<a href="">Why do I have this issue?</a>'
        })
      }
    );
  } */
  updateClient(client: Client) {
    this.clientService.updateClient(client).subscribe(
      (response) => {
        console.log('Client updated successfully:', response);
        Swal.fire(
          'Good job!',
          'You clicked the button!',
          'success'
        )
        this.table.renderRows();
      },
      (error) => {
        console.error('Error updating client:', error);
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Something went wrong!' + "\n" + error.message.toString,
          footer: '<a href="">Why do I have this issue?</a>'
        })
      }
    );
  }

  openDialog(action: string, obj: any) {
    // Implement the logic to open a dialog for adding or editing a client
    obj.action = action;
    const dialogRef = this.dialog.open(AppBackendDialogClientContent, {
      data: obj,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result.event === 'Add') {
        this.addRowData(result.data);
      } else if (result.event === 'Update') {
        this.updateRowData(result.data);
      } else if (result.event === 'Delete') {
        this.deleteRowData(result.data);
      }
    });
  }
  deleteRowData(data: Client) {
    this.deleteClient(data.id);
    this.table.renderRows();
  }
  updateRowData(data: Client) {
    this.updateClient(data);
    this.table.renderRows();
     this.getAllClients();
  }
  addRowData(row_obj: Client): void {

    this.clients.data.unshift({
      id: row_obj.id,
      firstName: row_obj.firstName,
      lastName: row_obj.lastName,
      surname: row_obj.surname,
      phone: row_obj.phone,
      email: row_obj.email,
    });

    this.dialog.open(AppAddBackendComponent);
    this.clientService.addClient(row_obj).subscribe(
      (response) => {
        console.log('Client added successfully:', response);
        this.dialogData = response as Client;
        Swal.fire(
          'Good job!',
          'You clicked the button!',
          'success'
        )
        this.table.renderRows();
      },
      (error) => {
        console.error('Error adding client:', error);
         Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Something went wrong!' + "\n" + error.message.toString,
          footer: '<a href="">Why do I have this issue?</a>'
        })
      }
    );
  }
}
