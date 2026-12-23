// Öffentliche Version: sichtbarer Platzhalter ohne Chat- oder Modellaufrufe.
if(!document.documentElement.hasAttribute('data-local-ai')){
 const root=document.createElement('div');root.id='public-chat-placeholder';
 root.innerHTML=`<button id="igel-chat-launch" type="button" disabled aria-disabled="true" title="Der Chatbot Lotti steht in der lokalen Version zur Verfügung."><img src="./hedgehog-explain.png" alt="" width="64" height="64"><span>Frag Lotti<small>Nur in der lokalen Version verfügbar</small></span></button>`;
 document.body.append(root);
}
