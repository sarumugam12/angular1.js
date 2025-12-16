import { Routes } from '@angular/router';
import { Google } from './google/google';
import { Amazon } from './amazon/amazon';
import { Youtube} from './youtube/youtube';
import { Flipkart } from './flipkart/flipkart';
import { Chrome } from './chrome/chrome';

export const routes: Routes = [
  { path: 'google', component: Google },
  { path: 'amazon', component: Amazon },
  { path: 'youtube', component: Youtube },
  { path: 'flipkart', component: Flipkart },
  { path: 'chrome', component: Chrome },
  
];

