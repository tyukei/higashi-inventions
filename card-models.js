(()=>{
 let observer=null,epoch=0,suspended=false;const entries=new Map();
 async function activate(item){if(item.dispose||item.loading||suspended||!item.visible)return;item.loading=true;const token=epoch;try{const {mountViewer}=await import('./viewer3d.js?v=chu77');if(token!==epoch||suspended||!item.visible||!item.host.isConnected)return;item.host.replaceChildren();item.dispose=mountViewer(item.host,[item.project.cardModel],{compact:true,title:item.project.title});}finally{item.loading=false;}}
 function deactivate(item){item.dispose?.();item.dispose=null;item.host.replaceChildren();const img=document.createElement('img');img.src=item.project.studioImage;img.alt=item.project.title+'の3Dプレビュー';img.loading='lazy';item.host.append(img);}
 function reset(){epoch++;observer?.disconnect();for(const item of entries.values())item.dispose?.();entries.clear();observer=new IntersectionObserver(changes=>{for(const change of changes){const item=entries.get(change.target);if(!item)continue;item.visible=change.isIntersecting;if(item.visible)activate(item);else deactivate(item);}},{rootMargin:'40px'});}
 function mount(host,project){const item={host,project,visible:false,dispose:null,loading:false};entries.set(host,item);deactivate(item);observer.observe(host);}
 function suspend(value){suspended=value;if(value){epoch++;for(const item of entries.values())deactivate(item);}else for(const item of entries.values())activate(item);}
 window.CardModels={reset,mount,suspend};
})();
