import { Injectable } from '@angular/core';

declare var navigator: any;

@Injectable({
  providedIn: 'root',
})
export class Capture {
  fileUri: string = '';
  private capture:any;

  private captureSucsess = (mediaFiles: any) => {
    alert('capture success: ' + mediaFiles.length + ' file(s) captured');
    this.fileUri = mediaFiles[0].fullPath;
  };
  
  private captureError = (error: any) => {
    alert('capture error: ' + error.code);
  };

  init() {
    alert('Capture service initialized');
    this.capture = navigator.device.capture;
  }

  video() {
    if (!this.capture) {
      alert('Capture API not available.');
      return;
    }
    this.capture.captureVideo(this.captureSucsess, this.captureError, { limit: 1 });
  }

  image() {
    if (!this.capture) {
      alert('Capture API not available.');
      return;
    }
    this.capture.captureImage(this.captureSucsess, this.captureError, { limit: 1 });
  }

  recording() {
    if (!this.capture) {
      alert('Capture API not available.');
      return;
    }
    this.capture.captureAudio(this.captureSucsess, this.captureError, { limit: 1 });
  }

}
