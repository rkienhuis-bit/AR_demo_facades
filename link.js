/* IPEX koppeling telefoon <-> laptop (PeerJS, directe WebRTC-verbinding; alleen het kennismaken loopt via de PeerJS-server) */
(function(){
const ALPH='ABCDEFGHJKMNPQRSTUVWXYZ23456789',PREFIX='ipexar-';
function newCode(){const a=new Uint32Array(6);crypto.getRandomValues(a);let s='';for(const v of a)s+=ALPH[v%ALPH.length];return s}
function wrap(conn,h){conn.on('open',()=>h.onState&&h.onState('verbonden'));conn.on('data',d=>h.onMsg&&h.onMsg(d));
 conn.on('close',()=>h.onState&&h.onState('verbroken'));conn.on('error',e=>h.onState&&h.onState('fout: '+((e&&e.message)||e)));
 if(conn.open===true&&h.onState)h.onState('verbonden')}
function host(code,h){const peer=new Peer(PREFIX+code);let cur=null;
 peer.on('open',()=>h.onState&&h.onState('wachten'));
 peer.on('connection',c=>{if(cur){try{cur.close()}catch(e){}}cur=c;wrap(c,h)});
 peer.on('error',e=>h.onState&&h.onState('fout: '+((e&&e.type)||e)));
 return{send:m=>{if(cur&&cur.open!==false)try{cur.send(m)}catch(e){}},close:()=>{try{peer.destroy()}catch(e){}}}}
function join(code,h){let peer=null,conn=null,dead=false,tries=0;
 function start(){peer=new Peer();peer.on('open',go);peer.on('error',e=>{h.onState&&h.onState('fout: '+((e&&e.type)||e));if(!dead&&tries++<30)setTimeout(()=>{try{peer.destroy()}catch(_){}start()},2000)})}
 function go(){h.onState&&h.onState('verbinden');conn=peer.connect(PREFIX+code,{reliable:true});wrap(conn,h);conn.on('close',()=>{if(!dead)setTimeout(go,1500)})}
 start();
 return{send:m=>{if(conn&&conn.open!==false)try{conn.send(m)}catch(e){}},close:()=>{dead=true;try{peer.destroy()}catch(e){}}}}
window.IPEXLink={newCode,host,join};
})();
