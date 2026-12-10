import { useEffect, useRef, useState } from 'react';
interface Recognition {
  lang:string; interimResults:boolean; continuous:boolean;
  onresult:((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;
  onerror:((event:{error:string})=>void)|null; onend:(()=>void)|null;
  start:()=>void; stop:()=>void; abort:()=>void;
}
type VoiceWindow = Window & {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};
export function Dictation({disabled,onText}:{disabled:boolean;onText:(text:string)=>void}) {
 const [supported,setSupported]=useState(false),[notice,setNotice]=useState(false),[agreed,setAgreed]=useState(false),[listening,setListening]=useState(false),[error,setError]=useState('');
 const recognition=useRef<Recognition|null>(null),timer=useRef<number>();
 useEffect(()=>{setSupported(Boolean((window as VoiceWindow).SpeechRecognition||(window as VoiceWindow).webkitSpeechRecognition));return()=>{if(recognition.current){recognition.current.onresult=null;recognition.current.onerror=null;recognition.current.onend=null;recognition.current.abort();}window.clearTimeout(timer.current);};},[]);
 useEffect(()=>{if(disabled){recognition.current?.abort();window.clearTimeout(timer.current);setListening(false);}},[disabled]);
 function start(){
  if(!agreed||disabled)return;
  const API=(window as VoiceWindow).SpeechRecognition||(window as VoiceWindow).webkitSpeechRecognition;if(!API)return;
  const service=new API();recognition.current=service;service.lang='en-US';service.interimResults=false;service.continuous=false;setError('');
  service.onresult=e=>{const text=Array.from(e.results).map(result=>result[0]?.transcript??'').join(' ');onText(text);};
  service.onerror=e=>{setListening(false);setError(e.error==='not-allowed'?'Microphone access was not allowed. You can type your question instead.':'Voice input could not be completed. Please try again or type your question.');};
  service.onend=()=>{setListening(false);window.clearTimeout(timer.current);};
  try{service.start();setListening(true);timer.current=window.setTimeout(()=>service.stop(),20000);}catch{setError('Voice input is unavailable. Please type your question.');}
 }
 if(!supported)return <span className="ns-voice-hint">Voice input isn’t supported here; please type.</span>;
 return <div className="ns-voice-input">
  <button type="button" className={listening?'ns-listening':''} disabled={disabled} aria-pressed={listening} onClick={()=>{if(listening){recognition.current?.stop();return;}if(!agreed){setNotice(true);return;}start();}}>{listening?'■ Stop listening':'🎙 Speak your question'}</button>
  {notice&&<div className="ns-voice-notice"><p>Your browser’s speech service may send audio to its provider for transcription. Use general questions only. Review the text before sending it to NorthStar’s AI.</p><label><input type="checkbox" checked={agreed} onChange={e=>setAgreed(e.target.checked)}/> I agree to use my browser’s voice service.</label><button type="button" disabled={!agreed||disabled} onClick={()=>{setNotice(false);start();}}>Start microphone</button></div>}
  {listening&&<span role="status">Listening… Speak a general question.</span>}{error&&<p role="status">{error}</p>}
 </div>;
}
export function ReadReply({text}:{text:string}) {
 const [supported,setSupported]=useState(false),[speaking,setSpeaking]=useState(false),[error,setError]=useState('');
 useEffect(()=>{setSupported('speechSynthesis'in window);return()=>window.speechSynthesis?.cancel();},[]);
 function play(){
  if(speaking){window.speechSynthesis.cancel();setSpeaking(false);return;}
  const voice=window.speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('en'));
  if(!voice){setError('A device-local English voice is not available. The written answer is shown above.');return;}
  setError('');window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.voice=voice;utterance.lang='en-US';utterance.rate=.96;
  utterance.onend=()=>setSpeaking(false);utterance.onerror=()=>{setSpeaking(false);setError('Audio playback is unavailable on this device.');};setSpeaking(true);window.speechSynthesis.speak(utterance);
 }
 return supported?<><button type="button" className="ns-listen-reply" aria-pressed={speaking} onClick={play}>{speaking?'■ Stop audio':'▶ Listen to this answer'}</button>{error&&<small role="status">{error}</small>}</>:null;
}
