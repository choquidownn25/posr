import { Post } from 'src/app/models/post/post';
export class PostRoute {
  static POST_ROUTE_URL_TODO: string  = '/post/getAll';
  static POST_ROUTE_URL_BY_ID: string = '/post/get/';
  static POST_ROUTE_URL_IN_PROGRESS: string = '/post/in-progress';
  static POST_ROUTE_URL_ON_HOLD: string = '/post/on-hold';
  static POST_ROUTE_URL_COMPLETED: string = '/post/completed';
  static POST_ROUTE_URL_CREATE: string = '/post/create';
  static POST_ROUTE_URL_UPDATE: string = '/post/update';
  static POST_ROUTE_URL_DELETE: string = '/post/delete';
  static Post_ROUTE_URL_IMG_SAVE: string = '/post/with-image';
  static Post_ROUTE_URL_IMG_SAVES: string = '/post/with-images';
  static POST_ROUTE_URL_IMG_UPDATE: string = '/post/with-images-update'

}
