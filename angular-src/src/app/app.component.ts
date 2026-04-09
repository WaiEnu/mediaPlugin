import { CommonModule } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { PlayAudioService } from './services/playAudio.service';
import { RecordAudioService } from './services/recordAudio.service';
import { Capture } from './services/capture.service';

declare var cordova: any;
declare var window: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnDestroy {

  totalAudioTime() {
    return this.playAudioService.totalAudioTime();
  }
  currentAudioTime() {
    return this.playAudioService.currentAudioTime();
  }
  VolumeDown() {
    this.playAudioService.VolumeDown();
  }
  VolumeUp() {
    this.playAudioService.VolumeUp();
  }
  skip() {
    this.playAudioService.skip();
  }
  pause() {
    this.playAudioService.pause();
  }
  stopAudio() {
    this.playAudioService.stop();
  }
  playAudio() {
    this.playAudioService.play();
  }

  amplitude() {
    return this.recordAudioService.amplitude();
  }
  startRecording() {
    this.recordAudioService.start();
  }
  stopRecording() {
    this.recordAudioService.stop();
  }
  playRecording() {
    this.recordAudioService.play();
  }

  captureVideo() {
    this.capture.video();
  }
  captureImage() {
    this.capture.image();
  }
  captureRecording() {
    this.capture.recording();
  }
  fileUri() {
    return this.capture.fileUri;
  }
  
  constructor(
    private playAudioService: PlayAudioService,
    private recordAudioService: RecordAudioService,
    private capture: Capture
  ) {
    document.addEventListener('deviceready', () => this.onDeviceReady(), false);
  }

  onDeviceReady() {
    alert('Device is ready. Cordova APIs can be called.');
    this.playAudioService.init();
    this.recordAudioService.init();
    this.capture.init();
  }

  ngOnDestroy(): void {
    console.log('Destroying AppComponent.');
  }
}
