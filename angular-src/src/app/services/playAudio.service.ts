import { Injectable, signal } from '@angular/core';

declare var cordova:any;
declare var Media: any;

@Injectable({
  providedIn: 'root',
})
export class PlayAudioService {
  currentAudioTime=signal(0);
  totalAudioTime=signal(0);
  media: typeof Media;

  constructor() {}

  init() {
    const src = cordova.file.applicationDirectory + 'www/browser/res/sample.mp3';
    alert('Using absolute path for media source.: ' + src);

    this.media = new Media(src,
      () => alert('Media success'),
      (err: any) => alert('Media error'+ JSON.stringify(err)),
      (status: any) => {
        if (status === Media.MEDIA_RUNNING) {
          setInterval(() => {
            this.media.getCurrentPosition((pos: number) => {
              this.currentAudioTime.set(pos);
            });
            this.totalAudioTime.set(this.media.duration);
          }, 1000);
        }
      }
    );
  }

  play() {
    this.media.play();
  }

  stop() {
    this.media.pause();
    this.media.seekTo(0);
  }

  pause() {
    this.media.pause();
  }

  skip() {
    this.media.seekTo(this.media.getCurrentPosition() + 10000);
  }

  VolumeUp() {
    this.media.volume += 0.1;
  }

  VolumeDown() {
    this.media.volume -= 0.1;
  }

}
