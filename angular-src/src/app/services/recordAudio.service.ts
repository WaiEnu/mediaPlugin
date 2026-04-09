import { Injectable, signal } from '@angular/core';

declare var cordova:any;
declare var window: any;
declare var Media: any;

@Injectable({
  providedIn: 'root',
})
export class RecordAudioService {
  amplitude = signal(0);
  record: typeof Media;
  src: any;

  constructor() {}

  init() {
    const audioDir = cordova.file.documentsDirectory;
    const fileName = 'recorded_audio.m4a';
    this.src = audioDir + fileName;

    alert('Recording path: ' + this.src);

    this.record = new Media(
      this. src,
      () => alert('Record success'),
      (err: any) => alert('Record error: ' + JSON.stringify(err)),
      (status: any) => {
        if (status === Media.MEDIA_RUNNING) {
          setInterval(() => {
            this.record.getCurrentAmplitude((amp: number) => {
              this.amplitude.set(amp);
            });
          }, 1000);
        }
      }
    );
  }

  start() {
    this.record.startRecord();
  }

  stop() {
    this.record.stopRecord();
  }

  play() {
    const player = new Media(
      this.src,
      () => console.log('playback success'),
      (err: any) => alert('playback error: ' + JSON.stringify(err))
    );
    player.play();
  }

}
