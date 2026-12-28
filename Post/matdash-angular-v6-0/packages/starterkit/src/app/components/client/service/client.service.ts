import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { RouteServer } from 'src/app/route/route-server';
import { Client } from '../model/client';
import { RouteClient } from 'src/app/route/client-route';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  ruta_api = RouteServer.API_ROUTE_URL_CLIENT;
  ruta_api_todos = this.ruta_api + RouteClient.CLIENT_ROUTE_URL_TODO;
  ruta_api_in_progress = this.ruta_api + RouteClient.CLIENT_ROUTE_URL_IN_PROGRESS;
  ruta_api_on_hold = this.ruta_api + RouteClient.CLIENT_ROUTE_URL_ON_HOLD;
  ruta_api_completed = this.ruta_api + RouteClient.CLIENT_ROUTE_URL_COMPLETED;
  ruta_api_create = this.ruta_api + RouteClient.CLIENT_ROUTE_URL_CREATE;
  ruta_api_update = this.ruta_api + RouteClient.CLIENT_ROUTE_URL_UPDATE;
  ruta_api_by_id = this.ruta_api + RouteClient.CLIENT_ROUTE_URL_BY_ID;

  constructor(private http: HttpClient) { }

  getAllClients() {
    return this.http.get(this.ruta_api_todos);
  }

  getClientById(id: number) {
    return this.http.get(this.ruta_api_by_id + id);
  }
  addClient(client: Client) {
    return this.http.post(this.ruta_api_create, client);
  }
  updateClient(client: Client) {
    return this.http.put(this.ruta_api_update, client);
  }
  deleteClient(id: number) {
    return this.http.delete(this.ruta_api_by_id + id);
  }
}
