// Separate worker for the optional CPU model. No application state or files are sent here.
let writer;
async function setup(){
 const url='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js';
 const res=await fetch(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',integrity:'sha384-sOua6i337lNLWtuIG44PBf5JXIvhoicFClCcI4XHDe/eHW3dwhQ3Y6t6wQjfRrkT'});
 if(!res.ok)throw Error();
 const src=URL.createObjectURL(new Blob([await res.arrayBuffer()],{type:'text/javascript'}));
 let lib;
 try{lib=await import(/* @vite-ignore */ src);}finally{URL.revokeObjectURL(src);}
 lib.env.allowLocalModels=false;
 lib.env.backends.onnx.wasm.numThreads=1;
 const emit=message=>self.postMessage({message});
 emit('Preparing the local model…');
 let shown='';
 return lib.pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
  dtype:'q8',device:'wasm',progress_callback:e=>{
   if(e.status==='progress'&&e.total>1e6){
    const now=e.file+' · '+Math.round(e.progress)+'%';if(shown!==now){shown=now;emit(now);}
   }
  }
 });
}
self.onmessage=async({data})=>{
 try{
  if(!writer)writer=await setup();
  if(data.check){self.postMessage({answer:'The local model is ready.'});return;}
  self.postMessage({message:'Writing on this device. This may take a few minutes.'});
  const result=await writer(data.messages,{max_new_tokens:220,do_sample:false,return_full_text:false,repetition_penalty:1.08});
  const text=result[0].generated_text;
  const answer=(typeof text==='string'?text:text.at(-1).content).trim();
  if(!answer)throw Error();
  self.postMessage({answer});
 }catch{self.postMessage({error:'The local model could not run. Check browser memory and access to the model download, or choose Guided review.'});}
};
