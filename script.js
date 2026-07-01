let speech = new SpeechSynthesisUtterance();

let voices=[];

const voiceSelect=document.querySelector("select");
const textarea=document.querySelector("textarea");
const charCount=document.getElementById("charCount");

const listenBtn=document.getElementById("listenBtn");
const pauseBtn=document.getElementById("pauseBtn");
const resumeBtn=document.getElementById("resumeBtn");
const stopBtn=document.getElementById("stopBtn");

window.speechSynthesis.onvoiceschanged=()=>{
  voices=window.speechSynthesis.getVoices();
  voiceSelect.innerHTML="";
  voices.forEach((voice,i)=>{
    voiceSelect.options[i]=new Option(voice.name,i);
  });
  speech.voice=voices[0];
};

voiceSelect.addEventListener("change",()=>{
  speech.voice=voices[voiceSelect.value];
});

textarea.addEventListener("input",()=>{
  charCount.textContent=textarea.value.length;
});

listenBtn.addEventListener("click",()=>{
 const text=textarea.value.trim();
 if(text===""){
   alert("Please enter some text.");
   return;
 }
 window.speechSynthesis.cancel();
 speech.text=text;
 window.speechSynthesis.speak(speech);
});

pauseBtn.addEventListener("click",()=>{window.speechSynthesis.pause();});
resumeBtn.addEventListener("click",()=>{window.speechSynthesis.resume();});
stopBtn.addEventListener("click",()=>{window.speechSynthesis.cancel();});