import { renderApplication } from '@angular/platform-server';
import { provideServerRendering } from '@angular/platform-server';
import { createApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

export default function render(url: string, document: string) {
  return renderApplication(
    (context) =>
      createApplication({
        ...context,
        providers: [provideServerRendering()],
      }).then(appRef => {
        appRef.bootstrap(AppComponent);
        return appRef;
      }),
    {
      document,
      url,
    }
  );
}
