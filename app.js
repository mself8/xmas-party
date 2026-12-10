var Z1=Object.defineProperty;var X0=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(s){throw e=[s],s}};var J1=(n,t)=>{for(var e in t)Z1(n,e,{get:t[e],enumerable:!0})};function Q1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function tm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){let n=Pr("canvas");return n.style.display="block",n}function Lr(...n){let t="THREE."+n.shift();Fo?Fo("log",t,...n):console.log(t,...n)}function kd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function de(...n){n=kd(n);let t="THREE."+n.shift();if(Fo)Fo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function we(...n){n=kd(n);let t="THREE."+n.shift();if(Fo)Fo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Sr(...n){let t=n.join(" ");t in Eu||(Eu[t]=!0,de(...n))}function Nd(n,t,e){return new Promise(function(s,i){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:s()}}setTimeout(o,e)})}function hi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function ef(n,t){return(n%t+t)%t}function em(n,t,e,s,i){return s+(n-t)*(i-s)/(e-t)}function nm(n,t,e){return n!==t?(e-n)/(t-n):0}function Rr(n,t,e){return(1-e)*n+e*t}function sm(n,t,e,s){return Rr(n,t,1-Math.exp(-e*s))}function im(n,t=1){return t-Math.abs(ef(n,t*2)-t)}function om(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function am(n,t){return n+Math.floor(Math.random()*(t-n+1))}function lm(n,t){return n+Math.random()*(t-n)}function cm(n){return n*(.5-Math.random())}function hm(n){n!==void 0&&(yu=n);let t=yu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(n){return n*_r}function um(n){return n*Oo}function dm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function pm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mm(n,t,e,s,i){let o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+s)/2),h=r((t+s)/2),f=o((t-s)/2),d=r((t-s)/2),u=o((s-t)/2),p=r((s-t)/2);switch(i){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(n,t){if(t.constructor===Float32Array)return n;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function of(n,t){if(t.constructor===Float32Array)return n;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function gm(){let n={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ve&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ve&&(i.r=ko(i.r),i.g=ko(i.g),i.b=ko(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?Ir:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return n.define({[zr]:{primaries:t,whitePoint:s,transfer:Ir,toXYZ:bu,fromXYZ:vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:re},outputColorSpaceConfig:{drawingBufferColorSpace:re}},[re]:{primaries:t,whitePoint:s,transfer:Ve,toXYZ:bu,fromXYZ:vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:re}}}),n}function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function $0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}function Z0(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function oh(n,t,e,s,i){for(let o=0,r=n.length-3;o<=r;o+=3){Yi.fromArray(n,o);let a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=s.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Iu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=hi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Im(n,t,e,s,i,o,r,a){let l;if(t.side===fn?l=s.intersectTriangle(r,o,i,!0,a):l=s.intersectTriangle(i,o,r,t.side===Hi,a),l===null)return null;cl.copy(a),cl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(cl);return c<e.near||c>e.far?null:{distance:c,point:cl.clone(),object:n}}function hl(n,t,e,s,i,o,r,a,l,c){n.getVertexPosition(a,ol),n.getVertexPosition(l,rl),n.getVertexPosition(c,al);let h=Im(n,t,e,s,ol,rl,al,ku);if(h){let f=new R;vi.getBarycoord(ku,ol,rl,al,f),i&&(h.uv=vi.getInterpolatedAttribute(i,a,l,c,f,new xt)),o&&(h.uv1=vi.getInterpolatedAttribute(o,a,l,c,f,new xt)),r&&(h.normal=vi.getInterpolatedAttribute(r,a,l,c,f,new R),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new R,materialIndex:0};vi.getNormal(ol,rl,al,d.normal),h.face=d,h.barycoord=f}return h}function dl(n,t,e,s,i,o,r){let a=n.geometry.attributes.position;if(Nl.fromBufferAttribute(a,i),Bl.fromBufferAttribute(a,o),e.distanceSqToSegment(Nl,Bl,fh,Du)>s)return;fh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fh);if(!(c<t.near||c>t.far))return{distance:c,point:Du.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}function Gu(n,t,e,s,i,o,r){let a=yh.distanceSqToPoint(n);if(a<e){let l=new R;yh.closestPointToPoint(n,l),l.applyMatrix4(s);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}function rf(){let n=0,t=0,e=0,s=0;function i(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,s=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,u=(a-r)/h-(l-r)/(h+f)+(l-a)/f;d*=h,u*=h,i(r,a,d,u)},calc:function(o){let r=o*o,a=r*o;return n+t*o+e*r+s*a}}}function Xu(n,t,e,s,i){let o=(s-t)*.5,r=(i-e)*.5,a=n*n,l=n*a;return(2*e-2*s+o+r)*l+(-3*e+3*s-2*o-r)*a+o*n+e}function Lm(n,t){let e=1-n;return e*e*t}function km(n,t){return 2*(1-n)*n*t}function Nm(n,t){return n*n*t}function Ar(n,t,e,s){return Lm(n,t)+km(n,e)+Nm(n,s)}function Bm(n,t){let e=1-n;return e*e*e*t}function Dm(n,t){let e=1-n;return 3*e*e*n*t}function Fm(n,t){return 3*(1-n)*n*n*t}function Om(n,t){return n*n*n*t}function Cr(n,t,e,s,i){return Bm(n,t)+Dm(n,e)+Fm(n,s)+Om(n,i)}function Um(n,t,e=2){let s=t&&t.length,i=s?t[0]*e:n.length,o=Fd(n,0,i,e,!0),r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(s&&(o=Ym(n,t,o,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<i;d+=e){let u=n[d],p=n[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return ta(o,r,e,a,l,c,0),r}function Fd(n,t,e,s,i){let o;if(i===s2(n,t,e,s)>0)for(let r=t;r<e;r+=s)o=Yu(r/s|0,n[r],n[r+1],o);else for(let r=e-s;r>=t;r-=s)o=Yu(r/s|0,n[r],n[r+1],o);return o&&qo(o,o.next)&&(na(o),o=o.next),o}function Ji(n,t){if(!n)return n;t||(t=n);let e=n,s;do if(s=!1,!e.steiner&&(qo(e,e.next)||nn(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;s=!0}else e=e.next;while(s||e!==t);return t}function ta(n,t,e,s,i,o,r){if(!n)return;!r&&o&&Zm(n,s,i,o);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(o?Vm(n,s,i,o):Gm(n)){t.push(l.i,n.i,c.i),na(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=Wm(Ji(n),t),ta(n,t,e,s,i,o,2)):r===2&&Xm(n,t,e,s,i,o):ta(Ji(n),t,e,s,i,o,1);break}}}function Gm(n){let t=n.prev,e=n,s=n.next;if(nn(t,e,s)>=0)return!1;let i=t.x,o=e.x,r=s.x,a=t.y,l=e.y,c=s.y,h=Math.min(i,o,r),f=Math.min(a,l,c),d=Math.max(i,o,r),u=Math.max(a,l,c),p=s.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Tr(i,a,o,l,r,c,p.x,p.y)&&nn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Vm(n,t,e,s){let i=n.prev,o=n,r=n.next;if(nn(i,o,r)>=0)return!1;let a=i.x,l=o.x,c=r.x,h=i.y,f=o.y,d=r.y,u=Math.min(a,l,c),p=Math.min(h,f,d),x=Math.max(a,l,c),m=Math.max(h,f,d),g=wh(u,p,t,e,s),y=wh(x,m,t,e,s),w=n.prevZ,E=n.nextZ;for(;w&&w.z>=g&&E&&E.z<=y;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==i&&w!==r&&Tr(a,h,l,f,c,d,w.x,w.y)&&nn(w.prev,w,w.next)>=0||(w=w.prevZ,E.x>=u&&E.x<=x&&E.y>=p&&E.y<=m&&E!==i&&E!==r&&Tr(a,h,l,f,c,d,E.x,E.y)&&nn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;w&&w.z>=g;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=m&&w!==i&&w!==r&&Tr(a,h,l,f,c,d,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;E&&E.z<=y;){if(E.x>=u&&E.x<=x&&E.y>=p&&E.y<=m&&E!==i&&E!==r&&Tr(a,h,l,f,c,d,E.x,E.y)&&nn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Wm(n,t){let e=n;do{let s=e.prev,i=e.next.next;!qo(s,i)&&Ud(s,e,e.next,i)&&ea(s,i)&&ea(i,s)&&(t.push(s.i,e.i,i.i),na(e),na(e.next),e=n=i),e=e.next}while(e!==n);return Ji(e)}function Xm(n,t,e,s,i,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&t2(r,a)){let l=Gd(r,a);r=Ji(r,r.next),l=Ji(l,l.next),ta(r,t,e,s,i,o,0),ta(l,t,e,s,i,o,0);return}a=a.next}r=r.next}while(r!==n)}function Ym(n,t,e,s){let i=[];for(let o=0,r=t.length;o<r;o++){let a=t[o]*s,l=o<r-1?t[o+1]*s:n.length,c=Fd(n,a,l,s,!1);c===c.next&&(c.steiner=!0),i.push(Qm(c))}i.sort(qm);for(let o=0;o<i.length;o++)e=$m(i[o],e);return e}function qm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let s=(n.next.y-n.y)/(n.next.x-n.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=s-i}return e}function $m(n,t){let e=jm(n,t);if(!e)return t;let s=Gd(e,n);return Ji(s,s.next),Ji(e,e.next)}function jm(n,t){let e=t,s=n.x,i=n.y,o=-1/0,r;if(qo(n,e))return e;do{if(qo(n,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>o&&(o=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;e=r;do{if(s>=e.x&&e.x>=l&&s!==e.x&&Od(i<c?s:o,i,l,c,i<c?o:s,i,e.x,e.y)){let f=Math.abs(i-e.y)/(s-e.x);ea(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&Km(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function Km(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function Zm(n,t,e,s){let i=n;do i.z===0&&(i.z=wh(i.x,i.y,t,e,s)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Jm(i)}function Jm(n){let t,e=1;do{let s=n,i;n=null;let o=null;for(t=0;s;){t++;let r=s,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||s.z<=r.z)?(i=s,s=s.nextZ,a--):(i=r,r=r.nextZ,l--),o?o.nextZ=i:n=i,i.prevZ=o,o=i;s=r}o.nextZ=null,e*=2}while(t>1);return n}function wh(n,t,e,s,i){return n=(n-e)*i|0,t=(t-s)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Qm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Od(n,t,e,s,i,o,r,a){return(i-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(s-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(s-a)}function Tr(n,t,e,s,i,o,r,a){return!(n===r&&t===a)&&Od(n,t,e,s,i,o,r,a)}function t2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!e2(n,t)&&(ea(n,t)&&ea(t,n)&&n2(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||qo(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qo(n,t){return n.x===t.x&&n.y===t.y}function Ud(n,t,e,s){let i=xl(nn(n,t,e)),o=xl(nn(n,t,s)),r=xl(nn(e,s,n)),a=xl(nn(e,s,t));return!!(i!==o&&r!==a||i===0&&gl(n,e,t)||o===0&&gl(n,s,t)||r===0&&gl(e,n,s)||a===0&&gl(e,t,s))}function gl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xl(n){return n>0?1:n<0?-1:0}function e2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ud(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ea(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function n2(n,t){let e=n,s=!1,i=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(s=!s),e=e.next;while(e!==n);return s}function Gd(n,t){let e=bh(n.i,n.x,n.y),s=bh(t.i,t.x,t.y),i=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=i,i.prev=e,s.next=e,e.prev=s,o.next=s,s.prev=o,s}function Yu(n,t,e,s){let i=bh(n,t,e);return s?(i.next=s.next,i.prev=s,s.next.prev=i,s.next=i):(i.prev=i,i.next=i),i}function na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s2(n,t,e,s){let i=0;for(let o=t,r=e-s;o<e;o+=s)i+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return i}function qu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function $u(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function o2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let s=0,i=n.length;s<i;s++){let o=n[s];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function r2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,s=n.length;e<s;e++){let i=n[e];t.shapes.push(i.uuid)}else t.shapes.push(n.uuid);return t}function oo(n){let t={};for(let e in n){t[e]={};for(let s in n[e]){let i=n[e][s];if(ju(i))i.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=i.clone();else if(Array.isArray(i))if(ju(i[0])){let o=[];for(let r=0,a=i.length;r<a;r++)o[r]=i[r].clone();t[e][s]=o}else t[e][s]=i.slice();else t[e][s]=i}}return t}function On(n){let t={};for(let e=0;e<n.length;e++){let s=oo(n[e]);for(let i in s)t[i]=s[i]}return t}function ju(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function a2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function af(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}function Io(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ml(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Wd(n,t,e,s,i){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*s+n*n*n*i}function h2(n,t,e,s,i){let o=1-n;return 3*o*o*(e-t)+6*o*n*(s-e)+3*n*n*(i-s)}function f2(n,t,e,s,i){let o=(n-t)/(i-t);for(let r=0;r<8;r++){let a=Wd(o,t,e,s,i)-n;if(Math.abs(a)<1e-10)break;let l=h2(o,t,e,s,i);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}function Ku(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]+=t}function Zu(n,t){for(let e=0,s=n.length;e!==s;e+=2)n[e]*=t}function hf(n,t,e,s){let i=y2(s);switch(e){case Xh:return n*t;case qh:return n*t/i.components*i.byteLength;case lc:return n*t/i.components*i.byteLength;case zi:return n*t*2/i.components*i.byteLength;case cc:return n*t*2/i.components*i.byteLength;case Yh:return n*t*3/i.components*i.byteLength;case Rs:return n*t*4/i.components*i.byteLength;case hc:return n*t*4/i.components*i.byteLength;case fa:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:case pc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case dc:return Math.max(n,8)*Math.max(t,8)/2;case mc:case gc:case Mc:case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xc:case ma:case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kc:case Nc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ga:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y2(n){switch(n){case Jn:case Uh:return{byteLength:1,components:1};case Qo:case Gh:case _s:return{byteLength:2,components:1};case rc:case ac:return{byteLength:2,components:4};case Ts:case oc:case Ss:return{byteLength:4,components:1};case Vh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var nd,Ah,sd,la,id,Ko,Hi,fn,Te,eo,Zo,Gs,Ch,Hh,od,no,rd,ad,ld,cd,hd,fd,ud,dd,zh,Ih,pd,md,gd,xd,Md,Ed,yd,wd,bd,vl,Tl,Sl,No,_l,Rl,Bo,Al,Ph,vd,Td,Vs,Lh,kh,Nh,ca,Bh,Dh,Fh,Oh,so,Jo,nc,sc,De,ns,Cl,An,Sd,ha,Yn,ic,ai,Jn,Uh,Gh,Qo,oc,Ts,Ss,_s,rc,ac,io,Vh,Wh,Xh,Yh,Rs,oi,li,qh,lc,zi,cc,hc,fa,ua,da,pa,fc,uc,dc,pc,mc,gc,xc,Mc,Ec,ma,yc,wc,bc,vc,Tc,Sc,_c,Rc,Ac,Cc,Hc,zc,Ic,Pc,Lc,kc,Nc,Bc,Dc,Fc,ga,Oc,Hr,Hl,wl,gh,xh,Mh,Eh,$h,jh,Uc,_d,Gc,Rd,ci,re,zr,Ir,Ve,bl,Ad,Cd,Hd,zd,Kh,Id,Pd,Zh,Jh,Qh,tf,cs,Do,Eu,Fo,Bd,Os,Nn,yu,_r,Oo,Ii,xt,sn,R,Y0,wu,ve,q0,bu,vu,Be,bo,zl,xm,Uo,Mm,j0,qn,Ke,Il,ss,kr,Pl,pe,vo,xs,Em,ym,Mi,ja,ts,Tu,Su,ws,Nr,wm,_u,To,Qs,Ka,Er,bm,vm,Ru,Au,Cu,Hu,Tm,So,K0,Mn,Rt,Sm,Go,Dd,Ei,Za,Lt,Bn,Br,ji,Ms,ti,J0,ei,_o,Ro,zu,Q0,th,eh,nh,sh,ih,vi,Ti,ni,Es,Ja,Ao,Co,Ho,yi,wi,Xi,yr,Qa,tl,Yi,xn,el,_m,be,Dr,Fr,Ht,Rm,wr,rh,Si,Am,ls,ah,zo,es,br,Rn,te,Or,Wn,Ur,lh,Cm,Hm,ys,zm,hs,si,ch,nl,sl,Vo,Re,Pu,qi,il,Lu,ol,rl,al,hh,ll,ku,cl,P,Ll,Wo,$i,Pm,fl,_i,Nu,kl,Ki,Nl,Bl,Bu,vr,ul,fh,Du,Dl,Fu,Ou,Xo,Gr,Uu,yh,pl,ml,Zi,Vr,ge,ri,Wr,Xr,lt,fs,Pn,Xt,cn,is,Yo,Fl,Vu,Wu,uh,dh,ph,Fn,Yr,Ol,qr,$r,jr,Kr,Zr,Ul,Jr,Qr,En,vh,Xn,bs,i2,Us,Pe,Qi,vs,xe,Xe,os,Vd,l2,c2,$n,Gl,Ot,Vl,Wl,Ri,Xl,Yl,ql,$l,rs,Ai,jl,Kl,Zl,sa,Ci,Jl,Ql,Xd,tc,$o,to,mh,Ju,Qu,ia,El,yl,Fs,oa,bi,td,ed,Dn,Th,hn,ra,Sh,aa,Po,Lo,jo,ec,lf,u2,cf,d2,p2,m2,g2,x2,M2,E2,_h,Ze,Sy,Rh,ff=X0(()=>{nd=0,Ah=1,sd=2,la=1,id=2,Ko=3,Hi=0,fn=1,Te=2,eo=0,Zo=1,Gs=2,Ch=3,Hh=4,od=5,no=100,rd=101,ad=102,ld=103,cd=104,hd=200,fd=201,ud=202,dd=203,zh=204,Ih=205,pd=206,md=207,gd=208,xd=209,Md=210,Ed=211,yd=212,wd=213,bd=214,vl=0,Tl=1,Sl=2,No=3,_l=4,Rl=5,Bo=6,Al=7,Ph=0,vd=1,Td=2,Vs=0,Lh=1,kh=2,Nh=3,ca=4,Bh=5,Dh=6,Fh=7,Oh=300,so=301,Jo=302,nc=303,sc=304,De=1e3,ns=1001,Cl=1002,An=1003,Sd=1004,ha=1005,Yn=1006,ic=1007,ai=1008,Jn=1009,Uh=1010,Gh=1011,Qo=1012,oc=1013,Ts=1014,Ss=1015,_s=1016,rc=1017,ac=1018,io=1020,Vh=35902,Wh=35899,Xh=1021,Yh=1022,Rs=1023,oi=1026,li=1027,qh=1028,lc=1029,zi=1030,cc=1031,hc=1033,fa=33776,ua=33777,da=33778,pa=33779,fc=35840,uc=35841,dc=35842,pc=35843,mc=36196,gc=37492,xc=37496,Mc=37488,Ec=37489,ma=37490,yc=37491,wc=37808,bc=37809,vc=37810,Tc=37811,Sc=37812,_c=37813,Rc=37814,Ac=37815,Cc=37816,Hc=37817,zc=37818,Ic=37819,Pc=37820,Lc=37821,kc=36492,Nc=36494,Bc=36495,Dc=36283,Fc=36284,ga=36285,Oc=36286,Hr=2300,Hl=2301,wl=2302,gh=2303,xh=2400,Mh=2401,Eh=2402,$h=0,jh=1,Uc=2,_d=3200,Gc=0,Rd=1,ci="",re="srgb",zr="srgb-linear",Ir="linear",Ve="srgb",bl=7680,Ad=519,Cd=512,Hd=513,zd=514,Kh=515,Id=516,Pd=517,Zh=518,Jh=519,Qh=35044,tf="300 es",cs=2e3,Do=2001;Eu={},Fo=null;Bd={[vl]:vl,[Sl]:Bo,[_l]:_l,[No]:Rl,[Tl]:Tl,[Bo]:Sl,[Al]:Al,[Rl]:No},Os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let i=s[t];if(i!==void 0){let o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let i=s.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=1234567,_r=Math.PI/180,Oo=180/Math.PI;Ii={DEG2RAD:_r,RAD2DEG:Oo,generateUUID:hi,clamp:ze,euclideanModulo:ef,mapLinear:em,inverseLerp:nm,lerp:Rr,damp:sm,pingpong:im,smoothstep:om,smootherstep:rm,randInt:am,randFloat:lm,randFloatSpread:cm,seededRandom:hm,degToRad:fm,radToDeg:um,isPowerOfTwo:dm,ceilPowerOfTwo:pm,floorPowerOfTwo:nf,setQuaternionFromProperEuler:mm,normalize:of,denormalize:sf},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6],this.y=i[1]*e+i[4]*s+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(ze(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(ze(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*s-r*i+t.x,this.y=o*i+r*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,s=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=i}static slerpFlat(t,e,s,i,o,r,a){let l=s[i+0],c=s[i+1],h=s[i+2],f=s[i+3],d=o[r+0],u=o[r+1],p=o[r+2],x=o[r+3];if(f!==x||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+u*a,h=h*g+p*a,f=f*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,s,i,o,r){let a=s[i],l=s[i+1],c=s[i+2],h=s[i+3],f=o[r],d=o[r+1],u=o[r+2],p=o[r+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,i){return this._x=t,this._y=e,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(s/2),h=a(i/2),f=a(o/2),d=l(s/2),u=l(i/2),p=l(o/2);switch(r){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,i=Math.sin(s);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=s+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(o-c)*u,this._z=(r-i)*u}else if(s>a&&s>f){let u=2*Math.sqrt(1+s-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(o+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-s-f);this._w=(o-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-s-a);this._w=(r-i)/u,this._x=(o+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let i=Math.min(1,e/s);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=s*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-s*c,this._z=o*h+r*c+s*l-i*a,this._w=r*h-s*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){let s=t._x,i=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(s=-s,i=-i,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+s*e,this._y=this._y*l+i*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+s*e,this._y=this._y*l+i*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),o=Math.sqrt(s);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,s=0){this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*s+o[6]*i,this.y=o[1]*e+o[4]*s+o[7]*i,this.z=o[2]*e+o[5]*s+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*s+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*s+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*s+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*s+o[10]*i+o[14])*r,this}applyQuaternion(t){let e=this.x,s=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*s),h=2*(a*e-o*i),f=2*(o*s-r*e);return this.x=e+l*c+r*f-a*h,this.y=s+l*h+a*c-o*f,this.z=i+l*f+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*s+o[8]*i,this.y=o[1]*e+o[5]*s+o[9]*i,this.z=o[2]*e+o[6]*s+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(ze(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-s*l,this.z=s*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Y0.copy(this).projectOnVector(t),this.sub(Y0)}reflect(t){return this.sub(Y0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(ze(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,i=this.z-t.z;return e*e+s*s+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let i=Math.sin(e)*t;return this.x=i*Math.sin(s),this.y=Math.cos(e)*t,this.z=i*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Y0=new R,wu=new sn,ve=class{static{this.prototype.isMatrix3=!0}constructor(t,e,s,i,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,i,o,r,a,l,c)}set(t,e,s,i,o,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=s,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,i=e.elements,o=this.elements,r=s[0],a=s[3],l=s[6],c=s[1],h=s[4],f=s[7],d=s[2],u=s[5],p=s[8],x=i[0],m=i[3],g=i[6],y=i[1],w=i[4],E=i[7],b=i[2],v=i[5],M=i[8];return o[0]=r*x+a*y+l*b,o[3]=r*m+a*w+l*v,o[6]=r*g+a*E+l*M,o[1]=c*x+h*y+f*b,o[4]=c*m+h*w+f*v,o[7]=c*g+h*E+f*M,o[2]=d*x+u*y+p*b,o[5]=d*m+u*w+p*v,o[8]=d*g+u*E+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-s*o*h+s*a*l+i*o*c-i*r*l}invert(){let t=this.elements,e=t[0],s=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*r-a*c,d=a*l-h*o,u=c*o-r*l,p=e*f+s*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(i*c-h*s)*x,t[2]=(a*s-i*r)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-a*e)*x,t[6]=u*x,t[7]=(s*l-c*e)*x,t[8]=(r*e-s*o)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,i,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(s*l,s*c,-s*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(q0.makeScale(t,e)),this}rotate(t){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(q0.makeRotation(-t)),this}translate(t,e){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(q0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let i=0;i<9;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},q0=new ve,bu=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Be=gm();zl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{bo===void 0&&(bo=Pr("canvas")),bo.width=t.width,bo.height=t.height;let i=bo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),s=bo}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let i=s.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=ii(o[r]/255)*255;return s.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(ii(e[s]/255)*255):e[s]=ii(e[s]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,Uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push($0(i[r].image)):o.push($0(i[r]))}else o=$0(i);s.url=o}return e||(t.images[this.uuid]=s),s}};Mm=0,j0=new R,qn=class n extends Os{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,s=ns,i=ns,o=Yn,r=ai,a=Rs,l=Jn,c=n.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=hi(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(j0).x}get height(){return this.source.getSize(j0).y}get depth(){return this.source.getSize(j0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let s=t[e];if(s===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&s&&i.isVector2&&s.isVector2||i&&s&&i.isVector3&&s.isVector3||i&&s&&i.isMatrix3&&s.isMatrix3?i.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case De:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case De:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Oh;qn.DEFAULT_ANISOTROPY=1;Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,s=0,i=1){this.x=t,this.y=e,this.z=s,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,i){return this.x=t,this.y=e,this.z=s,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,s=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*s+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*s+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*s+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,i,o,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,E=(u+1)/2,b=(g+1)/2,v=(h+d)/4,M=(f+x)/4,T=(p+m)/4;return w>E&&w>b?w<.01?(s=0,i=.707106781,o=.707106781):(s=Math.sqrt(w),i=v/s,o=M/s):E>b?E<.01?(s=.707106781,i=0,o=.707106781):(i=Math.sqrt(E),s=v/i,o=T/i):b<.01?(s=.707106781,i=.707106781,o=0):(o=Math.sqrt(b),s=M/o,i=T/o),this.set(s,i,o,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this.w=ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this.w=ze(this.w,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(ze(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends Os{constructor(t=1,e=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=s.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let i=s.count;for(let o=0;o<i;o++)this.textures[o]=new qn({width:t,height:e,depth:s.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=s,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,s=t.textures.length;e<s;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Uo(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ss=class extends Il{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}},kr=class extends qn{constructor(t=null,e=1,s=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Pl=class extends qn{constructor(t=null,e=1,s=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},pe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,s,i,o,r,a,l,c,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,i,o,r,a,l,c,h,f,d,u,p,x,m)}set(t,e,s,i,o,r,a,l,c,h,f,d,u,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=s,g[12]=i,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,s=t.elements,i=1/vo.setFromMatrixColumn(t,0).length(),o=1/vo.setFromMatrixColumn(t,1).length(),r=1/vo.setFromMatrixColumn(t,2).length();return e[0]=s[0]*i,e[1]=s[1]*i,e[2]=s[2]*i,e[3]=0,e[4]=s[4]*o,e[5]=s[5]*o,e[6]=s[6]*o,e[7]=0,e[8]=s[8]*r,e[9]=s[9]*r,e[10]=s[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,i=t.y,o=t.z,r=Math.cos(s),a=Math.sin(s),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=r*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*a,e[4]=-r*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let d=r*h,u=r*f,p=a*h,x=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=r*l,u=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=r*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,ym)}lookAt(t,e,s){let i=this.elements;return ts.subVectors(t,e),ts.lengthSq()===0&&(ts.z=1),ts.normalize(),Mi.crossVectors(s,ts),Mi.lengthSq()===0&&(Math.abs(s.z)===1?ts.x+=1e-4:ts.z+=1e-4,ts.normalize(),Mi.crossVectors(s,ts)),Mi.normalize(),ja.crossVectors(ts,Mi),i[0]=Mi.x,i[4]=ja.x,i[8]=ts.x,i[1]=Mi.y,i[5]=ja.y,i[9]=ts.y,i[2]=Mi.z,i[6]=ja.z,i[10]=ts.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,i=e.elements,o=this.elements,r=s[0],a=s[4],l=s[8],c=s[12],h=s[1],f=s[5],d=s[9],u=s[13],p=s[2],x=s[6],m=s[10],g=s[14],y=s[3],w=s[7],E=s[11],b=s[15],v=i[0],M=i[4],T=i[8],H=i[12],A=i[1],I=i[5],N=i[9],O=i[13],z=i[2],U=i[6],$=i[10],V=i[14],ht=i[3],Y=i[7],j=i[11],ot=i[15];return o[0]=r*v+a*A+l*z+c*ht,o[4]=r*M+a*I+l*U+c*Y,o[8]=r*T+a*N+l*$+c*j,o[12]=r*H+a*O+l*V+c*ot,o[1]=h*v+f*A+d*z+u*ht,o[5]=h*M+f*I+d*U+u*Y,o[9]=h*T+f*N+d*$+u*j,o[13]=h*H+f*O+d*V+u*ot,o[2]=p*v+x*A+m*z+g*ht,o[6]=p*M+x*I+m*U+g*Y,o[10]=p*T+x*N+m*$+g*j,o[14]=p*H+x*O+m*V+g*ot,o[3]=y*v+w*A+E*z+b*ht,o[7]=y*M+w*I+E*U+b*Y,o[11]=y*T+w*N+E*$+b*j,o[15]=y*H+w*O+E*V+b*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*u-c*d,w=a*u-c*f,E=a*d-l*f,b=r*u-c*h,v=r*d-l*h,M=r*f-a*h;return e*(x*y-m*w+g*E)-s*(p*y-m*b+g*v)+i*(p*w-x*b+g*M)-o*(p*E-x*v+m*M)}determinantAffine(){let t=this.elements,e=t[0],s=t[4],i=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-s*(o*h-a*l)+i*(o*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-s*r,w=e*l-i*r,E=e*c-o*r,b=s*l-i*a,v=s*c-o*a,M=i*c-o*l,T=h*x-f*p,H=h*m-d*p,A=h*g-u*p,I=f*m-d*x,N=f*g-u*x,O=d*g-u*m,z=y*O-w*N+E*I+b*A-v*H+M*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/z;return t[0]=(a*O-l*N+c*I)*U,t[1]=(i*N-s*O-o*I)*U,t[2]=(x*M-m*v+g*b)*U,t[3]=(d*v-f*M-u*b)*U,t[4]=(l*A-r*O-c*H)*U,t[5]=(e*O-i*A+o*H)*U,t[6]=(m*E-p*M-g*w)*U,t[7]=(h*M-d*E+u*w)*U,t[8]=(r*N-a*A+c*T)*U,t[9]=(s*A-e*N-o*T)*U,t[10]=(p*v-x*E+g*y)*U,t[11]=(f*E-h*v-u*y)*U,t[12]=(a*H-r*I-l*T)*U,t[13]=(e*I-s*H+i*T)*U,t[14]=(x*w-p*b-m*y)*U,t[15]=(h*b-f*w+d*y)*U,this}scale(t){let e=this.elements,s=t.x,i=t.y,o=t.z;return e[0]*=s,e[4]*=i,e[8]*=o,e[1]*=s,e[5]*=i,e[9]*=o,e[2]*=s,e[6]*=i,e[10]*=o,e[3]*=s,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,i))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),i=Math.sin(e),o=1-s,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+s,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+s,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,i,o,r){return this.set(1,s,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,s){let i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,f=a+a,d=o*c,u=o*h,p=o*f,x=r*h,m=r*f,g=a*f,y=l*c,w=l*h,E=l*f,b=s.x,v=s.y,M=s.z;return i[0]=(1-(x+g))*b,i[1]=(u+E)*b,i[2]=(p-w)*b,i[3]=0,i[4]=(u-E)*v,i[5]=(1-(d+g))*v,i[6]=(m+y)*v,i[7]=0,i[8]=(p+w)*M,i[9]=(m-y)*M,i[10]=(1-(d+x))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,s){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let o=this.determinantAffine();if(o===0)return s.set(1,1,1),e.identity(),this;let r=vo.set(i[0],i[1],i[2]).length(),a=vo.set(i[4],i[5],i[6]).length(),l=vo.set(i[8],i[9],i[10]).length();o<0&&(r=-r),xs.copy(this);let c=1/r,h=1/a,f=1/l;return xs.elements[0]*=c,xs.elements[1]*=c,xs.elements[2]*=c,xs.elements[4]*=h,xs.elements[5]*=h,xs.elements[6]*=h,xs.elements[8]*=f,xs.elements[9]*=f,xs.elements[10]*=f,e.setFromRotationMatrix(xs),s.x=r,s.y=a,s.z=l,this}makePerspective(t,e,s,i,o,r,a=cs,l=!1){let c=this.elements,h=2*o/(e-t),f=2*o/(s-i),d=(e+t)/(e-t),u=(s+i)/(s-i),p,x;if(l)p=o/(r-o),x=r*o/(r-o);else if(a===cs)p=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Do)p=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,s,i,o,r,a=cs,l=!1){let c=this.elements,h=2/(e-t),f=2/(s-i),d=-(e+t)/(e-t),u=-(s+i)/(s-i),p,x;if(l)p=1/(r-o),x=r/(r-o);else if(a===cs)p=-2/(r-o),x=-(r+o)/(r-o);else if(a===Do)p=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let i=0;i<16;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}},vo=new R,xs=new pe,Em=new R(0,0,0),ym=new R(1,1,1),Mi=new R,ja=new R,ts=new R,Tu=new pe,Su=new sn,ws=class n{constructor(t=0,e=0,s=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,i=this._order){return this._x=t,this._y=e,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ws.DEFAULT_ORDER="XYZ";Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wm=0,_u=new R,To=new sn,Qs=new pe,Ka=new R,Er=new R,bm=new R,vm=new sn,Ru=new R(1,0,0),Au=new R(0,1,0),Cu=new R(0,0,1),Hu={type:"added"},Tm={type:"removed"},So={type:"childadded",child:null},K0={type:"childremoved",child:null},Mn=class n extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new ws,s=new sn,i=new R(1,1,1);function o(){s.setFromEuler(e,!1)}function r(){e.setFromQuaternion(s,void 0,!1)}e._onChange(o),s._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new ve}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.multiply(To),this}rotateOnWorldAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.premultiply(To),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qs.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?Ka.copy(t):Ka.set(t,e,s);let i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qs.lookAt(Er,Ka,this.up):Qs.lookAt(Ka,Er,this.up),this.quaternion.setFromRotationMatrix(Qs),i&&(Qs.extractRotation(i.matrixWorld),To.setFromRotationMatrix(Qs),this.quaternion.premultiply(To.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),So.child=t,this.dispatchEvent(So),So.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),K0.child=t,this.dispatchEvent(K0),K0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,i=this.children.length;s<i;s++){let r=this.children[s].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,bm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,s=t.y,i=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*s-o[8]*i,o[13]+=s-o[1]*e-o[5]*s-o[9]*i,o[14]+=i-o[2]*e-o[6]*s-o[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e,s=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),e===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,s)}}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];o(t.shapes,f)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(s.geometries=a),l.length>0&&(s.materials=l),c.length>0&&(s.textures=c),h.length>0&&(s.images=h),f.length>0&&(s.shapes=f),d.length>0&&(s.skeletons=d),u.length>0&&(s.animations=u),p.length>0&&(s.nodes=p)}return s.object=i,s;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let i=t.children[s];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mn.DEFAULT_UP=new R(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Rt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let i=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,s),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,s),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,s),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let s=new Rt;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Za={h:0,s:0,l:0};Lt=class{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,s,i=Be.workingColorSpace){return this.r=t,this.g=e,this.b=s,Be.colorSpaceToWorking(this,i),this}setHSL(t,e,s,i=Be.workingColorSpace){if(t=ef(t,1),e=ze(e,0,1),s=ze(s,0,1),e===0)this.r=this.g=this.b=s;else{let o=s<=.5?s*(1+e):s+e-s*e,r=2*s-o;this.r=Z0(r,o,t+1/3),this.g=Z0(r,o,t),this.b=Z0(r,o,t-1/3)}return Be.colorSpaceToWorking(this,i),this}setStyle(t,e=re){function s(o){o!==void 0&&parseFloat(o)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return s(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=re){let s=Dd[t.toLowerCase()];return s!==void 0?this.setHex(s,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ko(t.r),this.g=ko(t.g),this.b=ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=re){return Be.workingToColorSpace(Bn.copy(this),t),Math.round(ze(Bn.r*255,0,255))*65536+Math.round(ze(Bn.g*255,0,255))*256+Math.round(ze(Bn.b*255,0,255))}getHexString(t=re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Bn.copy(this),e);let s=Bn.r,i=Bn.g,o=Bn.b,r=Math.max(s,i,o),a=Math.min(s,i,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case s:l=(i-o)/f+(i<o?6:0);break;case i:l=(o-s)/f+2;break;case o:l=(s-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=re){Be.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,s=Bn.g,i=Bn.b;return t!==re?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(i*255)})`}offsetHSL(t,e,s){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Za);let s=Rr(Ei.h,Za.h,e),i=Rr(Ei.s,Za.s,e),o=Rr(Ei.l,Za.l,e);return this.setHSL(s,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,s=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*s+o[6]*i,this.g=o[1]*e+o[4]*s+o[7]*i,this.b=o[2]*e+o[5]*s+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Lt;Lt.NAMES=Dd;Br=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ji=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ws,this.environmentIntensity=1,this.environmentRotation=new ws,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ms=new R,ti=new R,J0=new R,ei=new R,_o=new R,Ro=new R,zu=new R,Q0=new R,th=new R,eh=new R,nh=new Ke,sh=new Ke,ih=new Ke,vi=class n{constructor(t=new R,e=new R,s=new R){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,i){i.subVectors(s,e),Ms.subVectors(t,e),i.cross(Ms);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,s,i,o){Ms.subVectors(i,e),ti.subVectors(s,e),J0.subVectors(t,e);let r=Ms.dot(Ms),a=Ms.dot(ti),l=Ms.dot(J0),c=ti.dot(ti),h=ti.dot(J0),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(r*h-a*l)*d;return o.set(1-u-p,p,u)}static containsPoint(t,e,s,i){return this.getBarycoord(t,e,s,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,s,i,o,r,a,l){return this.getBarycoord(t,e,s,i,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ei.x),l.addScaledVector(r,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,s,i,o,r){return nh.setScalar(0),sh.setScalar(0),ih.setScalar(0),nh.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,s),ih.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(nh,o.x),r.addScaledVector(sh,o.y),r.addScaledVector(ih,o.z),r}static isFrontFacing(t,e,s,i){return Ms.subVectors(s,e),ti.subVectors(t,e),Ms.cross(ti).dot(i)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,i){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,s,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ms.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Ms.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,i,o){return n.getInterpolation(t,this.a,this.b,this.c,e,s,i,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let s=this.a,i=this.b,o=this.c,r,a;_o.subVectors(i,s),Ro.subVectors(o,s),Q0.subVectors(t,s);let l=_o.dot(Q0),c=Ro.dot(Q0);if(l<=0&&c<=0)return e.copy(s);th.subVectors(t,i);let h=_o.dot(th),f=Ro.dot(th);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(s).addScaledVector(_o,r);eh.subVectors(t,o);let u=_o.dot(eh),p=Ro.dot(eh);if(p>=0&&u<=p)return e.copy(o);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(s).addScaledVector(Ro,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return zu.subVectors(o,i),a=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector(zu,a);let g=1/(m+x+d);return r=x*g,a=d*g,e.copy(s).addScaledVector(_o,r).addScaledVector(Ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Es.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Es.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=Es.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let o=s.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Es):Es.fromBufferAttribute(o,r),Es.applyMatrix4(t.matrixWorld),this.expandByPoint(Es);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ja.copy(s.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Es),Es.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),Qa.subVectors(this.max,yr),Ao.subVectors(t.a,yr),Co.subVectors(t.b,yr),Ho.subVectors(t.c,yr),yi.subVectors(Co,Ao),wi.subVectors(Ho,Co),Xi.subVectors(Ao,Ho);let e=[0,-yi.z,yi.y,0,-wi.z,wi.y,0,-Xi.z,Xi.y,yi.z,0,-yi.x,wi.z,0,-wi.x,Xi.z,0,-Xi.x,-yi.y,yi.x,0,-wi.y,wi.x,0,-Xi.y,Xi.x,0];return!oh(e,Ao,Co,Ho,Qa)||(e=[1,0,0,0,1,0,0,0,1],!oh(e,Ao,Co,Ho,Qa))?!1:(tl.crossVectors(yi,wi),e=[tl.x,tl.y,tl.z],oh(e,Ao,Co,Ho,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Es).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Es).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new R,new R,new R,new R,new R,new R,new R,new R],Es=new R,Ja=new Ti,Ao=new R,Co=new R,Ho=new R,yi=new R,wi=new R,Xi=new R,yr=new R,Qa=new R,tl=new R,Yi=new R;xn=new R,el=new xt,_m=0,be=class extends Os{constructor(t,e,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_m++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=Qh,this.updateRanges=[],this.gpuType=Ss,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[s+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this}setXYZW(t,e,s,i,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),i=this._normalize(i),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}},Dr=class extends be{constructor(t,e,s){super(new Uint16Array(t),e,s)}},Fr=class extends be{constructor(t,e,s){super(new Uint32Array(t),e,s)}},Ht=class extends be{constructor(t,e,s){super(new Float32Array(t),e,s)}},Rm=new Ti,wr=new R,rh=new R,Si=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):Rm.setFromPoints(t).getCenter(s);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,s.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),i=(s-this.radius)*.5;this.center.addScaledVector(wr,i/s),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(rh)),this.expandByPoint(wr.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Am=0,ls=new pe,ah=new Mn,zo=new R,es=new Ti,br=new Ti,Rn=new R,te=class n extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Q1(t)?Fr:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let o=new ve().getNormalMatrix(t);s.applyNormalMatrix(o),s.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ls.makeRotationFromQuaternion(t),this.applyMatrix4(ls),this}rotateX(t){return ls.makeRotationX(t),this.applyMatrix4(ls),this}rotateY(t){return ls.makeRotationY(t),this.applyMatrix4(ls),this}rotateZ(t){return ls.makeRotationZ(t),this.applyMatrix4(ls),this}translate(t,e,s){return ls.makeTranslation(t,e,s),this.applyMatrix4(ls),this}scale(t,e,s){return ls.makeScale(t,e,s),this.applyMatrix4(ls),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let i=0,o=t.length;i<o;i++){let r=t[i];s.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ht(s,3))}else{let s=Math.min(t.length,e.count);for(let i=0;i<s;i++){let o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){let o=e[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,es.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,es.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(es.min),this.boundingBox.expandByPoint(es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let s=this.boundingSphere.center;if(es.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(es.min,br.min),es.expandByPoint(Rn),Rn.addVectors(es.max,br.max),es.expandByPoint(Rn)):(es.expandByPoint(br.min),es.expandByPoint(br.max))}es.getCenter(s);let i=0;for(let o=0,r=t.count;o<r;o++)Rn.fromBufferAttribute(t,o),i=Math.max(i,s.distanceToSquared(Rn));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rn.fromBufferAttribute(a,c),l&&(zo.fromBufferAttribute(t,c),Rn.add(zo)),i=Math.max(i,s.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,i=e.normal,o=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==s.count)&&(r=new be(new Float32Array(4*s.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(s.count);for(let H=0;H<s.count;H++)a[H]=new R,l[H]=new R;let h=new R,f=new R,d=new R,u=new xt,p=new xt,x=new xt,m=new R,g=new R;function y(H,A,I){c[H]=c[A]=c[I]=1,h.fromBufferAttribute(s,H),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,I),u.fromBufferAttribute(o,H),p.fromBufferAttribute(o,A),x.fromBufferAttribute(o,I),f.sub(h),d.sub(h),p.sub(u),x.sub(u);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(N),a[H].add(m),a[A].add(m),a[I].add(m),l[H].add(g),l[A].add(g),l[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let H=0,A=w.length;H<A;++H){let I=w[H],N=I.start,O=I.count;for(let z=N,U=N+O;z<U;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let E=new R,b=new R,v=new R,M=new R;function T(H){v.fromBufferAttribute(i,H),M.copy(v);let A=a[H];E.copy(A),E.sub(v.multiplyScalar(v.dot(A))).normalize(),b.crossVectors(M,A);let N=b.dot(l[H])<0?-1:1;r.setXYZW(H,E.x,E.y,E.z,N)}for(let H=0,A=s.count;H<A;++H)c[H]&&T(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==e.count)s=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,u=s.count;d<u;d++)s.setXYZ(d,0,0,0);let i=new R,o=new R,r=new R,a=new R,l=new R,c=new R,h=new R,f=new R;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),f.subVectors(i,o),h.cross(f),a.fromBufferAttribute(s,p),l.fromBufferAttribute(s,x),c.fromBufferAttribute(s,m),a.add(h),l.add(h),c.add(h),s.setXYZ(p,a.x,a.y,a.z),s.setXYZ(x,l.x,l.y,l.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),f.subVectors(i,o),h.cross(f),s.setXYZ(d+0,h.x,h.y,h.z),s.setXYZ(d+1,h.x,h.y,h.z),s.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new be(d,h,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,s=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,s);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,s);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let l in s){let c=s[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let o=t.morphAttributes;for(let c in o){let h=[],f=o[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Or=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,s){t*=this.stride,s*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[s+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Iu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let s=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(s,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Iu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let s={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}};Wn=new R,Ur=class n{constructor(t,e,s,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=s,this.normalized=i,this._normalizationScale=t!==void 0?Vc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,s=this.data.count;e<s;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let s=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.data.array[t*this.data.stride+this.offset+e]=s,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=s,this}setXYZ(t,e,s,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=i,this}setXYZW(t,e,s,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),s=this._normalize(s),i=this._normalize(i),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=s,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let i=s*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let s=0;s<this.count;s++){let i=s*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.data.array)}},lh=new R,Cm=new R,Hm=new ve,ys=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,i){return this.normal.set(t,e,s),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){let i=lh.subVectors(s,e).cross(Cm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,s=!0){let i=t.delta(lh),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/o;return s===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let s=e||Hm.getNormalMatrix(t),i=this.coplanarPoint(lh).applyMatrix4(t),o=this.normal.applyMatrix3(s).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zm=0,hs=class extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Zo,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Ih,this.blendEquation=no,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=No,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bl,this.stencilZFail=bl,this.stencilZPass=bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let s=t[e];if(s===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(s):i&&i.isVector2&&s&&s.isVector2||i&&i.isEuler&&s&&s.isEuler||i&&i.isVector3&&s&&s.isVector3?i.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function i(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=i(t.textures),r=i(t.images);o.length>0&&(s.textures=o),r.length>0&&(s.images=r)}return s}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new ys().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new xt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,s=null;if(e!==null){let i=e.length;s=new Array(i);for(let o=0;o!==i;++o)s[o]=e[o].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},si=new R,ch=new R,nl=new R,sl=new R,Vo=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,s,i){ch.copy(t).add(e).multiplyScalar(.5),nl.copy(e).sub(t).normalize(),sl.copy(this.origin).sub(ch);let o=t.distanceTo(e)*.5,r=-this.direction.dot(nl),a=sl.dot(this.direction),l=-sl.dot(nl),c=sl.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*l-a,d=r*a-l,p=o*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+r*d+2*a)+d*(r*f+d+2*l)+c}else d=o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d=-o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-l),o),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-o,-l),o),u=d*(d+2*l)+c):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-l),o),u=-f*f+d*(d+2*l)+c);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*l)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ch).addScaledVector(nl,d),u}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let s=si.dot(this.direction),i=si.dot(si)-s*s,o=t.radius*t.radius;if(i>o)return null;let r=Math.sqrt(o-i),a=s-r,l=s+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){let s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,i,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),s>r||o>i||((o>s||isNaN(s))&&(s=o),(r<i||isNaN(i))&&(i=r),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),s>l||a>i)||((a>s||s!==s)&&(s=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(s>=0?s:i,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,s,i,o){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=s.x-r.x,y=s.y-r.y,w=s.z-r.z,E=Math.abs(l),b=Math.abs(c),v=Math.abs(h),M,T,H,A,I,N,O,z,U,$,V,ht;if(E>=b&&E>=v?(H=l,N=f,U=p,ht=g,l>=0?(M=c,T=h,A=d,I=u,O=x,z=m,$=y,V=w):(M=h,T=c,A=u,I=d,O=m,z=x,$=w,V=y)):b>=v?(H=c,N=d,U=x,ht=y,c>=0?(M=h,T=l,A=u,I=f,O=m,z=p,$=w,V=g):(M=l,T=h,A=f,I=u,O=p,z=m,$=g,V=w)):(H=h,N=u,U=m,ht=w,h>=0?(M=l,T=c,A=f,I=d,O=p,z=x,$=g,V=y):(M=c,T=l,A=d,I=f,O=x,z=p,$=y,V=g)),H===0)return null;let Y=M/H,j=T/H,ot=1/H,St=A-Y*N,Yt=I-j*N,q=O-Y*U,X=z-j*U,rt=$-Y*ht,gt=V-j*ht,Q=rt*X-gt*q,Et=St*gt-Yt*rt,Wt=q*Yt-X*St;if(i){if(Q<0||Et<0||Wt<0)return null}else if((Q<0||Et<0||Wt<0)&&(Q>0||Et>0||Wt>0))return null;let Bt=Q+Et+Wt;if(Bt===0)return null;let ne=ot*(Q*N+Et*U+Wt*ht);return(Bt>0?ne<0:ne>0)?null:this.at(ne/Bt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pu=new pe,qi=new Vo,il=new Si,Lu=new R,ol=new R,rl=new R,al=new R,hh=new R,ll=new R,ku=new R,cl=new R,P=class extends Mn{constructor(t=new te,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let s=this.geometry,i=s.attributes.position,o=s.morphAttributes.position,r=s.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(o&&a){ll.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],f=o[l];h!==0&&(hh.fromBufferAttribute(f,t),r?ll.addScaledVector(hh,h):ll.addScaledVector(hh.sub(e),h))}e.add(ll)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),il.copy(s.boundingSphere),il.applyMatrix4(o),qi.copy(t.ray).recast(t.near),!(il.containsPoint(qi.origin)===!1&&(qi.intersectSphere(il,Lu)===null||qi.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Pu.copy(o).invert(),qi.copy(t.ray).applyMatrix4(Pu),!(s.boundingBox!==null&&qi.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,s){let i,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let E=y,b=w;E<b;E+=3){let v=a.getX(E),M=a.getX(E+1),T=a.getX(E+2);i=hl(this,g,t,s,c,h,f,v,M,T),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),E=a.getX(m+2);i=hl(this,r,t,s,c,h,f,y,w,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=r[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let E=y,b=w;E<b;E+=3){let v=E,M=E+1,T=E+2;i=hl(this,g,t,s,c,h,f,v,M,T),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){let y=m,w=m+1,E=m+2;i=hl(this,r,t,s,c,h,f,y,w,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};Ll=class extends qn{constructor(t=null,e=1,s=1,i,o,r,a,l,c=An,h=An,f,d){super(null,r,a,l,c,h,i,o,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wo=class extends be{constructor(t,e,s,i=1){super(t,e,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$i=new Si,Pm=new xt(.5,.5),fl=new R,_i=class{constructor(t=new ys,e=new ys,s=new ys,i=new ys,o=new ys,r=new ys){this.planes=[t,e,s,i,o,r]}set(t,e,s,i,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(s),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=cs,s=!1){let i=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],f=o[5],d=o[6],u=o[7],p=o[8],x=o[9],m=o[10],g=o[11],y=o[12],w=o[13],E=o[14],b=o[15];if(i[0].setComponents(c-r,u-h,g-p,b-y).normalize(),i[1].setComponents(c+r,u+h,g+p,b+y).normalize(),i[2].setComponents(c+a,u+f,g+x,b+w).normalize(),i[3].setComponents(c-a,u-f,g-x,b-w).normalize(),s)i[4].setComponents(l,d,m,E).normalize(),i[5].setComponents(c-l,u-d,g-m,b-E).normalize();else if(i[4].setComponents(c-l,u-d,g-m,b-E).normalize(),e===cs)i[5].setComponents(c+l,u+d,g+m,b+E).normalize();else if(e===Do)i[5].setComponents(l,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Pm.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,s=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(s)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let s=0;s<6;s++){let i=e[s];if(fl.x=i.normal.x>0?t.max.x:t.min.x,fl.y=i.normal.y>0?t.max.y:t.min.y,fl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new pe,kl=class n{constructor(){this.coordinateSystem=cs,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,s=this._frustums;for(let i=0;i<e.length;i++){let o=e[i];Nu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),s[i]===void 0&&(s[i]=new _i),s[i].setFromProjectionMatrix(Nu,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,s=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new _i),e[i].copy(s[i]);return this._count=t._count,this}clone(){return new n().copy(this)}},Ki=class extends hs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nl=new R,Bl=new R,Bu=new pe,vr=new Vo,ul=new Si,fh=new R,Du=new R,Dl=class extends Mn{constructor(t=new te,e=new Ki){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[0];for(let i=1,o=e.count;i<o;i++)Nl.fromBufferAttribute(e,i-1),Bl.fromBufferAttribute(e,i),s[i]=s[i-1],s[i]+=Nl.distanceTo(Bl);t.setAttribute("lineDistance",new Ht(s,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ul.copy(s.boundingSphere),ul.applyMatrix4(i),ul.radius+=o,t.ray.intersectsSphere(ul)===!1)return;Bu.copy(i).invert(),vr.copy(t.ray).applyMatrix4(Bu);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=s.index,d=s.attributes.position;if(h!==null){let u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),w=dl(this,t,vr,l,g,y,x);w&&e.push(w)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(u),g=dl(this,t,vr,l,x,m,p-1);g&&e.push(g)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let x=u,m=p-1;x<m;x+=c){let g=dl(this,t,vr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=dl(this,t,vr,l,p-1,u,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};Fu=new R,Ou=new R,Xo=class extends Dl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,s=[];for(let i=0,o=e.count;i<o;i+=2)Fu.fromBufferAttribute(e,i),Ou.fromBufferAttribute(e,i+1),s[i]=i===0?0:s[i-1],s[i+1]=s[i]+Fu.distanceTo(Ou);t.setAttribute("lineDistance",new Ht(s,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gr=class extends hs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uu=new pe,yh=new Vo,pl=new Si,ml=new R,Zi=class extends Mn{constructor(t=new te,e=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),pl.copy(s.boundingSphere),pl.applyMatrix4(i),pl.radius+=o,t.ray.intersectsSphere(pl)===!1)return;Uu.copy(i).invert(),yh.copy(t.ray).applyMatrix4(Uu);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=s.index,f=s.attributes.position;if(c!==null){let d=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let p=d,x=u;p<x;p++){let m=c.getX(p);ml.fromBufferAttribute(f,m),Gu(ml,m,l,i,t,e,this)}}else{let d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,x=u;p<x;p++)ml.fromBufferAttribute(f,p),Gu(ml,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let i=e[s[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){let a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};Vr=class extends qn{constructor(t=[],e=so,s,i,o,r,a,l,c,h){super(t,e,s,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ge=class extends qn{constructor(t,e,s,i,o,r,a,l,c){super(t,e,s,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class extends qn{constructor(t,e,s=Ts,i,o,r,a=An,l=An,c,h=oi,f=1){if(h!==oi&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,i,o,r,a,l,h,s,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Wr=class extends ri{constructor(t,e=Ts,s=so,i,o,r=An,a=An,l,c=oi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,s,i,o,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xr=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},lt=class n extends te{constructor(t=1,e=1,s=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:i,heightSegments:o,depthSegments:r};let a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,s,e,t,r,o,0),p("z","y","x",1,-1,s,e,-t,r,o,1),p("x","z","y",1,1,t,s,e,i,r,2),p("x","z","y",1,-1,t,s,-e,i,r,3),p("x","y","z",1,-1,t,e,s,i,o,4),p("x","y","z",-1,-1,t,e,-s,i,o,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2));function p(x,m,g,y,w,E,b,v,M,T,H){let A=E/M,I=b/T,N=E/2,O=b/2,z=v/2,U=M+1,$=T+1,V=0,ht=0,Y=new R;for(let j=0;j<$;j++){let ot=j*I-O;for(let St=0;St<U;St++){let Yt=St*A-N;Y[x]=Yt*y,Y[m]=ot*w,Y[g]=z,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=v>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(St/M),f.push(1-j/T),V+=1}}for(let j=0;j<T;j++)for(let ot=0;ot<M;ot++){let St=d+ot+U*j,Yt=d+ot+U*(j+1),q=d+(ot+1)+U*(j+1),X=d+(ot+1)+U*j;l.push(St,Yt,X),l.push(Yt,q,X),ht+=6}a.addGroup(u,ht,H),u+=ht,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fs=class n extends te{constructor(t=1,e=1,s=4,i=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:s,radialSegments:i,heightSegments:o},e=Math.max(0,e),s=Math.max(1,Math.floor(s)),i=Math.max(3,Math.floor(i)),o=Math.max(1,Math.floor(o));let r=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,d=e,u=2*f+d,p=s*2+o,x=i+1,m=new R,g=new R;for(let y=0;y<=p;y++){let w=0,E=0,b=0,v=0;if(y<=s){let H=y/s,A=H*Math.PI/2;E=-h-t*Math.cos(A),b=t*Math.sin(A),v=-t*Math.cos(A),w=H*f}else if(y<=s+o){let H=(y-s)/o;E=-h+H*e,b=t,v=0,w=f+H*d}else{let H=(y-s-o)/s,A=H*Math.PI/2;E=h+t*Math.sin(A),b=t*Math.cos(A),v=t*Math.sin(A),w=f+d+H*f}let M=Math.max(0,Math.min(1,w/u)),T=0;y===0?T=.5/i:y===p&&(T=-.5/i);for(let H=0;H<=i;H++){let A=H/i,I=A*Math.PI*2,N=Math.sin(I),O=Math.cos(I);g.x=-b*O,g.y=E,g.z=b*N,a.push(g.x,g.y,g.z),m.set(-b*O,v,b*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+T,M)}if(y>0){let H=(y-1)*x;for(let A=0;A<i;A++){let I=H+A,N=H+A+1,O=y*x+A,z=y*x+A+1;r.push(I,N,O),r.push(N,z,O)}}}this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pn=class n extends te{constructor(t=1,e=32,s=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:s,thetaLength:i},e=Math.max(3,e);let o=[],r=[],a=[],l=[],c=new R,h=new xt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=s+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xt=class n extends te{constructor(t=1,e=1,s=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),o=Math.floor(o);let h=[],f=[],d=[],u=[],p=0,x=[],m=s/2,g=0;y(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(u,2));function y(){let E=new R,b=new R,v=0,M=(e-t)/s;for(let T=0;T<=o;T++){let H=[],A=T/o,I=A*(e-t)+t;for(let N=0;N<=i;N++){let O=N/i,z=O*l+a,U=Math.sin(z),$=Math.cos(z);b.x=I*U,b.y=-A*s+m,b.z=I*$,f.push(b.x,b.y,b.z),E.set(U,M,$).normalize(),d.push(E.x,E.y,E.z),u.push(O,1-A),H.push(p++)}x.push(H)}for(let T=0;T<i;T++)for(let H=0;H<o;H++){let A=x[H][T],I=x[H+1][T],N=x[H+1][T+1],O=x[H][T+1];(t>0||H!==0)&&(h.push(A,I,O),v+=3),(e>0||H!==o-1)&&(h.push(I,N,O),v+=3)}c.addGroup(g,v,0),g+=v}function w(E){let b=p,v=new xt,M=new R,T=0,H=E===!0?t:e,A=E===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,m*A,0),d.push(0,A,0),u.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let z=N/i*l+a,U=Math.cos(z),$=Math.sin(z);M.x=H*$,M.y=m*A,M.z=H*U,f.push(M.x,M.y,M.z),d.push(0,A,0),v.x=U*.5+.5,v.y=$*.5*A+.5,u.push(v.x,v.y),p++}for(let N=0;N<i;N++){let O=b+N,z=I+N;E===!0?h.push(z,z+1,O):h.push(z+1,z,O),T+=3}c.addGroup(g,T,E===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class n extends Xt{constructor(t=1,e=1,s=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,s,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:s,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},is=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let s=this.getUtoTmapping(t);return this.getPoint(s,e)}getPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return e}getSpacedPoints(t=5){let e=[];for(let s=0;s<=t;s++)e.push(this.getPointAt(s/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],s,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)s=this.getPoint(r/t),o+=s.distanceTo(i),e.push(o),i=s;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let s=this.getLengths(),i=0,o=s.length,r;e?r=e:r=t*s[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=s[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,s[i]===r)return i/(o-1);let h=s[i],d=s[i+1]-h,u=(r-h)/d;return(i+u)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);let r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new xt:new R);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){let s=this.getUtoTmapping(t);return this.getTangent(s,e)}computeFrenetFrames(t,e=!1){let s=new R,i=[],o=[],r=[],a=new R,l=new pe;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new R)}o[0]=new R,r[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,s.set(1,0,0)),f<=c&&(c=f,s.set(0,1,0)),d<=c&&s.set(0,0,1),a.crossVectors(i[0],s).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ze(i[u-1].dot(i[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(a,p))}r[u].crossVectors(i[u],o[u])}if(e===!0){let u=Math.acos(ze(o[0].dot(o[t]),-1,1));u/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let p=1;p<=t;p++)o[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],o[p])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yo=class extends is{constructor(t=0,e=0,s=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=s,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let s=e,i=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);let a=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return s.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Yo{constructor(t,e,s,i,o,r){super(t,e,s,s,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};Vu=new R,Wu=new R,uh=new rf,dh=new rf,ph=new rf,Fn=class extends is{constructor(t=[],e=!1,s="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=s,this.tension=i}getPoint(t,e=new R){let s=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t,a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(Wu.subVectors(i[0],i[1]).add(i[0]),c=Wu);let f=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(Vu.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),uh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,m),dh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,m),ph.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),dh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),ph.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return s.set(uh.calc(l),dh.calc(l),ph.calc(l)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Yr=class extends is{constructor(t=new xt,e=new xt,s=new xt,i=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new xt){let s=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return s.set(Cr(t,i.x,o.x,r.x,a.x),Cr(t,i.y,o.y,r.y,a.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends is{constructor(t=new R,e=new R,s=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=s,this.v3=i}getPoint(t,e=new R){let s=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return s.set(Cr(t,i.x,o.x,r.x,a.x),Cr(t,i.y,o.y,r.y,a.y),Cr(t,i.z,o.z,r.z,a.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends is{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends is{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let s=e;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends is{constructor(t=new xt,e=new xt,s=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new xt){let s=e,i=this.v0,o=this.v1,r=this.v2;return s.set(Ar(t,i.x,o.x,r.x),Ar(t,i.y,o.y,r.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends is{constructor(t=new R,e=new R,s=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=s}getPoint(t,e=new R){let s=e,i=this.v0,o=this.v1,r=this.v2;return s.set(Ar(t,i.x,o.x,r.x),Ar(t,i.y,o.y,r.y),Ar(t,i.z,o.z,r.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends is{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let s=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return s.set(Xu(a,l.x,c.x,h.x,f.x),Xu(a,l.y,c.y,h.y,f.y)),s}copy(t){super.copy(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,s=this.points.length;e<s;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,s=t.points.length;e<s;e++){let i=t.points[e];this.points.push(new xt().fromArray(i))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Fn,CubicBezierCurve:Yr,CubicBezierCurve3:Ol,EllipseCurve:Yo,LineCurve:qr,LineCurve3:$r,QuadraticBezierCurve:jr,QuadraticBezierCurve3:Kr,SplineCurve:Zr}),Jr=class extends is{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[s](e,t))}return this}getPoint(t,e){let s=t*this.getLength(),i=this.getCurveLengths(),o=0;for(;o<i.length;){if(i[o]>=s){let r=i[o]-s,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let s=0,i=this.curves.length;s<i;s++)e+=this.curves[s].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let s=0;s<=t;s++)e.push(this.getPoint(s/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],s;for(let i=0,o=this.curves;i<o.length;i++){let r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];s&&s.equals(h)||(e.push(h),s=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,s=this.curves.length;e<s;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,s=t.curves.length;e<s;e++){let i=t.curves[e];this.curves.push(new Ul[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Qr=class extends Jr{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,s=t.length;e<s;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let s=new qr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(s),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,s,i){let o=new jr(this.currentPoint.clone(),new xt(t,e),new xt(s,i));return this.curves.push(o),this.currentPoint.set(s,i),this}bezierCurveTo(t,e,s,i,o,r){let a=new Yr(this.currentPoint.clone(),new xt(t,e),new xt(s,i),new xt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),s=new Zr(e);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,s,i,o,r){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,s,i,o,r),this}absarc(t,e,s,i,o,r){return this.absellipse(t,e,s,s,i,o,r),this}ellipse(t,e,s,i,o,r,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,s,i,o,r,a,l),this}absellipse(t,e,s,i,o,r,a,l){let c=new Yo(t,e,s,i,o,r,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},En=class extends Qr{constructor(t){super(t),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let s=0,i=this.holes.length;s<i;s++)e[s]=this.holes[s].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,s=this.holes.length;e<s;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,s=t.holes.length;e<s;e++){let i=t.holes[e];this.holes.push(new Qr().fromJSON(i))}return this}};vh=class{static triangulate(t,e,s=2){return Um(t,e,s)}},Xn=class n{static area(t){let e=t.length,s=0;for(let i=e-1,o=0;o<e;i=o++)s+=t[i].x*t[o].y-t[o].x*t[i].y;return s*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let s=[],i=[],o=[];qu(t),$u(s,t);let r=t.length;e.forEach(qu);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,$u(s,e[l]);let a=vh.triangulate(s,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};bs=class n extends te{constructor(t=new En([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let s=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];r(c)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(o,2)),this.computeVertexNormals();function r(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:i2,w,E=!1,b,v,M,T;if(g){w=g.getSpacedPoints(h),E=!0,d=!1;let at=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,at),v=new R,M=new R,T=new R}d||(m=0,u=0,p=0,x=0);let H=a.extractPoints(c),A=H.shape,I=H.holes;if(!Xn.isClockWise(A)){A=A.reverse();for(let at=0,vt=I.length;at<vt;at++){let Mt=I[at];Xn.isClockWise(Mt)&&(I[at]=Mt.reverse())}}function O(at){let Mt=10000000000000001e-36,Ut=at[0];for(let Ct=1;Ct<=at.length;Ct++){let G=Ct%at.length,et=at[G],zt=et.x-Ut.x,Qt=et.y-Ut.y,bt=zt*zt+Qt*Qt,L=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(Ut.x),Math.abs(Ut.y)),Tt=Mt*L*L;if(bt<=Tt){at.splice(G,1),Ct--;continue}Ut=et}}O(A),I.forEach(O);let z=I.length,U=A;for(let at=0;at<z;at++){let vt=I[at];A=A.concat(vt)}function $(at,vt,Mt){return vt||we("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(vt,Mt)}let V=A.length;function ht(at,vt,Mt){let Ut,Ct,G,et=at.x-vt.x,zt=at.y-vt.y,Qt=Mt.x-at.x,bt=Mt.y-at.y,L=et*et+zt*zt,Tt=et*bt-zt*Qt;if(Math.abs(Tt)>Number.EPSILON){let D=Math.sqrt(L),Zt=Math.sqrt(Qt*Qt+bt*bt),mt=vt.x-zt/D,me=vt.y+et/D,qt=Mt.x-bt/Zt,Jt=Mt.y+Qt/Zt,C=((qt-mt)*bt-(Jt-me)*Qt)/(et*bt-zt*Qt);Ut=mt+et*C-at.x,Ct=me+zt*C-at.y;let S=Ut*Ut+Ct*Ct;if(S<=2)return new xt(Ut,Ct);G=Math.sqrt(S/2)}else{let D=!1;et>Number.EPSILON?Qt>Number.EPSILON&&(D=!0):et<-Number.EPSILON?Qt<-Number.EPSILON&&(D=!0):Math.sign(zt)===Math.sign(bt)&&(D=!0),D?(Ut=-zt,Ct=et,G=Math.sqrt(L)):(Ut=et,Ct=zt,G=Math.sqrt(L/2))}return new xt(Ut/G,Ct/G)}let Y=[];for(let at=0,vt=U.length,Mt=vt-1,Ut=at+1;at<vt;at++,Mt++,Ut++)Mt===vt&&(Mt=0),Ut===vt&&(Ut=0),Y[at]=ht(U[at],U[Mt],U[Ut]);let j=[],ot,St=Y.concat();for(let at=0,vt=z;at<vt;at++){let Mt=I[at];ot=[];for(let Ut=0,Ct=Mt.length,G=Ct-1,et=Ut+1;Ut<Ct;Ut++,G++,et++)G===Ct&&(G=0),et===Ct&&(et=0),ot[Ut]=ht(Mt[Ut],Mt[G],Mt[et]);j.push(ot),St=St.concat(ot)}let Yt;if(m===0)Yt=Xn.triangulateShape(U,I);else{let at=[],vt=[];for(let Mt=0;Mt<m;Mt++){let Ut=Mt/m,Ct=u*Math.cos(Ut*Math.PI/2),G=p*Math.sin(Ut*Math.PI/2)+x;for(let et=0,zt=U.length;et<zt;et++){let Qt=$(U[et],Y[et],G);Et(Qt.x,Qt.y,-Ct),Ut===0&&at.push(Qt)}for(let et=0,zt=z;et<zt;et++){let Qt=I[et];ot=j[et];let bt=[];for(let L=0,Tt=Qt.length;L<Tt;L++){let D=$(Qt[L],ot[L],G);Et(D.x,D.y,-Ct),Ut===0&&bt.push(D)}Ut===0&&vt.push(bt)}}Yt=Xn.triangulateShape(at,vt)}let q=Yt.length,X=p+x;for(let at=0;at<V;at++){let vt=d?$(A[at],St[at],X):A[at];E?(M.copy(b.normals[0]).multiplyScalar(vt.x),v.copy(b.binormals[0]).multiplyScalar(vt.y),T.copy(w[0]).add(M).add(v),Et(T.x,T.y,T.z)):Et(vt.x,vt.y,0)}for(let at=1;at<=h;at++)for(let vt=0;vt<V;vt++){let Mt=d?$(A[vt],St[vt],X):A[vt];E?(M.copy(b.normals[at]).multiplyScalar(Mt.x),v.copy(b.binormals[at]).multiplyScalar(Mt.y),T.copy(w[at]).add(M).add(v),Et(T.x,T.y,T.z)):Et(Mt.x,Mt.y,f/h*at)}for(let at=m-1;at>=0;at--){let vt=at/m,Mt=u*Math.cos(vt*Math.PI/2),Ut=p*Math.sin(vt*Math.PI/2)+x;for(let Ct=0,G=U.length;Ct<G;Ct++){let et=$(U[Ct],Y[Ct],Ut);Et(et.x,et.y,f+Mt)}for(let Ct=0,G=I.length;Ct<G;Ct++){let et=I[Ct];ot=j[Ct];for(let zt=0,Qt=et.length;zt<Qt;zt++){let bt=$(et[zt],ot[zt],Ut);E?Et(bt.x,bt.y+w[h-1].y,w[h-1].x+Mt):Et(bt.x,bt.y,f+Mt)}}}rt(),gt();function rt(){let at=i.length/3;if(d){let vt=0,Mt=V*vt;for(let Ut=0;Ut<q;Ut++){let Ct=Yt[Ut];Wt(Ct[2]+Mt,Ct[1]+Mt,Ct[0]+Mt)}vt=h+m*2,Mt=V*vt;for(let Ut=0;Ut<q;Ut++){let Ct=Yt[Ut];Wt(Ct[0]+Mt,Ct[1]+Mt,Ct[2]+Mt)}}else{for(let vt=0;vt<q;vt++){let Mt=Yt[vt];Wt(Mt[2],Mt[1],Mt[0])}for(let vt=0;vt<q;vt++){let Mt=Yt[vt];Wt(Mt[0]+V*h,Mt[1]+V*h,Mt[2]+V*h)}}s.addGroup(at,i.length/3-at,0)}function gt(){let at=i.length/3,vt=0;Q(U,vt),vt+=U.length;for(let Mt=0,Ut=I.length;Mt<Ut;Mt++){let Ct=I[Mt];Q(Ct,vt),vt+=Ct.length}s.addGroup(at,i.length/3-at,1)}function Q(at,vt){let Mt=at.length;for(;--Mt>=0;){let Ut=Mt,Ct=Mt-1;Ct<0&&(Ct=at.length-1);for(let G=0,et=h+m*2;G<et;G++){let zt=V*G,Qt=V*(G+1),bt=vt+Ut+zt,L=vt+Ct+zt,Tt=vt+Ct+Qt,D=vt+Ut+Qt;Bt(bt,L,Tt,D)}}}function Et(at,vt,Mt){l.push(at),l.push(vt),l.push(Mt)}function Wt(at,vt,Mt){ne(at),ne(vt),ne(Mt);let Ut=i.length/3,Ct=y.generateTopUV(s,i,Ut-3,Ut-2,Ut-1);Dt(Ct[0]),Dt(Ct[1]),Dt(Ct[2])}function Bt(at,vt,Mt,Ut){ne(at),ne(vt),ne(Ut),ne(vt),ne(Mt),ne(Ut);let Ct=i.length/3,G=y.generateSideWallUV(s,i,Ct-6,Ct-3,Ct-2,Ct-1);Dt(G[0]),Dt(G[1]),Dt(G[3]),Dt(G[1]),Dt(G[2]),Dt(G[3])}function ne(at){i.push(l[at*3+0]),i.push(l[at*3+1]),i.push(l[at*3+2])}function Dt(at){o.push(at.x),o.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,s=this.parameters.options;return o2(e,s,t)}static fromJSON(t,e){let s=[];for(let o=0,r=t.shapes.length;o<r;o++){let a=e[t.shapes[o]];s.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ul[i.type]().fromJSON(i)),new n(s,t.options)}},i2={generateTopUV:function(n,t,e,s,i){let o=t[e*3],r=t[e*3+1],a=t[s*3],l=t[s*3+1],c=t[i*3],h=t[i*3+1];return[new xt(o,r),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,s,i,o){let r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[s*3],h=t[s*3+1],f=t[s*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],x=t[o*3],m=t[o*3+1],g=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new xt(r,1-l),new xt(c,1-f),new xt(d,1-p),new xt(x,1-g)]:[new xt(a,1-l),new xt(h,1-f),new xt(u,1-p),new xt(m,1-g)]}};Us=class n extends te{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,s=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:i},e=Math.floor(e),i=ze(i,0,Math.PI*2);let o=[],r=[],a=[],l=[],c=[],h=1/e,f=new R,d=new xt,u=new R,p=new R,x=new R,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let y=0;y<=e;y++){let w=s+y*h*i,E=Math.sin(w),b=Math.cos(w);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*E,f.y=t[v].y,f.z=t[v].x*b,r.push(f.x,f.y,f.z),d.x=y/e,d.y=v/(t.length-1),a.push(d.x,d.y);let M=l[3*v+0]*E,T=l[3*v+1],H=l[3*v+0]*b;c.push(M,T,H)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let E=w+y*t.length,b=E,v=E+t.length,M=E+t.length+1,T=E+1;o.push(b,v,T),o.push(M,T,v)}this.setIndex(o),this.setAttribute("position",new Ht(r,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Pe=class n extends te{constructor(t=1,e=1,s=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:i};let o=t/2,r=e/2,a=Math.floor(s),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-r;for(let w=0;w<c;w++){let E=w*f-o;p.push(E,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,E=y+c*(g+1),b=y+1+c*(g+1),v=y+1+c*g;u.push(w,E,v),u.push(E,b,v)}this.setIndex(u),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Qi=class n extends te{constructor(t=.5,e=1,s=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:s,phiSegments:i,thetaStart:o,thetaLength:r},s=Math.max(3,s),i=Math.max(1,i);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/i,u=new R,p=new xt;for(let x=0;x<=i;x++){for(let m=0;m<=s;m++){let g=o+m/s*r;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let x=0;x<i;x++){let m=x*(s+1);for(let g=0;g<s;g++){let y=g+m,w=y,E=y+s+1,b=y+s+2,v=y+1;a.push(w,E,v),a.push(E,b,v)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vs=class n extends te{constructor(t=new En([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let s=[],i=[],o=[],r=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(s),this.setAttribute("position",new Ht(i,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(r,2));function c(h){let f=i.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;Xn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Xn.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=Xn.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];u=u.concat(y)}for(let m=0,g=u.length;m<g;m++){let y=u[m];i.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],w=y[0]+f,E=y[1]+f,b=y[2]+f;s.push(w,E,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return r2(e,t)}static fromJSON(t,e){let s=[];for(let i=0,o=t.shapes.length;i<o;i++){let r=e[t.shapes[i]];s.push(r)}return new n(s,t.curveSegments)}};xe=class n extends te{constructor(t=1,e=32,s=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));let l=Math.min(r+a,Math.PI),c=0,h=[],f=new R,d=new R,u=[],p=[],x=[],m=[];for(let g=0;g<=s;g++){let y=[],w=g/s,E=r+w*a,b=t*Math.cos(E),v=Math.sqrt(t*t-b*b),M=0;g===0&&r===0?M=.5/e:g===s&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let H=T/e,A=i+H*o;f.x=-v*Math.cos(A),f.y=b,f.z=v*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(H+M,1-w),y.push(c++)}h.push(y)}for(let g=0;g<s;g++)for(let y=0;y<e;y++){let w=h[g][y+1],E=h[g][y],b=h[g+1][y],v=h[g+1][y+1];(g!==0||r>0)&&u.push(w,E,v),(g!==s-1||l<Math.PI)&&u.push(E,b,v)}this.setIndex(u),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xe=class n extends te{constructor(t=1,e=.4,s=12,i=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:i,arc:o,thetaStart:r,thetaLength:a},s=Math.floor(s),i=Math.floor(i);let l=[],c=[],h=[],f=[],d=new R,u=new R,p=new R;for(let x=0;x<=s;x++){let m=r+x/s*a;for(let g=0;g<=i;g++){let y=g/i*o;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(g/i),f.push(x/s)}}for(let x=1;x<=s;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,y=(i+1)*(x-1)+m-1,w=(i+1)*(x-1)+m,E=(i+1)*x+m;l.push(g,y,E),l.push(y,w,E)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},os=class n extends te{constructor(t=new Kr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,s=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:s,radialSegments:i,closed:o};let r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new R,l=new R,c=new xt,h=new R,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(u,2));function x(){for(let w=0;w<e;w++)m(w);m(o===!1?e:0),y(),g()}function m(w){h=t.getPointAt(w/e,h);let E=r.normals[w],b=r.binormals[w];for(let v=0;v<=i;v++){let M=v/i*Math.PI*2,T=Math.sin(M),H=-Math.cos(M);l.x=H*E.x+T*b.x,l.y=H*E.y+T*b.y,l.z=H*E.z+T*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+s*l.x,a.y=h.y+s*l.y,a.z=h.z+s*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=e;w++)for(let E=1;E<=i;E++){let b=(i+1)*(w-1)+(E-1),v=(i+1)*w+(E-1),M=(i+1)*w+E,T=(i+1)*(w-1)+E;p.push(b,v,T),p.push(v,M,T)}}function y(){for(let w=0;w<=e;w++)for(let E=0;E<=i;E++)c.x=w/e,c.y=E/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ul[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Vd={clone:oo,merge:On},l2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l2,this.fragmentShader=c2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=a2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let s={};for(let i in this.extensions)this.extensions[i]===!0&&(s[i]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let s in t.uniforms){let i=t.uniforms[s];switch(this.uniforms[s]={},i.type){case"t":this.uniforms[s].value=e[i.value]||null;break;case"c":this.uniforms[s].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[s].value=new xt().fromArray(i.value);break;case"v3":this.uniforms[s].value=new R().fromArray(i.value);break;case"v4":this.uniforms[s].value=new Ke().fromArray(i.value);break;case"m3":this.uniforms[s].value=new ve().fromArray(i.value);break;case"m4":this.uniforms[s].value=new pe().fromArray(i.value);break;default:this.uniforms[s].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gl=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends hs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ws,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vl=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ri=class{constructor(t,e,s,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(s),this.sampleValues=e,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,s=this._cachedIndex,i=e[s],o=e[s-1];n:{t:{let r;e:{s:if(!(t<i)){for(let a=s+2;;){if(i===void 0){if(t<o)break s;return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===a)break;if(o=i,i=e[++s],t<i)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(s=2,o=a);for(let l=s-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===l)break;if(i=o,o=e[--s-1],t>=o)break t}r=s,s=0;break e}break n}for(;s<r;){let a=s+r>>>1;t<e[a]?r=a:s=a+1}if(i=e[s],o=e[s-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,o,i)}return this.interpolate_(s,o,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,s=this.sampleValues,i=this.valueSize,o=t*i;for(let r=0;r!==i;++r)e[r]=s[o+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xl=class extends Ri{constructor(t,e,s,i){super(t,e,s,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,e,s){let i=this.parameterPositions,o=t-2,r=t+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Mh:o=t,a=2*e-s;break;case Eh:o=i.length-2,a=e+i[o]-i[o+1];break;default:o=t,a=s}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:r=t,l=2*s-e;break;case Eh:r=1,l=s+i[1]-i[0];break;default:r=t-1,l=e}let c=(s-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-s),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,s,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(s-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-u)*m+(1.5+u)*x+.5*p,E=u*m-u*x;for(let b=0;b!==a;++b)o[b]=g*r[h+b]+y*r[c+b]+w*r[l+b]+E*r[f+b];return o}},Yl=class extends Ri{constructor(t,e,s,i){super(t,e,s,i)}interpolate_(t,e,s,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(s-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)o[d]=r[c+d]*f+r[l+d]*h;return o}},ql=class extends Ri{constructor(t,e,s,i){super(t,e,s,i)}interpolate_(t){return this.copySampleValue_(t-1)}},$l=class extends Ri{interpolate_(t,e,s,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(s-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)o[m]=r[c+m]*x+r[l+m]*p;return o}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let x=r[c+p],m=r[l+p],g=u*d+p*2,y=f[g],w=f[g+1],E=t*d+p*2,b=h[E],v=h[E+1],M=f2(s,e,y,b,i);o[p]=Wd(M,x,w,v,m)}return o}};rs=class{constructor(t,e,s,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Io(e,this.TimeBufferType),this.values=Io(s,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,s;if(e.toJSON!==this.toJSON)s=e.toJSON(t);else{s={name:t.name,times:Io(t.times,Array),values:Io(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(s.interpolation=i),Ml(t.settings)&&(s.settings={inTangents:Io(t.settings.inTangents,Array),outTangents:Io(t.settings.outTangents,Array)})}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return de("KeyframeTrack:",s),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let s=0,i=e.length;s!==i;++s)e[s]+=t;Ml(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let s=0,i=e.length;s!==i;++s)e[s]*=t;Ml(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}trim(t,e){let s=this.times,i=s.length,o=0,r=i-1;for(;o!==i&&s[o]<t;)++o;for(;r!==-1&&s[r]>e;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=s.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(we("KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,i=this.values,o=s.length;o===0&&(we("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=s[a];if(typeof l=="number"&&isNaN(l)){we("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){we("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(i!==void 0&&tm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){we("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),s=this.getValueSize(),i=this.getInterpolation()===wl,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*s,d=f-s,u=f+s;for(let p=0;p!==s;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let f=a*s,d=r*s;for(let u=0;u!==s;++u)e[d+u]=e[f+u]}++r}}if(o>0){t[r]=t[o];for(let a=o*s,l=r*s,c=0;c!==s;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*s)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),s=this.constructor,i=new s(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ml(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};rs.prototype.ValueTypeName="";rs.prototype.TimeBufferType=Float32Array;rs.prototype.ValueBufferType=Float32Array;rs.prototype.DefaultInterpolation=Hl;Ai=class extends rs{constructor(t,e,s){super(t,e,s)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Hr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;jl=class extends rs{constructor(t,e,s,i){super(t,e,s,i)}};jl.prototype.ValueTypeName="color";Kl=class extends rs{constructor(t,e,s,i){super(t,e,s,i)}};Kl.prototype.ValueTypeName="number";Zl=class extends Ri{constructor(t,e,s,i){super(t,e,s,i)}interpolate_(t,e,s,i){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(s-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(o,0,r,c-a,r,c,l);return o}},sa=class extends rs{constructor(t,e,s,i){super(t,e,s,i)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;Ci=class extends rs{constructor(t,e,s){super(t,e,s)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Hr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;Jl=class extends rs{constructor(t,e,s,i){super(t,e,s,i)}};Jl.prototype.ValueTypeName="vector";Ql=class{constructor(t,e,s){let i=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this._abortController=null,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new Ql,tc=class{constructor(t){this.manager=t!==void 0?t:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let s=this;return new Promise(function(i,o){s.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";$o=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},to=class extends $o{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mh=new pe,Ju=new R,Qu=new R,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,s,i){mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(mh,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,r=i?i.z/o.x:1,a=i?i.w/o.y:1,l=i?i.x/o.x:0,c=i?i.y/o.y:0;t.coordinateSystem===Do||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},El=new R,yl=new sn,Fs=new R,oa=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=cs,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(El,yl,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,yl,Fs.set(1,1,1)).invert()}updateWorldMatrix(t,e,s=!1){super.updateWorldMatrix(t,e,s),this.matrixWorld.decompose(El,yl,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,yl,Fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new R,td=new xt,ed=new xt,Dn=class extends oa{constructor(t=50,e=1,s=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,td,ed),e.subVectors(ed,td)}setViewOffset(t,e,s,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,s=2*e,i=this.aspect*s,o=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*s/c,i*=r.width/l,s*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Th=class extends ia{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},hn=class extends $o{constructor(t,e,s=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=i,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ra=class extends oa{constructor(t=-1,e=1,s=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,i=(this.top+this.bottom)/2,o=s-t,r=s+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends ia{constructor(){super(new ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},aa=class extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Po=-90,Lo=1,jo=class extends Mn{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dn(Po,Lo,t,e);i.layers=this.layers,this.add(i);let o=new Dn(Po,Lo,t,e);o.layers=this.layers,this.add(o);let r=new Dn(Po,Lo,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Po,Lo,t,e);a.layers=this.layers,this.add(a);let l=new Dn(Po,Lo,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Po,Lo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[s,i,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===cs)s.up.set(0,1,0),s.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Do)s.up.set(0,-1,0),s.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(s,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(s,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(s,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(s,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(s,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),s.texture.mipmapsAutoUpdate=x,t.setRenderTarget(s,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,s.texture.needsPMREMUpdate=!0}},ec=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},lf="\\[\\]\\.:\\/",u2=new RegExp("["+lf+"]","g"),cf="[^"+lf+"]",d2="[^"+lf.replace("\\.","")+"]",p2=/((?:WC+[\/:])*)/.source.replace("WC",cf),m2=/(WCOD+)?/.source.replace("WCOD",d2),g2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cf),x2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cf),M2=new RegExp("^"+p2+m2+g2+x2+"$"),E2=["material","materials","bones","map"],_h=class{constructor(t,e,s){let i=s||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let s=this._targetGroup.nCachedObjects_,i=this._bindings[s];i!==void 0&&i.getValue(t,e)}setValue(t,e){let s=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=s.length;i!==o;++i)s[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].unbind()}},Ze=class n{constructor(t,e,s){this.path=e,this.parsedPath=s||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,s){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,s):new n(t,e,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u2,"")}static parseTrackName(t){let e=M2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=s.nodeName&&s.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=s.nodeName.substring(i+1);E2.indexOf(o)!==-1&&(s.nodeName=s.nodeName.substring(0,i),s.objectName=o)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(e);if(s!==void 0)return s}if(t.children){let s=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=s(a.children);if(l)return l}return null},i=s(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let s=this.resolvedProperty;for(let i=0,o=s.length;i!==o;++i)t[e++]=s[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let s=this.resolvedProperty;for(let i=0,o=s.length;i!==o;++i)s[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let s=this.resolvedProperty;for(let i=0,o=s.length;i!==o;++i)s[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let s=this.resolvedProperty;for(let i=0,o=s.length;i!==o;++i)s[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,s=e.objectName,i=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(s){let c=e.objectIndex;switch(s){case"materials":if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){we("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){we("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){we("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){we("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(c!==void 0){if(t[c]===void 0){we("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;we("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=_h;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Sy=new Float32Array(1),Rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,s,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,s,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let s=0;s<4;s++)this.elements[s]=t[s+e];return this}set(t,e,s,i){let o=this.elements;return o[0]=t,o[2]=e,o[1]=s,o[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function pp(){let n=null,t=!1,e=null,s=null;function i(o,r){s=n.requestAnimationFrame(i),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(s=n.requestAnimationFrame(i),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function _2(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function s(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}function a3(n,t,e,s,i,o){let r=new Lt(0),a=i===!0?0:1,l,c,h=null,f=0,d=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let E=y.backgroundBlurriness>0;w=t.get(w,E)}return w}function p(y){let w=!1,E=u(y);E===null?m(r,a):E&&E.isColor&&(m(E,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,w){let E=u(w);E&&E.isCubeTexture?(c===void 0&&(c=new P(new lt(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:oo(Xs.backgroundCube.uniforms),vertexShader:Xs.backgroundCube.vertexShader,fragmentShader:Xs.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,v,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r3.makeRotationFromEuler(w.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=Be.getTransfer(E.colorSpace)!==Ve,(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new P(new Pe(2,2),new $n({name:"BackgroundMaterial",uniforms:oo(Xs.background.uniforms),vertexShader:Xs.background.vertexShader,fragmentShader:Xs.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Be.getTransfer(E.colorSpace)!==Ve,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(Wc,af(n)),e.buffers.color.setClear(Wc.r,Wc.g,Wc.b,w,o)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,w=1){r.set(y),a=w,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(r,a)},render:p,addToRenderList:x,dispose:g}}function l3(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),s={},i=d(null),o=i,r=!1;function a(I,N,O,z,U){let $=!1,V=f(I,z,O,N);o!==V&&(o=V,c(o.object)),$=u(I,z,O,U),$&&p(I,z,O,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,E(I,N,O,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,N,O,z){let U=z.wireframe===!0,$=s[N.id];$===void 0&&($={},s[N.id]=$);let V=I.isInstancedMesh===!0?I.id:0,ht=$[V];ht===void 0&&(ht={},$[V]=ht);let Y=ht[O.id];Y===void 0&&(Y={},ht[O.id]=Y);let j=Y[U];return j===void 0&&(j=d(l()),Y[U]=j),j}function d(I){let N=[],O=[],z=[];for(let U=0;U<e;U++)N[U]=0,O[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:z,object:I,attributes:{},index:null}}function u(I,N,O,z){let U=o.attributes,$=N.attributes,V=0,ht=O.getAttributes();for(let Y in ht)if(ht[Y].location>=0){let ot=U[Y],St=$[Y];if(St===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),ot===void 0||ot.attribute!==St||St&&ot.data!==St.data)return!0;V++}return o.attributesNum!==V||o.index!==z}function p(I,N,O,z){let U={},$=N.attributes,V=0,ht=O.getAttributes();for(let Y in ht)if(ht[Y].location>=0){let ot=$[Y];ot===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));let St={};St.attribute=ot,ot&&ot.data&&(St.data=ot.data),U[Y]=St,V++}o.attributes=U,o.attributesNum=V,o.index=z}function x(){let I=o.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let O=o.newAttributes,z=o.enabledAttributes,U=o.attributeDivisors;O[I]=1,z[I]===0&&(n.enableVertexAttribArray(I),z[I]=1),U[I]!==N&&(n.vertexAttribDivisor(I,N),U[I]=N)}function y(){let I=o.newAttributes,N=o.enabledAttributes;for(let O=0,z=N.length;O<z;O++)N[O]!==I[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function w(I,N,O,z,U,$,V){V===!0?n.vertexAttribIPointer(I,N,O,U,$):n.vertexAttribPointer(I,N,O,z,U,$)}function E(I,N,O,z){x();let U=z.attributes,$=O.getAttributes(),V=N.defaultAttributeValues;for(let ht in $){let Y=$[ht];if(Y.location>=0){let j=U[ht];if(j===void 0&&(ht==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),ht==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),j!==void 0){let ot=j.normalized,St=j.itemSize,Yt=t.get(j);if(Yt===void 0)continue;let q=Yt.buffer,X=Yt.type,rt=Yt.bytesPerElement,gt=X===n.INT||X===n.UNSIGNED_INT||j.gpuType===oc;if(j.isInterleavedBufferAttribute){let Q=j.data,Et=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Wt=j.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Bt=0;Bt<Y.locationSize;Bt++)g(Y.location+Bt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)m(Y.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Bt=0;Bt<Y.locationSize;Bt++)w(Y.location+Bt,St/Y.locationSize,X,ot,Et*rt,(Wt+St/Y.locationSize*Bt)*rt,gt)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<Y.locationSize;Q++)g(Y.location+Q,j.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<Y.locationSize;Q++)m(Y.location+Q);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Q=0;Q<Y.locationSize;Q++)w(Y.location+Q,St/Y.locationSize,X,ot,St*rt,St/Y.locationSize*Q*rt,gt)}}else if(V!==void 0){let ot=V[ht];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(Y.location,ot);break;case 3:n.vertexAttrib3fv(Y.location,ot);break;case 4:n.vertexAttrib4fv(Y.location,ot);break;default:n.vertexAttrib1fv(Y.location,ot)}}}}y()}function b(){H();for(let I in s){let N=s[I];for(let O in N){let z=N[O];for(let U in z){let $=z[U];for(let V in $)h($[V].object),delete $[V];delete z[U]}}delete s[I]}}function v(I){if(s[I.id]===void 0)return;let N=s[I.id];for(let O in N){let z=N[O];for(let U in z){let $=z[U];for(let V in $)h($[V].object),delete $[V];delete z[U]}}delete s[I.id]}function M(I){for(let N in s){let O=s[N];for(let z in O){let U=O[z];if(U[I.id]===void 0)continue;let $=U[I.id];for(let V in $)h($[V].object),delete $[V];delete U[I.id]}}}function T(I){for(let N in s){let O=s[N],z=I.isInstancedMesh===!0?I.id:0,U=O[z];if(U!==void 0){for(let $ in U){let V=U[$];for(let ht in V)h(V[ht].object),delete V[ht];delete U[$]}delete O[z],Object.keys(O).length===0&&delete s[N]}}}function H(){A(),r=!0,o!==i&&(o=i,c(o.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:H,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function c3(n,t,e){let s;function i(l){s=l}function o(l,c){n.drawArrays(s,l,c),e.update(c,s,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(s,l,c,h),e.update(c,s,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,s,1)}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function h3(n,t,e,s){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(M){return!(M!==Rs&&s.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let T=M===_s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Jn&&M!==Ss&&!T&&s.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:E,maxSamples:b,samples:v}}function f3(n){let t=this,e=null,s=0,i=!1,o=!1,r=new ys,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||s!==0||i;return i=d,s=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!i||p===null||p.length===0||o&&!m)o?h(null):c();else{let y=o?0:s,w=y*4,E=g.clippingState||null;l.value=E,E=h(p,d,w,u);for(let b=0;b!==w;++b)E[b]=e[b];g.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,E=u;w!==x;++w,E+=4)r.copy(f[w]).applyMatrix4(y,a),r.normal.toArray(m,E),m[E+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function qd(n,t,e){return new Ea(n,{minFilter:ai,generateMipmaps:t,type:_s,colorSpace:zr,depthBuffer:e})}function ya(n,t,e){return new $n({name:n,uniforms:t,vertexShader:He.cube_vert,fragmentShader:e,side:fn,blending:eo,depthTest:!1,depthWrite:!1})}function x3(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M3(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E3(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $d(){return ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jd(){return ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function y3(n){let t=new WeakMap,e=new WeakMap,s=null;function i(d,u=!1){return d==null?null:u?r(d):o(d)}function o(d){if(d&&d.isTexture){let u=d.mapping;if(u===nc||u===sc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ea(p.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===nc||u===sc,x=u===so||u===Jo;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return s===null&&(s=new Yc(n)),m=p?s.fromEquirectangular(d,m):s.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(s===null&&(s=new Yc(n)),m=p?s.fromEquirectangular(d):s.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===nc?d.mapping=so:u===sc&&(d.mapping=Jo),d}function l(d){let u=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:i,dispose:f}}function w3(n){let t={};function e(s){if(t[s]!==void 0)return t[s];let i=n.getExtension(s);return t[s]=i,i}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){let i=e(s);return i===null&&Sr("WebGLRenderer: "+s+" extension not supported."),i}}}function b3(n,t,e,s){let i={},o=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],r.unregister(p);let x=o.get(p);x&&(t.remove(x),o.delete(p)),s.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?Fr:Dr,E=new w(Math.ceil(y/3)*6,1),b=E.array;if(x!==null){let M=x.array;g=x.version;for(let T=0,H=0;T<y;T+=3){let A=M[T+0],I=M[T+1],N=M[T+2];b[H++]=A,b[H++]=I,b[H++]=I,b[H++]=N,b[H++]=N,b[H++]=A}}else{g=m.version;for(let M=0,T=0;M<y;M+=3){let H=M+0,A=M+1,I=M+2;b[T++]=H,b[T++]=A,b[T++]=A,b[T++]=I,b[T++]=I,b[T++]=H}}E.version=g;let v=o.get(p);v&&t.remove(v),o.set(p,E)}function d(p){let x=o.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return o.get(p)}function u(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function v3(n,t,e){let s;function i(f){s=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(s,d,o,f*r),e.update(d,s,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(s,d,o,f*r,u),e.update(d,s,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,d,0,o,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,s,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function T3(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:we("WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:s}}function S3(n,t,e){let s=new WeakMap,i=new Ke;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=s.get(a);if(d===void 0||d.count!==f){let H=function(){M.dispose(),s.delete(a),a.removeEventListener("dispose",H)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let E=a.attributes.position.count*w,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let v=new Float32Array(E*b*4*f),M=new kr(v,E,b,f);M.type=Ss,M.needsUpdate=!0;let T=w*4;for(let A=0;A<f;A++){let I=m[A],N=g[A],O=y[A],z=E*b*4*A;for(let U=0;U<I.count;U++){let $=U*T;u===!0&&(i.fromBufferAttribute(I,U),v[z+$+0]=i.x,v[z+$+1]=i.y,v[z+$+2]=i.z,v[z+$+3]=0),p===!0&&(i.fromBufferAttribute(N,U),v[z+$+4]=i.x,v[z+$+5]=i.y,v[z+$+6]=i.z,v[z+$+7]=0),x===!0&&(i.fromBufferAttribute(O,U),v[z+$+8]=i.x,v[z+$+9]=i.y,v[z+$+10]=i.z,v[z+$+11]=O.itemSize===4?i.w:1)}}d={count:f,texture:M,size:new xt(E,b)},s.set(a,d),a.addEventListener("dispose",H)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:o}}function _3(n,t,e,s,i){let o=new WeakMap;function r(c){let h=i.render.frame,f=c.geometry,d=t.get(c,f);if(o.get(d)!==h&&(t.update(d),o.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;o.get(u)!==h&&(u.update(),o.set(u,h))}return d}function a(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),s.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}function A3(n,t,e,s,i,o){let r=new ss(t,e,{type:n,depthBuffer:i,stencilBuffer:o,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new te;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let f=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new P(h,f),u=new ra(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,w=[],E=!1;this.setSize=function(b,v){r.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let M=0;M<w.length;M++){let T=w[M];T.setSize&&T.setSize(b,v)}},this.setEffects=function(b){w=b,E=w.length>0&&w[0].isRenderPass===!0;let v=r.width,M=r.height;w.length>0&&a===null&&(a=new ss(v,M,{type:_s,depthBuffer:!1,stencilBuffer:!1}),l=new ss(v,M,{type:_s,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&w.some(H=>H.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new ri(v,M),o===!0&&(c.format=li,c.type=io)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let H=0;H<w.length;H++){let A=w[H];A.setSize&&A.setSize(v,M),T&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===Vs&&w.length===0)return!1;if(y=v,v!==null){let M=v.width,T=v.height;(r.width!==M||r.height!==T)&&this.setSize(M,T)}return E===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=Vs,!0},this.hasRenderPass=function(){return E},this.end=function(b,v){b.toneMapping=g,m=!0;let M=r,T=a;for(let H=0;H<w.length;H++){let A=w[H];A.enabled!==!1&&(A.render(b,T,M,v),A.needsSwap!==!1&&(M=T,T=T===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,f.defines={},Be.getTransfer(p)===Ve&&(f.defines.SRGB_TRANSFER="");let H=R3[x];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(y),b.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function er(n,t,e){let s=n[0];if(s<=0||s>0)return n;let i=t*e,o=Kd[i];if(o===void 0&&(o=new Float32Array(i),Kd[i]=o),t!==0){s.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function wn(n,t){if(n.length!==t.length)return!1;for(let e=0,s=n.length;e<s;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,s=t.length;e<s;e++)n[e]=t[e]}function $c(n,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let s=0;s!==t;++s)e[s]=n.allocateTextureUnit();return e}function C3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function H3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function z3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function I3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function P3(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(wn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(wn(e,s))return;tp.set(s),n.uniformMatrix2fv(this.addr,!1,tp),bn(e,s)}}function L3(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(wn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(wn(e,s))return;Qd.set(s),n.uniformMatrix3fv(this.addr,!1,Qd),bn(e,s)}}function k3(n,t){let e=this.cache,s=t.elements;if(s===void 0){if(wn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(wn(e,s))return;Jd.set(s),n.uniformMatrix4fv(this.addr,!1,Jd),bn(e,s)}}function N3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function B3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function D3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function F3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function O3(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function U3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function G3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function V3(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function jc(n){return n.version===0&&(n.compareFunction=Jh,n.needsUpdate=!0),n}function W3(n,t,e){let s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let o;this.type===n.SAMPLER_2D_SHADOW?o=jc(Ep):o=Mp,e.setTexture2D(t||o,i)}function X3(n,t,e){let s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),e.setTexture3D(t||bp,i)}function Y3(n,t,e){let s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=jc(yp):o=vp,e.setTextureCube(t||o,i)}function q3(n,t,e){let s=this.cache,i=e.allocateTextureUnit();s[0]!==i&&(n.uniform1i(this.addr,i),s[0]=i),e.setTexture2DArray(t||wp,i)}function $3(n){switch(n){case 5126:return C3;case 35664:return H3;case 35665:return z3;case 35666:return I3;case 35674:return P3;case 35675:return L3;case 35676:return k3;case 5124:case 35670:return N3;case 35667:case 35671:return B3;case 35668:case 35672:return D3;case 35669:case 35673:return F3;case 5125:return O3;case 36294:return U3;case 36295:return G3;case 36296:return V3;case 35678:case 36198:case 36298:case 36306:case 35682:return W3;case 35679:case 36299:case 36307:return X3;case 35680:case 36300:case 36308:case 36293:return Y3;case 36289:case 36303:case 36311:case 36292:return q3}}function j3(n,t){n.uniform1fv(this.addr,t)}function K3(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function Z3(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function J3(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function Q3(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tM(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function eM(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nM(n,t){n.uniform1iv(this.addr,t)}function sM(n,t){n.uniform2iv(this.addr,t)}function iM(n,t){n.uniform3iv(this.addr,t)}function oM(n,t){n.uniform4iv(this.addr,t)}function rM(n,t){n.uniform1uiv(this.addr,t)}function aM(n,t){n.uniform2uiv(this.addr,t)}function lM(n,t){n.uniform3uiv(this.addr,t)}function cM(n,t){n.uniform4uiv(this.addr,t)}function hM(n,t,e){let s=this.cache,i=t.length,o=$c(e,i);wn(s,o)||(n.uniform1iv(this.addr,o),bn(s,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=jc(Ep):r=Mp;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||r,o[a])}function fM(n,t,e){let s=this.cache,i=t.length,o=$c(e,i);wn(s,o)||(n.uniform1iv(this.addr,o),bn(s,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||bp,o[r])}function uM(n,t,e){let s=this.cache,i=t.length,o=$c(e,i);wn(s,o)||(n.uniform1iv(this.addr,o),bn(s,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jc(yp):r=vp;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||r,o[a])}function dM(n,t,e){let s=this.cache,i=t.length,o=$c(e,i);wn(s,o)||(n.uniform1iv(this.addr,o),bn(s,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||wp,o[r])}function pM(n){switch(n){case 5126:return j3;case 35664:return K3;case 35665:return Z3;case 35666:return J3;case 35674:return Q3;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return sM;case 35668:case 35672:return iM;case 35669:case 35673:return oM;case 5125:return rM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return dM}}function ep(n,t){n.seq.push(t),n.map[t.id]=t}function mM(n,t,e){let s=n.name,i=s.length;for(uf.lastIndex=0;;){let o=uf.exec(s),r=uf.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){ep(e,c===void 0?new pf(a,n,t):new mf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new gf(a),ep(e,f)),e=f}}}function np(n,t,e){let s=n.createShader(t);return n.shaderSource(s,e),n.compileShader(s),s}function MM(n,t){let e=n.split(`
`),s=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){let a=r+1;s.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return s.join(`
`)}function EM(n){Be._getMatrix(sp,Be.workingColorSpace,n);let t=`mat3( ${sp.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(n)){case Ir:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ip(n,t,e){let s=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(s&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+MM(n.getShaderSource(t),a)}else return o}function yM(n,t){let e=EM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function bM(n,t){let e=wM[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function vM(){Be.getLuminanceCoefficients(Xc);let n=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function SM(n){let t=[];for(let e in n){let s=n[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function _M(n,t){let e={},s=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let i=0;i<s;i++){let o=n.getActiveAttrib(t,i),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ma(n){return n!==""}function op(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function xf(n){return n.replace(RM,AM)}function AM(n,t){let e=He[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xf(e)}function ap(n){return n.replace(CM,HM)}function HM(n,t,e,s){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=s.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function lp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function IM(n){return zM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function LM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function NM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kM[n.combine]||"ENVMAP_BLENDING_NONE"}function BM(n,t,e,s){let i=n.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=IM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=LM(e),f=NM(e),d=TM(e),u=SM(o),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ma).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(x=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vs?"#define TONE_MAPPING":"",e.toneMapping!==Vs?He.tonemapping_pars_fragment:"",e.toneMapping!==Vs?bM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,yM("linearToOutputTexel",e.outputColorSpace),vM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),r=xf(r),r=op(r,e),r=rp(r,e),a=xf(a),a=op(a,e),a=rp(a,e),r=ap(r),a=ap(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+r,w=g+m+a,E=np(i,i.VERTEX_SHADER,y),b=np(i,i.FRAGMENT_SHADER,w);i.attachShader(p,E),i.attachShader(p,b),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function v(A){if(n.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(E)||"",O=i.getShaderInfoLog(b)||"",z=I.trim(),U=N.trim(),$=O.trim(),V=!0,ht=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,p,E,b);else{let Y=ip(i,E,"vertex"),j=ip(i,b,"fragment");we("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+Y+`
`+j)}else z!==""?de("WebGLProgram: Program Info Log:",z):(U===""||$==="")&&(ht=!1);ht&&(A.diagnostics={runnable:V,programLog:z,vertexShader:{log:U,prefix:x},fragmentShader:{log:$,prefix:m}})}i.deleteShader(E),i.deleteShader(b),M=new tr(i,p),T=_M(i,p)}let M;this.getUniforms=function(){return M===void 0&&v(this),M};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(p,gM)),H},this.destroy=function(){s.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=b,this}function FM(n){return n===zi||n===ma||n===ga}function OM(n,t,e,s,i,o){let r=new Nr,a=new Mf,l=new Set,c=[],h=new Map,f=s.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,T,H,A,I,N){let O=A.fog,z=I.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,V=t.get(M.envMap||U,$),ht=d[M.type],Y=s.precision;M.precision!==null&&(Y=s.getMaxPrecision(M.precision),Y!==M.precision&&de("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ot=j!==void 0?j.length:0,St=0;z.morphAttributes.position!==void 0&&(St=1),z.morphAttributes.normal!==void 0&&(St=2),z.morphAttributes.color!==void 0&&(St=3);let Yt,q,X,rt;if(ht){let wt=Xs[ht];Yt=wt.vertexShader,q=wt.fragmentShader}else{Yt=M.vertexShader,q=M.fragmentShader;let wt=a.getVertexShaderStage(M),Ee=a.getFragmentShaderStage(M);a.update(M,wt,Ee),X=wt.id,rt=Ee.id}let gt=n.getRenderTarget(),Q=n.state.buffers.depth.getReversed(),Et=I.isInstancedMesh===!0,Wt=I.isBatchedMesh===!0,Bt=!!M.map,ne=!!M.matcap,Dt=!!V,at=Dt&&V.isPMREMTexture===!0,vt=!!M.aoMap,Mt=!!M.lightMap,Ut=!!M.bumpMap&&M.wireframe===!1,Ct=!!M.normalMap,G=!!M.displacementMap,et=!!M.emissiveMap,zt=!!M.metalnessMap,Qt=!!M.roughnessMap,bt=M.anisotropy>0,L=M.clearcoat>0,Tt=M.diffuseRoughness>0,D=M.dispersion>0,Zt=M.retroreflectivity>0,mt=M.iridescence>0,me=M.sheen>0,qt=M.transmission>0,Jt=bt&&!!M.anisotropyMap,C=L&&!!M.clearcoatMap,S=L&&!!M.clearcoatNormalMap,W=L&&!!M.clearcoatRoughnessMap,yt=Tt&&!!M.diffuseRoughnessMap,dt=mt&&!!M.iridescenceMap,It=mt&&!!M.iridescenceThicknessMap,Nt=me&&!!M.sheenColorMap,ct=me&&!!M.sheenRoughnessMap,ft=!!M.specularMap,Pt=!!M.specularColorMap,k=!!M.specularIntensityMap,ut=qt&&!!M.transmissionMap,st=qt&&!!M.thicknessMap,kt=!!M.gradientMap,_t=!!M.alphaMap,B=M.alphaTest>0,Z=!!M.alphaHash,nt=!!M.extensions,it=Vs;M.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(it=n.toneMapping);let pt=at?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,At={shaderID:ht,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:q,defines:M.defines,customVertexShaderID:X,customFragmentShaderID:rt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:Wt,batchingColor:Wt&&I._colorsTexture!==null,instancing:Et,instancingColor:Et&&I.instanceColor!==null,instancingMorph:Et&&I.morphTexture!==null,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Bt,matcap:ne,envMap:Dt,envMapMode:Dt&&V.mapping,envMapPMREM:at,envMapMaxLod:at?pt.length-1:null,envMapSize:at?pt[0].width:null,aoMap:vt,lightMap:Mt,bumpMap:Ut,normalMap:Ct,displacementMap:G,emissiveMap:et,normalMapObjectSpace:Ct&&M.normalMapType===Rd,normalMapTangentSpace:Ct&&M.normalMapType===Gc,packedNormalMap:Ct&&M.normalMapType===Gc&&FM(M.normalMap.format),metalnessMap:zt,roughnessMap:Qt,anisotropy:bt,anisotropyMap:Jt,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Tt,diffuseRoughnessMap:yt,dispersion:D,retroreflection:Zt,iridescence:mt,iridescenceMap:dt,iridescenceThicknessMap:It,sheen:me,sheenColorMap:Nt,sheenRoughnessMap:ct,specularMap:ft,specularColorMap:Pt,specularIntensityMap:k,transmission:qt,transmissionMap:ut,thicknessMap:st,gradientMap:kt,opaque:M.transparent===!1&&M.blending===Zo&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:B,alphaHash:Z,combine:M.combine,mapUv:Bt&&u(M.map.channel),aoMapUv:vt&&u(M.aoMap.channel),lightMapUv:Mt&&u(M.lightMap.channel),bumpMapUv:Ut&&u(M.bumpMap.channel),normalMapUv:Ct&&u(M.normalMap.channel),displacementMapUv:G&&u(M.displacementMap.channel),emissiveMapUv:et&&u(M.emissiveMap.channel),metalnessMapUv:zt&&u(M.metalnessMap.channel),roughnessMapUv:Qt&&u(M.roughnessMap.channel),anisotropyMapUv:Jt&&u(M.anisotropyMap.channel),clearcoatMapUv:C&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:ct&&u(M.sheenRoughnessMap.channel),specularMapUv:ft&&u(M.specularMap.channel),specularColorMapUv:Pt&&u(M.specularColorMap.channel),specularIntensityMapUv:k&&u(M.specularIntensityMap.channel),transmissionMapUv:ut&&u(M.transmissionMap.channel),thicknessMapUv:st&&u(M.thicknessMap.channel),alphaMapUv:_t&&u(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ct||bt),vertexNormals:!!z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Bt||_t),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||z.attributes.normal===void 0&&Ct===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:St,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(wt=>wt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Bt&&M.map.isVideoTexture===!0&&Be.getTransfer(M.map.colorSpace)===Ve,decodeVideoTextureEmissive:et&&M.emissiveMap.isVideoTexture===!0&&Be.getTransfer(M.emissiveMap.colorSpace)===Ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:nt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&M.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function x(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let H in M.defines)T.push(H),T.push(M.defines[H]);return M.isRawShaderMaterial===!1&&(m(T,M),g(T,M),T.push(n.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function m(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function g(M,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){let T=d[M.type],H;if(T){let A=Xs[T];H=Vd.clone(A.uniforms)}else H=M.uniforms;return H}function w(M,T){let H=h.get(T);return H!==void 0?++H.usedTimes:(H=new BM(n,T,M,i),c.push(H),h.set(T,H)),H}function E(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:v}}function UM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function s(r){n.delete(r)}function i(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:s,update:i,dispose:o}}function GM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){let n=[],t=0,e=[],s=[],i=[];function o(){t=0,e.length=0,s.length=0,i.length=0}function r(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=p,y.materialVariant=r(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,u,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,u,p,x,m,g);p.transmission>0?s.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(d,u,p,x,m,g){let y=a(d,u,p,x,m,g);p.transmission>0?s.unshift(y):p.transparent===!0?i.unshift(y):e.unshift(y)}function h(d,u){e.length>1&&e.sort(d||GM),s.length>1&&s.sort(u||cp),i.length>1&&i.sort(u||cp)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:s,transparent:i,init:o,push:l,unshift:c,finish:f,sort:h}}function VM(){let n=new WeakMap;function t(s,i){let o=n.get(s),r;return o===void 0?(r=new hp,n.set(s,[r])):i>=o.length?(r=new hp,o.push(r)):r=o[i],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function WM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Lt};break;case"SpotLight":e={position:new R,direction:new R,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function XM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function qM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $M(n){let t=new WM,e=XM(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new R);let i=new R,o=new pe,r=new pe;function a(c){let h=0,f=0,d=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,y=0,w=0,E=0,b=0,v=0,M=0,T=0,H=0,A=0;c.sort(qM);for(let N=0,O=c.length;N<O;N++){let z=c[N],U=z.color,$=z.intensity,V=z.distance,ht=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===zi?ht=z.shadow.map.texture:ht=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=U.r*$,f+=U.g*$,d+=U.b*$;else if(z.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(z.sh.coefficients[Y],$);A++}else if(z.isSunLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,ot=e.get(z);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),s.sunShadow[p]=ot,s.sunShadowMap[p]=ht;let St=j.getViewportCount();for(let Yt=0;Yt<St;Yt++)s.sunShadowMatrix[x+Yt]=j.getMatrix(Yt),s.sunShadowCascade[x+Yt]=j._cascadeData[Yt];x+=St,p++}s.sun[u]=Y,u++}else if(z.isDirectionalLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let j=z.shadow,ot=e.get(z);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,s.directionalShadow[m]=ot,s.directionalShadowMap[m]=ht,s.directionalShadowMatrix[m]=z.shadow.matrix,b++}s.directional[m]=Y,m++}else if(z.isSpotLight){let Y=t.get(z);Y.position.setFromMatrixPosition(z.matrixWorld),Y.color.copy(U).multiplyScalar($),Y.distance=V,Y.coneCos=Math.cos(z.angle),Y.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),Y.decay=z.decay,s.spot[y]=Y;let j=z.shadow;if(z.map&&(s.spotLightMap[T]=z.map,T++,j.updateMatrices(z),z.castShadow&&H++),s.spotLightMatrix[y]=j.matrix,z.castShadow){let ot=e.get(z);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,s.spotShadow[y]=ot,s.spotShadowMap[y]=ht,M++}y++}else if(z.isRectAreaLight){let Y=t.get(z);Y.color.copy(U).multiplyScalar($),Y.halfWidth.set(z.width*.5,0,0),Y.halfHeight.set(0,z.height*.5,0),s.rectArea[w]=Y,w++}else if(z.isPointLight){let Y=t.get(z);if(Y.color.copy(z.color).multiplyScalar(z.intensity),Y.distance=z.distance,Y.decay=z.decay,z.castShadow){let j=z.shadow,ot=e.get(z);ot.shadowIntensity=j.intensity,ot.shadowBias=j.bias,ot.shadowNormalBias=j.normalBias,ot.shadowRadius=j.radius,ot.shadowMapSize=j.mapSize,ot.shadowCameraNear=j.camera.near,ot.shadowCameraFar=j.camera.far,s.pointShadow[g]=ot,s.pointShadowMap[g]=ht,s.pointShadowMatrix[g]=z.shadow.matrix,v++}s.point[g]=Y,g++}else if(z.isHemisphereLight){let Y=t.get(z);Y.skyColor.copy(z.color).multiplyScalar($),Y.groundColor.copy(z.groundColor).multiplyScalar($),s.hemi[E]=Y,E++}}w>0&&(n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=jt.LTC_FLOAT_1,s.rectAreaLTC2=jt.LTC_FLOAT_2):(s.rectAreaLTC1=jt.LTC_HALF_1,s.rectAreaLTC2=jt.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=f,s.ambient[2]=d;let I=s.hash;(I.sunLength!==u||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==w||I.hemiLength!==E||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==M||I.numSpotMaps!==T||I.numLightProbes!==A)&&(s.sun.length=u,s.directional.length=m,s.spot.length=y,s.rectArea.length=w,s.point.length=g,s.hemi.length=E,s.sunShadow.length=p,s.sunShadowMap.length=p,s.sunShadowMatrix.length=x,s.sunShadowCascade.length=x,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.directionalShadowMatrix.length=b,s.pointShadow.length=v,s.pointShadowMap.length=v,s.pointShadowMatrix.length=v,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+T-H,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=A,I.sunLength=u,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=w,I.hemiLength=E,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=M,I.numSpotMaps=T,I.numLightProbes=A,s.version=YM++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let E=c[y];if(E.isSunLight){let b=s.sun[f];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),d++}else if(E.isSpotLight){let b=s.spot[p];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),r.identity(),o.copy(E.matrixWorld),o.premultiply(g),r.extractRotation(o),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(E.isPointLight){let b=s.point[u];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(g),u++}else if(E.isHemisphereLight){let b=s.hemi[m];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:s}}function fp(n){let t=new $M(n),e=[],s=[],i=[];function o(f){h.camera=f,e.length=0,s.length=0,i.length=0}function r(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){s.push(f)}function l(){t.setup(e),i.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:s,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function jM(n){let t=new WeakMap;function e(i,o=0){let r=t.get(i),a;return r===void 0?(a=new fp(n),t.set(i,[a])):o>=r.length?(a=new fp(n),r.push(a)):a=r[o],a}function s(){t=new WeakMap}return{get:e,dispose:s}}function t5(n,t,e){let s=new _i,i=new xt,o=new xt,r=new Ke,a=new Vl,l=new Wl,c={},h=e.maxTextureSize,f={[Hi]:fn,[fn]:Hi,[Te]:Te},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:KM,fragmentShader:ZM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new te;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new P(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let g=this.type;this.render=function(v,M,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===id&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);let H=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(eo),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=g!==this.type;O&&M.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(U=>U.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,U=v.length;z<U;z++){let $=v[z],V=$.shadow;if(V===void 0){de("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ht=V.getFrameExtents();i.multiply(ht),o.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/ht.x),i.x=o.x*ht.x,V.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/ht.y),i.y=o.y*ht.y,V.mapSize.y=o.y));let Y=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Y,V.map===null||O===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ko){if($.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ss(i.x,i.y,{format:zi,type:_s,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new ri(i.x,i.y,Ss),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=oi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=An,V.map.depthTexture.magFilter=An}else $.isPointLight?(V.map=new Ea(i.x),V.map.depthTexture=new Wr(i.x,Ts)):(V.map=new ss(i.x,i.y),V.map.depthTexture=new ri(i.x,i.y,Ts)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=oi,this.type===la?(V.map.depthTexture.compareFunction=Y?Zh:Kh,V.map.depthTexture.minFilter=Yn,V.map.depthTexture.magFilter=Yn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=An,V.map.depthTexture.magFilter=An);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,T);let ot=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let St=0;St<j;St++){let Yt=V.getCamera(St);if($.isPointLight){let q=V.camera,X=V.matrix,rt=$.distance||q.far;rt!==q.far&&(q.far=rt,q.updateProjectionMatrix()),xa.setFromMatrixPosition($.matrixWorld),q.position.copy(xa),df.copy(q.position),df.add(JM[St]),q.up.copy(QM[St]),q.lookAt(df),q.updateMatrixWorld(),X.makeTranslation(-xa.x,-xa.y,-xa.z),up.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(up,q.coordinateSystem,q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,St),n.clear();else{St===0&&(n.setRenderTarget(V.map),n.clear());let q=V.getViewport(St);r.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),N.viewport(r)}s=V.getFrustum(St),E(M,T,Yt,$,ot,this.type)}V.isPointLightShadow!==!0&&this.type===Ko&&y(V,T),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(H,A,I)};function y(v,M){let T=t.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new ss(i.x,i.y,{format:zi,type:_s}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(M,null,T,d,x,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(M,null,T,u,x,null)}function w(v,M,T,H){let A=null,I=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)A=I;else if(A=T.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let N=A.uuid,O=M.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let U=z[O];U===void 0&&(U=A.clone(),z[O]=U,M.addEventListener("dispose",b)),A=U}if(A.visible=M.visible,A.wireframe=M.wireframe,H===Ko?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:f[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=T}return A}function E(v,M,T,H,A,I){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Ko)&&(!v.frustumCulled||v.intersectsFrustum(s))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let z=t.update(v),U=v.material;if(Array.isArray(U)){let $=z.groups;for(let V=0,ht=$.length;V<ht;V++){let Y=$[V],j=U[Y.materialIndex];if(j&&j.visible){let ot=w(v,j,H,I);v.onBeforeShadow(n,v,M,T,z,ot,Y),n.renderBufferDirect(T,null,z,ot,v,Y),v.onAfterShadow(n,v,M,T,z,ot,Y)}}}else if(U.visible){let $=w(v,U,H,I);v.onBeforeShadow(n,v,M,T,z,$,null),n.renderBufferDirect(T,null,z,$,v,null),v.onAfterShadow(n,v,M,T,z,$,null)}}let O=v.children;for(let z=0,U=O.length;z<U;z++)E(O[z],M,T,H,A,I)}function b(v){v.target.removeEventListener("dispose",b);for(let T in c){let H=c[T],A=v.target.uuid;A in H&&(H[A].dispose(),delete H[A])}}}function e5(n,t){function e(){let k=!1,ut=new Ke,st=null,kt=new Ke(0,0,0,0);return{setMask:function(_t){st!==_t&&!k&&(n.colorMask(_t,_t,_t,_t),st=_t)},setLocked:function(_t){k=_t},setClear:function(_t,B,Z,nt,it){it===!0&&(_t*=nt,B*=nt,Z*=nt),ut.set(_t,B,Z,nt),kt.equals(ut)===!1&&(n.clearColor(_t,B,Z,nt),kt.copy(ut))},reset:function(){k=!1,st=null,kt.set(-1,0,0,0)}}}function s(){let k=!1,ut=!1,st=null,kt=null,_t=null;return{setReversed:function(B){if(ut!==B){let Z=t.get("EXT_clip_control");B?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),ut=B;let nt=_t;_t=null,this.setClear(nt)}},getReversed:function(){return ut},setTest:function(B){B?Q(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(B){st!==B&&!k&&(n.depthMask(B),st=B)},setFunc:function(B){if(ut&&(B=Bd[B]),kt!==B){switch(B){case vl:n.depthFunc(n.NEVER);break;case Tl:n.depthFunc(n.ALWAYS);break;case Sl:n.depthFunc(n.LESS);break;case No:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Bo:n.depthFunc(n.GREATER);break;case Al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}kt=B}},setLocked:function(B){k=B},setClear:function(B){_t!==B&&(_t=B,ut&&(B=1-B),n.clearDepth(B))},reset:function(){k=!1,st=null,kt=null,_t=null,ut=!1}}}function i(){let k=!1,ut=null,st=null,kt=null,_t=null,B=null,Z=null,nt=null,it=null;return{setTest:function(pt){k||(pt?Q(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(pt){ut!==pt&&!k&&(n.stencilMask(pt),ut=pt)},setFunc:function(pt,At,wt){(st!==pt||kt!==At||_t!==wt)&&(n.stencilFunc(pt,At,wt),st=pt,kt=At,_t=wt)},setOp:function(pt,At,wt){(B!==pt||Z!==At||nt!==wt)&&(n.stencilOp(pt,At,wt),B=pt,Z=At,nt=wt)},setLocked:function(pt){k=pt},setClear:function(pt){it!==pt&&(n.clearStencil(pt),it=pt)},reset:function(){k=!1,ut=null,st=null,kt=null,_t=null,B=null,Z=null,nt=null,it=null}}}let o=new e,r=new s,a=new i,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,E=null,b=null,v=null,M=null,T=new Lt(0,0,0),H=0,A=!1,I=null,N=null,O=null,z=null,U=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ht=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=ht>=1):Y.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=ht>=2);let j=null,ot={},St=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),q=new Ke().fromArray(St),X=new Ke().fromArray(Yt);function rt(k,ut,st,kt){let _t=new Uint8Array(4),B=n.createTexture();n.bindTexture(k,B),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<st;Z++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ut+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return B}let gt={};gt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),gt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),gt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),r.setFunc(No),Ut(!1),Ct(Ah),Q(n.CULL_FACE),vt(eo);function Q(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Et(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Wt(k,ut){return d[k]!==ut?(n.bindFramebuffer(k,ut),d[k]=ut,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ut),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Bt(k,ut){let st=p,kt=!1;if(k){st=u.get(ut),st===void 0&&(st=[],u.set(ut,st));let _t=k.textures;if(st.length!==_t.length||st[0]!==n.COLOR_ATTACHMENT0){for(let B=0,Z=_t.length;B<Z;B++)st[B]=n.COLOR_ATTACHMENT0+B;st.length=_t.length,kt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,kt=!0);kt&&n.drawBuffers(st)}function ne(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let Dt={[no]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[ad]:n.FUNC_REVERSE_SUBTRACT};Dt[ld]=n.MIN,Dt[cd]=n.MAX;let at={[hd]:n.ZERO,[fd]:n.ONE,[ud]:n.SRC_COLOR,[zh]:n.SRC_ALPHA,[Md]:n.SRC_ALPHA_SATURATE,[gd]:n.DST_COLOR,[pd]:n.DST_ALPHA,[dd]:n.ONE_MINUS_SRC_COLOR,[Ih]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[md]:n.ONE_MINUS_DST_ALPHA,[Ed]:n.CONSTANT_COLOR,[yd]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[bd]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(k,ut,st,kt,_t,B,Z,nt,it,pt){if(k===eo){m===!0&&(Et(n.BLEND),m=!1);return}if(m===!1&&(Q(n.BLEND),m=!0),k!==od){if(k!==g||pt!==A){if((y!==no||b!==no)&&(n.blendEquation(n.FUNC_ADD),y=no,b=no),pt)switch(k){case Zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:we("WebGLState: Invalid blending: ",k);break}else switch(k){case Zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ch:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",k);break}w=null,E=null,v=null,M=null,T.set(0,0,0),H=0,g=k,A=pt}return}_t=_t||ut,B=B||st,Z=Z||kt,(ut!==y||_t!==b)&&(n.blendEquationSeparate(Dt[ut],Dt[_t]),y=ut,b=_t),(st!==w||kt!==E||B!==v||Z!==M)&&(n.blendFuncSeparate(at[st],at[kt],at[B],at[Z]),w=st,E=kt,v=B,M=Z),(nt.equals(T)===!1||it!==H)&&(n.blendColor(nt.r,nt.g,nt.b,it),T.copy(nt),H=it),g=k,A=!1}function Mt(k,ut){k.side===Te?Et(n.CULL_FACE):Q(n.CULL_FACE);let st=k.side===fn;ut&&(st=!st),Ut(st),k.blending===Zo&&k.transparent===!1?vt(eo):vt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),o.setMask(k.colorWrite);let kt=k.stencilWrite;a.setTest(kt),kt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(k){I!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),I=k)}function Ct(k){k!==nd?(Q(n.CULL_FACE),k!==N&&(k===Ah?n.cullFace(n.BACK):k===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),N=k}function G(k){k!==O&&(V&&n.lineWidth(k),O=k)}function et(k,ut,st){k?(Q(n.POLYGON_OFFSET_FILL),(z!==ut||U!==st)&&(z=ut,U=st,r.getReversed()&&(ut=-ut,st=-st),n.polygonOffset(ut,st))):Et(n.POLYGON_OFFSET_FILL)}function zt(k){k?Q(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Qt(k){k===void 0&&(k=n.TEXTURE0+$-1),j!==k&&(n.activeTexture(k),j=k)}function bt(k,ut,st){st===void 0&&(j===null?st=n.TEXTURE0+$-1:st=j);let kt=ot[st];kt===void 0&&(kt={type:void 0,texture:void 0},ot[st]=kt),(kt.type!==k||kt.texture!==ut)&&(j!==st&&(n.activeTexture(st),j=st),n.bindTexture(k,ut||gt[k]),kt.type=k,kt.texture=ut)}function L(){let k=ot[j];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(k){we("WebGLState:",k)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(k){we("WebGLState:",k)}}function Zt(){try{n.texSubImage2D(...arguments)}catch(k){we("WebGLState:",k)}}function mt(){try{n.texSubImage3D(...arguments)}catch(k){we("WebGLState:",k)}}function me(){try{n.compressedTexSubImage2D(...arguments)}catch(k){we("WebGLState:",k)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){we("WebGLState:",k)}}function Jt(){try{n.texStorage2D(...arguments)}catch(k){we("WebGLState:",k)}}function C(){try{n.texStorage3D(...arguments)}catch(k){we("WebGLState:",k)}}function S(){try{n.texImage2D(...arguments)}catch(k){we("WebGLState:",k)}}function W(){try{n.texImage3D(...arguments)}catch(k){we("WebGLState:",k)}}function yt(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function dt(k,ut){f[k]!==ut&&(n.pixelStorei(k,ut),f[k]=ut)}function It(k){q.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),q.copy(k))}function Nt(k){X.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function ct(k,ut){let st=c.get(ut);st===void 0&&(st=new WeakMap,c.set(ut,st));let kt=st.get(k);kt===void 0&&(kt=n.getUniformBlockIndex(ut,k.name),n.uniformBlockBinding(ut,kt,kt),st.set(k,kt))}function ft(k,ut,st){let _t=c.get(ut).get(k);l[_t]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,st),l[_t]=st)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,ot={},d={},l={},u=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,E=null,b=null,v=null,M=null,T=new Lt(0,0,0),H=0,A=!1,I=null,N=null,O=null,z=null,U=null,q.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Q,disable:Et,bindFramebuffer:Wt,drawBuffers:Bt,useProgram:ne,setBlending:vt,setMaterial:Mt,setFlipSided:Ut,setCullFace:Ct,setLineWidth:G,setPolygonOffset:et,setScissorTest:zt,activeTexture:Qt,bindTexture:bt,unbindTexture:L,compressedTexImage2D:Tt,compressedTexImage3D:D,texImage2D:S,texImage3D:W,pixelStorei:dt,getParameter:yt,updateUBOMapping:ct,uniformBlockBinding:ft,texStorage2D:Jt,texStorage3D:C,texSubImage2D:Zt,texSubImage3D:mt,compressedTexSubImage2D:me,compressedTexSubImage3D:qt,scissor:It,viewport:Nt,reset:Pt}}function n5(n,t,e,s,i,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):Pr("canvas")}function y(C,S,W){let yt=1,dt=Jt(C);if((dt.width>W||dt.height>W)&&(yt=W/Math.max(dt.width,dt.height)),yt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let It=Math.floor(yt*dt.width),Nt=Math.floor(yt*dt.height);d===void 0&&(d=g(It,Nt));let ct=S?g(It,Nt):d;return ct.width=It,ct.height=Nt,ct.getContext("2d").drawImage(C,0,0,It,Nt),de("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+It+"x"+Nt+")."),ct}else return"data"in C&&de("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function w(C){return C.generateMipmaps}function E(C){n.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,S,W,yt,dt,It=!1){if(C!==null){if(n[C]!==void 0)return n[C];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Nt;yt&&(Nt=t.get("EXT_texture_norm16"),Nt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=S;if(S===n.RED&&(W===n.FLOAT&&(ct=n.R32F),W===n.HALF_FLOAT&&(ct=n.R16F),W===n.UNSIGNED_BYTE&&(ct=n.R8),W===n.UNSIGNED_SHORT&&Nt&&(ct=Nt.R16_EXT),W===n.SHORT&&Nt&&(ct=Nt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ct=n.R8UI),W===n.UNSIGNED_SHORT&&(ct=n.R16UI),W===n.UNSIGNED_INT&&(ct=n.R32UI),W===n.BYTE&&(ct=n.R8I),W===n.SHORT&&(ct=n.R16I),W===n.INT&&(ct=n.R32I)),S===n.RG&&(W===n.FLOAT&&(ct=n.RG32F),W===n.HALF_FLOAT&&(ct=n.RG16F),W===n.UNSIGNED_BYTE&&(ct=n.RG8),W===n.UNSIGNED_SHORT&&Nt&&(ct=Nt.RG16_EXT),W===n.SHORT&&Nt&&(ct=Nt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ct=n.RG8UI),W===n.UNSIGNED_SHORT&&(ct=n.RG16UI),W===n.UNSIGNED_INT&&(ct=n.RG32UI),W===n.BYTE&&(ct=n.RG8I),W===n.SHORT&&(ct=n.RG16I),W===n.INT&&(ct=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),W===n.UNSIGNED_INT&&(ct=n.RGB32UI),W===n.BYTE&&(ct=n.RGB8I),W===n.SHORT&&(ct=n.RGB16I),W===n.INT&&(ct=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),W===n.UNSIGNED_INT&&(ct=n.RGBA32UI),W===n.BYTE&&(ct=n.RGBA8I),W===n.SHORT&&(ct=n.RGBA16I),W===n.INT&&(ct=n.RGBA32I)),S===n.RGB&&(W===n.UNSIGNED_SHORT&&Nt&&(ct=Nt.RGB16_EXT),W===n.SHORT&&Nt&&(ct=Nt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),S===n.RGBA){let ft=It?Ir:Be.getTransfer(dt);W===n.FLOAT&&(ct=n.RGBA32F),W===n.HALF_FLOAT&&(ct=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ct=ft===Ve?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&Nt&&(ct=Nt.RGBA16_EXT),W===n.SHORT&&Nt&&(ct=Nt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function M(C,S){let W;return C?S===null||S===Ts||S===io?W=n.DEPTH24_STENCIL8:S===Ss?W=n.DEPTH32F_STENCIL8:S===Qo&&(W=n.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ts||S===io?W=n.DEPTH_COMPONENT24:S===Ss?W=n.DEPTH_COMPONENT32F:S===Qo&&(W=n.DEPTH_COMPONENT16),W}function T(C,S){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==An&&C.minFilter!==Yn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function H(C){let S=new WeakRef(C);s.get(C).__ref=S,p.add(S),x.register(C,S,S)}function A(C){let S=s.get(C).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function I(C){O(C.target)}function N(C){z(C.target)}function O(C){C.removeEventListener("dispose",I),A(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function z(C){C.removeEventListener("dispose",N),A(C),ht(C)}function U(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):O(S))}p.clear(),f.clear()}function $(C){let S=s.get(C);if(S.__webglInit===void 0)return;let W=C.source,yt=u.get(W);if(yt){let dt=yt[S.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&V(C),Object.keys(yt).length===0&&u.delete(W)}s.remove(C)}function V(C){let S=s.get(C);n.deleteTexture(S.__webglTexture);let W=C.source,yt=u.get(W);delete yt[S.__cacheKey],r.memory.textures--}function ht(C){let S=s.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&O(W),C.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(S.__webglFramebuffer[dt]))for(let It=0;It<S.__webglFramebuffer[dt].length;It++)n.deleteFramebuffer(S.__webglFramebuffer[dt][It]);else n.deleteFramebuffer(S.__webglFramebuffer[dt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[dt])}else{if(Array.isArray(S.__webglFramebuffer))for(let dt=0;dt<S.__webglFramebuffer.length;dt++)n.deleteFramebuffer(S.__webglFramebuffer[dt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let dt=0;dt<S.__webglColorRenderbuffer.length;dt++)S.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[dt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let yt=C.textures;for(let dt=0,It=yt.length;dt<It;dt++){let Nt=s.get(yt[dt]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),r.memory.textures--),s.remove(yt[dt])}s.remove(C)}let Y=0;function j(){Y=0}function ot(){return Y}function St(C){Y=C}function Yt(){let C=Y;return C>=i.maxTextures&&de("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,C}function q(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function X(C,S){let W=s.get(C);if(C.isVideoTexture&&me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let yt=C.image;if(yt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(W,C,S);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function rt(C,S){let W=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Mt(W,C,S);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function gt(C,S){let W=s.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Mt(W,C,S);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function Q(C,S){let W=s.get(C);if(C.version>0&&W.__version!==C.version){Ut(W,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let Et={[De]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},Wt={[An]:n.NEAREST,[Sd]:n.NEAREST_MIPMAP_NEAREST,[ha]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[ic]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},Bt={[Cd]:n.NEVER,[Jh]:n.ALWAYS,[Hd]:n.LESS,[Kh]:n.LEQUAL,[zd]:n.EQUAL,[Zh]:n.GEQUAL,[Id]:n.GREATER,[Pd]:n.NOTEQUAL};function ne(C,S){if(S.type===Ss&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Yn||S.magFilter===ic||S.magFilter===ha||S.magFilter===ai||S.minFilter===Yn||S.minFilter===ic||S.minFilter===ha||S.minFilter===ai)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Et[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Et[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Et[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Wt[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Wt[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Bt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===An||S.minFilter!==ha&&S.minFilter!==ai||S.type===Ss&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||s.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),s.get(S).__currentAnisotropy=S.anisotropy}}}function Dt(C,S){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",I),H(S));let yt=S.source,dt=u.get(yt);dt===void 0&&(dt={},u.set(yt,dt));let It=q(S);if(It!==C.__cacheKey){dt[It]===void 0&&(dt[It]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),dt[It].usedTimes++;let Nt=dt[C.__cacheKey];Nt!==void 0&&(dt[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&V(S)),C.__cacheKey=It,C.__webglTexture=dt[It].texture}return W}function at(C,S,W){return Math.floor(Math.floor(C/W)/S)}function vt(C,S,W,yt){let It=C.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,W,yt,S.data);else{It.sort((k,ut)=>k.start-ut.start);let Nt=0;for(let k=1;k<It.length;k++){let ut=It[Nt],st=It[k],kt=ut.start+ut.count,_t=at(st.start,S.width,4),B=at(ut.start,S.width,4);st.start<=kt+1&&_t===B&&at(st.start+st.count-1,S.width,4)===_t?ut.count=Math.max(ut.count,st.start+st.count-ut.start):(++Nt,It[Nt]=st)}It.length=Nt+1;let ct=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let k=0,ut=It.length;k<ut;k++){let st=It[k],kt=Math.floor(st.start/4),_t=Math.ceil(st.count/4),B=kt%S.width,Z=Math.floor(kt/S.width),nt=_t,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,B),e.pixelStorei(n.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(n.TEXTURE_2D,0,B,Z,nt,it,W,yt,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ct),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Mt(C,S,W){let yt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(yt=n.TEXTURE_3D);let dt=Dt(C,S),It=S.source;e.bindTexture(yt,C.__webglTexture,n.TEXTURE0+W);let Nt=s.get(It);if(It.version!==Nt.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let it=Be.getPrimaries(Be.workingColorSpace),pt=S.colorSpace===ci?null:Be.getPrimaries(S.colorSpace),At=S.colorSpace===ci||it===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ft=y(S.image,!1,i.maxTextureSize);ft=qt(S,ft);let Pt=o.convert(S.format,S.colorSpace),k=o.convert(S.type),ut=v(S.internalFormat,Pt,k,S.normalized,S.colorSpace,S.isVideoTexture);ne(yt,S);let st,kt=S.mipmaps,_t=S.isVideoTexture!==!0,B=Nt.__version===void 0||dt===!0,Z=It.dataReady,nt=T(S,ft);if(S.isDepthTexture)ut=M(S.format===li,S.type),B&&(_t?e.texStorage2D(n.TEXTURE_2D,1,ut,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,ut,ft.width,ft.height,0,Pt,k,null));else if(S.isDataTexture)if(kt.length>0){_t&&B&&e.texStorage2D(n.TEXTURE_2D,nt,ut,kt[0].width,kt[0].height);for(let it=0,pt=kt.length;it<pt;it++)st=kt[it],_t?Z&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,st.width,st.height,Pt,k,st.data):e.texImage2D(n.TEXTURE_2D,it,ut,st.width,st.height,0,Pt,k,st.data);S.generateMipmaps=!1}else _t?(B&&e.texStorage2D(n.TEXTURE_2D,nt,ut,ft.width,ft.height),Z&&vt(S,ft,Pt,k)):e.texImage2D(n.TEXTURE_2D,0,ut,ft.width,ft.height,0,Pt,k,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_t&&B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,ut,kt[0].width,kt[0].height,ft.depth);for(let it=0,pt=kt.length;it<pt;it++)if(st=kt[it],S.format!==Rs)if(Pt!==null)if(_t){if(Z)if(S.layerUpdates.size>0){let At=hf(st.width,st.height,S.format,S.type);for(let wt of S.layerUpdates){let Ee=st.data.subarray(wt*At/st.data.BYTES_PER_ELEMENT,(wt+1)*At/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,wt,st.width,st.height,1,Pt,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,st.width,st.height,ft.depth,Pt,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,ut,st.width,st.height,ft.depth,0,st.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,st.width,st.height,ft.depth,Pt,k,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,ut,st.width,st.height,ft.depth,0,Pt,k,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_t&&B&&e.texStorage2D(n.TEXTURE_2D,nt,ut,kt[0].width,kt[0].height);for(let it=0,pt=kt.length;it<pt;it++)st=kt[it],S.format!==Rs?Pt!==null?_t?Z&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,st.width,st.height,Pt,st.data):e.compressedTexImage2D(n.TEXTURE_2D,it,ut,st.width,st.height,0,st.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Z&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,st.width,st.height,Pt,k,st.data):e.texImage2D(n.TEXTURE_2D,it,ut,st.width,st.height,0,Pt,k,st.data)}else if(S.isDataArrayTexture)if(_t){if(B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,ut,ft.width,ft.height,ft.depth),Z)if(S.layerUpdates.size>0){let it=hf(ft.width,ft.height,S.format,S.type);for(let pt of S.layerUpdates){let At=ft.data.subarray(pt*it/ft.data.BYTES_PER_ELEMENT,(pt+1)*it/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,ft.width,ft.height,1,Pt,k,At)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Pt,k,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ut,ft.width,ft.height,ft.depth,0,Pt,k,ft.data);else if(S.isData3DTexture)_t?(B&&e.texStorage3D(n.TEXTURE_3D,nt,ut,ft.width,ft.height,ft.depth),Z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Pt,k,ft.data)):e.texImage3D(n.TEXTURE_3D,0,ut,ft.width,ft.height,ft.depth,0,Pt,k,ft.data);else if(S.isFramebufferTexture){if(B)if(_t)e.texStorage2D(n.TEXTURE_2D,nt,ut,ft.width,ft.height);else{let it=ft.width,pt=ft.height;for(let At=0;At<nt;At++)e.texImage2D(n.TEXTURE_2D,At,ut,it,pt,0,Pt,k,null),it>>=1,pt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let it=n.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),ft.parentNode!==it){it.appendChild(ft),f.add(S),it.onpaint=pt=>{let At=pt.changedElements;for(let wt of f)At.includes(wt.image)&&(wt.needsUpdate=!0)},it.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ft);else{let At=n.RGBA,wt=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,At,wt,Ee,ft)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(kt.length>0){if(_t&&B){let it=Jt(kt[0]);e.texStorage2D(n.TEXTURE_2D,nt,ut,it.width,it.height)}for(let it=0,pt=kt.length;it<pt;it++)st=kt[it],_t?Z&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,Pt,k,st):e.texImage2D(n.TEXTURE_2D,it,ut,Pt,k,st);S.generateMipmaps=!1}else if(_t){if(B){let it=Jt(ft);e.texStorage2D(n.TEXTURE_2D,nt,ut,it.width,it.height)}Z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,k,ft)}else e.texImage2D(n.TEXTURE_2D,0,ut,Pt,k,ft);w(S)&&S.mipmapsAutoUpdate===!0&&E(yt),Nt.__version=It.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ut(C,S,W){if(S.image.length!==6)return;let yt=Dt(C,S),dt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);let It=s.get(dt);if(dt.version!==It.__version||yt===!0){e.activeTexture(n.TEXTURE0+W);let Nt=Be.getPrimaries(Be.workingColorSpace),ct=S.colorSpace===ci?null:Be.getPrimaries(S.colorSpace),ft=S.colorSpace===ci||Nt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let wt=0;wt<6;wt++)!Pt&&!k?ut[wt]=y(S.image[wt],!0,i.maxCubemapSize):ut[wt]=k?S.image[wt].image:S.image[wt],ut[wt]=qt(S,ut[wt]);let st=ut[0],kt=o.convert(S.format,S.colorSpace),_t=o.convert(S.type),B=v(S.internalFormat,kt,_t,S.normalized,S.colorSpace),Z=S.isVideoTexture!==!0,nt=It.__version===void 0||yt===!0,it=dt.dataReady,pt=T(S,st);ne(n.TEXTURE_CUBE_MAP,S);let At;if(S.isDepthTexture){if(B=M(S.format===li,S.type),nt)if(Z)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,st.width,st.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,B,st.width,st.height,0,kt,_t,null)}else if(Pt){Z&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,B,st.width,st.height);for(let wt=0;wt<6;wt++){At=ut[wt].mipmaps;for(let Ee=0;Ee<At.length;Ee++){let Ie=At[Ee];S.format!==Rs?kt!==null?Z?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,0,0,Ie.width,Ie.height,kt,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,B,Ie.width,Ie.height,0,Ie.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,0,0,Ie.width,Ie.height,kt,_t,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,B,Ie.width,Ie.height,0,kt,_t,Ie.data)}}}else{if(At=S.mipmaps,Z&&nt){At.length>0&&pt++;let wt=Jt(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,B,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(k){Z?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ut[wt].width,ut[wt].height,kt,_t,ut[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,B,ut[wt].width,ut[wt].height,0,kt,_t,ut[wt].data);for(let Ee=0;Ee<At.length;Ee++){let Ue=At[Ee].image[wt].image;Z?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,0,0,Ue.width,Ue.height,kt,_t,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,B,Ue.width,Ue.height,0,kt,_t,Ue.data)}}else{Z?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,kt,_t,ut[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,B,kt,_t,ut[wt]);for(let Ee=0;Ee<At.length;Ee++){let Ie=At[Ee];Z?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,0,0,kt,_t,Ie.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,B,kt,_t,Ie.image[wt])}}}w(S)&&S.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),It.__version=dt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ct(C,S,W,yt,dt,It){let Nt=o.convert(W.format,W.colorSpace),ct=o.convert(W.type),ft=v(W.internalFormat,Nt,ct,W.normalized,W.colorSpace),Pt=s.get(S),k=s.get(W);if(k.__renderTarget=S,!Pt.__hasExternalTextures){let ut=Math.max(1,S.width>>It),st=Math.max(1,S.height>>It);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,It,ft,ut,st,S.depth,0,Nt,ct,null):e.texImage2D(dt,It,ft,ut,st,0,Nt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,dt,k.__webglTexture,0,Zt(S)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,dt,k.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(C,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let yt=S.depthTexture,dt=yt&&yt.isDepthTexture?yt.type:null,It=M(S.stencilBuffer,dt),Nt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(S),It,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(S),It,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,It,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,C)}else{let yt=S.textures;for(let dt=0;dt<yt.length;dt++){let It=yt[dt],Nt=o.convert(It.format,It.colorSpace),ct=o.convert(It.type),ft=v(It.internalFormat,Nt,ct,It.normalized,It.colorSpace);mt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(S),ft,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(S),ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function et(C,S,W){let yt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=s.get(S.depthTexture);dt.__renderTarget=S;let It=yt?S.depthTexture.image[0]:S.depthTexture.image;(!dt.__webglTexture||It.width!==S.width||It.height!==S.height)&&(It.width=S.width,It.height=S.height,S.depthTexture.needsUpdate=!0),yt?Q(S.depthTexture,0):X(S.depthTexture,0);let Nt=dt.__webglTexture,ct=Zt(S),ft=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Pt=S.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===oi)mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,ft,Nt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,ft,Nt,0);else if(S.depthTexture.format===li)mt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,ft,Nt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,ft,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(C){let S=s.get(C),W=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let yt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),yt){let dt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,yt.removeEventListener("dispose",dt)};yt.addEventListener("dispose",dt),S.__depthDisposeCallback=dt}S.__boundDepthTexture=yt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let yt=0;yt<6;yt++)et(S.__webglFramebuffer[yt],C,yt);else C.texture.mipmaps.length>0?et(S.__webglFramebuffer[0],C,0):et(S.__webglFramebuffer,C,0);else if(W){S.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[yt]),S.__webglDepthbuffer[yt]===void 0)S.__webglDepthbuffer[yt]=n.createRenderbuffer(),G(S.__webglDepthbuffer[yt],C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,It)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),G(S.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(C,S,W){let yt=s.get(C);S!==void 0&&Ct(yt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&zt(C)}function bt(C){let S=C.texture,W=s.get(C),yt=s.get(S);C.addEventListener("dispose",N),H(C);let dt=C.textures,It=C.isWebGLCubeRenderTarget===!0,Nt=dt.length>1;if(Nt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=S.version,r.memory.textures++),It){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let ft=0;ft<S.mipmaps.length;ft++)W.__webglFramebuffer[ct][ft]=n.createFramebuffer()}else W.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)W.__webglFramebuffer[ct]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let ct=0,ft=dt.length;ct<ft;ct++){let Pt=s.get(dt[ct]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&mt(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let ft=dt[ct];W.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ct]);let Pt=o.convert(ft.format,ft.colorSpace),k=o.convert(ft.type),ut=v(ft.internalFormat,Pt,k,ft.normalized,ft.colorSpace,C.isXRRenderTarget===!0),st=Zt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,ut,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,W.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),G(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),ne(n.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Ct(W.__webglFramebuffer[ct][ft],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ft);else Ct(W.__webglFramebuffer[ct],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);w(S)?E(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let ct=0,ft=dt.length;ct<ft;ct++){let Pt=dt[ct],k=s.get(Pt),ut=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,k.__webglTexture),ne(ut,Pt),Ct(W.__webglFramebuffer,C,Pt,n.COLOR_ATTACHMENT0+ct,ut,0),w(Pt)&&E(ut)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,yt.__webglTexture),ne(ct,S),S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Ct(W.__webglFramebuffer[ft],C,S,n.COLOR_ATTACHMENT0,ct,ft);else Ct(W.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,ct,0);w(S)?E(ct):S.mipmaps.length>0&&n.texParameteri(ct,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&zt(C)}function L(C){let S=C.textures;for(let W=0,yt=S.length;W<yt;W++){let dt=S[W];if(w(dt)&&dt.mipmapsAutoUpdate===!0){let It=b(C),Nt=s.get(dt).__webglTexture;e.bindTexture(It,Nt),E(It),e.unbindTexture()}}}let Tt=[];function D(C){if(C.samples>0){if(mt(C)===!1){let S=C.textures,W=C.width,yt=C.height,dt=n.COLOR_BUFFER_BIT,It=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=s.get(C),ct=S.length>1;if(ct)for(let Pt=0;Pt<S.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Pt=0;Pt<S.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let k=s.get(S[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,W,yt,0,0,W,yt,dt,n.NEAREST),l===!0&&(Tt.length=0,Tt.push(n.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Tt.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Pt=0;Pt<S.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Pt]);let k=s.get(S[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,k,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Zt(C){return Math.min(i.maxSamples,C.samples)}function mt(C){let S=s.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function me(C){let S=r.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function qt(C,S){let W=C.colorSpace,yt=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==zr&&W!==ci&&(Be.getTransfer(W)===Ve?(yt!==Rs||dt!==Jn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",W)),S}function Jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=j,this.getTextureUnits=ot,this.setTextureUnits=St,this.setTexture2D=X,this.setTexture2DArray=rt,this.setTexture3D=gt,this.setTextureCube=Q,this.rebindTextures=Qt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=mt,this.dispose=U}function s5(n,t){function e(s,i=ci){let o,r=Be.getTransfer(i);if(s===Jn)return n.UNSIGNED_BYTE;if(s===rc)return n.UNSIGNED_SHORT_4_4_4_4;if(s===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(s===Wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(s===Uh)return n.BYTE;if(s===Gh)return n.SHORT;if(s===Qo)return n.UNSIGNED_SHORT;if(s===oc)return n.INT;if(s===Ts)return n.UNSIGNED_INT;if(s===Ss)return n.FLOAT;if(s===_s)return n.HALF_FLOAT;if(s===Xh)return n.ALPHA;if(s===Yh)return n.RGB;if(s===Rs)return n.RGBA;if(s===oi)return n.DEPTH_COMPONENT;if(s===li)return n.DEPTH_STENCIL;if(s===qh)return n.RED;if(s===lc)return n.RED_INTEGER;if(s===zi)return n.RG;if(s===cc)return n.RG_INTEGER;if(s===hc)return n.RGBA_INTEGER;if(s===fa||s===ua||s===da||s===pa)if(r===Ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===fa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===fa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ua)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===da)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===pa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===fc||s===uc||s===dc||s===pc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===uc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===pc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===mc||s===gc||s===xc||s===Mc||s===Ec||s===ma||s===yc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(s===mc||s===gc)return r===Ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===xc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(s===Mc)return o.COMPRESSED_R11_EAC;if(s===Ec)return o.COMPRESSED_SIGNED_R11_EAC;if(s===ma)return o.COMPRESSED_RG11_EAC;if(s===yc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===wc||s===bc||s===vc||s===Tc||s===Sc||s===_c||s===Rc||s===Ac||s===Cc||s===Hc||s===zc||s===Ic||s===Pc||s===Lc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(s===wc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===bc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Tc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Sc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===_c)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Rc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ac)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Cc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Hc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===zc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ic)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Pc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Lc)return r===Ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===kc||s===Nc||s===Bc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(s===kc)return r===Ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Nc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Bc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Dc||s===Fc||s===ga||s===Oc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(s===Dc)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Fc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===ga)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Oc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===io?n.UNSIGNED_INT_24_8:n[s]!==void 0?n[s]:null}return{convert:e}}function a5(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function s(m,g){g.color.getRGB(m.fogColor.value,af(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,w,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(m,g):g.isMeshLambertMaterial?(o(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(m,g),f(m,g)):g.isMeshPhongMaterial?(o(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,E)):g.isMeshMatcapMaterial?(o(m,g),p(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),x(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,E=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(r5.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:i}}function l5(n,t,e,s){let i={},o={};function r(y,w){let E=w.program;s.uniformBlockBinding(y,E,i[y.id])}function a(y,w){let E=i[y.id];E===void 0&&(p(y),E=l(y),i[y.id]=E,y.addEventListener("dispose",m));let b=w.program;s.updateUBOMapping(y,b);let v=t.render.frame;o[y.id]!==v&&(c(y),o[y.id]=v)}function l(y){let w=n.createBuffer(),E=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,E,b),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=i[y.id],E=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,M=E.length;v<M;v++){let T=E[v];if(Array.isArray(T))for(let H=0,A=T.length;H<A;H++)h(T[H],v,H,b);else h(T,v,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,E,b){if(d(y,w,E,b)===!0){let v=y.__offset,M=y.value;if(Array.isArray(M)){let T=0;for(let H=0;H<M.length;H++){let A=M[H],I=x(A,!0);f(A,y.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,y.__data)}}function f(y,w,E){typeof y=="number"||typeof y=="boolean"?w[E]=y:y.isMatrix3?(w[E]=y.elements[0],w[E+1]=y.elements[1],w[E+2]=y.elements[2],w[E+3]=0,w[E+4]=y.elements[3],w[E+5]=y.elements[4],w[E+6]=y.elements[5],w[E+7]=0,w[E+8]=y.elements[6],w[E+9]=y.elements[7],w[E+10]=y.elements[8],w[E+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-E),E):y.toArray(w,E)}function d(y,w,E,b){let v=y.value,M=w+"_"+E;if(Array.isArray(v)){b[M]===void 0&&(b[M]=[]);let T=b[M],H=!1;for(let A=0;A<v.length;A++)u(v[A],T,A)===!0&&(H=!0);return H}return u(v,b,M)}function u(y,w,E){if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:ArrayBuffer.isView(y)?w[E]=y.slice():w[E]=y.clone(),!0;{let b=w[E];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let w=y.uniforms,E=0,b=16;for(let M=0,T=w.length;M<T;M++){let H=Array.isArray(w[M])?w[M]:[w[M]];for(let A=0,I=H.length;A<I;A++){let N=H[A],O=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(w[M])||Array.isArray(N.value),U=E;for(let V=0,ht=O.length;V<ht;V++){let Y=O[V],j=x(Y,z),ot=E%b,St=ot%j.boundary,Yt=ot+St;E+=St,Yt!==0&&b-Yt<j.storage&&(E+=b-Yt),V===0&&(U=E),E+=j.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((E-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let v=E%b;return v>0&&(E+=b-v),y.__size=E,y.__cache={},this}function x(y,w){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):de("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(y){let w=y.target;w.removeEventListener("dispose",m),n.deleteBuffer(i[w.id]),delete i[w.id],delete o[w.id]}function g(){for(let y in i)n.deleteBuffer(i[y]);i={},o={}}return{bind:r,update:a,dispose:g}}function h5(){return Ws===null&&(Ws=new Ll(c5,16,16,zi,_s),Ws.name="DFG_LUT",Ws.minFilter=Yn,Ws.magFilter=Yn,Ws.wrapS=ns,Ws.wrapT=ns,Ws.generateMipmaps=!1,Ws.needsUpdate=!0),Ws}var R2,A2,C2,H2,z2,I2,P2,L2,k2,N2,B2,D2,F2,O2,U2,G2,V2,W2,X2,Y2,q2,$2,j2,K2,Z2,J2,Q2,tg,eg,ng,sg,ig,og,rg,ag,lg,cg,hg,fg,ug,dg,pg,mg,gg,xg,Mg,Eg,yg,wg,bg,vg,Tg,Sg,_g,Rg,Ag,Cg,Hg,zg,Ig,Pg,Lg,kg,Ng,Bg,Dg,Fg,Og,Ug,Gg,Vg,Wg,Xg,Yg,qg,$g,jg,Kg,Zg,Jg,Qg,tx,ex,nx,sx,ix,ox,rx,ax,lx,cx,hx,fx,ux,dx,px,mx,gx,xx,Mx,Ex,yx,wx,bx,vx,Tx,Sx,_x,Rx,Ax,Cx,Hx,zx,Ix,Px,Lx,kx,Nx,Bx,Dx,Fx,Ox,Ux,Gx,Vx,Wx,Xx,Yx,qx,$x,jx,Kx,Zx,Jx,Qx,t3,e3,n3,s3,i3,o3,He,jt,Xs,Wc,r3,mp,Ea,Yd,u3,d3,gp,xp,p3,m3,g3,Yc,R3,Mp,Ep,yp,wp,bp,vp,Kd,Zd,Jd,Qd,tp,pf,mf,gf,uf,tr,gM,xM,sp,wM,Xc,RM,CM,zM,PM,kM,DM,Mf,Ef,YM,KM,ZM,JM,QM,up,xa,df,i5,o5,yf,wf,r5,Tp,c5,Ws,qc,ce=X0(()=>{ff();ff();R2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A2=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,C2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P2=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,L2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k2=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,N2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F2=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,O2=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,U2=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,V2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,K2=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Z2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,J2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ng=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Px=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ox=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ux=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$x=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:R2,alphahash_pars_fragment:A2,alphamap_fragment:C2,alphamap_pars_fragment:H2,alphatest_fragment:z2,alphatest_pars_fragment:I2,aomap_fragment:P2,aomap_pars_fragment:L2,batching_pars_vertex:k2,batching_vertex:N2,begin_vertex:B2,beginnormal_vertex:D2,bsdfs:F2,iridescence_fragment:O2,bumpmap_pars_fragment:U2,clipping_planes_fragment:G2,clipping_planes_pars_fragment:V2,clipping_planes_pars_vertex:W2,clipping_planes_vertex:X2,color_fragment:Y2,color_pars_fragment:q2,color_pars_vertex:$2,color_vertex:j2,common:K2,defaultnormal_vertex:Z2,displacementmap_pars_vertex:J2,displacementmap_vertex:Q2,emissivemap_fragment:tg,emissivemap_pars_fragment:eg,colorspace_fragment:ng,colorspace_pars_fragment:sg,envmap_fragment:ig,envmap_common_pars_fragment:og,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:Mg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:fg,fog_pars_fragment:ug,gradientmap_pars_fragment:dg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:Eg,lights_toon_pars_fragment:yg,lights_phong_fragment:wg,lights_phong_pars_fragment:bg,lights_physical_fragment:vg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Sg,lights_fragment_maps:_g,lights_fragment_end:Rg,lightprobes_pars_fragment:Ag,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Ig,map_fragment:Pg,map_pars_fragment:Lg,map_particle_fragment:kg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:Ug,morphtarget_pars_vertex:Gg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:Yg,normal_pars_vertex:qg,normal_vertex:$g,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Qg,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:nx,project_vertex:sx,dithering_fragment:ix,dithering_pars_fragment:ox,roughnessmap_fragment:rx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:fx,skinbase_vertex:ux,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Ex,transmission_fragment:yx,transmission_pars_fragment:wx,uv_pars_fragment:bx,uv_pars_vertex:vx,uv_vertex:Tx,worldpos_vertex:Sx,background_vert:_x,background_frag:Rx,backgroundCube_vert:Ax,backgroundCube_frag:Cx,cube_vert:Hx,cube_frag:zx,depth_vert:Ix,depth_frag:Px,distance_vert:Lx,distance_frag:kx,equirect_vert:Nx,equirect_frag:Bx,linedashed_vert:Dx,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:Ux,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:Yx,meshnormal_frag:qx,meshphong_vert:$x,meshphong_frag:jx,meshphysical_vert:Kx,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:Qx,points_vert:t3,points_frag:e3,shadow_vert:n3,shadow_frag:s3,sprite_vert:i3,sprite_frag:o3},jt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Xs={basic:{uniforms:On([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:On([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:On([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:On([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:On([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:On([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:On([jt.points,jt.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:On([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:On([jt.common,jt.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:On([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:On([jt.sprite,jt.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:On([jt.common,jt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:On([jt.lights,jt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Xs.physical={uniforms:On([Xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};Wc={r:0,b:0,g:0},r3=new pe,mp=new ve;mp.set(-1,0,0,0,1,0,0,0,1);Ea=class extends ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},i=[s,s,s,s,s,s];this.texture=new Vr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new lt(5,5,5),o=new $n({name:"CubemapFromEquirect",uniforms:oo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:fn,blending:eo});o.uniforms.tEquirect.value=e;let r=new P(i,o),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=Yn),new jo(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,s=!0,i=!0){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,s,i);t.setRenderTarget(o)}},Yd=256,u3=3,d3=20,gp=256,xp=16,p3=3,m3=new R,g3=new Lt,Yc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jo(1,10,null),this._boxMesh=new P(new lt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,s=.1,i=100,o={}){let{size:r=256,position:a=m3}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(g3));let m=new jo(s,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yd,nf(t))}_fromTexture(t,e){t.mapping===so||t.mapping===Jo?this._setSize(t.image.length===0?Yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let s=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){let t=this._cubeSize,e=qd(t,!1,!1),s=Math.log2(t)-u3;for(let i=0;i<=s;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==e||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=qd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,s){let i=this._boxMesh,o=this._cubeCamera;i.material=s,o.renderTarget=t,o.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===so||t.mapping===Jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x3(),this._integrationMaterial=M3());let e=this._cubeSize,s=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/xp);for(let r=0;r<=s;r++){let a=n.lodToRoughness(r,s);if(r>s-p3)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(gp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E3());let s=this._blurMaterial,i=s.uniforms,o=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=o.texture,this._renderCube(t,0,s),i.envMap.value=t.texture,this._renderCube(o,0,s)}};R3={[Lh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};Mp=new qn,Ep=new ri(1,1),yp=new Wr(1),wp=new kr,bp=new Pl,vp=new Vr,Kd=[],Zd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),tp=new Float32Array(4);pf=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=$3(e.type)}},mf=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pM(e.type)}},gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){let i=this.seq;for(let o=0,r=i.length;o!==r;++o){let a=i[o];a.setValue(t,e[a.id],s)}}},uf=/(\w+)(\])?(\[|\.)?/g;tr=class{constructor(t,e){this.seq=[],this.map={};let s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<s;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);mM(a,l,this)}let i=[],o=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(r):o.push(r);i.length>0&&(this.seq=i.concat(o))}setValue(t,e,s,i){let o=this.map[e];o!==void 0&&o.setValue(t,s,i)}setOptional(t,e,s){let i=e[s];i!==void 0&&this.setValue(t,s,i)}static upload(t,e,s,i){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=s[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let s=[];for(let i=0,o=t.length;i!==o;++i){let r=t[i];r.id in e&&s.push(r)}return s}};gM=37297,xM=0;sp=new ve;wM={[Lh]:"Linear",[kh]:"Reinhard",[Nh]:"Cineon",[ca]:"ACESFilmic",[Dh]:"AgX",[Fh]:"Neutral",[Bh]:"Custom"};Xc=new R;RM=/^[ \t]*#include +<([\w\d./]+)>/gm;CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;zM={[la]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};PM={[Jo]:"ENVMAP_MODE_REFRACTION"};kM={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};DM=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,s){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(s)===!1&&(i.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){let e=this.shaderCache,s=e.get(t);return s===void 0&&(s=new Ef(t),e.set(t,s)),s}},Ef=class{constructor(t){this.id=DM++,this.code=t,this.usedTimes=0}};YM=0;KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,JM=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],QM=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],up=new pe,xa=new R,df=new R;i5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let s=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,s=new $n({vertexShader:i5,fragmentShader:o5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new Pe(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends Os{constructor(t,e){super();let s=this,i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",m=new yf,g={},y=e.getContextAttributes(),w=null,E=null,b=[],v=[],M=new xt,T=null,H=null,A=new Dn;A.viewport=new Ke;let I=new Dn;I.viewport=new Ke;let N=[A,I],O=new ec,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let X=b[q];return X===void 0&&(X=new Go,b[q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(q){let X=b[q];return X===void 0&&(X=new Go,b[q]=X),X.getGripSpace()},this.getHand=function(q){let X=b[q];return X===void 0&&(X=new Go,b[q]=X),X.getHandSpace()};function $(q){let X=v.indexOf(q.inputSource);if(X===-1)return;let rt=b[X];rt!==void 0&&(rt.update(q.inputSource,q.frame,c||r),rt.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",ht);for(let q=0;q<b.length;q++){let X=v[q];X!==null&&(v[q]=null,b[q].disconnect(X))}z=null,U=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(w),u=null,d=null,f=null,i=null,E=null,Yt.stop(),s.isPresenting=!1,t.setPixelRatio(T),t.setSize(M.width,M.height,!1),H!==null){let q=H.camera;q.fov=H.fov,q.zoom=H.zoom,q.updateProjectionMatrix(),H=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,s.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,s.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",V),i.addEventListener("inputsourceschange",ht),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,gt=null,Q=null;y.depth&&(Q=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=y.stencil?li:oi,gt=y.stencil?io:Ts);let Et={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new ss(d.textureWidth,d.textureHeight,{format:Rs,type:Jn,depthTexture:new ri(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new ss(u.framebufferWidth,u.framebufferHeight,{format:Rs,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Yt.setContext(i),Yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(q){for(let X=0;X<q.removed.length;X++){let rt=q.removed[X],gt=v.indexOf(rt);gt>=0&&(v[gt]=null,b[gt].disconnect(rt))}for(let X=0;X<q.added.length;X++){let rt=q.added[X],gt=v.indexOf(rt);if(gt===-1){for(let Et=0;Et<b.length;Et++)if(Et>=v.length){v.push(rt),gt=Et;break}else if(v[Et]===null){v[Et]=rt,gt=Et;break}if(gt===-1)break}let Q=b[gt];Q&&Q.connect(rt)}}function Y(q,X){X===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(X.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let X=q.near,rt=q.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),O.near=I.near=A.near=X,O.far=I.far=A.far=rt,(z!==O.near||U!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,U=O.far),O.layers.mask=q.layers.mask|6,A.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let gt=q.parent,Q=O.cameras;Y(O,gt);for(let Et=0;Et<Q.length;Et++)Y(Q[Et],gt);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),H===null&&q.isPerspectiveCamera&&(H={camera:q,fov:q.fov,zoom:q.zoom}),j(q,O,gt)};function j(q,X,rt){rt===null?q.matrix.copy(X.matrixWorld):(q.matrix.copy(rt.matrixWorld),q.matrix.invert(),q.matrix.multiply(X.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(X.projectionMatrix),q.projectionMatrixInverse.copy(X.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Oo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(q){return g[q]};let ot=null;function St(q,X){if(h=X.getViewerPose(c||r),p=X,h!==null){let rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let gt=!1;rt.length!==O.cameras.length&&(O.cameras.length=0,gt=!0);for(let Bt=0;Bt<rt.length;Bt++){let ne=rt[Bt],Dt=null;if(u!==null)Dt=u.getViewport(ne);else{let vt=f.getViewSubImage(d,ne);Dt=vt.viewport,Bt===0&&(t.setRenderTargetTextures(E,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(E))}let at=N[Bt];at===void 0&&(at=new Dn,at.layers.enable(Bt),at.viewport=new Ke,N[Bt]=at),at.matrix.fromArray(ne.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ne.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Bt===0&&(O.matrix.copy(at.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),gt===!0&&O.cameras.push(at)}let Q=i.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=s.getBinding();let Bt=f.getDepthInformation(rt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,i.renderState)}if(Q&&Q.includes("camera-access")&&x){t.state.unbindTexture(),f=s.getBinding();for(let Bt=0;Bt<rt.length;Bt++){let ne=rt[Bt].camera;if(ne){let Dt=g[ne];Dt||(Dt=new Xr,g[ne]=Dt);let at=f.getCameraImage(ne);Dt.sourceTexture=at}}}}for(let rt=0;rt<b.length;rt++){let gt=v[rt],Q=b[rt];gt!==null&&Q!==void 0&&Q.update(gt,X,c||r)}ot&&ot(q,X),X.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:X}),p=null}let Yt=new pp;Yt.setAnimationLoop(St),this.setAnimationLoop=function(q){ot=q},this.dispose=function(){}}},r5=new pe,Tp=new ve;Tp.set(-1,0,0,0,1,0,0,0,1);c5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ws=null;qc=class{constructor(t={}){let{canvas:e=Ld(),context:s=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Jn}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=r;let x=u,m=new Set([hc,cc,lc]),g=new Set([Jn,Ts,Qo,io,rc,ac]),y=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},b=null,v=null,M=[],T=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,O=null,z=null,U=null;this._outputColorSpace=re;let $=0,V=0,ht=null,Y=-1,j=null,ot=new Ke,St=new Ke,Yt=null,q=new Lt(0),X=0,rt=e.width,gt=e.height,Q=1,Et=null,Wt=null,Bt=new Ke(0,0,rt,gt),ne=new Ke(0,0,rt,gt),Dt=!1,at=new _i,vt=new kl,Mt=!1,Ut=!1,Ct=new pe,G=new R,et=new Ke,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function bt(){return ht===null?Q:1}let L=s;function Tt(_,F){return e.getContext(_,F)}let D,Zt,mt,me,qt,Jt,C,S,W,yt,dt,It,Nt,ct,ft,Pt,k,ut,st,kt,_t,B,Z;try{let _={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",wt,!1),L===null){let F="webgl2";if(L=Tt(F,_),L===null)throw Tt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(_){throw e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),we("WebGLRenderer: "+_.message),_}function nt(){D=new w3(L),D.init(),_t=new s5(L,D),Zt=new h3(L,D,t,_t),mt=new e5(L,D),Zt.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),O=L.createFramebuffer(),z=L.createFramebuffer(),U=L.createFramebuffer(),me=new T3(L),qt=new UM,Jt=new n5(L,D,mt,qt,Zt,_t,me),C=new y3(A),S=new _2(L),B=new l3(L,S),W=new b3(L,S,me,B),yt=new _3(L,W,S,B,me),ut=new S3(L,Zt,Jt),ft=new f3(qt),dt=new OM(A,C,D,Zt,B,ft),It=new a5(A,qt),Nt=new VM,ct=new jM(D),k=new a3(A,C,mt,yt,p,l),Pt=new t5(A,yt,Zt),Z=new l5(L,me,Zt,mt),st=new c3(L,D,me),kt=new v3(L,D,me),me.programs=dt.programs,A.capabilities=Zt,A.extensions=D,A.properties=qt,A.renderLists=Nt,A.shadowMap=Pt,A.state=mt,A.info=me}x!==Jn&&(H=new A3(x,e.width,e.height,a,i,o));let it=new wf(A,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=D.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=D.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(_){_!==void 0&&(Q=_,this.setSize(rt,gt,!1))},this.getSize=function(_){return _.set(rt,gt)},this.setSize=function(_,F,tt=!0){if(it.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=_,gt=F,e.width=Math.floor(_*Q),e.height=Math.floor(F*Q),tt===!0&&(e.style.width=_+"px",e.style.height=F+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(rt*Q,gt*Q).floor()},this.setDrawingBufferSize=function(_,F,tt){rt=_,gt=F,Q=tt,e.width=Math.floor(_*tt),e.height=Math.floor(F*tt),this.setViewport(0,0,_,F)},this.setEffects=function(_){if(x===Jn){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let F=0;F<_.length;F++)if(_[F].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ot)},this.getViewport=function(_){return _.copy(Bt)},this.setViewport=function(_,F,tt,K){_.isVector4?Bt.set(_.x,_.y,_.z,_.w):Bt.set(_,F,tt,K),mt.viewport(ot.copy(Bt).multiplyScalar(bt()).round())},this.getScissor=function(_){return _.copy(ne)},this.setScissor=function(_,F,tt,K){_.isVector4?ne.set(_.x,_.y,_.z,_.w):ne.set(_,F,tt,K),mt.scissor(St.copy(ne).multiplyScalar(bt()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(_){mt.setScissorTest(Dt=_)},this.setOpaqueSort=function(_){Et=_},this.setTransparentSort=function(_){Wt=_},this.getClearColor=function(_){return _.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(_=!0,F=!0,tt=!0){let K=0;if(_){let J=!1;if(ht!==null){let Gt=ht.texture.format;J=m.has(Gt)}if(J){let Gt=ht.texture.type,se=g.has(Gt),Ft=k.getClearColor(),Kt=k.getClearAlpha(),ae=Ft.r,Se=Ft.g,ke=Ft.b;se?(y[0]=ae,y[1]=Se,y[2]=ke,y[3]=Kt,L.clearBufferuiv(L.COLOR,0,y)):(w[0]=ae,w[1]=Se,w[2]=ke,w[3]=Kt,L.clearBufferiv(L.COLOR,0,w))}else K|=L.COLOR_BUFFER_BIT}F&&(K|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),N=_},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),k.dispose(),Nt.dispose(),ct.dispose(),Jt.dispose(),qt.dispose(),C.dispose(),yt.dispose(),W.dispose(),B.dispose(),Z.dispose(),dt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Zs),it.removeEventListener("sessionend",gi),rn.stop()};function pt(_){_.preventDefault(),Lr("WebGLRenderer: Context Lost."),I=!0}function At(){Lr("WebGLRenderer: Context Restored."),I=!1;let _=me.autoReset,F=Pt.enabled,tt=Pt.autoUpdate,K=Pt.needsUpdate,J=Pt.type;nt(),me.autoReset=_,Pt.enabled=F,Pt.autoUpdate=tt,Pt.needsUpdate=K,Pt.type=J}function wt(_){we("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ee(_){let F=_.target;F.removeEventListener("dispose",Ee),Ie(F)}function Ie(_){Ue(_),qt.remove(_)}function Ue(_){let F=qt.get(_).programs;F!==void 0&&(F.forEach(function(tt){dt.releaseProgram(tt)}),_.isShaderMaterial&&dt.releaseShaderCache(_))}this.renderBufferDirect=function(_,F,tt,K,J,Gt){F===null&&(F=zt);let se=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ft=$1(_,F,tt,K,J);mt.setMaterial(K,se);let Kt=tt.index,ae=1;if(K.wireframe===!0){if(Kt=W.getWireframeAttribute(tt),Kt===void 0)return;ae=2}let Se=tt.drawRange,ke=tt.attributes.position,ie=Se.start*ae,Ne=(Se.start+Se.count)*ae;Gt!==null&&(ie=Math.max(ie,Gt.start*ae),Ne=Math.min(Ne,(Gt.start+Gt.count)*ae)),Kt!==null?(ie=Math.max(ie,0),Ne=Math.min(Ne,Kt.count)):ke!=null&&(ie=Math.max(ie,0),Ne=Math.min(Ne,ke.count));let gn=Ne-ie;if(gn<0||gn===1/0)return;B.setup(J,K,Ft,tt,Kt);let je,qe=st;if(Kt!==null&&(je=S.get(Kt),qe=kt,qe.setIndex(je)),J.isMesh)K.wireframe===!0?(mt.setLineWidth(K.wireframeLinewidth*bt()),qe.setMode(L.LINES)):qe.setMode(L.TRIANGLES);else if(J.isLine){let Ln=K.linewidth;Ln===void 0&&(Ln=1),mt.setLineWidth(Ln*bt()),J.isLineSegments?qe.setMode(L.LINES):J.isLineLoop?qe.setMode(L.LINE_LOOP):qe.setMode(L.LINE_STRIP)}else J.isPoints?qe.setMode(L.POINTS):J.isSprite&&qe.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(D.get("WEBGL_multi_draw"))qe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ln=J._multiDrawStarts,oe=J._multiDrawCounts,Vn=J._multiDrawCount,Ge=Kt?S.get(Kt).bytesPerElement:1,Vi=qt.get(K).currentProgram.getUniforms();for(let kn=0;kn<Vn;kn++)Vi.setValue(L,"_gl_DrawID",kn),qe.render(Ln[kn]/Ge,oe[kn])}else if(J.isInstancedMesh)qe.renderInstances(ie,gn,J.count);else if(tt.isInstancedBufferGeometry){let Ln=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,oe=Math.min(tt.instanceCount,Ln);qe.renderInstances(ie,gn,oe)}else qe.render(ie,gn)};function he(_,F,tt,K){N!==null&&_.isNodeMaterial&&N.setObject(K,_),Mt===!0&&ft.setState(_,tt,!1),_.transparent===!0&&_.side===Te&&_.forceSinglePass===!1?(_.side=fn,_.needsUpdate=!0,Mr(_,F,K),_.side=Hi,_.needsUpdate=!0,Mr(_,F,K),_.side=Te):Mr(_,F,K)}this.compile=function(_,F,tt=null){tt===null&&(tt=_),N!==null&&N.renderStart(_,F,tt),v=ct.get(tt),v.init(F),T.push(v),tt.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),_!==tt&&_.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(v.pushLight(J),J.castShadow&&v.pushShadow(J))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),Ut=this.localClippingEnabled,Mt=ft.init(this.clippingPlanes,Ut),Mt===!0&&ft.setGlobalState(this.clippingPlanes,F),N!==null&&Pt.render(v.state.shadowsArray,tt,F);let K=new Set;return _.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Gt=J.material;if(Gt)if(Array.isArray(Gt))for(let se=0;se<Gt.length;se++){let Ft=Gt[se];he(Ft,tt,F,J),K.add(Ft)}else he(Gt,tt,F,J),K.add(Gt)}),v=T.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(_,F,tt=null){let K=this.compile(_,F,tt);return new Promise(J=>{function Gt(){if(K.forEach(function(se){let Kt=qt.get(se).currentProgram;(Kt===void 0||Kt.isReady())&&K.delete(se)}),K.size===0){J(_);return}setTimeout(Gt,10)}D.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let $e=null;function zn(_){$e&&$e(_)}function Zs(){rn.stop()}function gi(){rn.start()}let rn=new pp;rn.setAnimationLoop(zn),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(_){$e=_,it.setAnimationLoop(_),_===null?rn.stop():rn.start()},it.addEventListener("sessionstart",Zs),it.addEventListener("sessionend",gi),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(_,F);let tt=it.enabled===!0&&it.isPresenting===!0,K=H!==null&&(ht===null||tt)&&H.begin(A,ht);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),_.isScene===!0&&_.onBeforeRender(A,_,F,ht),v=ct.get(_,T.length),v.init(F),v.state.textureUnits=Jt.getTextureUnits(),T.push(v),Ct.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?vt.setFromArrayCamera(F):at.setFromProjectionMatrix(Ct,cs,F.reversedDepth),Ut=this.localClippingEnabled,Mt=ft.init(this.clippingPlanes,Ut),b=Nt.get(_,M.length),b.init(),M.push(b),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let se=A.xr.getDepthSensingMesh();se!==null&&ms(se,F,-1/0,A.sortObjects)}ms(_,F,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(v.state.lightsArray),A.sortObjects===!0&&b.sort(Et,Wt),Qt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Qt&&k.addToRenderList(b,_),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&ft.beginShadows();let J=v.state.shadowsArray;if(Pt.render(J,_,F),Mt===!0&&ft.endShadows(),(K&&H.hasRenderPass())===!1){let se=b.opaque,Ft=b.transmissive;if(v.setupLights(),F.isArrayCamera){let Kt=F.cameras;if(Ft.length>0)for(let ae=0,Se=Kt.length;ae<Se;ae++){let ke=Kt[ae];W0(se,Ft,_,ke)}Qt&&k.render(_);for(let ae=0,Se=Kt.length;ae<Se;ae++){let ke=Kt[ae];xr(b,_,ke,ke.viewport)}}else Ft.length>0&&W0(se,Ft,_,F),Qt&&k.render(_),xr(b,_,F)}ht!==null&&V===0&&(Jt.updateMultisampleRenderTarget(ht),Jt.updateRenderTargetMipmap(ht)),K&&H.end(A),_.isScene===!0&&_.onAfterRender(A,_,F),B.resetDefaultState(),Y=-1,j=null,T.pop(),T.length>0?(v=T[T.length-1],Jt.setTextureUnits(v.state.textureUnits),Mt===!0&&ft.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,N!==null&&N.renderEnd()};function ms(_,F,tt,K){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)tt=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(F);else if(_.isLight)v.pushLight(_),_.castShadow&&v.pushShadow(_);else if(_.isSprite){let se=F.isArrayCamera?vt:at;if(!_.frustumCulled||_.intersectsFrustum(se)){K&&et.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ct);let Ft=yt.update(_),Kt=_.material;Kt.visible&&b.push(_,Ft,Kt,tt,et.z,null,F)}}else if(_.isMesh||_.isLine||_.isPoints){let se=F.isArrayCamera?vt:at;if(!_.frustumCulled||_.intersectsFrustum(se)){let Ft=yt.update(_),Kt=_.material;if(K&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),et.copy(_.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),et.copy(Ft.boundingSphere.center)),et.applyMatrix4(_.matrixWorld).applyMatrix4(Ct)),Array.isArray(Kt)){let ae=Ft.groups;for(let Se=0,ke=ae.length;Se<ke;Se++){let ie=ae[Se],Ne=Kt[ie.materialIndex];Ne&&Ne.visible&&b.push(_,Ft,Ne,tt,et.z,ie,F)}}else Kt.visible&&b.push(_,Ft,Kt,tt,et.z,null,F)}}}let Gt=_.children;for(let se=0,Ft=Gt.length;se<Ft;se++)ms(Gt[se],F,tt,K)}function xr(_,F,tt,K){let{opaque:J,transmissive:Gt,transparent:se}=_;v.setupLightsView(tt),Mt===!0&&ft.setGlobalState(A.clippingPlanes,tt),K&&mt.viewport(ot.copy(K)),J.length>0&&wo(J,F,tt),Gt.length>0&&wo(Gt,F,tt),se.length>0&&wo(se,F,tt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function W0(_,F,tt,K){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[K.id]===void 0){let ie=D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[K.id]=new ss(1,1,{generateMipmaps:!0,type:ie?_s:Jn,minFilter:ai,samples:Math.max(4,Zt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let Gt=v.state.transmissionRenderTarget[K.id],se=K.viewport||ot;Gt.setSize(se.z*A.transmissionResolutionScale,se.w*A.transmissionResolutionScale);let Ft=A.getRenderTarget(),Kt=A.getActiveCubeFace(),ae=A.getActiveMipmapLevel();A.setRenderTarget(Gt),A.getClearColor(q),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),Qt&&k.render(tt);let Se=A.toneMapping;A.toneMapping=Vs;let ke=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),v.setupLightsView(K),Mt===!0&&ft.setGlobalState(A.clippingPlanes,K),wo(_,tt,K),Jt.updateMultisampleRenderTarget(Gt),Jt.updateRenderTargetMipmap(Gt),D.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ne=0,gn=F.length;Ne<gn;Ne++){let je=F[Ne],{object:qe,geometry:Ln,material:oe,group:Vn}=je;if(oe.side===Te&&qe.layers.test(K.layers)){let Ge=oe.side;oe.side=fn,oe.needsUpdate=!0,du(qe,tt,K,Ln,oe,Vn),oe.side=Ge,oe.needsUpdate=!0,ie=!0}}ie===!0&&(Jt.updateMultisampleRenderTarget(Gt),Jt.updateRenderTargetMipmap(Gt))}A.setRenderTarget(Ft,Kt,ae),A.setClearColor(q,X),ke!==void 0&&(K.viewport=ke),A.toneMapping=Se}function wo(_,F,tt){let K=F.isScene===!0?F.overrideMaterial:null;for(let J=0,Gt=_.length;J<Gt;J++){let se=_[J],{object:Ft,geometry:Kt,group:ae}=se,Se=se.material;Se.allowOverride===!0&&K!==null&&(Se=K),Ft.layers.test(tt.layers)&&du(Ft,F,tt,Kt,Se,ae)}}function du(_,F,tt,K,J,Gt){N!==null&&J.isNodeMaterial&&N.setObject(_,J),_.onBeforeRender(A,F,tt,K,J,Gt),_.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),J.onBeforeRender(A,F,tt,K,_,Gt),J.transparent===!0&&J.side===Te&&J.forceSinglePass===!1?(J.side=fn,J.needsUpdate=!0,A.renderBufferDirect(tt,F,K,J,_,Gt),J.side=Hi,J.needsUpdate=!0,A.renderBufferDirect(tt,F,K,J,_,Gt),J.side=Te):A.renderBufferDirect(tt,F,K,J,_,Gt),_.onAfterRender(A,F,tt,K,J,Gt)}function pu(_){let F=0;for(let tt of _)tt.texture!==null&&F++;return F}function Mr(_,F,tt){F.isScene!==!0&&(F=zt);let K=qt.get(_),J=v.state.lights,Gt=v.state.shadowsArray,se=J.state.version,Ft=dt.getParameters(_,J.state,Gt,F,tt,v.state.lightProbeGridArray),Kt=dt.getProgramCacheKey(Ft),ae=K.programs;K.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,K.fog=F.fog;let Se=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;K.envMap=C.get(_.envMap||K.environment,Se),K.envMapRotation=K.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,ae===void 0&&(_.addEventListener("dispose",Ee),ae=new Map,K.programs=ae,K.programVariants=new Map);let ke=ae.get(Kt);if(ke!==void 0){if(K.currentProgram===ke&&K.lightsStateVersion===se)return gu(_,Ft),ke}else Ft.uniforms=dt.getUniforms(_),N!==null&&_.isNodeMaterial&&N.build(_,tt,Ft),_.onBeforeCompile(Ft,A),ke=dt.acquireProgram(Ft,Kt),ae.set(Kt,ke),K.uniforms=Ft.uniforms;let ie=K.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ie.clippingPlanes=ft.uniform),gu(_,Ft),K.needsLights=K1(_),K.lightsStateVersion=se,K.needsLights&&(ie.ambientLightColor.value=J.state.ambient,ie.lightProbe.value=J.state.probe,ie.sunLights.value=J.state.sun,ie.sunLightShadows.value=J.state.sunShadow,ie.directionalLights.value=J.state.directional,ie.directionalLightShadows.value=J.state.directionalShadow,ie.spotLights.value=J.state.spot,ie.spotLightShadows.value=J.state.spotShadow,ie.rectAreaLights.value=J.state.rectArea,ie.ltc_1.value=J.state.rectAreaLTC1,ie.ltc_2.value=J.state.rectAreaLTC2,ie.pointLights.value=J.state.point,ie.pointLightShadows.value=J.state.pointShadow,ie.hemisphereLights.value=J.state.hemi,ie.sunShadowMatrix.value=J.state.sunShadowMatrix,ie.sunShadowCascade.value=J.state.sunShadowCascade,ie.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ie.spotLightMatrix.value=J.state.spotLightMatrix,ie.spotLightMap.value=J.state.spotLightMap,ie.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=pu(v.state.lightProbeGridArray),K.currentProgram=ke,K.uniformsList=null,ke}function q1(_,F,tt,K,J){let Gt=qt.get(_),se=Gt.currentProgram.id+","+K+","+J,Ft=Gt.programVariants.get(se);return Ft===void 0?(Ft=Mr(_,F,tt),Gt.programVariants.set(se,Ft)):(Gt.currentProgram=Ft,Gt.uniformsList=null,Gt.outputColorSpace=K,Gt.toneMapping=J),Ft}function mu(_){if(_.uniformsList===null){let F=_.currentProgram.getUniforms();_.uniformsList=tr.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function gu(_,F){let tt=qt.get(_);tt.outputColorSpace=F.outputColorSpace,tt.batching=F.batching,tt.batchingColor=F.batchingColor,tt.instancing=F.instancing,tt.instancingColor=F.instancingColor,tt.instancingMorph=F.instancingMorph,tt.skinning=F.skinning,tt.morphTargets=F.morphTargets,tt.morphNormals=F.morphNormals,tt.morphColors=F.morphColors,tt.morphTargetsCount=F.morphTargetsCount,tt.numClippingPlanes=F.numClippingPlanes,tt.numIntersection=F.numClipIntersection,tt.vertexAlphas=F.vertexAlphas,tt.vertexTangents=F.vertexTangents,tt.toneMapping=F.toneMapping}function $1(_,F,tt,K,J){F.isScene!==!0&&(F=zt),Jt.resetTextureUnits();let Gt=F.fog,se=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?F.environment:null,Ft=ht===null?A.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Be.workingColorSpace,Kt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ae=C.get(K.envMap||se,Kt),Se=K.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ke=!!tt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ie=!!tt.morphAttributes.position,Ne=!!tt.morphAttributes.normal,gn=!!tt.morphAttributes.color,je=Vs;K.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(je=A.toneMapping);let qe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ln=qe!==void 0?qe.length:0,oe=qt.get(K),Vn=v.state.lights;if(Mt===!0&&(Ut===!0||_!==j)){let en=_===j&&K.id===Y;ft.setState(K,_,en)}let Ge=!1,Vi=!1;K.version===oe.__version?oe.needsLights&&oe.lightsStateVersion!==Vn.state.version||J.isBatchedMesh&&oe.batching===!1||!J.isBatchedMesh&&oe.batching===!0||J.isBatchedMesh&&oe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&oe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&oe.instancing===!1||!J.isInstancedMesh&&oe.instancing===!0||J.isSkinnedMesh&&oe.skinning===!1||!J.isSkinnedMesh&&oe.skinning===!0||J.isInstancedMesh&&oe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&oe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&oe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&oe.instancingMorph===!1&&J.morphTexture!==null||oe.envMap!==ae||K.fog===!0&&oe.fog!==Gt||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==ft.numPlanes||oe.numIntersection!==ft.numIntersection)||oe.vertexAlphas!==Se||oe.vertexTangents!==ke||oe.morphTargets!==ie||oe.morphNormals!==Ne||oe.morphColors!==gn||oe.morphTargetsCount!==Ln||oe.numLightProbeGrids!==pu(v.state.lightProbeGridArray)?Ge=!0:(oe.outputColorSpace!==Ft||oe.toneMapping!==je)&&(Vi=!0):(Ge=!0,oe.__version=K.version);let kn=oe.currentProgram;(Ge===!0||Vi===!0)&&(kn=Vi===!0?q1(K,F,J,Ft,je):Mr(K,F,J),N&&K.isNodeMaterial&&N.onUpdateProgram(K,kn,oe));let $a=!1,xi=!1,Wi=!1,Fe=kn.getUniforms(),In=oe.uniforms;if(mt.useProgram(kn.program)&&($a=!0,xi=!0,Wi=!0),K.id!==Y&&(Y=K.id,xi=!0),$a||j!==_){mt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),Fe.setValue(L,"projectionMatrix",_.projectionMatrix),Fe.setValue(L,"viewMatrix",_.matrixWorldInverse);let _n=Fe.map.cameraPosition;_n!==void 0&&_n.setValue(L,G.setFromMatrixPosition(_.matrixWorld)),Zt.logarithmicDepthBuffer&&Fe.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Fe.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),j!==_&&(j=_,xi=!0,Wi=!0)}if(oe.needsLights&&(Vn.state.sunShadowMap.length>0&&Fe.setValue(L,"sunShadowMap",Vn.state.sunShadowMap,Jt),Vn.state.directionalShadowMap.length>0&&Fe.setValue(L,"directionalShadowMap",Vn.state.directionalShadowMap,Jt),Vn.state.spotShadowMap.length>0&&Fe.setValue(L,"spotShadowMap",Vn.state.spotShadowMap,Jt),Vn.state.pointShadowMap.length>0&&Fe.setValue(L,"pointShadowMap",Vn.state.pointShadowMap,Jt)),J.isSkinnedMesh){Fe.setOptional(L,J,"bindMatrix"),Fe.setOptional(L,J,"bindMatrixInverse");let en=J.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Fe.setValue(L,"boneTexture",en.boneTexture,Jt))}J.isBatchedMesh&&(Fe.setOptional(L,J,"batchingTexture"),Fe.setValue(L,"batchingTexture",J._matricesTexture,Jt),Fe.setOptional(L,J,"batchingIdTexture"),Fe.setValue(L,"batchingIdTexture",J._indirectTexture,Jt),Fe.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&Fe.setValue(L,"batchingColorTexture",J._colorsTexture,Jt));let gs=tt.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&ut.update(J,tt,kn),(xi||oe.receiveShadow!==J.receiveShadow)&&(oe.receiveShadow=J.receiveShadow,Fe.setValue(L,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&F.environment!==null&&(In.envMapIntensity.value=F.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=h5()),xi){if(Fe.setValue(L,"toneMappingExposure",A.toneMappingExposure),oe.needsLights&&j1(In,Wi),Gt&&K.fog===!0&&It.refreshFogUniforms(In,Gt),It.refreshMaterialUniforms(In,K,Q,gt,v.state.transmissionRenderTarget[_.id]),oe.needsLights&&oe.numLightProbeGrids>0){let en=E,_n=0;for(let Js of v.state.lightProbeGridArray)Js.texture!==null&&(en.textures[_n]=Js.texture,en.min[_n]=Js.boundingBox.min,en.max[_n]=Js.boundingBox.max,en.resolution[_n]=Js.resolution,_n++);for(let Js in en)en[Js].length=_n;In.probesSH.value=en.textures,In.probesMin.value=en.min,In.probesMax.value=en.max,In.probesResolution.value=en.resolution}tr.upload(L,mu(oe),In,Jt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(tr.upload(L,mu(oe),In,Jt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Fe.setValue(L,"center",J.center),Fe.setValue(L,"modelViewMatrix",J.modelViewMatrix),Fe.setValue(L,"normalMatrix",J.normalMatrix),Fe.setValue(L,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){let en=K.uniformsGroups;for(let _n=0,Js=en.length;_n<Js;_n++){let Mu=en[_n];Z.update(Mu,kn),Z.bind(Mu,kn)}}return kn}function j1(_,F){_.ambientLightColor.needsUpdate=F,_.lightProbe.needsUpdate=F,_.sunLights.needsUpdate=F,_.sunLightShadows.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function K1(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(_,F,tt){let K=qt.get(_);K.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),qt.get(_.texture).__webglTexture=F,qt.get(_.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:tt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,F){let tt=qt.get(_);tt.__webglFramebuffer=F,tt.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(_,F=0,tt=0){ht=_,$=F,V=tt;let K=null,J=!1,Gt=!1;if(_){let Ft=qt.get(_);if(Ft.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(L.FRAMEBUFFER,Ft.__webglFramebuffer),ot.copy(_.viewport),St.copy(_.scissor),Yt=_.scissorTest,mt.viewport(ot),mt.scissor(St),mt.setScissorTest(Yt),Y=-1;return}else if(Ft.__webglFramebuffer===void 0)Jt.setupRenderTarget(_);else if(Ft.__hasExternalTextures)Jt.rebindTextures(_,qt.get(_.texture).__webglTexture,qt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Se=_.depthTexture;if(Ft.__boundDepthTexture!==Se){if(Se!==null&&qt.has(Se)&&(_.width!==Se.image.width||_.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(_)}}let Kt=_.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Gt=!0);let ae=qt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ae[F])?K=ae[F][tt]:K=ae[F],J=!0):_.samples>0&&Jt.useMultisampledRTT(_)===!1?K=qt.get(_).__webglMultisampledFramebuffer:Array.isArray(ae)?K=ae[tt]:K=ae,ot.copy(_.viewport),St.copy(_.scissor),Yt=_.scissorTest}else ot.copy(Bt).multiplyScalar(Q).floor(),St.copy(ne).multiplyScalar(Q).floor(),Yt=Dt;if(tt!==0&&(K=O),mt.bindFramebuffer(L.FRAMEBUFFER,K)&&mt.drawBuffers(_,K),mt.viewport(ot),mt.scissor(St),mt.setScissorTest(Yt),J){let Ft=qt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ft.__webglTexture,tt)}else if(Gt){let Ft=F;for(let Kt=0;Kt<_.textures.length;Kt++){let ae=qt.get(_.textures[Kt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Kt,ae.__webglTexture,tt,Ft)}}else if(_!==null&&tt!==0){let Ft=qt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ft.__webglTexture,tt)}Y=-1};function xu(_){let F=qt.get(_);return(F.__readFormat!==_.format||F.__readType!==_.type)&&(F.__readFormat=_.format,F.__readType=_.type,F.__formatReadable=Zt.textureFormatReadable(_.format),F.__typeReadable=Zt.textureTypeReadable(_.type)),F}this.readRenderTargetPixels=function(_,F,tt,K,J,Gt,se,Ft=0){if(!(_&&_.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&se!==void 0&&(Kt=Kt[se],Array.isArray(Kt)&&(Kt=Kt[0])),Kt){mt.bindFramebuffer(L.FRAMEBUFFER,Kt);try{let ae=_.textures[Ft],Se=ae.format,ke=ae.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft);let ie=xu(ae);if(ie.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=_.width-K&&tt>=0&&tt<=_.height-J&&L.readPixels(F,tt,K,J,_t.convert(Se),_t.convert(ke),Gt)}finally{let ae=ht!==null?qt.get(ht).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(_,F,tt,K,J,Gt,se,Ft=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&se!==void 0&&(Kt=Kt[se],Array.isArray(Kt)&&(Kt=Kt[0])),Kt)if(F>=0&&F<=_.width-K&&tt>=0&&tt<=_.height-J){mt.bindFramebuffer(L.FRAMEBUFFER,Kt);let ae=_.textures[Ft],Se=ae.format,ke=ae.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft);let ie=xu(ae);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.bufferData(L.PIXEL_PACK_BUFFER,Gt.byteLength,L.STREAM_READ),L.readPixels(F,tt,K,J,_t.convert(Se),_t.convert(ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let gn=ht!==null?qt.get(ht).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,gn);let je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nd(L,je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Gt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ne),L.deleteSync(je),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,F=null,tt=0){let K=Math.pow(2,-tt),J=Math.floor(_.image.width*K),Gt=Math.floor(_.image.height*K),se=F!==null?F.x:0,Ft=F!==null?F.y:0;Jt.setTexture2D(_,0),L.copyTexSubImage2D(L.TEXTURE_2D,tt,0,0,se,Ft,J,Gt),mt.unbindTexture()},this.copyTextureToTexture=function(_,F,tt=null,K=null,J=0,Gt=0){let se,Ft,Kt,ae,Se,ke,ie,Ne,gn,je=_.isCompressedTexture?_.mipmaps[Gt]:_.image;if(tt!==null)se=tt.max.x-tt.min.x,Ft=tt.max.y-tt.min.y,Kt=tt.isBox3?tt.max.z-tt.min.z:1,ae=tt.min.x,Se=tt.min.y,ke=tt.isBox3?tt.min.z:0;else{let Fe=Math.pow(2,-J);se=Math.floor(je.width*Fe),Ft=Math.floor(je.height*Fe),_.isDataArrayTexture?Kt=je.depth:_.isData3DTexture?Kt=Math.floor(je.depth*Fe):Kt=1,ae=0,Se=0,ke=0}K!==null?(ie=K.x,Ne=K.y,gn=K.z):(ie=0,Ne=0,gn=0);let qe=_t.convert(F.format),Ln=_t.convert(F.type),oe;F.isData3DTexture?(Jt.setTexture3D(F,0),oe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Jt.setTexture2DArray(F,0),oe=L.TEXTURE_2D_ARRAY):(Jt.setTexture2D(F,0),oe=L.TEXTURE_2D),mt.activeTexture(L.TEXTURE0),mt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),mt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),mt.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let Vn=mt.getParameter(L.UNPACK_ROW_LENGTH),Ge=mt.getParameter(L.UNPACK_IMAGE_HEIGHT),Vi=mt.getParameter(L.UNPACK_SKIP_PIXELS),kn=mt.getParameter(L.UNPACK_SKIP_ROWS),$a=mt.getParameter(L.UNPACK_SKIP_IMAGES);mt.pixelStorei(L.UNPACK_ROW_LENGTH,je.width),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,je.height),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,ae),mt.pixelStorei(L.UNPACK_SKIP_ROWS,Se),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);let xi=_.isDataArrayTexture||_.isData3DTexture,Wi=F.isDataArrayTexture||F.isData3DTexture;if(_.isDepthTexture){let Fe=qt.get(_),In=qt.get(F),gs=qt.get(Fe.__renderTarget),en=qt.get(In.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,gs.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let _n=0;_n<Kt;_n++)xi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.get(_).__webglTexture,J,ke+_n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.get(F).__webglTexture,Gt,gn+_n)),L.blitFramebuffer(ae,Se,ae+se,Se+Ft,ie,Ne,ie+se,Ne+Ft,L.DEPTH_BUFFER_BIT,L.NEAREST);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||_.isRenderTargetTexture||qt.has(_)){let Fe=qt.get(_),In=qt.get(F);mt.bindFramebuffer(L.READ_FRAMEBUFFER,z),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,U);for(let gs=0;gs<Kt;gs++)xi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.__webglTexture,J,ke+gs):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,J),Wi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,In.__webglTexture,Gt,gn+gs):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,In.__webglTexture,Gt),J!==0?L.blitFramebuffer(ae,Se,ae+se,Se+Ft,ie,Ne,ie+se,Ne+Ft,L.COLOR_BUFFER_BIT,L.NEAREST):Wi?L.copyTexSubImage3D(oe,Gt,ie,Ne,gn+gs,ae,Se,se,Ft):L.copyTexSubImage2D(oe,Gt,ie,Ne,ae,Se,se,Ft);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Wi?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(oe,Gt,ie,Ne,gn,se,Ft,Kt,qe,Ln,je.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(oe,Gt,ie,Ne,gn,se,Ft,Kt,qe,je.data):L.texSubImage3D(oe,Gt,ie,Ne,gn,se,Ft,Kt,qe,Ln,je):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Gt,ie,Ne,se,Ft,qe,Ln,je.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Gt,ie,Ne,je.width,je.height,qe,je.data):L.texSubImage2D(L.TEXTURE_2D,Gt,ie,Ne,se,Ft,qe,Ln,je);mt.pixelStorei(L.UNPACK_ROW_LENGTH,Vn),mt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ge),mt.pixelStorei(L.UNPACK_SKIP_PIXELS,Vi),mt.pixelStorei(L.UNPACK_SKIP_ROWS,kn),mt.pixelStorei(L.UNPACK_SKIP_IMAGES,$a),Gt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&L.generateMipmap(oe),mt.unbindTexture()},this.initRenderTarget=function(_){qt.get(_).__webglFramebuffer===void 0&&Jt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Jt.setTextureCube(_,0):_.isData3DTexture?Jt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Jt.setTexture2DArray(_,0):Jt.setTexture2D(_,0),mt.unbindTexture()},this.resetState=function(){$=0,V=0,ht=null,mt.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}}});var _p={};J1(_p,{computeMikkTSpaceTangents:()=>f5,computeMorphedAttributes:()=>x5,deepCloneAttribute:()=>u5,deinterleaveAttribute:()=>Kc,deinterleaveGeometry:()=>p5,estimateBytesUsed:()=>m5,interleaveAttributes:()=>d5,mergeAttributes:()=>bf,mergeGeometries:()=>$t,mergeGroups:()=>M5,mergeVertices:()=>Sp,remapAttribute:()=>vf,toCreasedNormals:()=>E5,toTrianglesDrawMode:()=>g5});function f5(n,t,e=!0){if(!t||!t.isReady)throw new Error("THREE.BufferGeometryUtils: Initialized MikkTSpace library required.");if(!n.hasAttribute("position")||!n.hasAttribute("normal")||!n.hasAttribute("uv"))throw new Error('THREE.BufferGeometryUtils: Tangents require "position", "normal", and "uv" attributes.');function s(l){if(l.normalized||l.isInterleavedBufferAttribute){let c=new Float32Array(l.count*l.itemSize);for(let h=0,f=0;h<l.count;h++)c[f++]=l.getX(h),c[f++]=l.getY(h),l.itemSize>2&&(c[f++]=l.getZ(h));return c}return l.array instanceof Float32Array?l.array:new Float32Array(l.array)}let i=n.index?n.toNonIndexed():n,o=t.generateTangents(s(i.attributes.position),s(i.attributes.normal),s(i.attributes.uv));if(e)for(let l=3;l<o.length;l+=4)o[l]*=-1;let r=i.attributes.normal,a=r.array;if(r.normalized&&(a instanceof Int8Array||a instanceof Int16Array)){let l=new a.constructor(o.length);for(let c=0;c<o.length;c++)l[c]=Ii.normalize(o[c],l);i.setAttribute("tangent",new be(l,4,!0))}else i.setAttribute("tangent",new be(o,4));return n!==i&&n.copy(i),n}function $t(n,t=!1){let e=n[0].index!==null,s=new Set(Object.keys(n[0].attributes)),i=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,l=new te;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.attributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in o){let f=bf(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][d]);let p=bf(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function bf(n){let t,e,s,i=-1,o=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=h.normalized),s!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}let r=new t(o),a=new be(r,e,s),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function u5(n){return n.isInstancedInterleavedBufferAttribute||n.isInterleavedBufferAttribute?Kc(n):n.isInstancedBufferAttribute?new Wo().copy(n):new be().copy(n)}function d5(n){let t,e=0,s=0;for(let c=0,h=n.length;c<h;++c){let f=n[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("AttributeBuffers of different types cannot be interleaved"),null;e+=f.array.length,s+=f.itemSize}let i=new Or(new t(e),s),o=0,r=[],a=["getX","getY","getZ","getW"],l=["setX","setY","setZ","setW"];for(let c=0,h=n.length;c<h;c++){let f=n[c],d=f.itemSize,u=f.count,p=new Ur(i,d,o,f.normalized);r.push(p),o+=d;for(let x=0;x<u;x++)for(let m=0;m<d;m++)p[l[m]](x,f[a[m]](x))}return r}function Kc(n){let t=n.data.array.constructor,e=n.count,s=n.itemSize,i=n.normalized,o=new t(e*s),r;n.isInstancedInterleavedBufferAttribute?r=new Wo(o,s,i,n.meshPerAttribute):r=new be(o,s,i);for(let a=0;a<e;a++)r.setX(a,n.getX(a)),s>=2&&r.setY(a,n.getY(a)),s>=3&&r.setZ(a,n.getZ(a)),s>=4&&r.setW(a,n.getW(a));return r}function p5(n){let t=n.attributes,e=n.morphAttributes,s=new Map;for(let i in t){let o=t[i];o.isInterleavedBufferAttribute&&(s.has(o)||s.set(o,Kc(o)),t[i]=s.get(o))}for(let i in e){let o=e[i];for(let r=0,a=o.length;r<a;r++){let l=o[r];l.isInterleavedBufferAttribute&&(s.has(l)||s.set(l,Kc(l)),o[r]=s.get(l))}}}function m5(n){let t=0;for(let s in n.attributes){let i=n.getAttribute(s);t+=i.count*i.itemSize*i.array.BYTES_PER_ELEMENT}let e=n.getIndex();return t+=e?e.count*e.itemSize*e.array.BYTES_PER_ELEMENT:0,t}function Sp(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},s=n.getIndex(),i=n.getAttribute("position"),o=s?s.count:i.count,r=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],d=t*.5,u=Math.log10(1/t),p=Math.pow(10,u),x=d*p;for(let g=0;g<o;g++){let y=s?s.getX(g):g,w="";for(let E=0,b=a.length;E<b;E++){let v=a[E],M=n.getAttribute(v),T=M.itemSize;for(let H=0;H<T;H++)w+=`${Math.trunc(M[f[H]](y)*p+x)},`}w in e?h.push(e[w]):(l.push(y),e[w]=r,h.push(r),r++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,vf(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(y=>vf(y,l,c));return m.setIndex(h),m}function g5(n,t){if(t===$h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===Uc||t===jh){let e=n.getIndex();if(e===null){let o=[],r=n.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)o.push(a);n.setIndex(o),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let s=e.count-2,i=[];if(t===Uc)for(let o=1;o<=s;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<s;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));return i.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(i),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}function x5(n){let t=new R,e=new R,s=new R,i=new R,o=new R,r=new R,a=new R,l=new R,c=new R;function h(Y,j,ot,St,Yt,q,X,rt){t.fromBufferAttribute(j,Yt),e.fromBufferAttribute(j,q),s.fromBufferAttribute(j,X);let gt=Y.morphTargetInfluences;if(ot&&gt){a.set(0,0,0),l.set(0,0,0),c.set(0,0,0);for(let Q=0,Et=ot.length;Q<Et;Q++){let Wt=gt[Q],Bt=ot[Q];Wt!==0&&(i.fromBufferAttribute(Bt,Yt),o.fromBufferAttribute(Bt,q),r.fromBufferAttribute(Bt,X),St?(a.addScaledVector(i,Wt),l.addScaledVector(o,Wt),c.addScaledVector(r,Wt)):(a.addScaledVector(i.sub(t),Wt),l.addScaledVector(o.sub(e),Wt),c.addScaledVector(r.sub(s),Wt)))}t.add(a),e.add(l),s.add(c)}Y.isSkinnedMesh&&(Y.applyBoneTransform(Yt,t),Y.applyBoneTransform(q,e),Y.applyBoneTransform(X,s)),rt[Yt*3+0]=t.x,rt[Yt*3+1]=t.y,rt[Yt*3+2]=t.z,rt[q*3+0]=e.x,rt[q*3+1]=e.y,rt[q*3+2]=e.z,rt[X*3+0]=s.x,rt[X*3+1]=s.y,rt[X*3+2]=s.z}let f=n.geometry,d=n.material,u,p,x,m=f.index,g=f.attributes.position,y=f.morphAttributes.position,w=f.morphTargetsRelative,E=f.attributes.normal,b=f.morphAttributes.normal,v=f.groups,M=f.drawRange,T,H,A,I,N,O,z,U=new Float32Array(g.count*g.itemSize),$=new Float32Array(E.count*E.itemSize);if(m!==null)if(Array.isArray(d))for(T=0,A=v.length;T<A;T++)for(N=v[T],O=Math.max(N.start,M.start),z=Math.min(N.start+N.count,M.start+M.count),H=O,I=z;H<I;H+=3)u=m.getX(H),p=m.getX(H+1),x=m.getX(H+2),h(n,g,y,w,u,p,x,U),h(n,E,b,w,u,p,x,$);else for(O=Math.max(0,M.start),z=Math.min(m.count,M.start+M.count),T=O,A=z;T<A;T+=3)u=m.getX(T),p=m.getX(T+1),x=m.getX(T+2),h(n,g,y,w,u,p,x,U),h(n,E,b,w,u,p,x,$);else if(Array.isArray(d))for(T=0,A=v.length;T<A;T++)for(N=v[T],O=Math.max(N.start,M.start),z=Math.min(N.start+N.count,M.start+M.count),H=O,I=z;H<I;H+=3)u=H,p=H+1,x=H+2,h(n,g,y,w,u,p,x,U),h(n,E,b,w,u,p,x,$);else for(O=Math.max(0,M.start),z=Math.min(g.count,M.start+M.count),T=O,A=z;T<A;T+=3)u=T,p=T+1,x=T+2,h(n,g,y,w,u,p,x,U),h(n,E,b,w,u,p,x,$);let V=new Ht(U,3),ht=new Ht($,3);return{positionAttribute:g,normalAttribute:E,morphedPositionAttribute:V,morphedNormalAttribute:ht}}function M5(n){if(n.groups.length===0)return console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge."),n;let t=n.groups;if(t=t.sort((r,a)=>r.materialIndex!==a.materialIndex?r.materialIndex-a.materialIndex:r.start-a.start),n.getIndex()===null){let r=n.getAttribute("position"),a=[];for(let l=0;l<r.count;l+=3)a.push(l,l+1,l+2);n.setIndex(a)}let e=n.getIndex(),s=[];for(let r=0;r<t.length;r++){let a=t[r];a.count===1/0&&(a.count=e.count-a.start);let l=a.start,c=l+a.count;for(let h=l;h<c;h++)s.push(e.getX(h))}n.dispose(),n.setIndex(s);let i=0;for(let r=0;r<t.length;r++){let a=t[r];a.start=i,i+=a.count}let o=t[0];n.groups=[o];for(let r=1;r<t.length;r++){let a=t[r];o.materialIndex===a.materialIndex?o.count+=a.count:(o=a,n.groups.push(o))}return n}function E5(n,t=Math.PI/3){let e=n.index?n.toNonIndexed():n,s=e.attributes.position,i=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(i*3);for(let E=0;E<i;E++)o[3*E+0]=s.getX(E),o[3*E+1]=s.getY(E),o[3*E+2]=s.getZ(E)}let r=Math.cos(t),a=(1+1e-10)*100,l=i/3,c=new Float64Array(l*3);for(let E=0;E<l;E++){let b=9*E,v=o[b+0],M=o[b+1],T=o[b+2],H=o[b+3],A=o[b+4],I=o[b+5],N=o[b+6],O=o[b+7],z=o[b+8],U=N-H,$=O-A,V=z-I,ht=v-H,Y=M-A,j=T-I,ot=$*j-V*Y,St=V*ht-U*j,Yt=U*Y-$*ht,q=1/(Math.sqrt(ot*ot+St*St+Yt*Yt)||1);c[3*E+0]=ot*q,c[3*E+1]=St*q,c[3*E+2]=Yt*q}let h=new Int32Array(i),f=new Float64Array(i*3),d=1;for(;d<i*2;)d<<=1;let u=d-1,p=new Int32Array(d),x=0;for(let E=0;E<i;E++){let b=3*E,v=Math.trunc(o[b+0]*a),M=Math.trunc(o[b+1]*a),T=Math.trunc(o[b+2]*a),H=(Math.imul(v,73856093)^Math.imul(M,19349663)^Math.imul(T,83492791))&u;for(;;){let A=p[H];if(A===0){let N=3*x;f[N+0]=v,f[N+1]=M,f[N+2]=T,p[H]=x+1,h[E]=x++;break}let I=3*(A-1);if(f[I+0]===v&&f[I+1]===M&&f[I+2]===T){h[E]=A-1;break}H=H+1&u}}let m=new Int32Array(x+1);for(let E=0;E<i;E++)m[h[E]+1]++;for(let E=0;E<x;E++)m[E+1]+=m[E];let g=new Int32Array(i),y=m.slice(0,x);for(let E=0;E<l;E++){let b=3*E;g[y[h[b+0]]++]=E,g[y[h[b+1]]++]=E,g[y[h[b+2]]++]=E}let w=new Float32Array(i*3);for(let E=0;E<l;E++){let b=3*E,v=c[b+0],M=c[b+1],T=c[b+2];for(let H=0;H<3;H++){let A=b+H,I=h[A],N=0,O=0,z=0;for(let $=m[I],V=m[I+1];$<V;$++){let ht=3*g[$],Y=c[ht+0],j=c[ht+1],ot=c[ht+2];v*Y+M*j+T*ot>r&&(N+=Y,O+=j,z+=ot)}let U=1/(Math.sqrt(N*N+O*O+z*z)||1);w[3*A+0]=N*U,w[3*A+1]=O*U,w[3*A+2]=z*U}}return e.setAttribute("normal",new be(w,3,!1)),e}function vf(n,t,e=new Map){let s=n.isInterleavedBufferAttribute,i=s?n.data:n,o=s?i.stride:n.itemSize,r=s?e.get(i):void 0;if(r===void 0){let l=new i.array.constructor(t.length*o);for(let c=0;c<t.length;c++)for(let h=0;h<o;h++)l[c*o+h]=i.array[t[c]*o+h];r=s?new i.constructor(l,o,i.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),r.setUsage(i.usage),s&&e.set(i,r)}let a=s?new n.constructor(r,n.itemSize,n.offset,n.normalized):r;return a.name=n.name,s||(a.gpuType=n.gpuType),a}var Ae=X0(()=>{ce()});ce();ce();Ae();ce();var an=128,un=128,ao=32,vn=an*4,Cs=ao+un*6,Sf=un/Cs,Ys={ground:[0,un/Cs],typ:[un/Cs,un*5/Cs],top:[un*5/Cs,un*6/Cs],para:[un*6/Cs,1]},nr={para:0,top:ao,typ:ao+un,ground:ao+un*5},ba={redbrick:{wall:"#8c4434",mat:"brick",joint:"#b9a99a",win:"ribbon",winW:1,winH:.46,split:3,glass:["#3c4f60","#8597a6"],frame:"#d9d6cf",sill:"#e4dfd4",lintel:"#d6d0c4",spandrel:null,ground:"same",parapet:"#7d3c2f",roof:"#7a7c78",ac:.12,tint:.05},redbrickPunched:{wall:"#7e3d31",mat:"brick",joint:"#a8968a",win:"punched",winW:.62,winH:.46,split:3,glass:["#344757","#7d909f"],frame:"#eceae4",sill:"#ddd6c9",ground:"same",parapet:"#71372c",roof:"#80807a",ac:.12,tint:.04},redbrickSci:{wall:"#9a4f3b",mat:"brick",joint:"#c2ab98",win:"punched",winW:.42,winH:.42,split:2,glass:["#2f4b4a","#7aa39a"],frame:"#f0ede6",sill:"#e6e0d4",ground:"glass",groundFrame:"#d8d2c4",lintel:"#ece7dc",vents:"rgba(48,30,24,.78)",parapet:"#e2dccf",roof:"#6f8a5c",tint:.03},redbrickArch:{wall:"#7c3a2f",mat:"brick",joint:"#a89485",win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4e60","#90a5b6"],frame:"#f0ede6",sill:"#e8e3da",ground:"same",top:"arch",parapet:"#6f342a",roof:"#7c6a55",ac:.35,tint:.03,bay:3},redbrickGlass:{wall:"#96503f",mat:"brick",joint:"#bba898",win:"punched",winW:.66,winH:.56,split:3,glass:["#3f5a58","#86a39c"],frame:"#3d4744",sill:"#8a4a3c",ground:"same",parapet:"#7a4034",roof:"#7d6550",tint:.03},redbrickHQ:{wall:"#ab573d",mat:"brick",joint:"#c9a896",win:"punched",winW:.62,winH:.54,split:2,glass:["#35597a","#a9c3d8"],frame:"#4d5a66",surround:"#93492f",sill:null,ground:"arcade",groundFrame:"#55585a",top:"glass",topFloor:{glass:["#7f98ab","#d3e0ea"],frame:"#8a98a3"},fins:0,parapet:"#ab573d",roof:"#8e7a5c",ac:0,tint:.02},redbrickBlock:{wall:"#a24f3a",mat:"brick",joint:"#c9ae98",win:"punched",winW:.2,winH:.36,split:1,glass:["#262e36","#5d6a76"],frame:"#4a2e24",ground:"glass",groundFrame:"#3c4146",parapet:"#a24f3a",roof:"#8a5a48",tint:.01,bay:4.5},darkCurtain:{wall:"#2f3337",mat:"plain",win:"pv",split:4,bay:2.7,top:"pv",blinds:0,glass:["#1f2a33","#5d7182"],frame:"#3a3f44",band:"#8f9498",pvFrame:"#8f9498",ground:"glass",groundFrame:"#25282b",parapet:"#3a3e42",roof:"#55595c",tint:.01},greyPunched:{wall:"#b9bbbb",mat:"panel",joint:"#a3a5a5",tileW:40,tileH:32,win:"punched",winW:.3,winH:.3,split:1,glass:["#22282e","#525d68"],frame:"#2f3337",ground:"glass",groundFrame:"#3e4246",parapet:"#c0c2c2",roof:"#6d8a5c",tint:.01,bay:3},greyStone:{wall:"#9a9996",mat:"stone",joint:"#8a8986",tileW:44,tileH:30,win:"none",ground:"same",glass:["#4f5d60","#aebdb8"],frame:"#2b2e30",parapet:"#9a9996",parapetMat:"stone",roof:"#8d8f90",tint:.01,bay:3.4},oldbrick:{wall:"#6e4234",mat:"brick",joint:"#9a8a7c",win:"punched",winW:.3,winH:.62,split:1,glass:["#2c3640","#6a7a86"],frame:"#e6e1d6",sill:"#cfc6b6",ground:"same",parapet:"#6e4234",roof:"#5a5f64",roofType:"gable",floor:4.6,tint:.04,bay:3},stucco:{wall:"#ece6d8",mat:"stucco",win:"arch",winW:.4,winH:.58,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a7f70",ground:"same",parapet:"#e4ddcd",roof:"#5a5f63",roofType:"gable",floor:5.5,tint:.02},redbrickLib:{wall:"#9b513f",mat:"brick",joint:"#c2a493",win:"punched",winW:.72,winH:.44,split:3,glass:["#34516c","#98b6cf"],frame:"#3b4147",sill:null,piers:"#a45946",pierW:12,ground:"same",parapet:"#954e3d",roof:"#c9c6be",tint:.02},tileBeige:{wall:"#cbbfa8",mat:"tile",joint:"#ada08a",tileW:60,tileH:30,win:"punched",winW:.5,winH:.52,split:2,glass:["#2f6a70","#93c9c8"],frame:"#a3a7a4",sill:null,piers:"#d6cbb5",pierW:14,ground:"same",groundFrame:"#5b4b48",parapet:"#c4b8a1",roof:"#86705c",tint:.03},beigeFins:{wall:"#dccdab",mat:"tile",joint:"#cbbb98",tileW:32,tileH:32,win:"punched",winW:.56,winH:.5,split:2,glass:["#2c4f5c","#7fb0bb"],frame:"#53616b",surround:"#cfbf9c",piers:"#6f8ea6",pierW:12,ground:"glass",groundFrame:"#7d7568",parapet:"#d5c6a4",roof:"#5f6266",tint:.02},whiteFrame:{wall:"#e6e3dc",mat:"concrete",win:"grid",winW:.82,winH:.62,split:2,gridPier:14,glass:["#4f6f8f","#b4cadb"],frame:"#2d62a3",spandrel:"#bdb5a8",ground:"arcade",parapet:"#ebe6de",roof:"#d9d6d0",tint:.02},concreteGrid:{wall:"#b3b1a9",mat:"concrete",win:"grid",winW:.5,winH:.5,split:2,gridPier:22,glass:["#2e3a46","#66788a"],frame:"#6d6f6c",spandrel:"#aaa8a0",ground:"same",parapet:"#b0aea6",roof:"#c9c7c0",ac:.4,tint:.03},concreteBoard:{wall:"#8e8c85",mat:"concrete",boards:!0,win:"slit",winW:.3,winH:.6,split:1,glass:["#26303a","#5d7080"],frame:"#4d4b46",ground:"glass",groundFrame:"#55534e",parapet:"#6f6d67",roof:"#5f7356",tint:.02},metalSilver:{wall:"#c3c9d0",mat:"panel",joint:"#a9b0b9",tileW:64,tileH:42,win:"stagger",winH:.44,ribs:"#dfe3e8",glass:["#4a8189","#a9d3d6"],frame:"#6a7682",ground:"glass",groundFrame:"#55606b",parapet:"#cdd2d8",roof:"#8d939a",tint:.02},panelGrey:{wall:"#e3e1db",mat:"tile",joint:"#d2d0ca",tileW:32,tileH:32,win:"punched",winW:.6,winH:.46,split:2,glass:["#34495c","#8399ac"],frame:"#4d5258",apron:"#a5a7a8",apronH:.5,ground:"solid",groundWall:"#cbb68c",groundMat:"panel",parapet:"#d8d6d0",roof:"#9a9c9c",tint:.02},finsWhite:{wall:"#e9e9e4",mat:"plain",win:"fins",fins:6,finW:10,fin:"#f8f8f4",glass:["#5d9cbc","#c2e3f0"],frame:"#a9b3b8",band:"#e4e6e5",ground:"arcade",groundFrame:"#4e5759",parapet:"#efefea",roof:"#6c7074",tint:.01,bay:3.6},darkStone:{wall:"#6b6e71",mat:"stone",joint:"#5c5f62",tileW:40,tileH:32,win:"punched",winW:.3,winH:.32,split:1,glass:["#22303b","#52687a"],frame:"#3a3d40",ground:"glass",groundFrame:"#3a3d40",top:"glass",fin:"#d8dcdc",fins:5,parapet:"#4a4d50",roof:"#4f5356",tint:.01},sidaeBrick:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"pair",winW:.36,winH:.5,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",sill:null,ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"punched",winW:.74,winH:.6,split:4,ledge:"#c9bba1"},piers:"#ebe8e1",pierW:12,piersTop:!0,parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},boardRed:{wall:"#a3624b",mat:"panel",joint:"#7d4636",tileW:7,tileH:128,win:"punched",winW:.6,winH:.56,split:2,glass:["#3b4d55","#b7c8ce"],frame:"#aab4b8",ground:"same",parapet:"#93563f",roof:"#9a9c98",tint:.02,bay:4},sidaeMid:{wall:"#8a4537",mat:"brick",joint:"#b39d8e",win:"none",ground:"same",topFloor:{wall:"#d6c7ab",mat:"stucco",win:"none"},parapet:"#d6c7ab",parapetMat:"stucco",coping:"#3f9a76",roof:"#cfd1ce",tint:.02,bay:6.4},sidaeEnd:{wall:"#d8c9ae",mat:"stucco",win:"punched",winW:.3,winH:.46,split:2,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"same",parapet:"#d8c9ae",parapetMat:"stucco",roof:"#c9cbc8",tint:.02,bay:4.2},sidaeTower:{wall:"#d4bf8c",mat:"stucco",win:"punched",winW:.86,winH:.66,split:3,glass:["#33444d","#a3b5bc"],frame:"#2c2d2f",ground:"blank",top:"none",parapet:"#d4bf8c",parapetMat:"stucco",coping:"#3f9a76",roof:"#7fa891",tint:.01,bay:2.2},concreteGlass:{wall:"#8e908f",mat:"concrete",win:"curtain",split:3,glass:["#4a5c74","#a6b8cc"],frame:"#6b737a",band:"#7e8285",ground:"solid",groundWall:"#9a9b99",parapet:"#8a8c8b",roof:"#8c8e8d",tint:.02},stoneGrid:{wall:"#dcdad4",mat:"stone",joint:"#c9c6bf",tileW:32,tileH:32,win:"pair",winW:.22,winH:.16,split:1,glass:["#2b4f55","#7aa9ab"],frame:"#8f8c86",ground:"same",parapet:"#e2e0da",roof:"#cfccc4",tint:.01},curtain:{wall:"#e6e8e6",mat:"panel",joint:"#cfd2d0",tileW:64,tileH:64,win:"curtain",split:3,glass:["#4d6b78","#a9c4cc"],frame:"#c9cfd1",band:"#e3e6e4",ground:"glass",groundFrame:"#b5bcbf",parapet:"#e9ebe9",roof:"#6d8a5c",tint:.01},shed:{wall:"#c3c6c4",mat:"metal",win:"punched",winW:.3,winH:.25,split:1,glass:["#3b4650","#7b8a95"],frame:"#8a8f92",ground:"solid",groundWall:"#a9acaa",parapet:"#b9bcba",roof:"#5f7d9c",tint:.03,floor:4.5},dorm:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"round",winW:.42,winH:.42,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",surround:"#f2f0ea",ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:2.8},dormRect:{wall:"#b8694b",mat:"brick",joint:"#d8c2b0",win:"punched",winW:.46,winH:.42,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#f2f0ea",apron:"#ecebe6",apronH:.22,ground:"solid",groundWall:"#dcdedb",groundMat:"stone",ground2:"round",parapet:"#e6e6e2",roof:"#8d8a84",tint:.02,bay:3},dormWhite:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"punched",winW:.56,winH:.5,split:2,glass:["#3f6a72","#8fc0c4"],frame:"#5d6563",sill:"#eceeea",ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:3.2},dormSlit:{wall:"#dfe0dc",mat:"stone",joint:"#c9cbc6",tileW:48,tileH:30,win:"slit",winW:.17,winH:.6,split:1,glass:["#3f6a72","#8fc0c4"],frame:"#c3c6c2",apron:"#a3a6a4",apronH:.15,ground:"same",parapet:"#e9eae6",roof:"#c9c9c4",tint:.02,bay:2.7},dormPanel:{wall:"#e6dcc4",mat:"panel",joint:"#d4c9b0",tileW:64,tileH:64,win:"punched",winW:.5,winH:.5,split:2,glass:["#3a4c5c","#8698a8"],frame:"#8e8070",accentBay:2,accent:"#8a4c38",sill:"#cfc4ad",ground:"same",parapet:"#d9cfb6",roof:"#7d8288",roofType:"gable",tint:.02},stone:{wall:"#c9b796",mat:"stone",joint:"#b8a684",tileW:42,tileH:32,win:"punched",winW:.56,winH:.52,split:2,glass:["#334c62","#7d98ad"],frame:"#6a5b48",sill:"#ddd0b6",ground:"same",parapet:"#c0ad8b",roof:"#8a857c",tint:.04},modern:{wall:"#d6d3cc",mat:"panel",joint:"#c2bfb8",tileW:64,tileH:64,win:"punched",winW:.74,winH:.56,split:3,glass:["#3b5e7d","#9dbad1"],frame:"#4a525c",band:"#c4c1ba",ground:"glass",groundFrame:"#4a525c",parapet:"#dcd9d2",roof:"#8f918f",tint:.04},villa:{wall:"#d8cdb8",mat:"stucco",win:"punched",winW:.42,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#8a8a88",sill:"#c9bfa9",ground:"pilotis",parapet:"#cfc3ad",roof:"#8c8f8a",floor:3,ac:.25,tint:.08},villaB:{wall:"#a96a52",mat:"brick",joint:"#c8b8a6",win:"punched",winW:.4,winH:.46,split:2,glass:["#34434f","#76858f"],frame:"#d9d4c8",sill:"#d4ccbd",ground:"pilotis",parapet:"#9a5f49",roof:"#868a86",floor:3,ac:.25,tint:.08},villaC:{wall:"#e6e2da",mat:"tile",joint:"#d6d1c8",tileW:32,tileH:16,win:"punched",winW:.46,winH:.46,split:2,glass:["#3a4a58","#7d8b96"],frame:"#6f7377",ground:"same",parapet:"#dcd7cd",roof:"#7f8c86",floor:3,ac:.3,tint:.06},houseA:{wall:"#9c5c47",mat:"brick",joint:"#c2b2a0",win:"punched",winW:.36,winH:.44,split:2,glass:["#34434f","#76858f"],frame:"#d3cec3",sill:"#cfc6b6",ground:"same",parapet:"#8e5341",roof:"#7f837e",floor:3,ac:.2,tint:.09},houseB:{wall:"#cbbda4",mat:"stucco",win:"punched",winW:.38,winH:.44,split:2,glass:["#3a4a58","#7d8b96"],frame:"#76716a",sill:"#bfb29a",ground:"same",parapet:"#c0b298",roof:"#878985",floor:3,ac:.2,tint:.09},apt:{wall:"#ece9e2",mat:"plain",win:"ribbon",winW:1,winH:.5,split:3,glass:["#40566a","#8ea3b4"],frame:"#b5b2aa",sill:"#d7d3ca",ground:"same",parapet:"#e2dfd8",roof:"#8a8d8a",floor:3,tint:.04},comm:{wall:"#b8bcc0",mat:"panel",joint:"#a6aaae",tileW:64,tileH:48,win:"punched",winW:.8,winH:.58,split:2,glass:["#30475c","#88a5bb"],frame:"#5d646b",ground:"shop",parapet:"#aeb2b6",roof:"#7f8285",floor:3.2,tint:.06}};for(let n of["villa","villaB","villaC","houseA","houseB","apt"])ba[n+"Shop"]={...ba[n],ground:"shop"};function y5(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function lo(n,t){let e=new Lt(n);return t>=0?e.lerp(new Lt(1,1,1),t):e.multiplyScalar(1+t),"#"+e.getHexString()}function Pi(n,t,e,s,i,o,r,a,l){n.fillStyle=i,n.fillRect(o,r,a,l);let c=h=>`rgba(${t()<.5?"0,0,0":"255,255,255"},${t()*h})`;if(s==="brick"){n.fillStyle=e.joint||"rgba(220,210,200,.5)",n.globalAlpha=.55,n.fillRect(o,r,a,l),n.globalAlpha=1;for(let d=r,u=0;d<r+l;d+=5,u++)for(let p=o-(u%2?12/2:0);p<o+a;p+=12){let x=(t()-.5)*.16;n.fillStyle=lo(i,x),n.fillRect(Math.max(o,p),d,Math.min(11,o+a-p,p+12-1-o),4)}}else if(s==="tile"||s==="panel"||s==="stone"){let h=e.tileW||32,f=e.tileH||24,d=s==="stone"?.1:s==="tile"?.06:.035;for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=o-x;m<o+a;m+=h)n.fillStyle=lo(i,(t()-.5)*d),n.fillRect(Math.max(o,m),u,Math.min(h,o+a-m),Math.min(f,r+l-u))}n.fillStyle=e.joint||lo(i,-.12);for(let u=r;u<r+l;u+=f)n.fillRect(o,u,a,1);for(let u=r,p=0;u<r+l;u+=f,p++){let x=s==="stone"&&p%2?h/2:0;for(let m=o-x;m<o+a;m+=h)m>=o&&n.fillRect(m,u,1,Math.min(f,r+l-u))}}else if(s==="concrete"){for(let h=0;h<a*l/60;h++)n.fillStyle=c(.07),n.fillRect(o+t()*a,r+t()*l,2+t()*6,1+t()*3);n.fillStyle="rgba(0,0,0,.06)";for(let h=r;h<r+l;h+=32)n.fillRect(o,h,a,1);for(let h=o;h<o+a;h+=64)n.fillRect(h,r,1,l);n.fillStyle="rgba(0,0,0,.12)";for(let h=r+8;h<r+l;h+=16)for(let f=o+10;f<o+a;f+=21)n.fillRect(f,h,1.5,1.5);if(e.boards)for(let h=o;h<o+a;h+=5)n.fillStyle=`rgba(${t()<.5?"0,0,0":"255,255,255"},${.03+t()*.06})`,n.fillRect(h,r,2+t()*3,l);if(e.grooves){n.fillStyle="rgba(0,0,0,.2)";for(let h=o+e.grooves/2;h<o+a;h+=e.grooves)n.fillRect(h,r,1.5,l)}}else if(s==="stucco")for(let h=0;h<a*l/40;h++)n.fillStyle=c(.05),n.fillRect(o+t()*a,r+t()*l,1+t()*3,1+t()*2);else if(s==="metal")for(let h=o;h<o+a;h+=6)n.fillStyle="rgba(255,255,255,.18)",n.fillRect(h,r,2,l),n.fillStyle="rgba(0,0,0,.12)",n.fillRect(h+3,r,1,l);if(s!=="plain")for(let h=0;h<a/40;h++){let f=o+t()*a,d=n.createLinearGradient(0,r,0,r+l);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,.05)"),n.fillStyle=d,n.fillRect(f,r,3+t()*8,l)}}function As(n,t,e,s,i,o,r,a,l,c=1,h=s.frame){let f=n.createLinearGradient(i,o,i+r*.3,o+a);f.addColorStop(0,s.glass[1]),f.addColorStop(.55,s.glass[0]),f.addColorStop(1,lo(s.glass[0],-.15)),n.fillStyle=f,n.fillRect(i,o,r,a),n.fillStyle="rgba(255,255,255,.07)",n.beginPath(),n.moveTo(i+r*.15,o),n.lineTo(i+r*.45,o),n.lineTo(i+r*.2,o+a),n.lineTo(i,o+a),n.lineTo(i,o+a*.6),n.fill();let d=r/c;for(let u=0;u<c;u++){let p=i+u*d;e()<(s.blinds??.3)&&(n.fillStyle=e()<.5?"rgba(230,226,214,.55)":"rgba(200,205,210,.45)",n.fillRect(p+1,o+1,d-2,a*(.2+e()*.5))),e()<l&&(t.fillStyle=e()<.75?"#ffd9a0":"#d6ebff",t.fillRect(p+1,o+1,d-2,a-2))}n.fillStyle=h;for(let u=1;u<c;u++)n.fillRect(i+u*d-1.5,o,3,a);if(s.panes){let u=s.panes,p=a*(u.top||0),x=(m,g,y,w)=>{for(let E=1;E<y;E++)n.fillRect(i+E*r/y-1,m,2,g);for(let E=1;E<w;E++)n.fillRect(i,m+E*g/w-1,r,2)};p&&(x(o,p,u.topCols||2,u.topRows||2),n.fillRect(i,o+p-3,r,6)),x(o+p,a-p,u.cols||4,u.rows||4)}n.strokeStyle=h,n.lineWidth=3,n.strokeRect(i+1.5,o+1.5,r-3,a-3),n.fillStyle="rgba(0,0,0,.22)",n.fillRect(i+3,o+3,r-6,3),n.fillRect(i+3,o+3,3,a-6)}function Rp(n,t,e,s,i){let o=s/2;n.beginPath(),n.moveTo(t,e+i),n.lineTo(t,e+o),n.arc(t+o,e+o,o,Math.PI,0),n.lineTo(t+s,e+i),n.closePath()}function Tf(n,t,e){n.fillStyle="#d5d6d2",n.fillRect(t,e,18,12),n.fillStyle="#9a9c98",n.beginPath(),n.arc(t+11,e+6,4,0,Math.PI*2),n.fill(),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(t,e+12,18,2)}function wa(n,t,e,s,i,o){let r=vn,a=un,l=o==="top"&&s.top&&s.top!=="same"?s.top:s.win;if(o==="top"&&l==="glass")return Ap(n,t,e,s,i,(s.fins??5)>0);if(l==="none")return;let c=.17,h=a*(s.winH??.5),f=i+(a-h)*.42;if(l==="punched"||l==="pair"||l==="arch"||l==="round"||l==="slit"){let d=l==="pair"?2:l==="slit"?s.split||4:1;for(let u=0;u<4;u++){let p=u*an,x=an/d;s.accentBay===u&&s.accent&&Pi(n,e,s,"panel",s.accent,p,i,an,a);for(let m=0;m<d;m++){let g=l==="slit"?x*.42*(s.winW??1)*2:x*(s.winW??.5)*(l==="pair"?1.6:1),y=p+m*x+(x-Math.min(g,x-4))/2,w=Math.min(g,x-4);if(l==="round"){let E=Math.min(w,h)/2,b=y+w/2,v=f+h/2;if(s.surround){let M=E+11;n.fillStyle=s.surround,n.fillRect(b-M,v-M,M*2,M*2+12)}n.fillStyle="rgba(70,72,74,.7)",n.fillRect(b-E*.7,v+E+8,E*1.4,6),n.fillStyle=s.frame,n.beginPath(),n.arc(b,v,E+3,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(b,v,E,0,Math.PI*2),n.clip(),As(n,t,e,s,b-E,v-E,E*2,E*2,c,1,"rgba(0,0,0,0)"),n.restore();continue}if(s.surround&&(n.fillStyle=s.surround,n.fillRect(y-9,f-8,w+18,h+16)),l==="arch"){let E=h*1.1;n.fillStyle=s.frame,Rp(n,y-3,f-3-h*.1,w+6,E+6),n.fill(),n.save(),Rp(n,y,f-h*.1,w,E),n.clip(),As(n,t,e,s,y,f-h*.1,w,E,c,s.split||1),n.restore()}else As(n,t,e,s,y,f,w,h,c,l==="slit"?1:s.split||1);if(s.apron&&(n.fillStyle=s.apron,n.fillRect(y,f+h,w,h*(s.apronH??.3))),s.sill&&(n.fillStyle=s.sill,n.fillRect(y-4,f+h,w+8,5)),s.lintel&&l!=="arch"&&(n.fillStyle=s.lintel,n.fillRect(y-5,f-11,w+10,8),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(y-5,f-3,w+10,2)),s.vents&&m===0){n.fillStyle=s.vents;for(let E of u===0?[0,r]:[p])for(let b=f+2;b<f+h-4;b+=8)n.fillRect(E-6,b,3,5),n.fillRect(E+3,b,3,5)}if(s.awning){let E=y-8,b=w+16,v=Math.min(30,h*.48),M=f-v*.4;n.fillStyle="rgba(0,0,0,.28)",n.fillRect(y,M+v,w,7),n.fillStyle=s.awning,n.fillRect(E,M,b,v),n.fillStyle="rgba(255,255,255,.22)",n.fillRect(E,M,b,3),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(E,M+v-3,b,3),n.fillStyle="rgba(240,240,240,.8)",n.fillRect(E+b*.32,M+v*.45,b*.36,2)}s.ac&&o!=="ground"&&e()<s.ac&&Tf(n,y+w/2-9+(e()-.5)*20,f+h+7)}}}else if(l==="stagger"){let d=an/4;if(s.ribs)for(let u=0;u<r;u+=d)n.fillStyle=s.ribs,n.fillRect(u-1,i,3,a),n.fillStyle="rgba(0,0,0,.16)",n.fillRect(u+2,i,2,a);for(let u=0;u<4;u++){let p=e()<.55?2:e()<.78?3:1,x=Math.floor(e()*(5-p)),m=u*an+x*d+3,g=p*d-6;n.fillStyle=s.frame,n.fillRect(m-3,f-3,g+6,h+6),As(n,t,e,s,m,f,g,h,c,p)}}else if(l==="ribbon"){if(s.spandrel&&(n.fillStyle=s.spandrel,n.fillRect(0,i,r,a)),As(n,t,e,s,0,f,r,h,c,(s.split||3)*4),s.sill&&(n.fillStyle=s.sill,n.fillRect(0,f+h,r,7),n.fillStyle="rgba(0,0,0,.18)",n.fillRect(0,f+h+7,r,2)),s.lintel&&(n.fillStyle=s.lintel,n.fillRect(0,f-6,r,6)),s.ac&&o!=="ground")for(let d=0;d<4;d++)e()<s.ac&&Tf(n,d*an+20+e()*80,f+h+12)}else if(l==="curtain"||l==="fins")Ap(n,t,e,s,i,l==="fins");else if(l==="pv"){let d=an/2,u=s.pvFrame||"#8f9498";n.fillStyle=u,n.fillRect(0,i,r,a);let p=(g,y)=>{for(let w=0;w<8;w++){let E=w*d,b=n.createLinearGradient(E,g,E+d*.5,g+y);b.addColorStop(0,"#2e3c50"),b.addColorStop(1,"#151d28"),n.fillStyle=b,n.fillRect(E+3,g+3,d-6,y-6),n.fillStyle="rgba(150,170,195,.2)";for(let v=E+10;v<E+d-4;v+=8)n.fillRect(v,g+3,1,y-6);for(let v=g+10;v<g+y-4;v+=8)n.fillRect(E+3,v,d-6,1)}},x=Math.round(a*.33),m=Math.round(a*.36);p(i,x),As(n,t,e,s,0,i+x,r,m,c,(s.split||4)*4,s.frame),p(i+x+m,a-x-m)}else if(l==="grid"){let d=s.gridPier||16,u=14;n.fillStyle=s.spandrel||lo(s.wall,-.06);for(let p=0;p<4;p++){let x=p*an+d/2,m=an-d;n.fillRect(x,i+u,m,a-u*2);let g=m*(s.winW??.8),y=(a-u*2)*(s.winH??.6),w=x+(m-g)/2,E=i+u+4;n.fillStyle="rgba(0,0,0,.35)",n.fillRect(w-4,E-4,g+8,y+8),As(n,t,e,s,w,E,g,y,c,s.split||2),s.ac&&e()<s.ac&&Tf(n,w+6+e()*(g-30),E+y+6),n.fillStyle="rgba(0,0,0,.28)",n.fillRect(x,i+u,m,6),n.fillRect(x,i+u,5,a-u*2)}}if(s.glassBay!=null){let d=s.glassBay*an;n.fillStyle=s.frame,n.fillRect(d,i,an,a),As(n,t,e,{...s,glass:s.bayGlass||s.glass},d+6,i,an-12,a-10,.45,2)}s.band&&(n.fillStyle=s.band,n.fillRect(0,i+a-7,r,7)),s.piers&&_f(n,s,i,a)}function _f(n,t,e,s){let i=t.pierW||10;for(let o=0;o<4;o++){let r=o*an+an-i/2;n.fillStyle="rgba(0,0,0,.22)",n.fillRect(r+i,e,4,s),n.fillStyle=t.piers,n.fillRect(r,e,i,s),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(r,e,2,s)}}function Ap(n,t,e,s,i,o){let r=vn,a=un,l=12;if(As(n,t,e,s,0,i,r,a-l,.45,(s.split||3)*4),n.fillStyle=s.band||s.frame,n.fillRect(0,i+a-l,r,l),n.fillStyle="rgba(0,0,0,.2)",n.fillRect(0,i+a-l-3,r,3),o){let c=(s.fins||6)*4,h=r/c;for(let f=0;f<c;f++){let d=f*h+h*.3,u=s.finW||6;n.fillStyle="rgba(0,0,0,.25)",n.fillRect(d+u-1,i,3,a),n.fillStyle=s.fin||"#eeeeea",n.fillRect(d,i,u,a)}}}function w5(n,t,e,s,i){if(b5(n,t,e,s,i),s.piers&&s.groundPiers&&_f(n,s,i,un),s.groundCap){let o=un*.17;n.fillStyle=s.groundCap,n.fillRect(0,i,vn,o),n.fillStyle="rgba(0,0,0,.38)";for(let r=2;r<vn;r+=9)n.fillRect(r,i+5,4,o-9);n.fillStyle="rgba(0,0,0,.25)",n.fillRect(0,i+o,vn,3)}}function b5(n,t,e,s,i){let o=vn,r=un,a=s.ground||"same";if(a==="same")return wa(n,t,e,s,i,"ground");if(a==="blank")return Pi(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,i,o,r);if(a==="solid"){Pi(n,e,s,s.groundMat||s.mat,s.groundWall||s.wall,0,i,o,r);let c={...s,winW:.5,winH:.42,sill:null,ac:0};wa(n,t,e,{...c,win:"punched"},i,"ground");return}let l=s.groundFrame||s.frame;if(a==="glass"||a==="shop"){let c=i+r*.16,h=r*.84-4;if(a==="shop")for(let d=0;d<4;d++){let u=["#c8463c","#2f6db3","#f0b429","#3d9a5b","#e0e0e0","#8a3fa0"];n.fillStyle=u[Math.floor(e()*u.length)],n.fillRect(d*an+4,i+4,an-8,r*.13),t.fillStyle="rgba(255,240,200,.8)",t.fillRect(d*an+4,i+4,an-8,r*.13)}else n.fillStyle=l,n.fillRect(0,i+r*.08,o,r*.08);As(n,t,e,s,0,c,o,h,a==="shop"?.9:.7,12,l);let f=an*1+34;n.fillStyle="rgba(20,25,30,.55)",n.fillRect(f,c+h*.3,60,h*.7),n.fillStyle=l,n.fillRect(f+29,c+h*.3,2,h*.7)}else if(a==="pilotis"||a==="arcade"){let c=n.createLinearGradient(0,i,0,i+r);if(c.addColorStop(0,"#1f2226"),c.addColorStop(1,"#3a3d40"),n.fillStyle=c,n.fillRect(0,i,o,r),a==="arcade")As(n,t,e,{...s,glass:[lo(s.glass[0],-.3),lo(s.glass[1],-.35)]},0,i+r*.22,o,r*.72,.6,12,l);else for(let h=0;h<4;h++)if(e()<.6){let f=h*an+30+e()*30,d=["#e8e8e8","#202326","#8d9298","#3c5a8a","#b0362e"][Math.floor(e()*5)];n.fillStyle=d,n.fillRect(f,i+r*.62,62,r*.26),n.fillRect(f+10,i+r*.5,40,r*.14)}n.fillStyle="rgba(0,0,0,.35)",n.fillRect(0,i,o,8);for(let h=0;h<=4;h++){let f=h*an-9;Pi(n,e,s,s.mat==="brick"?"brick":"plain",s.wall,Math.max(0,f),i,18,r),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(f+15,i,3,r)}}}function Rf(n,t,e=1){let s=n,i=document.createElement("canvas");i.width=vn*e,i.height=Cs*e;let o=document.createElement("canvas");o.width=vn*e/2,o.height=Cs*e/2;let r=i.getContext("2d"),a=o.getContext("2d");r.setTransform(e,0,0,e,0,0),a.setTransform(e/2,0,0,e/2,0,0);let l=y5(t);a.fillStyle="#000",a.fillRect(0,0,vn,Cs),Pi(r,l,s,s.mat||"plain",s.wall,0,0,vn,Cs),s.parapet&&Pi(r,l,s,s.parapetMat||(s.mat==="brick"?"brick":"plain"),s.parapet,0,nr.para,vn,ao),r.fillStyle="rgba(255,255,255,.22)",r.fillRect(0,0,vn,4),r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,ao-3,vn,3),s.coping&&(r.fillStyle=s.coping,r.fillRect(0,0,vn,6),r.fillStyle="rgba(0,0,0,.2)",r.fillRect(0,6,vn,2)),s.piers&&s.piersTop&&_f(r,s,0,ao);let c=s.topFloor?{...s,...s.topFloor}:s;if(s.topFloor?.wall&&Pi(r,l,c,c.mat||"plain",c.wall,0,nr.top,vn,un),c.ledge){let f=nr.top+(un-un*(c.winH??.5))*.42+un*(c.winH??.5);r.fillStyle=c.ledge,r.fillRect(0,f,vn,9),r.fillStyle="rgba(0,0,0,.32)",r.fillRect(0,f+9,vn,4)}wa(r,a,l,c,nr.top,"top");for(let f=0;f<4;f++){let d=nr.typ+f*un;if(f===3&&s.ground2){Pi(r,l,s,s.groundMat||s.mat,s.groundWall||s.wall,0,d,vn,un),wa(r,a,l,{...s,win:s.ground2,surround:null,ac:0},d,"typ");continue}wa(r,a,l,s,d,"typ")}w5(r,a,l,s,nr.ground);let h=f=>{let d=new ge(f);return d.wrapS=De,d.wrapT=ns,d.anisotropy=4,d.colorSpace=re,d};return{map:h(i),em:h(o)}}ce();Ae();ce();Ae();ce();Ae();ce();Ae();var v5=11.2;var T5=.3,S5=1.8,_5=S5*1.99;var R5=T5+_5+.25,T4=v5-R5-.3;ce();Ae();var A5=[{name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uC55E \uB9C8\uB2F9",level:33.9-14.5,building:{name:"\uC815\uBCF4\uAE30\uC220\uAD00",floorUp:.15,noGrade:!0},pts:[[111,-14.5],[122.5,-14.5],[122.5,-21],[125.8,-21],[125.8,5],[127.5,5],[127.5,20],[81.6,19],[81.6,13.4],[111,13.4]],stairs:[{a:[114.05,-24.6],b:[113.95,-14.5],w:3.5,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uBD81\uCABD \uACC4\uB2E8"},{a:[85.7,4.95],b:[85.6,13.4],w:6.9,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uC11C\uCABD \uACC4\uB2E8"},{a:[103.5,5.6],b:[103.4,13.4],w:9.6,name:"\uC815\uBCF4\uAE30\uC220\uAD00 \uB0A8\uAD00 \uB3D9\uCABD \uACC4\uB2E8"}]},{name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uAD11\uC7A5",level:17,building:{name:"21\uC138\uAE30\uAD00",h:26.6,floorUp:.1},pts:[[-122.5,-7.35],[-127.5,-7.8],[-125.16,-43.4],[-112.9,-43.4],[-114,-28.5],[-108.8,-28.1],[-109.68,-15.98],[-98.54,-15.98],[-99.1,-7.7],[-110.29,-7.7]],stairs:[{a:[-126.8,-18.45],b:[-128.05,-18.55],w:21.3,name:"21\uC138\uAE30\uAD00 \uC11C\uCABD \uD070 \uACC4\uB2E8"},{a:[-117.7,-44.8],b:[-117.7,-43.4],w:3.3,name:"21\uC138\uAE30\uAD00 \uAD11\uC7A5 \uBD81\uCABD \uACC4\uB2E8"}]},{name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uBCBD\uB3CC\uAE38",level:14.35,color:"#9c7766",open:!0,pts:[[10.2,-59.8],[17.1,-59.8],[17.3,-46],[18,-40],[6.8,-40],[7.4,-46.1],[9.9,-46.2]],walk:[[13.65,-59.75],[13.2,-46],[12.4,-40]],stairs:[{a:[13.65,-59.75],b:[13.6,-63.6],w:6.8,name:"\uD559\uC0DD\uD68C\uAD00 \uC11C\uCABD \uACC4\uB2E8"}],reroute:[[[11,-61],[13.6,-66.2]]]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38",level:16.45,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:!0,pts:[[98.6,-90.1],[119.35,-90.1],[119.35,-85.6],[98.6,-85.6]],stairs:[{a:[97.4,-87.75],b:[98.6,-87.75],w:3.8,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uAE38 \uACC4\uB2E8"},{a:[101.05,-84.3],b:[101.05,-85.6],w:2,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uC6D0 \uB760 \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC11C\uCABD \uC815\uBB38 \uC55E\uB9C8\uB2F9",level:17.05,color:"#9c7766",wall:"#9c7766",open:!0,cutPaths:[[[120.7,-91.2],[129.9,-91.2],[129.3,-81.8],[120.9,-82.8],[120.7,-85.1]],[[125,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6]],[[120.4,-91.3],[125,-91.2],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6]],[[120.9,-82.8],[134.4,-81.7],[134.3,-78.5],[120.2,-79.1],[119.6,-79.5],[119,-80.3],[118.9,-81.4],[119.4,-82.3],[119.9,-82.7]]],building:{name:"\uC778\uBB38\uD559\uAD00",floorUp:.2,ground:-.45},pts:[[120.7,-85.1],[120.9,-82.8],[119.9,-82.7],[119.4,-82.3],[118.9,-81.4],[119,-80.3],[119.6,-79.5],[120.2,-79.1],[134.3,-78.5],[134.4,-81.7],[129.3,-81.8],[129.9,-91.2],[130.9,-91.2],[131.3,-99.4],[125.2,-99.6],[125,-94.9],[120.8,-94.8],[120.3,-94.7],[119.6,-93.8],[119.4,-92.6],[120.4,-91.3],[120.7,-91.2]],stairs:[{a:[119.35,-87.75],b:[120.7,-87.75],w:3.9,color:"#9c7766",wall:"#9c7766",name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uC55E \uACC4\uB2E8"}]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uBD81\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[98.6,-92],[119.35,-92],[119.35,-90.1],[98.6,-90.1]]},{name:"\uC778\uBB38\uD559\uAD00 \uC815\uBB38 \uAE38 \uB0A8\uCABD \uD654\uB2E8",level:16.95,color:"#4a4036",wall:"#9c7766",pts:[[103,-85.6],[119.35,-85.6],[119.35,-83.6],[103,-83.6]]},{name:"21\uC138\uAE30\uAD00 \uC548\uB730",level:13.7,sunken:!0,pts:[[-96.82,-23.7],[-38.66,-19.35],[-36.27,-1.69],[-50.85,-2.75],[-50.78,-4.62],[-69.71,-5.95],[-69.78,-4],[-71.99,-4.24],[-71.92,-6.1],[-79.56,-6.67],[-79.59,-4.87],[-99.23,-5.9],[-98.93,-10.3],[-98.58,-15.4],[-98.02,-23.7]],stairs:[{a:[-89.3,-12.55],b:[-98.85,-12.8],w:4.3,name:"21\uC138\uAE30\uAD00 \uC548\uB730 \uACC4\uB2E8"}]},{name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9",level:23.1,color:"#9c7766",open:!0,cutPaths:!0,building:{name:"\uC11C\uC6B8\uC2DC\uB9BD\uB300\uD559\uAD50\uBC15\uBB3C\uAD00",floorUp:.3},pts:[[-250.3,-12.45],[-257.95,-12.6],[-260.35,-9.6],[-260.35,-.4],[-256.35,0],[-250.3,.1]],stairs:[{a:[-254.1,-13.35],b:[-254.1,-12.5],w:7.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uCABD \uACC4\uB2E8"},{a:[-259.75,-11.6],b:[-259.15,-11.1],w:3.9,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uBD81\uC11C \uACC4\uB2E8"},{a:[-261.2,-6.8],b:[-260.35,-6.8],w:5.6,color:"#9c7766",cheeks:!1,name:"\uBC15\uBB3C\uAD00 \uC55E\uB9C8\uB2F9 \uC11C\uCABD \uACC4\uB2E8"}]},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00-\uD14C\uB2C8\uC2A4\uC7A5 \uC624\uB974\uB9C9\uAE38",ramp:{a:[131.8,-190.9],b:[129.73,-222.9],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[133.4,-191],[131.33,-223],[128.14,-222.79],[130.2,-190.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E",level:25.37,color:"#9c7766",rail:!0,abut:!0,walk:[[129.73,-222.9],[129.53,-226.1]],pts:[[131.33,-223],[131.13,-226.2],[127.93,-225.99],[128.14,-222.79]]},{name:"\uD14C\uB2C8\uC2A4\uC7A5 \uC11C\uCABD \uBB38 \uC55E \uBD81\uCABD \uB0B4\uB9AC\uB9C9",ramp:{a:[129.31,-229.5],b:[129.53,-226.1],y1:25.37},color:"#9c7766",rail:!0,abut:!0,pts:[[131.13,-226.2],[130.91,-229.6],[127.71,-229.39],[127.93,-225.99]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uACC4\uB2E8 \uC704",level:16.7,open:!0,pts:[[-91.1,-113],[-77,-112.3],[-77,-115.6],[-91.1,-115.6]]},{name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9",level:15.45,sunken:!0,grid:[[-95,-110,16.45],[-95,-105,16.45],[-90,-110,15.3]],pts:[[-91.1,-113],[-77,-112.3],[-77.1,-110.6],[-74.4,-110.6],[-74.4,-104.6],[-76.6,-104.6],[-82.6,-102.1],[-86.8,-101.8],[-88.2,-103.5],[-91.2,-104.9]],stairs:[{a:[-83.75,-110.38],b:[-83.65,-112.63],w:13,name:"\uC790\uC8FC\uD130 \uBD81\uC11C \uB9C8\uB2F9 \uACC4\uB2E8"}]},{name:"\uC628\uC2E4 \uC11C\uCABD \uB2E8",level:18.3,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[125.1,54.2],[137.8,54.2],[137.4,76.5],[136.8,100.5],[120.1,102],[115.4,101.5],[116.5,82.8],[124.3,83]]},{name:"\uC628\uC2E4 \uAC00\uC6B4\uB370 \uB2E8",level:20.4,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[137.8,54.2],[150.9,54.2],[150.5,76.9],[150,98.7],[136.8,100.5],[137.4,76.5]]},{name:"\uC628\uC2E4 \uB3D9\uCABD \uB2E8",level:22.9,open:!0,groundTop:!0,building:{inside:!0,floorUp:.3,ground:0},pts:[[150.9,54.2],[166.5,54.9],[170.4,57],[169.4,84.4],[169.5,90.5],[150.2,90.5],[150.5,76.9]]}];var G4=[[[-263.6,-101.9],[-234.3,-115.9],[0],!1],[[-261.7,-121.65],[-255.4,-121.65],[-.5,.5],!0],[[-249.4,-122.55],[-242.6,-122.55],[-.5,.5],!0],...[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]].map((n,t,e)=>t?[e[t-1],n,[-.5],!0]:null).filter(Boolean),...[[313.56,-194.58],[315.71,-192.4],[318.3,-190.38],[321.04,-188.8],[324.12,-187.35]].map((n,t,e)=>t?[e[t-1],n,[.9],!0]:null).filter(Boolean)];ce();ce();Ae();ce();var z5=-.46199,iv=-z5;var I5=3.8,P5=.8,ov=P5+I5/2;ce();Ae();ce();Ae();ce();Ae();var Zc=3.9*Math.PI/180,Ev={cx:-248.6,cz:-249,ux:Math.cos(Zc),uz:-Math.sin(Zc),vx:Math.sin(Zc),vz:Math.cos(Zc)};ce();Ae();var vv=new pe,Tv=new R,Sv=new R,_v=new R(0,1,0);ce();Ae();ce();Ae();function Jc(n,t){if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let[s,i]=n[e-1],[o,r]=n[e];return o-s<1e-9?r:i+(r-i)*(t-s)/(o-s)}return n[n.length-1][1]}function Ip(n,t){let e=new Lt(t),s=n.attributes.position.count,i=new Float32Array(s*3);for(let o=0;o<s;o++)i[o*3]=e.r,i[o*3+1]=e.g,i[o*3+2]=e.b;return n.setAttribute("color",new be(i,3)),n}function Cf(n,t){let e=new te;return e.setAttribute("position",new Ht(n,3)),e.computeVertexNormals(),t?Ip(e,t):e}function va(n,t){return n.index&&(n=n.toNonIndexed()),n.deleteAttribute("uv"),t?Ip(n,t):n}var on=(n,t,e,s,i,o,r)=>va(new lt(n,t,e).translate(s,i,o),r);function L5(n,t,e){let[s,i,o]=n,r=[i[0]-s[0],i[1]-s[1],i[2]-s[2]],a=[o[0]-s[0],o[1]-s[1],o[2]-s[2]],l=[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]];l[0]*t[0]+l[1]*t[1]+l[2]*t[2]<0&&(n=n.slice().reverse());let c=[];for(let h=1;h+1<n.length;h++)c.push(...n[0],...n[h],...n[h+1]);return Cf(c,e)}function Cp(n,t){let e=n.map(a=>t(a).map(([l,c])=>[a,c,l])),s=e[0].length,i=[],o=(a,l,c)=>i.push(...a,...l,...c);for(let a=0;a+1<e.length;a++)for(let l=0;l<s;l++){let c=(l+1)%s,h=e[a][l],f=e[a+1][l],d=e[a+1][c],u=e[a][c];o(h,f,d),o(h,d,u)}let r=(a,l)=>{let c=[0,1,2].map(h=>a.reduce((f,d)=>f+d[h],0)/s);for(let h=0;h<s;h++){let f=(h+1)%s;l?o(c,a[f],a[h]):o(c,a[h],a[f])}};return r(e[0],!1),r(e[e.length-1],!0),Cf(i)}function Hp(n,t,e,s){let i=Xn.triangulateShape(n.map(([r,a])=>new xt(r,a)),[]),o=[];for(let r of[1,-1])for(let a of i){let[l,c,h]=a.map(f=>n[f]);((c[0]-l[0])*(h[1]-l[1])-(c[1]-l[1])*(h[0]-l[0]))*r<0&&([c,h]=[h,c]);for(let[f,d]of[l,c,h])o.push(f,d,r*(t(f,d)+e))}return Cf(o,s)}var Af={morning:{L:3.595,W:1.595,H:1.485,axles:[1.15,-1.25],R:.29,clr:.16,noseH:.76,xa:.92,cowlH:.93,xw:.12,xc:-1.38,xr:-1.7,beltR:1,tumble:.15,aPil:.1,cPil:.24,B:[-.36],lamp:"pair",tail:"pair",grille:.8},ray:{L:3.595,W:1.595,H:1.7,axles:[1.18,-1.34],R:.29,clr:.16,noseH:.86,xa:1.06,cowlH:.99,xw:.42,xc:-1.64,xr:-1.71,beltR:1.02,tumble:.08,aPil:.12,cPil:.16,B:[-.22,-1.18],lamp:"pair",tail:"vert",grille:.55},avante:{L:4.71,W:1.825,H:1.42,axles:[1.455,-1.265],R:.315,clr:.15,noseH:.72,xa:1.02,cowlH:.91,xw:.08,xc:-.95,xr:-1.62,beltR:.98,deck:.98,tumble:.17,aPil:.11,cPil:.3,B:[-.24],lamp:"pair",tail:"bar",grille:1.05},sonata:{L:4.91,W:1.86,H:1.445,axles:[1.505,-1.335],R:.33,clr:.15,noseH:.72,xa:1.1,cowlH:.9,xw:.1,xc:-.98,xr:-1.86,beltR:.98,deck:.97,tumble:.17,aPil:.11,cPil:.32,B:[-.24],lamp:"pair",tail:"bar",grille:1.1},grandeur:{L:5.035,W:1.88,H:1.46,axles:[1.5375,-1.3575],R:.34,clr:.15,noseH:.8,xa:1.18,cowlH:.95,xw:.22,xc:-.95,xr:-1.72,beltR:1,deck:1.01,tumble:.16,aPil:.12,cPil:.34,B:[-.2],lamp:"bar",tail:"bar",grille:1.25},tucson:{L:4.63,W:1.865,H:1.665,axles:[1.395,-1.36],R:.36,clr:.21,noseH:.92,xa:1.22,cowlH:1.06,xw:.42,xc:-1.95,xr:-2.2,beltR:1.12,tumble:.14,aPil:.12,cPil:.4,B:[-.15,-1.25],lamp:"pair",tail:"pair",grille:1.2,clad:!0,rails:!0,rim:"#7d8287"},sorento:{L:4.815,W:1.9,H:1.7,axles:[1.4575,-1.3575],R:.37,clr:.21,noseH:.98,xa:1.28,cowlH:1.09,xw:.5,xc:-2.08,xr:-2.3,beltR:1.14,tumble:.13,aPil:.12,cPil:.3,B:[-.12,-1.3],lamp:"pair",tail:"vert",grille:1.3,clad:!0,rails:!0},carnival:{L:5.155,W:1.995,H:1.775,axles:[1.6,-1.49],R:.355,clr:.18,noseH:.95,xa:1.55,cowlH:1.08,xw:.6,xc:-2.35,xr:-2.5,beltR:1.1,tumble:.1,aPil:.14,cPil:.28,B:[.15,-1.45],lamp:"pair",tail:"bar",grille:1.35,rails:!0},porter:{L:5.115,W:1.69,H:1.97,axles:[1.62,-1.02],R:.33,Rr:.29,clr:.46,noseH:1.3,xa:2.42,cowlH:1.32,xw:2.2,xc:.95,xr:.88,beltR:1.3,tumble:.06,aPil:.09,cPil:.2,B:[],cab:.86,bedW:1.74,rearPane:[.2,.7,.32],rim:"#c3c7cb"}};Af.taxi={...Af.sonata,sign:!0};function k5(n){let{L:t,W:e,H:s,R:i,clr:o}=n,r=t/2,a=e/2,l=i+.075,c=n.cab??-r,h=n.cab!==void 0,f=n.deck!==void 0?[[c,n.deck-.1],[c+.12,n.deck],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]]:[[c,n.beltR-(h?.02:.08)],[n.xr,n.beltR],[n.xa,n.cowlH],[r-.1,n.noseH],[r,n.noseH-.07]],d=[[c,o+(h?.03:.16)],[c+.35,o],[r-.35,o],[r,o+.13]],u=h?[[c,a*.98],[c+.08,a],[r-.25,a],[r,a*.93]]:[[c,a*.84],[c+.18,a*.95],[c+.55,a],[r-.65,a],[r-.22,a*.94],[r,a*.78]],p=[[n.xr,n.beltR],[n.xc,s-.05],[n.xc+.3,s-.015],[n.xw-.35,s],[n.xw,s-.04],[n.xa,n.cowlH]],x=X=>Jc(f,X),m=X=>Jc(d,X),g=X=>Jc(u,X),y=X=>Jc(p,X),w=X=>{let rt=m(X);for(let gt of n.axles){let Q=Math.abs(X-gt);Q<=l+1e-6&&(rt=Math.max(rt,i+Math.sqrt(Math.max(0,l*l-Q*Q))))}return rt},E=(X,rt,gt)=>[...new Set(X)].filter(Q=>Q>=rt-1e-6&&Q<=gt+1e-6).sort((Q,Et)=>Q-Et).filter((Q,Et,Wt)=>Et===0||Q-Wt[Et-1]>.01),b=[...f,...d,...u].map(([X])=>X);for(let X of n.axles){for(let rt of[-1,-.87,-.5,0,.5,.87,1])b.push(X+rt*l);b.push(X-l-.012,X+l+.012)}let v=X=>{let rt=m(X),gt=x(X),Q=g(X),Et=gt-Math.min(.09,(gt-rt)*.3),Wt=Math.min(w(X),Et-.07),Bt=Math.min(Wt+.06,Et-.01),ne=[[Q-.27,rt],[Q-.27,Wt],[Q-.03,Wt],[Q,Bt],[Q,Et],[Q-.07,gt]];return[...ne,...ne.slice().reverse().map(([Dt,at])=>[-Dt,at])]},M=[Cp(E(b,c,r),v)],T=X=>{let rt=x(X)-.02,gt=Math.max(0,y(X)-rt),Q=g(X)-.045;return{yb:rt,hg:gt,d:Math.min(.045,gt*.3),wb:Q,wt:Q-n.tumble*Math.min(1,gt/(s-n.cowlH)),k:Math.min(1,gt/.2)}},H=X=>{let rt=T(X),gt=[[rt.wb,rt.yb],[rt.wt,rt.yb+rt.hg-rt.d],[rt.wt-.05*rt.k,rt.yb+rt.hg]];return[...gt,...gt.slice().reverse().map(([Q,Et])=>[-Q,Et])]};M.push(Cp(E([n.xr,n.xc,n.xc+.3,n.xw-.35,n.xw,n.xa,...u.map(([X])=>X),...f.map(([X])=>X)],n.xr,n.xa),H));let A=(X,rt)=>{let gt=T(X),Q=Math.min(1,Math.max(0,(rt-gt.yb)/Math.max(.01,gt.hg-gt.d)));return gt.wb+(gt.wt-gt.wb)*Q},I=T(n.xa-.2);for(let X of[1,-1])M.push(on(.2,.12,.16,n.xa-.22,n.cowlH+.14,X*(I.wb+.08)));let N=[],O=(X,rt,gt,Q,Et)=>{let Wt=T(X),Bt=T(rt),ne=y(X),Dt=y(rt),at=Wt.wt-.05*Wt.k,vt=Bt.wt-.05*Bt.k,Mt=rt-X,Ut=Dt-ne,Ct=Math.hypot(Mt,Ut),G=Ut/Ct,et=-Mt/Ct,zt=(Qt,bt)=>[X+Mt*Qt+G*.012,ne+Ut*Qt+et*.012,bt*(at+(vt-at)*Qt-Et)];return L5([zt(gt,1),zt(Q,1),zt(Q,-1),zt(gt,-1)],[G,et,0])};N.push(O(n.xa,n.xw,.05,.95,.07));let[z,U,$]=n.rearPane||[.06,.94,.08];N.push(O(n.xc,n.xr,z,U,$));let V=X=>Math.min(y(X+n.aPil),y(X-n.cPil))-.08,ht=[],Y=[];for(let X=n.xr;X<=n.xa+1e-6;X+=.08){let rt=x(X)+.03,gt=V(X);gt-rt>.03&&(ht.push([X,rt]),Y.push([X,gt]))}ht.length>1&&N.push(Hp([...ht,...Y.reverse()],A,.012));let j=[],ot=[],St=(X,rt,gt,Q,Et,Wt,Bt,ne)=>{j.push(on(X,rt,gt,Q,Et,Wt,Bt)),ot.push(on(X+.01,rt+.01,gt+.01,Q+Math.sign(Q)*.006,Et,Wt,ne))},Yt="#fff3d6",q="#ff2418";for(let X of n.B)j.push(Hp([[X-.045,x(X)+.02],[X+.045,x(X)+.02],[X+.045,V(X)+.01],[X-.045,V(X)+.01]],A,.02,"#111214"));if(n.axles.forEach((X,rt)=>{let gt=rt===0?i:n.Rr||i,Q=h&&rt>0,Et=(h&&rt>0?n.bedW/2:a)-(Q?.2:.14);for(let Wt of[1,-1]){j.push(va(new Xt(gt,gt,Q?.3:.21,14).rotateX(Math.PI/2).translate(X,gt,Wt*Et),"#1a1b1d"));let Bt=new Pn(gt*.64,14);if(Wt<0&&Bt.rotateY(Math.PI),j.push(va(Bt.translate(X,gt,Wt*(Et+(Q?.152:.107))),n.rim||"#a4a9ae")),!(h&&rt>0)){let ne=new Pn(l,10,0,Math.PI);Wt<0&&ne.rotateY(Math.PI),j.push(va(ne.translate(X,i,Wt*(a-.265)),"#0b0b0c"))}}}),h){for(let Wt of[1,-1])St(.05,.15,.3,r+.005,.98,Wt*.58,"#e3e8eb",Yt),j.push(on(.05,.15,.08,r+.005,.98,Wt*.78,"#de8b2c"));j.push(on(.04,.16,.7,r+.005,.98,0,"#202124")),j.push(on(.14,.22,n.bedW,r+.02,.56,0,"#4b4e52")),j.push(on(.02,.11,.52,r+.1,.56,0,"#f1f1ec"));let X="#c9ccce",rt=n.bedW/2,gt=n.cab-.08,Q=gt+r,Et=(gt-r)/2;j.push(on(Q,.1,n.bedW,Et,.83,0,X));for(let Wt of[1,-1])j.push(on(Q,.4,.035,Et,1.08,Wt*(rt-.018),X));j.push(on(.035,.4,n.bedW,-r+.018,1.08,0,X)),j.push(on(.05,.8,n.bedW-.06,gt-.03,1.28,0,"#3a3c40")),j.push(on(Q,.18,.9,Et,.69,0,"#1c1d1f"));for(let Wt of[1,-1])j.push(on(.75,.03,.36,n.axles[1],.77,Wt*(rt-.2),"#1c1d1f")),St(.05,.1,.22,-r-.01,.7,Wt*.66,"#a3141b",q);j.push(on(.08,.08,1.4,-r+.04,.62,0,"#2a2b2d")),j.push(on(.02,.11,.52,-r-.03,.72,0,"#f1f1ec"))}else{let X=n.noseH,rt=x(-r+.02)-.07,gt="#f1f1ec";if(n.lamp==="bar"){St(.08,.035,a*1.55,r-.06,X-.035,0,"#f3f6f8",Yt);for(let Et of[1,-1])St(.1,.07,a*.3,r-.02,X-.2,Et*a*.6,"#dfe5e9",Yt)}else for(let Et of[1,-1])St(.16,.09,a*.42,r-.07,X-.07,Et*a*.58,"#e3e8eb",Yt);let Q=X-o-.34;if(j.push(on(.06,Q,a*n.grille,r-.02,o+.2+Q/2,0,"#17181a")),j.push(on(.05,.08,a*1.25,r-.012,o+.18,0,"#202124")),j.push(on(.02,.11,.52,r+.016,o+.29,0,gt)),n.tail==="bar"){St(.06,.04,a*1.6,-r+.02,rt,0,"#a3141b",q);for(let Et of[1,-1])St(.08,.08,a*.34,-r+.03,rt-.03,Et*a*.6,"#8f1218",q)}else if(n.tail==="vert")for(let Et of[1,-1])St(.09,.3,.13,-r+.04,rt-.12,Et*a*.78,"#9a161c",q);else for(let Et of[1,-1])St(.1,.1,a*.4,-r+.04,rt-.02,Et*a*.6,"#9a161c",q);if(j.push(on(.02,.11,.52,-r-.016,(o+.16+rt)/2-.04,0,gt)),j.push(on(.05,.07,a*1.45,-r+.008,o+.205,0,"#232427")),n.clad){for(let Bt of n.axles)for(let ne of[1,-1]){let Dt=new Qi(l-.01,l+.06,12,1,0,Math.PI);ne<0&&Dt.rotateY(Math.PI),j.push(va(Dt.translate(Bt,i,ne*(a+.006)),"#222326"))}let[Et,Wt]=n.axles;for(let Bt of[1,-1])j.push(on(Et-Wt-2*l,.14,.02,(Et+Wt)/2,o+.08,Bt*(a+.004),"#222326"))}if(n.rails){let Et=T((n.xw+n.xc)/2),Wt=n.xc+.3,Bt=n.xw-.35;for(let ne of[1,-1])j.push(on(Bt-Wt,.05,.045,(Wt+Bt)/2,s+.018,ne*(Et.wt-.1),"#2a2b2e"))}n.sign&&j.push(on(.24,.14,.52,-.3,s+.06,0,"#f2e6b3"))}return{body:$t(M),glass:$t(N),detail:$t(j),lamps:$t(ot),len:t}}var N5=Object.fromEntries(Object.entries(Af).map(([n,t])=>[n,k5(t)])),B5=Object.keys(N5);var zp={morning:[["#f0f1ef",30],["#aeb2b6",10],["#5b5f64",10],["#16171a",8],["#c63a2e",6],["#e3c24f",5],["#7fb8ad",5],["#d9cdb4",5],["#3f6aa0",5],["#e07a35",3]],carnival:[["#eef0ef",34],["#16171a",26],["#5b5f64",16],["#2b3c55",8],["#aeb2b6",8],["#6e5a48",4]],porter:[["#f1f2f0",70],["#3966a8",18],["#b3b7bb",8],["#2d3036",4]],taxi:[["#dc9a52",70],["#eef0ef",30]]};zp.ray=zp.morning;ce();Ae();ce();ce();Ae();ce();Ae();var Qv={C:[192.5,-64],rIn:25.3,rOut:43.2,n:6,a0:9*Math.PI/180,a1:91*Math.PI/180,chan:50.6*Math.PI/180,chanW:2.5,cap:.35,blend:10,edge:4},tT={rIn:6.5,rOut:14.3,ring:16.6,n:6,a0:9*Math.PI/180,a1:96*Math.PI/180,pad:2.7,edge:2.5,cap:.4,lift:.22,rail:1.05};ce();ce();ce();Ae();var Pp=14.5,rT={building:"\uB300\uD559\uBCF8\uBD80",level:36.4-Pp,foot:34.9-Pp,floorUp:.15,top:[-154.1,-150.5],bot:[-153.1,-139],w:6.8,flights:[{v:1.6,n:6},{v:5.12,n:7},{v:10.24,n:3,wide:[-3.9,3.55]}],tread:.42,pots:[{v:.8,r:.45},{v:4.62,r:.42},{v:9.15,r:.62}],beds:{west:3,east:4.4,v0:-.5,v1:10.24},westBed:{x0:-189.2,xm:-186.6,x1:-184.1,z0:-177.5,z1:-152.5},footWalls:[{side:1,pts:[[-157.1,-138.9],[-157,-137.3],[-157.1,-135.7],[-157.45,-134.7],[-158.15,-134.1],[-159.25,-133.9],[-161.95,-133.8]]},{side:-1,pts:[[-149.6,-139.2],[-149.55,-138],[-149.25,-137.1],[-148.6,-135.8],[-147.9,-134.9],[-146.9,-134.35],[-143.6,-134.3]]}],railFoot:[[-156.95,-137.4],[-149.7,-138.2]],westSteps:{x0:-189.2,x1:-185,z0:-156.7,n:7},westStair:{pts:[[-185.95,-178.1],[-187,-191.55],[-187.9,-203.2]],w:2,at35:11.5},box:{x0:-188,x1:-133,z0:-178,z1:-133},stairCols:[-157.9,-149.8],eastSteps:[{pts:[[-133.9,-169.85],[-124.75,-170.6]],w:3.6},{pts:[[-133.6,-163.4],[-124.15,-164]],w:3}]};ce();Ae();ce();Ae();var mT={x:-180.85,z:-134.35,type:"twin",rot:Math.atan2(.92,.39)+Math.PI/2};var O5=[[-349.3,-39.3],[-342,-42.4],[-319.8,-53.9],[-314.9,-57.5],[-300,-64]],U5=(n,t,e)=>{for(let s=1;s<n.length;s++){let[i,o]=n[s-1],[r,a]=n[s],l=Math.hypot(r-i,a-o);if(t<=l||s===n.length-1){let c=(r-i)/l,h=(a-o)/l;return[i+c*t+h*e,o+h*t-c*e]}t-=l}};var gT=[3,10,17,24,31,38,45,52].map(n=>U5(O5,n,1.4));var Qc={x:-88.2,z0:-84.9,groups:[2,1,2,1],pair:.64,gap:2.2,rot:Math.PI/2,stones:[-96,-81.3]},xT=Qc.groups.reduce((n,t,e)=>{let s=n.length?n[n.length-1]-(Qc.gap+.62):Qc.z0;for(let i=0;i<t;i++)i&&(s-=Qc.pair),n.push(s);return n},[]);ce();Ae();ce();Ae();var G5="#5c391c";var yT=new Re({color:G5,side:fn});var wT=new Ot({vertexColors:!0,roughness:.8,side:Te});var sr=[26.55,-59.48],e0=[28.33,-96],Lp=Math.hypot(e0[0]-sr[0],e0[1]-sr[1]),n0=[(e0[0]-sr[0])/Lp,(e0[1]-sr[1])/Lp],kp=[-n0[1],n0[0]],zf=(n,t)=>[sr[0]+n0[0]*n+kp[0]*t,sr[1]+n0[1]*n+kp[1]*t],fi={depth:5.5,tower:30.8,piers:[.65,6.65,12.65,18.65,24.65],pw:1.2,door:22.45,ramp:[19.25,21.05,5.6],tread:.34,statue:[17.4,-2],liftFloors:2,fh:3.5},ir=[79.27,-93.37],s0=[77.45,-56.97],Np=Math.hypot(s0[0]-ir[0],s0[1]-ir[1]),i0=[(s0[0]-ir[0])/Np,(s0[1]-ir[1])/Np],Bp=[i0[1],-i0[0]],V5=(n,t)=>[ir[0]+i0[0]*n+Bp[0]*t,ir[1]+i0[1]*n+Bp[1]*t],If={s0:13.8,s1:27,d:6,h:.28},t0=(n,t,e,s,i)=>[n(t,s),n(e,s),n(e,i),n(t,i)];var W5=[t0(zf,-.5,fi.tower,-1,fi.depth),t0(zf,fi.ramp[0]-.4,fi.ramp[1]+.4,-fi.ramp[2]-.5,0),t0(zf,fi.statue[0]-1.4,fi.statue[0]+1.4,fi.statue[1]-1.4,fi.statue[1]+1.4),t0(V5,If.s0-.3,If.s1+.3,0,If.d+.6)];ce();Ae();var X5=[{at:[-29.6,-26],dir:[0,1],tiers:4},{at:[-29.6,3],dir:[0,1],tiers:4},{at:[-7.8,-6],dir:[0,1],tiers:3},{at:[-355.6,-13],dir:[.6,.8],tiers:4,color:"#2f5fa8",keep:!0}],Y5=X5.filter(n=>n.keep).map(({at:[n,t],dir:[e,s]})=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,o])=>[n+e*3.1*i-s*.6*o,t+s*3.1*i+e*.6*o]));ce();Ae();ce();Ae();var Ra=n=>n*Math.PI/180;function Je(n,t){let e=Math.cos(Ra(t)),s=Math.sin(Ra(t));return{F:(o,r)=>[+(n[0]+e*o-s*r).toFixed(2),+(n[1]+s*o+e*r).toFixed(2)],U:[e,s],V:[-s,e]}}function ee(n,t,e,s,i,o,r){let a=l=>{let c=l[1]==="u"?n.U:n.V,h=l[0]==="-"?-1:1;return[c[0]*h,c[1]*h]};return{o:n.F(t,e),u:a("+"+s),n:a(i),count:o,...r?{w:r}:{}}}var or=Je([-132,-103],4.3),us=Je([-106,38],1.5),Cn=Je([70.2,-6.2],24.9),Hs=Je([38,-34],1.5),ho=Je([38,-208],-2.6),Ta=Je([-24,-170],-2.6),o0=Je([-184,-170],-1.7),r0=Je([103.3,-191.2],-3.5),Pf=Je([32,50.4],3.5),Sa=Je([-56.5,-219.45],-1),a0=Je([-124.1,-243.5],-5.6),q5=Je([-238.9,-584.65],90),$5=Je([-246,-581.6],90),Dp=Je([-242.6,-574.6],0),dn=Je([-662,-552],-60),Li=Je([-595.7,-520.3],-55.2),_a=Je([-567.9,-571.5],33.2),Lf=Je([-1052.9,-690.1],-25.4),l0=Je([-1154,74.9],-43.2),ds=Je([-995.3,420.1],-56.6),ps=Je([285,-742],-18.5),c0=Je([-224.75,-787.5],-6.6),j5=Je([-219.5,-777.9],-4.8),zs=Je([376.25,-523.1],-16.6),f0=Je([369,-446.2],64.4);function h0(n,t,e,s,i,o,r=45,a=2.5){let l=Ra(r),c=s==="+v"?1:-1,h=i*Math.cos(l),f=c*Math.sin(l);return{o:n.F(t,e),u:n.U,n:[n.U[0]*h+n.V[0]*f,n.U[1]*h+n.V[1]*f],count:o,w:a/Math.sin(l)}}function Kn(n,t,e,s,i,o,r="u"){let a=ee(n,t,e,r,s,1);return{o:a.o,u:a.u,n:a.n,w:i,hatch:o}}var NT=[{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB3D9\uCABD",near:[-114,-82],rows:[ee(or,8,6.4,"v","-u",10),ee(or,15,6,"v","+u",17),ee(or,25,6,"v","-u",17),ee(or,31,-12.5,"v","+u",24)],moves:[{from:[-121.3,-98.1],to:or.F(11.5,4)},{from:[-125.6,-51.5],to:or.F(11.5,50.9)}],lower:[[-130,-100,-125,-95],[-125,-100,-125,-95],[-130,-95,-125,-95],[-130,-90,-125,-90],[-130,-85,-125,-85],[-130,-80,-125,-80],[-130,-75,-125,-75],[-130,-70,-125,-70],[-130,-65,-125,-65]],raise:[-100,-95,-90,-85,-80,-75,-70,-65,-60,-55].map(n=>[-95,n,-100,n,99]),plane:[[-129,-95,17.6],[-94,-95,16.55],[-129,-50,17.6]]},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD",near:[-90,50],pts:[us.F(4,-2),us.F(35.6,-2),us.F(35.6,19.8),us.F(4,19.8)],rows:[ee(us,9.2,1,"v","-u",5),ee(us,14.4,-.5,"v","+u",6),ee(us,24.6,-.5,"v","-u",6),ee(us,30.3,-.5,"v","+u",7)],aisle:{ends:[[-78,31.7],[-94.1,30.5]],pts:[[-78,31.7],us.F(27.6,-1),us.F(27.6,17),us.F(11.8,17),us.F(11.8,-1),[-94.1,30.5]]}},{name:"\uB300\uAC15\uB2F9 \uB3D9\uCABD",near:[58,5],pts:[Hs.F(.3,2.3),Hs.F(30.5,2.3),Cn.F(5.6,-12),Cn.F(5.6,45),Cn.F(-5.3,50.5),Cn.F(-9.8,50),Cn.F(-9.8,39),Cn.F(-5.3,39),Cn.F(-5.3,15.2),Cn.F(-10.6,15.2),Cn.F(-10.6,-1.6),Cn.F(-5.3,-1.6),Cn.F(-5.3,-6),Hs.F(29,15),Hs.F(22.5,15),Hs.F(22.5,19.8),Hs.F(.3,19.8)],rows:[ee(Cn,.2,-11.5,"v","+u",14),ee(Cn,.2,27.3,"v","+u",6),ee(Cn,-4.6,-.3,"v","-u",6),ee(Cn,-4.4,39.5,"v","-u",4),ee(Hs,1.8,9.3,"u","-v",9),ee(Hs,2.3,14.6,"u","+v",8)],marks:[Kn(Hs,24.3,9.3,"-v",2.3,1.2),Kn(Cn,.2,23.5,"+u",2.5,1.3,"v")],moves:[{from:[70.2,-6.2],to:Cn.F(-2.4,0)},{from:[40.8,-24.8],to:Hs.F(2,12)},{from:[63.2,-23.7],to:Hs.F(25.5,12)}],insert:[{after:[47.2,43.4],before:[70.2,-6.2],pt:Cn.F(-2.5,47)}],raise:[[55,-5,60,-5,14.78],[55,0,60,0,14.78],[55,5,60,5,14.78]]},{name:"\uBC30\uBD09\uAD00 \uB3D9\uCABD",near:[45,-175],rows:[ee(ho,8.7,14.5,"v","-u",12),ee(ho,11.2,10.7,"v","+u",2),ee(ho,15.4,26.5,"v","+u",9),ee(ho,25,25.5,"u","+v",11),ee(Ta,18.6,12,"u","-v",6,2.32),ee(Ta,50.9,11.2,"u","-v",6),ee(Ta,5.5,16.9,"u","+v",9),ee(Ta,47.6,16,"u","+v",12)],marks:[Kn(Ta,46.6,11.2,"-v",2.6,1.7)],nudge:[{from:[8.2,-164.8],to:[9.3,-164.9]},{from:[8.5,-160.6],to:[9.6,-160.65]}],moves:[{from:[60.9,-183.1],to:ho.F(21.75,22.7)},{from:[87.8,-185.5],to:ho.F(48.73,22.7)}],insert:[{after:[44.3,-198.3],before:[50.6,-184.3],pt:ho.F(8.6,15)}],lower:[[-20,-155,-15,-155]]},{name:"\uB300\uD559\uBCF8\uBD80 \uB0A8\uC11C\uCABD",near:[-174,-162],rows:[ee(o0,.4,5.2,"u","-v",5),ee(o0,5.4,11,"v","-u",2)],marks:[Kn(o0,12.9,5.2,"-v",2.25,.5),Kn(o0,15.65,5.2,"-v",2.25,.5)]},{name:"\uAD11\uC7A5 \uB0A8\uCABD \uC21C\uD658\uB85C \uBD81\uCABD \uAC00",near:[-40,31.5],add:!0,pts:[[-63,28.85],[-50,29.7],[-33.8,30.65],[-25,30.65],[-20,33],[-16.8,34.6],[-16.8,37.4],[-29.4,35.6],[-50,33.9],[-63,32.9]],rows:[]},{name:"\uBC84\uC2A4 \uCC28\uACE0\uC9C0",near:[-355,0],rows:[],pts:[[-365.3,-3.5],[-364.9,-8],[-361,-8],[-361.2,-4.3],[-359.4,-1.8],[-358.7,-1.3],[-345.1,-1.2],[-345.2,9.7],[-353.3,9.7],[-353.3,14.2],[-383.9,14.2],[-383.9,-1.8],[-367.2,-1.8]],aisle:{ends:[[-359.3,-24.8],[-358.8,8.4]],pts:[[-359.3,-24.8],[-362.6,-19],[-362.6,-4.5],[-361.2,1]]}},{name:"\uAC74\uC124\uACF5\uD559\uAD00 \uB0A8\uCABD (\uBCC4\uAD00 \uC790\uB9AC)",near:[-150.6,-21.3],drop:!0},{name:"\uC2DC\uB300\uC778\uC7AC\uAD00 \uB0A8\uCABD",near:[110,-194],add:!0,pts:[r0.F(-3.9,-5.3),r0.F(17.9,-5.3),[120.3,-199.45],[127.06,-200.04],[129.7,-199.9],[130.3,-189.6],[121.6,-189.6],[104.2,-190.2],[101.3,-191.5],[99.4,-192.5]],rows:[ee(r0,0,0,"u","-v",7)],marks:[Kn(r0,-3.8,0,"-v",2.4,1.4)],lower:[100,105,110,115,120,125].map(n=>[n,-195,n,-190])},{name:"\uC790\uC5F0\uACFC\uD559\uAD00 \uB3D9\uCABD \uD1B5\uB85C",near:[34,58],add:!0,pts:[[31.3,50],Pf.F(5,-.4),Pf.F(5,15.8),[31.1,66]],rows:[ee(Pf,0,0,"v","+u",6,2.6)]},{name:"\uCC3D\uC758\uD601\uC2E0\uAD00 \uC11C\uCABD \uD2C8",near:[-53,-212],add:!0,pts:[[-61.9,-220.7],[-44.6,-221],Sa.F(11.9,14.4),Sa.F(11.9,18),Sa.F(-5.2,18),[-62.1,-212.4],[-62,-216]],rows:[ee(Sa,0,2.5,"v","-u",6),ee(Sa,6.75,-.8,"v","+u",6)],plane:[[-60.1,-210.2,20.5],[-41.5,-208.5,20.5],[-53,-221,20.6]]},{name:"\uD718\uACBD\uCD08 \uCC28\uC591 \uC8FC\uCC28\uC7A5",near:[-110,-240],rows:[ee(a0,-7.3,-.8,"u","-v",20,2.48),ee(a0,-7.1,6.8,"u","+v",19,2.48)],nudge:[{from:[-84,-256],to:[-82,-256.2]}],aisle:{ends:[[-135.1,-237.9],[-82.6,-242.1]],pts:[[-135.1,-237.9],a0.F(-6,2.7),a0.F(41.5,2.7)]}},{name:"\uB3D9\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[371.9,-414.7],pave:"concrete",rows:[{...ee(f0,8.5,5,"u","-v",20),fill:.2},{...ee(f0,9.5,17,"u","+v",9),fill:.75},{...ee(f0,43.5,17,"u","+v",6),fill:.75}],lower:[[365,-445,360,-445],[370,-445,360,-445],[370,-440,365,-440],[370,-435,365,-435],[375,-435,365,-435],[375,-430,370,-430],[375,-425,370,-425],[380,-425,370,-425],[380,-420,375,-420],[380,-415,375,-415],[385,-415,375,-415],[385,-410,380,-410],[385,-405,380,-405],[390,-405,380,-405],[390,-400,385,-400],[390,-395,385,-395],[395,-395,385,-395],[390,-390,385,-390],[395,-390,385,-390]],raise:[[355,-415,360,-415,99],[360,-410,365,-410,99],[360,-405,365,-405,99],[365,-400,370,-400,99],[365,-395,370,-395,99],[370,-390,375,-390,99],[370,-385,375,-385,99]]},{name:"\uBD81\uB3D9\uCABD \uD070 \uC8FC\uCC28\uC7A5",near:[307.7,-716.8],nudge:[{from:[318.4,-754.1],to:ps.F(37.5,-.9)},{from:[334.8,-723.9],to:ps.F(45.5,33)},{from:[323.7,-704],to:ps.F(30,48.5)},{from:[317.3,-688.4],to:ps.F(20.5,61)}],rows:[ee(ps,3.3,6.7,"u","+v",14),ee(ps,3.3,16.7,"u","-v",14),ee(ps,2.6,22.5,"u","+v",16),ee(ps,2.6,32.5,"u","-v",16),ee(ps,2.1,38.6,"u","+v",11),ee(ps,2.1,48.6,"u","-v",10),ee(ps,1.6,54.4,"u","+v",7),ee(ps,1.6,64.4,"u","-v",6)].map((n,t)=>({...n,fill:[.85,.7,.5,.75,.7,.4,.3,.65][t]}))},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uC791\uC740 \uB9C8\uB2F9",near:[-244,-580],pave:"concrete",rows:[{...ee(q5,0,0,"u","-v",4),fill:1},{...ee($5,0,0,"u","+v",3,2.6),fill:1}]},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uB124\uBAA8 \uB9C8\uB2F9",near:[-235,-565],pave:"concrete",rows:[{...ee(Dp,7.2,6.6,"u","-v",3),fill:1},{...ee(Dp,1.65,12.1,"u","+v",5),fill:.8}]},{name:"\uCCAD\uB7C9\uACE0 \uC785\uAD6C \uAE38 \uC606 \uC8FC\uCC28\uC7A5",near:[-654,-575],pts:[dn.F(45.4,-13.3),dn.F(4,-20),dn.F(-10.2,-20),dn.F(-20.5,0),dn.F(-23.5,8),dn.F(-22,24),dn.F(2,24),dn.F(2,17.8),dn.F(19,17.8),dn.F(19,12.2),dn.F(45.4,10.7)],marks:[0,1,2].map(n=>Kn(dn,.6+3.3*n,12.6,"+v",3.3,0)),moves:[{from:[-663.9,-561.3],to:dn.F(-3,4)},{from:[-664.7,-562.7],to:dn.F(-3,-7)},{from:[-665.1,-564],to:dn.F(2,-7)},{from:[-665,-565.2],to:dn.F(10,-7)}],rows:[{...ee(dn,5.5,-9.5,"u","-v",12),fill:.25},{...ee(dn,3.5,-4.5,"u","+v",12),fill:.85},{...ee(dn,.5,5.5,"u","-v",14),fill:.9},{...ee(dn,40,-6.5,"v","+u",6),fill:1},{...ee(dn,10.5,12.6,"u","+v",3),fill:1}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uB0A8\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-582,-525],pave:"concrete",nudge:[{from:[-595.7,-520.3],to:Li.F(-2.8,0)},{from:[-582.2,-511.1],to:Li.F(-2.8,16.3)},{from:[-582.6,-539.3],to:Li.F(27.3,0)},{from:[-569.2,-530.1],to:Li.F(27.3,16.2)}],marks:[Kn(Li,-2.1,5,"-v",2.3,1.2),Kn(Li,1.4,5,"-v",2.3,1.2)],rows:[{...ee(Li,4.9,5,"u","-v",7),fill:.85},{...ee(Li,-2.1,10.5,"u","+v",11,2.6),fill:.65}]},{name:"\uC655\uC0B0\uB85C \uC11C\uCABD \uBD81\uCABD \uCF58\uD06C\uB9AC\uD2B8 \uC8FC\uCC28\uC7A5",near:[-563,-557],pave:"concrete",nudge:[{from:[-548.2,-558.6],to:_a.F(26.8,0)},{from:[-558.4,-543.2],to:_a.F(26.8,20.2)},{from:[-578.1,-556],to:_a.F(0,20.2)}],rows:[{...ee(_a,.9,5.6,"u","-v",10,2.55),fill:.8},{...ee(_a,5.6,15,"u","+v",8,2.6),fill:.6}]},{name:"\uC11C\uCABD \uD759 \uBE48\uD130",near:[-955,-280],dirt:!0},{name:"\uBC84\uC2A4 \uCC28\uACE0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-1032,-697],nudge:[{from:[-1052.9,-690.1],to:Lf.F(0,-1.2)},{from:[-1013.7,-708.7],to:Lf.F(43.4,-1.2)}],rows:[{...ee(Lf,5.2,4.2,"u","-v",15),fill:1}]},{name:"\uCD08\uB85D \uC9C0\uBD95 \uAC74\uBB3C \uC606 \uBE48 \uC8FC\uCC28\uC7A5",near:[-1118,67],nudge:[{from:[-1128.5,100.4],to:l0.F(1.1,40.3)},{from:[-1083.2,60.1],to:l0.F(61.7,40.3)}],marks:[Kn(l0,57.3,35.3,"+v",3.2,0)],rows:[{...ee(l0,2.3,35.3,"u","+v",24,2.29),fill:.15}]},{name:"\uCC28\uB7C9\uAE30\uC9C0 \uC606 \uB760 \uC8FC\uCC28\uC7A5",near:[-940,340],nudge:[{from:[-995.3,420.1],to:ds.F(2.5,-1.5)},{from:[-985.4,426.8],to:ds.F(2.5,15.3)},{from:[-902.3,304.8],to:ds.F(147.4,15.3)},{from:[-883.8,273.9],to:ds.F(183.4,15.3)},{from:[-893.9,266.1],to:ds.F(184.4,-2.6)}],marks:[Kn(ds,9,-.6,"-u",3.3,.9,"v"),Kn(ds,9,3.6,"-u",3.3,.9,"v"),Kn(ds,9,7.8,"-u",3.3,.9,"v")],rows:[{...h0(ds,17,4.5,"+v",-1,25),fill:.85},{...h0(ds,118.5,4.5,"+v",-1,16),fill:.85},{...h0(ds,14.5,12.4,"-v",1,24),fill:.7},{...h0(ds,108,12.4,"-v",1,19),fill:.85}]},{name:"\uD68C\uAE30\uC5ED \uB0A8\uCABD \uB9C8\uB2F9",near:[-40,-727],rows:[],pave:"concrete"},{name:"\uB9DD\uC6B0\uB85C \uB0A8\uCABD \uD3C9\uBA74 \uC8FC\uCC28\uC7A5",near:[-210,-785],add:!0,pts:[[-230.5,-799.5],[-190.3,-799.5],[-190.3,-776.3],[-202.3,-772.3],[-222.7,-769.7],[-230.5,-770.6]],marks:[Kn(c0,0,5,"-v",3,.5),Kn(c0,3.5,5,"-v",3,.5)],rows:[{...ee(c0,0,-5,"u","+v",11),fill:.65},{...ee(c0,7,5,"u","-v",9),fill:.9},{...ee(j5,0,0,"u","+v",11),fill:.75}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB0A8\uCABD \uB9C8\uB2F9 \uC8FC\uCC28\uC7A5",near:[400,-505],add:!0,pave:"concrete",pts:[zs.F(-9.3,-11),zs.F(52.5,-11),zs.F(52.5,64),zs.F(-9.3,64)],rows:[{...ee(zs,-.75,-1.5,"u","+v",18),fill:.6},{...ee(zs,14.25,15,"u","+v",8),fill:.5},{...ee(zs,-4.3,8.5,"v","-u",11),fill:.45},{...ee(zs,47.5,14,"v","+u",12),fill:.35},{...ee(zs,-1.75,40,"u","+v",16),fill:0},{...ee(zs,-1.75,57,"u","+v",16),fill:0}]},{name:"\uC0BC\uC721\uC11C\uC6B8\uBCD1\uC6D0 \uB2E8\uC9C0 \uAC00\uC6B4\uB370 \uC8FC\uCC28\uC7A5",near:[400,-636],add:!0,rows:[],pts:[[387.6,-650.9],[400,-646.2],[410,-643.4],[416.5,-643.2],[416.6,-631],[414.4,-626.5],[410,-621.6],[396.2,-623.2],[396.3,-626.6],[390.4,-627.1],[389.8,-623.6],[378.6,-625.1],[378.4,-630.2],[385.8,-629.6],[387.9,-645],[387.4,-649]]}],K5=[[3,.95],[13,1],[27,1.25],[50.5,1.05],[57.5,.95]].map(([n,t])=>{let[e,s]=f0.F(n,-2.5);return{sp:"cherry",x:e,z:s,s:t}}),Z5=[[12,9.6,73.4],[19.5,9.6,73.4],[25.3,9.6,73.4],[8.5,22.2,73.4],[8.5,25.2,73.4],[30,31.5,163.4],[30,42.5,163.4],[-.5,59.5,163.4],[17.5,59.5,163.4],[30,59.5,163.4]],J5=[[393,-646.4,165],[398.6,-645,200],[392.6,-641.2,180],[403.5,-642.5,180],[401.8,-637.3,165],[397.6,-631.2,180],[400.1,-630.2,180],[402.5,-627.5,180],[386,-626.8,90],[414,-638.7,270],[414,-636.2,270],[414,-633.8,270],[414,-631.4,270]],Q5=[[-45.2,-751.9,15],[-42.5,-753.8,15],[-39.4,-755.7,15],[-36.4,-754,15],[-27.6,-719.3,90],[-28.6,-711.7,90],...Z5.map(([n,t,e])=>[...zs.F(n,t),e]),...J5].map(([n,t,e])=>{let s=Math.sin(Ra(e)),i=-Math.cos(Ra(e));return{x:n,z:t,ax:-i,az:s,nx:s,nz:i,fill:1}});ce();ce();Ae();ce();Ae();ce();Ae();ce();ce();Ae();var tE=3.6,Fp=1,Op=tE/Math.tan(Math.PI/6),eE=1.8,ZT=Fp+Op+eE;var JT=Fp+Op+.6;ce();ce();Ae();var Up=3.6,kf=.1,aS=(Up*Up/4+kf*kf)/(2*kf);ce();Ae();var nE=[{kind:"bars",pts:[[-142.48,-222.05],[-131.03,-222.25]]},{kind:"bars",pts:[[-13.98,-229.16],[-12.44,-229.21],[-5.38,-227.52],[2.17,-225.61],[20.68,-220.41],[29.26,-218.14],[39.23,-216.38],[39.97,-216.33]]},{kind:"parapet",pts:[[148.43,3.51],[148.39,5.84],[147.47,27.98]]},{kind:"parapet",pts:[[89.02,38.97],[98.3,39.13],[121.89,40.12],[128.93,40.49],[136.99,40.73]]},{kind:"rail",pts:[[182.71,-140.9],[186.92,-141.36],[193.09,-140.93],[195.47,-140.38]]},{kind:"rail",pts:[[202.04,-141.2],[208.5,-139.47],[227.99,-134.86]]},{kind:"wood",pts:[[172,-132.59],[178.36,-134.58],[182.58,-135.6],[186.67,-135.67],[191.08,-135.35],[194.66,-134.43]]},{kind:"wood",pts:[[198.18,-133.49],[201.97,-132.44]]}];var fS=nE.map(n=>({P:n.pts,x0:Math.min(...n.pts.map(t=>t[0])),x1:Math.max(...n.pts.map(t=>t[0])),z0:Math.min(...n.pts.map(t=>t[1])),z1:Math.max(...n.pts.map(t=>t[1]))}));var uS=new pe,dS=new R,pS=new R,mS=new R(0,1,0),gS=new R(1,0,0);ce();Ae();var sE=[{at:[-366.5,-23.4],face:[.468,-.884],kind:"stand"},{at:[128.2,-226.2],face:[0,-1],kind:"wall"}],iE={stand:{w:2.5,h:2.1,d:.3},wall:{w:2.9,h:2,d:.45}},ki=[-368.7,-24.5],oE=[...sE.map(({at:[n,t],kind:e})=>{let s=iE[e].w/2+.6;return[[n-s,t-s],[n+s,t-s],[n+s,t+s],[n-s,t+s]]}),[[ki[0]-.6,ki[1]-.6],[ki[0]+.6,ki[1]-.6],[ki[0]+.6,ki[1]+.6],[ki[0]-.6,ki[1]+.6]]];ce();Ae();ce();Ae();ce();Ae();var pR={uGrass:{value:new R(1,1,1)},uSnow:{value:0}};function Hf(n,t,e){let s=!1;for(let i=0,o=e.length-1;i<e.length;o=i++){let r=e[i][0],a=e[i][1],l=e[o][0],c=e[o][1];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}function Gp(n,t,e){let s=1/0,i=0,o=0,r=0,a=0;for(let l=0,c=e.length-1;l<e.length;c=l++){let h=e[c][0],f=e[c][1],d=e[l][0]-h,u=e[l][1]-f,p=d*d+u*u||1e-9,x=((n-h)*d+(t-f)*u)/p;x=x<0?0:x>1?1:x;let m=h+d*x,g=f+u*x,y=(n-m)**2+(t-g)**2;y<s&&(s=y,i=m,o=g,r=u,a=-d)}return{d:Math.sqrt(s),x:i,z:o,nx:r,nz:a}}function Vp(){let n=new xe(1800,32,16),t=new $n({side:fn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Lt("#4f8fd6")},horizon:{value:new Lt("#cfe3f5")},bottom:{value:new Lt("#9fb0bf")},sunDir:{value:new R(0,1,0)},sunColor:{value:new Lt("#fff2cc")},stars:{value:0},time:{value:0},cloud:{value:.45}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor; uniform float stars; uniform float time; uniform float cloud; varying vec3 vDir;
      float hash(vec3 p){ p = fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(h2(i), h2(i+vec2(1.0,0.0)), f.x), mix(h2(i+vec2(0.0,1.0)), h2(i+vec2(1.0,1.0)), f.x), f.y); }
      float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a*n2(p); p = p*2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
      void main(){ float y = vDir.y; vec3 c = y > 0.0 ? mix(horizon, top, pow(clamp(y,0.0,1.0),0.45)) : mix(horizon, bottom, clamp(-y*4.0,0.0,1.0));
        float s = max(dot(vDir, sunDir), 0.0), cov = 0.0;
        if (y > 0.0 && cloud > 0.0) {
          vec2 uv = vDir.xz / (y + 0.16) * 1.15 + vec2(time*0.006, time*0.002);
          float f = fbm(uv), f2 = fbm(uv + sunDir.xz*0.12);
          cov = smoothstep(0.62 - cloud*0.3, 0.86 - cloud*0.3, f) * smoothstep(0.015, 0.22, y);
          float day = clamp(sunDir.y*3.0 + 0.2, 0.0, 1.0);
          vec3 cc = mix(horizon*0.9, vec3(1.0), 0.7*day) * clamp(0.82 + (f - f2)*3.0, 0.62, 1.12) + sunColor*pow(s, 5.0)*0.35*day;
          c = mix(c, cc, cov*0.92);
        }
        c += sunColor * (pow(s, 600.0)*2.0*(1.0 - cov) + pow(s, 12.0)*0.25);
        if (stars > 0.0 && y > 0.05) { vec3 q = floor(vDir*420.0); float h = hash(q); c += vec3(step(0.9975, h)) * stars * smoothstep(0.05,0.3,y); }
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),e=new P(n,t);return e.renderOrder=-1,e.frustumCulled=!1,e}var mR=[[-223.6,-64.6],[-223.6,-58.2],[-223.6,-52]].map(([n,t])=>({x:n,z:t,ax:0,az:1,nx:0,nz:1})).concat([{x:-38.2,z:31.75,ax:.08,az:-1,nx:.997,nz:.079}]);var rE=[];for(let n=210.9;n<=218.3;n+=1.25)rE.push({sp:"forsythia",x:n,z:-66.3,s:.95},{sp:"forsythia",x:n+.6,z:-65,s:.85});ce();function aE(n){let t=document.createElement("canvas");t.width=64,t.height=64;let e=t.getContext("2d");e.clearRect(0,0,64,64),e.fillStyle=n,e.fillRect(0,0,64,64),e.strokeStyle="rgba(255,255,255,0.95)",e.lineWidth=9,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(14,44),e.lineTo(32,22),e.lineTo(50,44),e.stroke();let s=new ge(t);return s.wrapS=s.wrapT=De,s.colorSpace=re,s}var Nf={main:"rgba(255,196,40,0.42)",sub:"rgba(50,140,255,0.42)"},u0=class{constructor(t,e,s=Nf.main,i=.16){this.world=e,this.lift=i,this.tex=aE(s),this.mat=new Re({map:this.tex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,fog:!1}),this.mesh=new P(new te,this.mat),this.mesh.renderOrder=3,this.mesh.frustumCulled=!1,this.mesh.visible=!1,t.add(this.mesh)}set(t){if(!t||t.length<2){this.mesh.visible=!1;return}let e=1.1,s=[];for(let c=1;c<t.length;c++){let[h,f]=t[c-1],[d,u]=t[c],p=Math.hypot(d-h,u-f),x=Math.max(1,Math.ceil(p/1));for(let m=c===1?0:1;m<=x;m++)s.push([h+(d-h)*m/x,f+(u-f)*m/x])}let i=[],o=[],r=[],a=0;for(let c=0;c<s.length;c++){let h=s[Math.max(0,c-1)],f=s[Math.min(s.length-1,c+1)],d=f[0]-h[0],u=f[1]-h[1],p=Math.hypot(d,u)||1,x=-u/p*e/2,m=d/p*e/2;c>0&&(a+=Math.hypot(s[c][0]-s[c-1][0],s[c][1]-s[c-1][1]));let[g,y]=s[c],w=this.world.groundAt(g+x,y+m)+this.lift,E=this.world.groundAt(g-x,y-m)+this.lift;if(i.push(g+x,w,y+m,g-x,E,y-m),o.push(0,a/e,1,a/e),c>0){let b=(c-1)*2;r.push(b,b+2,b+1,b+1,b+2,b+3)}}let l=new te;l.setAttribute("position",new Ht(i,3)),l.setAttribute("uv",new Ht(o,2)),l.setIndex(r),this.mesh.geometry.dispose(),this.mesh.geometry=l,this.mesh.visible=!0}hide(){this.mesh.visible=!1}tick(t){this.tex.offset.y-=t*1.4}};ce();Ae();var Wp={trunk:0,primary:14,secondary:11,secondary_link:7,tertiary:9,residential:6,service:3.6,footway:2,path:1.6,steps:2,cycleway:2.4,busway:3.4,trunk_link:0};function Hn(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function fo(n,t,e){let s=!1;for(let i=0,o=e.length-1;i<e.length;o=i++){let[r,a]=e[i],[l,c]=e[o];a>t!=c>t&&n<(l-r)*(t-a)/(c-a)+r&&(s=!s)}return s}var p0=class{constructor(t){Object.assign(this,t),this.h=Float32Array.from(t.h),this.cuts=[]}raw(t,e){let{x0:s,z0:i,step:o,nx:r,nz:a,h:l}=this,c=Math.max(0,Math.min(r-1.001,(t-s)/o)),h=Math.max(0,Math.min(a-1.001,(e-i)/o)),f=Math.floor(c),d=Math.floor(h),u=c-f,p=h-d,x=l[d*r+f],m=l[d*r+f+1],g=l[(d+1)*r+f],y=l[(d+1)*r+f+1];return x*(1-u)*(1-p)+m*u*(1-p)+g*(1-u)*p+y*u*p}heightAt(t,e){let s=this.raw(t,e);for(let i of this.cuts){let o=Math.hypot(t-i.x,e-i.z);o<i.r&&(s=i.y+(s-i.y)*Math.min(1,Math.max(0,(o-i.r*.6)/(i.r*.4))))}return s}};function m0(n,t,e,s=.04,i=1.5){let o=[];for(let f=0;f<n.length-1;f++){let[d,u]=n[f],[p,x]=n[f+1],m=Math.hypot(p-d,x-u),g=Math.max(1,Math.ceil(m/i));for(let y=f?1:0;y<=g;y++)o.push([d+(p-d)*y/g,u+(x-u)*y/g])}let r=[],a=[],l=[],c=0;for(let f=0;f<o.length;f++){let d=o[f],u=o[Math.max(0,f-1)],p=o[Math.min(o.length-1,f+1)],x=p[0]-u[0],m=p[1]-u[1],g=Math.hypot(x,m)||1;x/=g,m/=g,f&&(c+=Math.hypot(d[0]-o[f-1][0],d[1]-o[f-1][1]));let y=-m*t/2,w=x*t/2;for(let E of[-1,1]){let b=d[0]+y*E,v=d[1]+w*E;r.push(b,e.heightAt(b,v)+s,v),a.push(E<0?0:1,c/t)}if(f){let E=(f-1)*2;l.push(E,E+1,E+2,E+1,E+3,E+2)}}let h=new te;return h.setAttribute("position",new Ht(r,3)),h.setAttribute("uv",new Ht(a,2)),h.setIndex(l),h.computeVertexNormals(),h}function lE(){let n=document.createElement("canvas");n.width=128,n.height=256;let t=n.getContext("2d"),e=Hn(3);t.fillStyle="#34373c",t.fillRect(0,0,128,256);for(let o=0;o<900;o++)t.fillStyle=`rgba(${e()<.5?"255,255,255":"0,0,0"},${.03+e()*.05})`,t.fillRect(e()*128,e()*256,1+e()*2,1+e()*2);t.fillStyle="rgba(214,222,234,.22)",t.fillRect(0,0,128,256);for(let o of[36,92]){let r=t.createLinearGradient(o-11,0,o+11,0);r.addColorStop(0,"rgba(28,30,34,0)"),r.addColorStop(.3,"rgba(28,30,34,.55)"),r.addColorStop(.7,"rgba(28,30,34,.55)"),r.addColorStop(1,"rgba(28,30,34,0)"),t.fillStyle=r,t.fillRect(o-11,0,22,256)}for(let o=0;o<140;o++)t.fillStyle=`rgba(236,241,248,${.08+e()*.18})`,t.fillRect(8+e()*112,e()*256,1+e()*2,2+e()*5);let s=t.createLinearGradient(0,0,128,0);s.addColorStop(0,"rgba(236,241,248,.98)"),s.addColorStop(.06,"rgba(228,234,244,.6)"),s.addColorStop(.12,"rgba(220,228,240,0)"),s.addColorStop(.88,"rgba(220,228,240,0)"),s.addColorStop(.94,"rgba(228,234,244,.6)"),s.addColorStop(1,"rgba(236,241,248,.98)"),t.fillStyle=s,t.fillRect(0,0,128,256);let i=new ge(n);return i.wrapS=i.wrapT=De,i.colorSpace=re,i.anisotropy=4,i}function cE(){let n=document.createElement("canvas");n.width=128,n.height=128;let t=n.getContext("2d"),e=Hn(5);t.fillStyle="#7c7f84",t.fillRect(0,0,128,128);for(let i=0;i<128;i+=16)for(let o=i/16%2?-12:0;o<128;o+=24){let r=110+e()*30;t.fillStyle=`rgb(${r},${r+2},${r+5})`,t.fillRect(o+1,i+1,22,14)}t.fillStyle="rgba(232,238,246,.35)";for(let i=0;i<50;i++)t.fillRect(e()*128,e()*128,3+e()*9,2+e()*5);let s=new ge(n);return s.wrapS=s.wrapT=De,s.colorSpace=re,s}function Yp(n,t){let e=new Rt;e.name="\uAE38";let s=new Ot({map:lE(),roughness:.55,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),i=new Ot({map:cE(),roughness:.8,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o={a:[],p:[]};for(let l of n.roads){let c=Wp[l.t];if(!c||l.bridge||l.layer&&+l.layer>0)continue;let f=["footway","path","steps","cycleway"].includes(l.t),d=m0(l.pts,c,t,f?.06:.04+(14-c)*.002),u=d.attributes.uv;for(let p=0;p<u.count;p++)u.setY(p,u.getY(p)*.5);(f?o.p:o.a).push(d)}if(o.a.length){let l=new P($t(o.a),s);l.receiveShadow=!0,e.add(l)}if(o.p.length){let l=new P($t(o.p),i);l.receiveShadow=!0,e.add(l)}let r=[],a=[];for(let l of n.roads){let c=Wp[l.t];if(!c||!(l.bridge||l.layer&&+l.layer>0))continue;let h=m0(l.pts,c,{heightAt:(f,d)=>Math.max(t.heightAt(f,d)+7,7)},0);r.push(h);for(let f=0;f<l.pts.length;f+=2){let[d,u]=l.pts[f],p=t.heightAt(d,u);a.push(new lt(1.4,8,1.4).translate(d,p+3,u))}}if(r.length){let l=new P($t(r),new Ot({map:s.map,roughness:.6,side:Te}));e.add(l),a.length&&e.add(new P($t(a),new Ot({color:"#8d9096",roughness:.9})))}return e}var hE=3;function qp(n){let t=0;for(let e=0;e<n.length;e++){let s=n[e],i=n[(e+1)%n.length];t+=s[0]*i[1]-i[0]*s[1]}return t/2}function fE(n,t,e){let s=n.pts.slice();qp(s)>0&&s.reverse();let i=1/0,o=-1/0;for(let[v,M]of s){let T=t.heightAt(v,M);i=Math.min(i,T),o=Math.max(o,T)}let r=n.base??i+Math.min(.6,(o-i)*.35),a=i-1.5,l=n.floors,c=n.fh||hE,h=n.para??.7,f=r+l*c+h,d=Sf,u=e.bay||3.4,p=[[a,r,Ys.para[0]+.01,Ys.para[0]+.05],[r,r+c,0,d]];for(let v=1;v<=l-2;v+=4){let M=Math.min(4,l-1-v);p.push([r+v*c,r+(v+M)*c,Ys.typ[0],Ys.typ[0]+M*d])}l>=2&&p.push([r+(l-1)*c,r+l*c,Ys.top[0],Ys.top[1]]),h>0&&p.push([r+l*c,f,Ys.para[0],Ys.para[1]]);let x=[],m=[],g=[],y=0;for(let v=0;v<s.length;v++){let[M,T]=s[v],[H,A]=s[(v+1)%s.length],I=Math.hypot(H-M,A-T);if(I<.05)continue;let N=y/u/4,O=(y+I)/u/4;y+=I;let z=(A-T)/I,U=-(H-M)/I;for(let[$,V,ht,Y]of p){x.push(M,$,T,H,$,A,H,V,A,M,$,T,H,V,A,M,V,T),m.push(N,ht,O,ht,O,Y,N,ht,O,Y,N,Y);for(let j=0;j<6;j++)g.push(-z,0,-U)}}let w=new te;w.setAttribute("position",new Ht(x,3)),w.setAttribute("normal",new Ht(g,3)),w.setAttribute("uv",new Ht(m,2));let E=new En(s.map(([v,M])=>new xt(v,-M))),b=new vs(E).rotateX(-Math.PI/2).translate(0,f-h*.85,0);return{wall:w,roof:b,top:f,base:r}}var Xp=["villa","villaB","villaC","houseA","houseB"];function $p(n,t,e={}){let s=new Rt;s.name="\uAC74\uBB3C";let i={},o=[],r=[],a=Hn(11);for(let h of n){if(h.skip)continue;let f=Math.abs(qp(h.pts));h.floors||=h.lv||(f>400?4:f>120?3:2);let d=h.spec||Xp[Math.floor(a()*Xp.length)],u={...ba[d],...h.specOver||{}},p=fE(h,t,u);(i[d+(h.specOver?h.id:"")]||={spec:u,list:[]}).list.push(p.wall),o.push(p.roof),r.push({b:h,top:p.top,base:p.base})}let l=21;for(let{spec:h,list:f}of Object.values(i)){let d=Rf(h,l++,1),u=new Ot({map:d.map,emissiveMap:d.em,emissive:new Lt("#ffd9a0"),emissiveIntensity:e.night??1.15,roughness:h.rough??.85,metalness:.02}),p=new P($t(f),u);p.castShadow=p.receiveShadow=!0,s.add(p)}let c=new P($t(o),new Ot({color:"#e8edf4",roughness:.9,side:Te}));return c.receiveShadow=!0,s.add(c),{group:s,info:r}}function jp(n=9e3,t={x:70,y:32,z:70}){let e=new te,s=Hn(99),i=new Float32Array(n*3),o=new Float32Array(n);for(let l=0;l<n;l++)i[l*3]=(s()-.5)*t.x,i[l*3+1]=s()*t.y,i[l*3+2]=(s()-.5)*t.z,o[l]=s();e.setAttribute("position",new be(i,3)),e.setAttribute("seed",new be(o,1));let r=new $n({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uCenter:{value:new R},uBox:{value:new R(t.x,t.y,t.z)},uSize:{value:1}},vertexShader:`attribute float seed; uniform float uT; uniform vec3 uCenter; uniform vec3 uBox; uniform float uSize; varying float vA;
      void main(){ vec3 p = position; float sp = 1.1 + seed * 0.9;
        p.y = mod(p.y - uT * sp, uBox.y);
        p.x += sin(uT * (0.6 + seed) + seed * 40.0) * 0.6 + uT * 0.35; p.z += cos(uT * (0.5 + seed * 0.7) + seed * 17.0) * 0.5;
        // \uCE74\uBA54\uB77C \uB458\uB808 \uC0C1\uC790 \uC548\uC5D0\uC11C \uB418\uD480\uC774
        p.x = uCenter.x + mod(p.x - uCenter.x + uBox.x * 0.5, uBox.x) - uBox.x * 0.5;
        p.z = uCenter.z + mod(p.z - uCenter.z + uBox.z * 0.5, uBox.z) - uBox.z * 0.5;
        p.y += uCenter.y - 8.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float d = -mv.z; float dia = 0.018 + seed * 0.03;
        gl_PointSize = clamp(dia * uSize / d, 1.0, 36.0); vA = (0.45 + seed * 0.5) * smoothstep(0.8, 2.5, d); }`,fragmentShader:"varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(d)) * vA; gl_FragColor = vec4(0.96, 0.97, 1.0, a); }"}),a=new Zi(e,r);return a.frustumCulled=!1,a.name="\uB208",a}var d0=null;function uE(){if(d0)return d0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.45,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),d0=new ge(n),d0}function g0(n,t=1,e=1){let s=new te,i=new Float32Array(n.length*3),o=new Float32Array(n.length*3),r=new Float32Array(n.length);n.forEach((c,h)=>{i.set(c.p,h*3);let f=new Lt(c.c);o.set([f.r,f.g,f.b],h*3),r[h]=c.ph??Math.random()}),s.setAttribute("position",new be(i,3)),s.setAttribute("color",new be(o,3)),s.setAttribute("ph",new be(r,1));let a=new $n({transparent:!0,depthWrite:!1,blending:Gs,uniforms:{map:{value:uE()},uSize:{value:t},uT:{value:0},uOp:{value:e},uTw:{value:.25}},vertexShader:`attribute vec3 color; attribute float ph; uniform float uSize; uniform float uT; uniform float uTw; varying vec3 vC;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = 1.0 - uTw + uTw * (0.5 + 0.5 * sin(uT * 3.0 + ph * 37.0));
        vC = color * tw; gl_PointSize = min(uSize * 420.0 / -mv.z, 26.0); }`,fragmentShader:"uniform sampler2D map; uniform float uOp; varying vec3 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC * t.a * uOp, 1.0); }"}),l=new Zi(s,a);return l.frustumCulled=!1,l.renderOrder=5,l}ce();Ae();ce();Ae();var Ye=(n,t={})=>new Ot({color:n,roughness:.8,...t}),Aa=Ye("#eef2f8",{roughness:.95}),_e={warm:"#ffc46b",red:"#ff3b3b",green:"#3dff7a",gold:"#ffd84a",blue:"#4aa8ff",white:"#fff4dc"},Kp=[_e.red,_e.gold,_e.green,_e.blue,_e.warm];function ui(n,t,{n:e=24,sag:s=.6,colors:i=[_e.warm],wire:o="#1b1d20",bulb:r=.045}={}){let a=[];for(let d=0;d<=40;d++){let u=d/40;a.push(new R().lerpVectors(n,t,u).add(new R(0,-s*4*u*(1-u),0)))}let l=new Rt;l.add(new P(new os(new Fn(a),40,.012,4),Ye(o)));let c=[],h=new xe(r,6,4),f={};for(let d=0;d<e;d++){let u=(d+.5)/e,p=new R().lerpVectors(n,t,u).add(new R(0,-s*4*u*(1-u)-.05,0)),x=i[d%i.length];(f[x]||=[]).push(h.clone().translate(p.x,p.y,p.z)),c.push({p:[p.x,p.y,p.z],c:x,ph:d*.37%1})}for(let[d,u]of Object.entries(f))l.add(new P($t(u),new Re({color:new Lt(d).multiplyScalar(1.6)})));return{group:l,glows:c}}function Ni(n=2.2,{lights:t=!0,snow:e=!0,seed:s=1}={}){let i=new Rt,o=Hn(s),r=[],a=Ye("#1f5a35",{roughness:.9}),l=Ye("#5a3b26");i.add(new P(new Xt(n*.05,n*.06,n*.18,8).translate(0,n*.09,0),l));let c=4;for(let p=0;p<c;p++){let x=n*(.14+p*.19),m=n*(.36-p*.04),g=n*(.38-p*.075);i.add(new P(new cn(g,m,14).translate(0,x+m/2,0),a)),e&&i.add(new P(new cn(g*.72,m*.32,14).translate(0,x+m*.84,0),Aa))}let h={"#c62828":[],"#e0b13a":[],"#d8dde6":[]},f=Object.keys(h);for(let p=0;p<26;p++){let x=n*(.2+o()*.68),m=n*.38*(1-(x/n-.14)/.95)*.92,g=o()*Math.PI*2;h[f[p%3]].push(new xe(n*.025,8,6).translate(Math.cos(g)*m,x,Math.sin(g)*m))}for(let[p,x]of Object.entries(h))i.add(new P($t(x),Ye(p,{roughness:.3,metalness:.5})));let d=new En;for(let p=0;p<10;p++){let x=Math.PI/2+p*Math.PI/5,m=p%2?n*.035:n*.085;d[p?"lineTo":"moveTo"](Math.cos(x)*m,Math.sin(x)*m)}let u=new bs(d,{depth:n*.02,bevelEnabled:!1}).translate(0,0,-n*.01).translate(0,n*.98,0);if(i.add(new P(u,new Re({color:"#ffe27a"}))),r.push({p:[0,n*.98,0],c:"#ffe27a",ph:.1,big:!0}),t){let p=Math.round(36*n/2.2);for(let m=0;m<p;m++){let g=m/p,y=n*(.17+g*.76),w=n*.38*(1-g*.92)*.98+.02,E=g*Math.PI*2*5.5,b=Kp[m%Kp.length];r.push({p:[Math.cos(E)*w,y,Math.sin(E)*w],c:b,ph:o()})}let x={};for(let m of r.slice(1))(x[m.c]||=[]).push(new xe(n*.012,5,4).translate(...m.p));for(let[m,g]of Object.entries(x))i.add(new P($t(g),new Re({color:new Lt(m).multiplyScalar(1.5)})))}return{group:i,glows:r}}function x0(n=1){let t=new Rt,e=Ye("#f4f6fa",{roughness:.95});t.add(new P(new xe(.42*n,16,12).translate(0,.36*n,0),e)),t.add(new P(new xe(.3*n,16,12).translate(0,.9*n,0),e)),t.add(new P(new xe(.21*n,16,12).translate(0,1.3*n,0),e));let s=Ye("#151515");for(let o of[-.07,.07])t.add(new P(new xe(.025*n,6,4).translate(o*n,1.36*n,.19*n),s));for(let o of[.82,.95,1.06])t.add(new P(new xe(.03*n,6,4).translate(0,o*n,.29*n*Math.cos((o-.9)*2)),s));t.add(new P(new cn(.035*n,.2*n,8).rotateX(Math.PI/2).translate(0,1.29*n,.29*n),Ye("#ee7a22"))),t.add(new P(new Xe(.2*n,.05*n,6,16).rotateX(Math.PI/2).translate(0,1.13*n,0),Ye("#c62828"))),t.add(new P(new lt(.08*n,.32*n,.03*n).translate(.12*n,.98*n,.2*n),Ye("#c62828"))),t.add(new P(new cn(.17*n,.34*n,14).rotateZ(-.25).translate(.03*n,1.6*n,0),Ye("#c62828"))),t.add(new P(new Xe(.17*n,.04*n,6,16).rotateX(Math.PI/2).translate(0,1.46*n,0),e)),t.add(new P(new xe(.05*n,8,6).translate(.12*n,1.76*n,0),e));let i=Ye("#4a3220");return t.add(new P(new Xt(.015*n,.015*n,.5*n).rotateZ(1).translate(-.42*n,1*n,0),i)),t.add(new P(new Xt(.015*n,.015*n,.5*n).rotateZ(-.6).translate(.4*n,1.08*n,0),i)),t}function Ca(n=.32){let t=new Rt,e=[];t.add(new P(new Xe(n,n*.28,8,24),Ye("#1d5230",{roughness:.95})));let s=Hn(4),i=[];for(let r=0;r<14;r++){let a=s()*Math.PI*2;i.push(new xe(n*.07,6,4).translate(Math.cos(a)*n,Math.sin(a)*n,n*.22))}t.add(new P($t(i),Ye("#c62828",{roughness:.4})));let o=Ye("#c4202a",{roughness:.5});t.add(new P(new xe(n*.22,8,6).scale(1.3,.8,.5).translate(-n*.24,-n*.95,n*.2),o)),t.add(new P(new xe(n*.22,8,6).scale(1.3,.8,.5).translate(n*.24,-n*.95,n*.2),o)),t.add(new P(new lt(n*.12,n*.5,n*.06).translate(-n*.1,-n*1.25,n*.2).rotateZ(.1),o)),t.add(new P(new lt(n*.12,n*.5,n*.06).translate(n*.1,-n*1.25,n*.2).rotateZ(-.1),o));for(let r=0;r<12;r++){let a=r/12*Math.PI*2;e.push({p:[Math.cos(a)*n,Math.sin(a)*n,n*.3],c:_e.warm,ph:r/12})}return{group:t,glows:e}}function M0(n=.4,t=.3,e=.4,s="#b71c1c",i="#f2c75c"){let o=new Rt;o.add(new P(new lt(n,t,e).translate(0,t/2,0),Ye(s,{roughness:.6})));let r=Ye(i,{roughness:.4,metalness:.3});return o.add(new P(new lt(n+.01,t+.01,e*.14).translate(0,t/2,0),r)),o.add(new P(new lt(n*.14,t+.01,e+.01).translate(0,t/2,0),r)),o.add(new P(new Xe(n*.12,n*.035,6,12).translate(-n*.1,t+n*.08,0).rotateY(.3),r)),o.add(new P(new Xe(n*.12,n*.035,6,12).translate(n*.1,t+n*.08,0).rotateY(-.3),r)),o}function Zp(n,t,e,s=0,{lamp:i=!0}={}){let o=new Rt,r=9.5;o.add(new P(new Xt(.14,.2,r,10).translate(0,r/2,0),Ye("#9a9ea4",{roughness:.9}))),o.add(new P(new lt(1.6,.1,.1).translate(0,r-.6,0),Ye("#5c6066"))),o.add(new P(new lt(1.2,.1,.1).translate(0,r-1.4,0),Ye("#5c6066"))),o.add(new P(new Xt(.28,.28,.8,10).translate(.42,r-2.6,0),Ye("#7f868c",{metalness:.3}))),o.add(new P(new Xt(.2,.2,.06,10).translate(0,r+.02,0),Aa));let a=null;return i&&(o.add(new P(new Xt(.035,.035,1.4,6).rotateZ(Math.PI/2).translate(0,6.2,0).translate(.7,0,0),Ye("#55595e"))),o.add(new P(new lt(.5,.12,.22).translate(1.4,6.12,0),Ye("#3d4146"))),o.add(new P(new lt(.44,.03,.18).translate(1.4,6.05,0),new Re({color:"#fff1d0"}))),a=new R(1.4,6,0)),o.position.set(n,t,e),o.rotation.y=s,o.updateMatrixWorld(!0),{group:o,lamp:a&&a.applyMatrix4(o.matrixWorld),top:new R(0,r-.6,0).applyMatrix4(o.matrixWorld),mid:new R(0,r-1.4,0).applyMatrix4(o.matrixWorld)}}function Bf(n,t,e=.5){let s=[];for(let i=0;i<=24;i++){let o=i/24;s.push(new R().lerpVectors(n,t,o).add(new R(0,-e*4*o*(1-o),0)))}return new P(new os(new Fn(s),24,.018,4),Ye("#111215"))}function Jp(n,t,e=3){let s=document.createElement("canvas");s.width=256,s.height=128;let i=s.getContext("2d");i.fillStyle="#e9ecef",i.fillRect(0,0,256,128),i.fillStyle="#2e7d4f",i.fillRect(0,96,256,14),i.fillStyle="#c8cdd2";for(let f=0;f<256;f+=64)i.fillRect(f,0,3,128);i.fillStyle="#2e7d4f",i.font="bold 26px sans-serif",i.fillText("\uC548\uC804\uC81C\uC77C",70,60);let o=new ge(s);o.wrapS=De,o.colorSpace=re;let r=[],a=[],l=[],c=0;for(let f=0;f<n.length;f++){let[d,u]=n[f];f&&(c+=Math.hypot(d-n[f-1][0],u-n[f-1][1]));let p=t.heightAt(d,u)-.2;if(r.push(d,p,u,d,p+e,u),a.push(c/6,0,c/6,1),f){let x=(f-1)*2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let h=new te;return h.setAttribute("position",new Ht(r,3)),h.setAttribute("uv",new Ht(a,2)),h.setIndex(l),h.computeVertexNormals(),new P(h,new Ot({map:o,roughness:.8,side:Te}))}function Qp(n="#2b3340"){let t=new Rt,e=Ye(n,{roughness:.45,metalness:.3});t.add(new P(new lt(1.8,.62,4.3).translate(0,.58,0),e)),t.add(new P(new lt(1.6,.55,2.3).translate(0,1.15,-.15),Ye("#1a2028",{roughness:.2,metalness:.4}))),t.add(new P(new lt(1.62,.16,2.2).translate(0,1.5,-.15),Aa)),t.add(new P(new lt(1.7,.08,1).translate(0,.93,1.55),Aa)),t.add(new P(new lt(1.7,.08,.7).translate(0,.93,-1.75),Aa));let s=Ye("#141414");for(let[i,o]of[[-.82,1.35],[.82,1.35],[-.82,-1.35],[.82,-1.35]])t.add(new P(new Xt(.33,.33,.24,12).rotateZ(Math.PI/2).translate(i,.33,o),s));return t}function t1(n=3.2){let t=new Rt,e=new Re({color:new Lt("#ff2a2a").multiplyScalar(1.6)});t.add(new P(new lt(.22,n,.22).translate(0,n/2,0),e)),t.add(new P(new lt(n*.55,.22,.22).translate(0,n*.7,0),e)),t.add(new P(new Xt(.06,.06,1.2,6).translate(0,-.6,0),Ye("#555")));let s=[];for(let i=0;i<=8;i++)s.push({p:[0,n*i/8,0],c:"#ff3030",ph:0});for(let i=-3;i<=3;i++)s.push({p:[i*n*.55/6,n*.7,0],c:"#ff3030",ph:0});return{group:t,glows:s}}function E0(n,t,e={}){let s=[];for(let{obj:o,glows:r}of n){o.updateMatrixWorld(!0);for(let a of r){let l=new R(...a.p).applyMatrix4(o.matrixWorld);s.push({...a,p:[l.x,l.y,l.z]})}}let i=g0(s,t,e.opacity??1);return e.twinkle!==void 0&&(i.material.uniforms.uTw.value=e.twinkle),i}var n1=(n,t={})=>new Ot({color:n,roughness:.8,...t}),dE=[_e.red,_e.gold,_e.green,_e.blue,_e.warm];function e1(n){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+Math.hypot(n[s][0]-n[s-1][0],n[s][1]-n[s-1][1]));let e=t[t.length-1];return{L:e,at(s,i=0){s=Math.min(e,Math.max(0,s));let o=1;for(;o<t.length-1&&t[o]<s;)o++;let r=n[o-1],a=n[o],l=t[o]-t[o-1]||1,c=(s-t[o-1])/l,h=[(a[0]-r[0])/l,(a[1]-r[1])/l];return{x:r[0]+(a[0]-r[0])*c+h[1]*i,z:r[1]+(a[1]-r[1])*c-h[0]*i,yaw:Math.atan2(h[0],h[1])}}}}var uo=null;function pE(n=1){if(!uo){let s=document.createElement("canvas");s.width=64,s.height=64;let i=s.getContext("2d");i.fillStyle="#f7f3ee",i.fillRect(0,0,64,64),i.fillStyle="#d0202a";for(let o=-2;o<4;o++)i.beginPath(),i.moveTo(o*32,0),i.lineTo(o*32+16,0),i.lineTo(o*32+48,64),i.lineTo(o*32+32,64),i.fill();uo=new ge(s),uo.colorSpace=re,uo.wrapS=uo.wrapT=De,uo.repeat.set(14,1)}let t=[new R(0,0,0),new R(0,n*.75,0)];for(let s=1;s<=8;s++){let i=Math.PI*s/8;t.push(new R(-n*.14+Math.cos(i)*n*.14,n*.75+Math.sin(i)*n*.14,0))}t.push(new R(-n*.28,n*.66,0));let e=new os(new Fn(t,!1,"catmullrom",.2),48,n*.035,8);return new P(e,new Ot({map:uo,roughness:.35,emissive:"#3a0a0a",emissiveIntensity:.4}))}var mE=[[[-.55,1],[-.4,1.2],[0,1.25],[.4,1.2],[.55,1.05],[.45,.85],[0,.8],[-.45,.85],[-.55,1]],[[.45,1.15],[.62,1.5],[.9,1.48],[.95,1.4],[.7,1.38]],[[.66,1.55],[.58,1.9]],[[.61,1.75],[.45,1.84]],[[.74,1.55],[.8,1.92]],[[.78,1.76],[.94,1.86]],[[.38,.85],[.42,0]],[[.24,.82],[.2,0]],[[-.36,.85],[-.33,0]],[[-.22,.82],[-.28,0]],[[-.55,1.05],[-.68,1.16]]];function gE(n=1,t="#fff1cf"){let e=new Rt,s=[],i=[];for(let r of mE){let a=r.length===2&&r[1][1]===0;for(let l of a?[0]:[-.1,.1])for(let c=1;c<r.length;c++){let[h,f]=r[c-1],[d,u]=r[c],p=Math.max(2,Math.ceil(Math.hypot(d-h,u-f)/.07));i.push(h*n,f*n,l*n,d*n,u*n,l*n);for(let x=0;x<p;x++)s.push({p:[(h+(d-h)*x/p)*n,(f+(u-f)*x/p)*n,l*n],c:t,ph:x*.13%1})}}let o=new te;return o.setAttribute("position",new Ht(i,3)),e.add(new Xo(o,new Ki({color:new Lt(t).multiplyScalar(1.3)}))),{group:e,glows:s}}function xE(n,t){let e=[],s=[],i=[];for(let{x:r,z:a,yaw:l}of n){let c=t.heightAt(r,a),h=(f,d,u,p)=>new lt(f,d,u).rotateY(l).translate(r,c+p,a);e.push(h(.24,.04,.24,.02),h(.26,.05,.26,.36),new cn(.17,.12,4).rotateY(l+Math.PI/4).translate(r,c+.44,a)),s.push(h(.18,.3,.18,.19)),i.push({p:[r,c+.2,a],c:"#ffc46b",ph:0})}let o=new Rt;return o.add(new P($t(e),n1("#1f2226",{metalness:.5,roughness:.5}))),o.add(new P($t(s),new Re({color:new Lt("#ffcf85").multiplyScalar(1.5)}))),{group:o,glows:i}}function ME(n=6,t=1.1){let e=document.createElement("canvas");e.width=1024,e.height=Math.round(1024*t/n);let s=e.getContext("2d");s.fillStyle="#0f3d26",s.fillRect(0,0,e.width,e.height),s.strokeStyle="#f2c75c",s.lineWidth=8,s.strokeRect(14,14,e.width-28,e.height-28),s.fillStyle="#ffe08a",s.font="700 104px Cinzel, serif",s.letterSpacing="6px",s.textAlign="center",s.textBaseline="middle",s.fillText("MERRY CHRISTMAS",e.width/2,e.height/2+6);let i=new ge(e);return i.colorSpace=re,new P(new Pe(n,t),new Re({map:i}))}function s1(n,t,{road:e,alley:s,solids:i,hoard:o,skip:r=[]}){let a=[],l=[],c=Hn(77),h=(w,E,b,v,M,T=0)=>{if(w.position.set(b,v,M),w.rotation.y=T,n.add(w),E){w.updateMatrixWorld(!0);for(let H of E){let A=new R(...H.p).applyMatrix4(w.matrixWorld);a.push({...H,p:[A.x,A.y,A.z]})}}},f=(w,E,b=.4)=>i.some(v=>fo(w,E,v.pts))||r.some(([v,M,T])=>Math.hypot(w-v,E-M)<T+b),d=e1(e),u=e1(s),p=[];for(let w=3;w<d.L-2;w+=8)for(let E of[1,-1]){let b=d.at(w+(E<0?4:0),E*3.9);if(f(b.x,b.z))continue;let v=t.heightAt(b.x,b.z);n.add(new P(new Xt(.05,.06,5.8,8).translate(b.x,v+2.9,b.z),n1("#2a2d31",{metalness:.5}))),p.push(new R(b.x,v+5.7,b.z))}for(let w=0;w<p.length-1;w++){let E=ui(p[w],p[w+1],{n:26,sag:.55,colors:dE});n.add(E.group),a.push(...E.glows)}let x=[];for(let w=1.5;w<d.L-1;w+=2.4)for(let E of[1,-1]){let b=d.at(w,E*3.4);f(b.x,b.z)||x.push(b)}for(let w=1;w<u.L-1.5;w+=2)for(let E of[1,-1]){let b=u.at(w,E*1.55);f(b.x,b.z,.25)||x.push(b)}let m=xE(x,t);n.add(m.group),a.push(...m.glows);let g=0;for(let w=6;w<d.L-3;w+=5,g++){let E=g%2?-1:1,b=d.at(w,E*(5.2+c()*.8));if(f(b.x,b.z,1.2))continue;let v=2+c()*.9,M=Ni(v,{seed:40+g});h(M.group,M.glows,b.x,t.heightAt(b.x,b.z),b.z,c()*6);let T=new hn("#ffb070",6,7,2);T.position.set(b.x,t.heightAt(b.x,b.z)+v*.6,b.z),n.add(T);for(let H=0;H<3;H++){let A=[["#b71c1c","#f2c75c"],["#1b5e20","#e8e2d0"],["#1a3d7a","#e0b13a"],["#f2efe8","#c62828"]][(g+H)%4],I=.3+c()*.25,N=M0(I,I*(.6+c()*.5),I,A[0],A[1]),O=d.at(w+(H-1)*.55,E*(4.3+c()*.3));h(N,null,O.x,t.heightAt(O.x,O.z),O.z,c()*3)}}for(let w=2.7;w<d.L-1;w+=4.8)for(let E of[1,-1]){let b=d.at(w,E*3.55);f(b.x,b.z)||h(pE(.95),null,b.x,t.heightAt(b.x,b.z),b.z,b.yaw+(E>0?0:Math.PI))}for(let[w,E,b,v]of[[11,8.5,1.15,.5],[13.5,9.6,.95,-.4],[22,-7.2,1.1,2.6]]){let M=d.at(w,E);if(f(M.x,M.z,1))continue;let T=gE(b);h(T.group,null,M.x,t.heightAt(M.x,M.z),M.z,M.yaw+v),T.group.updateMatrixWorld(!0);for(let H of T.glows){let A=new R(...H.p).applyMatrix4(T.group.matrixWorld);l.push({...H,p:[A.x,A.y,A.z]})}}for(let[w,E]of[[17,6.6],[27,-5.8]]){let b=d.at(w,E);f(b.x,b.z,1)||h(x0(.9+c()*.2),null,b.x,t.heightAt(b.x,b.z),b.z,b.yaw+Math.PI*.8)}{let[w,E]=o,b=Math.hypot(E[0]-w[0],E[1]-w[1]),v=[(E[0]-w[0])/b,(E[1]-w[1])/b],M=[-v[1],v[0]],T=(O,z,U=.12)=>new R(w[0]+v[0]*O+M[0]*U,t.heightAt(w[0]+v[0]*O,w[1]+v[1]*O)+z,w[1]+v[1]*O+M[1]*U),H=Math.atan2(M[0],M[1]);for(let O=0;O<b-3;O+=3){let z=ui(T(O,3),T(O+3,3),{n:12,sag:.35,colors:[_e.red,_e.green,_e.gold]});n.add(z.group),a.push(...z.glows)}for(let O=2;O<b;O+=4){let z=Ca(.42),U=T(O,1.9,.14);h(z.group,z.glows,U.x,U.y,U.z,H)}let A=ME(6.4,1.15),I=T(b*.55,2.2,.16);h(A,null,I.x,I.y,I.z,H);let N=new hn("#ffe1a0",10,9,2);N.position.copy(I).add(new R(M[0]*1.5,.8,M[1]*1.5)),n.add(N)}let y=(w,E,b)=>{for(let v=0;v<=d.L;v+=2){let M=d.at(v);if(Math.hypot(M.x-w,M.z-E)<b)return M}for(let v=0;v<=u.L;v+=1){let M=u.at(v);if(Math.hypot(M.x-w,M.z-E)<b)return M}return null};for(let w of i){let E=w.pts.reduce((b,v)=>[b[0]+v[0]/w.pts.length,b[1]+v[1]/w.pts.length],[0,0]);for(let b=0;b<w.pts.length;b++){let v=w.pts[b],M=w.pts[(b+1)%w.pts.length],T=Math.hypot(M[0]-v[0],M[1]-v[1]);if(T<2)continue;let H=[(v[0]+M[0])/2,(v[1]+M[1])/2],A=[(M[1]-v[1])/T,-(M[0]-v[0])/T];A[0]*(H[0]-E[0])+A[1]*(H[1]-E[1])<0&&(A=[-A[0],-A[1]]);let I=y(H[0],H[1],16);if(!I||A[0]*(I.x-H[0])+A[1]*(I.z-H[1])<=0)continue;let N=w.top-.02,O=c()<.5?"#eaf4ff":"#fff1d6";for(let z=.15;z<T-.1;z+=.22){let U=v[0]+(M[0]-v[0])*z/T+A[0]*.08,$=v[1]+(M[1]-v[1])*z/T+A[1]*.08;l.push({p:[U,N,$],c:O,ph:c()});let V=1+Math.floor(c()*3);for(let ht=1;ht<=V;ht++)l.push({p:[U,N-ht*.14,$],c:O,ph:c()})}}}for(let w of[3,9,15])for(let E of[1,-1]){let b=u.at(w,E*1.5);for(let v=1.5;v<4;v+=.1){let M=u.at(w,E*v);if(f(M.x,M.z,0)){let T=u.at(w,E*(v-.06)),H=Ca(.3);h(H.group,H.glows,T.x,t.heightAt(T.x,T.z)+2,T.z,b.yaw+(E>0?Math.PI/2:-Math.PI/2));break}}}for(let[w,E]of[[1.2,1],[1.2,-1]]){let b=u.at(w,E*2.2);if(f(b.x,b.z,.8))continue;let v=Ni(1.6,{seed:90+E});h(v.group,v.glows,b.x,t.heightAt(b.x,b.z),b.z,.4)}return{glows:a,small:l}}ce();var We=[.94,.341],tn=[.341,-.94],i1=[-12.7+tn[0]*4.2,2+tn[1]*4.2],Ce=(n,t)=>[i1[0]+We[0]*n+tn[0]*t,i1[1]+We[1]*n+tn[1]*t],Is=(n,t,e,s)=>[Ce(n,e),Ce(t,e),Ce(t,s),Ce(n,s)],y0=Math.atan2(We[0],We[1]),Df=[{id:"h19-6",name:"19-6",pts:Is(10.6,17.4,.4,9),floors:2,spec:"villaCShop",home:!0},{id:"h19-4",name:"19-4",pts:Is(18.2,26,.8,8.6),floors:3,spec:"villaB"},{id:"h19-46",name:"19-46",pts:Is(2,9.5,12.5,19.5),floors:2,spec:"houseA"},{id:"h19-44",name:"19-44",pts:Is(10.5,18,13,20.5),floors:2,spec:"villa"},{id:"h19-16",name:"19-16",pts:Is(25,32,12,19),floors:2,spec:"houseB"},{id:"h19-40",name:"19-40",pts:Is(12,20,23.5,30.5),floors:2,spec:"villaB"},{id:"h19-52",name:"19-52",pts:Is(3,10.5,24,31),floors:2,spec:"houseA"},{id:"h16-8",name:"16-8",pts:Is(7,14,34,41),floors:2,spec:"villa"},{id:"h16-10",name:"16-10",pts:Is(15,21.5,34.5,41),floors:2,spec:"houseB"},{id:"h16-12",name:"16-12",pts:Is(22.5,29,33,40),floors:2,spec:"villaC"}],za=[Ce(-.8,-1.9),Ce(3.6,-1.8),Ce(8,-1.8)],Ff=[Ce(9.2,10.2),Ce(14,11.2),Ce(20,11.5),Ce(26,12),Ce(33,22)],Vt={s0:9,s1:10.55,n0:.45,n1:4,rise:2.2,end:9.6,x:9.75},Tn={s:10.6,n:7.6},Le={s0:3.6,s1:9,n0:.45,n1:6.5};function o1(n,t,e){return n<Vt.s0-.05||n>Vt.s1+.1||t<Vt.n0||t>Vt.end?null:e+Vt.rise*Math.min(1,(t-Vt.n0)/(Vt.n1-Vt.n0))}var Qe=(n,t={})=>new Ot({color:n,roughness:.75,...t});function Ha(n,t,e,s=[1,1]){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let o=new ge(i);return o.colorSpace=re,o.wrapS=o.wrapT=De,o.repeat.set(...s),o.anisotropy=4,o}var w0=n=>()=>(n=n*16807%2147483647)/2147483647,EE=(n,t,e)=>{let s=w0(7);n.fillStyle="#4d4842",n.fillRect(0,0,t,e);let i=["#a89d8a","#968b78","#b5aa95","#8c8272","#9f927c","#bfb39c","#857c6c"];for(let o=0;o<e;){let r=26+s()*18;for(let a=-s()*40;a<t;){let l=34+s()*46,c=()=>(s()-.5)*7;for(let h of[0,-t,t])n.fillStyle=i[Math.floor(s()*i.length)],n.beginPath(),n.moveTo(a+h+3+c(),o+3+c()),n.lineTo(a+h+l*.5+c(),o+2+c()),n.lineTo(a+h+l-3+c(),o+4+c()),n.lineTo(a+h+l-2+c(),o+r-3+c()),n.lineTo(a+h+l*.4+c(),o+r-2+c()),n.lineTo(a+h+3+c(),o+r-4+c()),n.closePath(),n.fill();a+=l}o+=r}},yE=(n,t,e)=>{let s=w0(11);n.fillStyle="#b9a996",n.fillRect(0,0,t,e);for(let i=0,o=0;o<e;i++,o+=16)for(let r=i%2?-24:0;r<t;r+=48)n.fillStyle=["#8e3b2b","#7d3324","#9a4a35","#843a2a"][Math.floor(s()*4)],n.fillRect(r+1.5,o+1.5,45,13)},wE=(n,t,e)=>{let s=w0(5);n.fillStyle="#e6d6cf",n.fillRect(0,0,t,e);for(let i=0;i<e;i+=32)for(let o=0;o<t;o+=64){let r=.94+s()*.1;n.fillStyle=`rgb(${201*r|0},${154*r|0},${140*r|0})`,n.fillRect(o+2,i+2,60,28)}},bE=(n,t,e)=>{n.clearRect(0,0,t,e),n.strokeStyle="#3f8f6a",n.lineWidth=3;for(let s=-e;s<t+e;s+=21)n.beginPath(),n.moveTo(s,0),n.lineTo(s+e,e),n.stroke(),n.beginPath(),n.moveTo(s+e,0),n.lineTo(s,e),n.stroke()},vE=(n,t,e)=>{n.fillStyle="#4a3c36",n.beginPath(),n.roundRect(0,0,t,e,18),n.fill(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=3,n.beginPath(),n.roundRect(8,8,t-16,e-16,12),n.stroke(),n.fillStyle="#ffffff",n.textBaseline="middle",n.font='700 62px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38",34,66);let s=n.measureText("\uC11C\uB300\uBB38 \uC774\uC74C\uAE38").width;n.font='600 40px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',n.fillText("(\uAD81\uB3D9\uC0B0)",34+s+10,70),n.font='500 24px "Pretendard Variable", "Noto Sans", sans-serif',n.globalAlpha=.85,n.fillText("Seodaemun Ieumgil Trail",36,124),n.globalAlpha=1,n.strokeStyle="#ffffff",n.lineWidth=9,n.lineJoin="round",n.lineCap="round",n.beginPath(),n.moveTo(t-118,104),n.lineTo(t-78,58),n.lineTo(t-38,104),n.stroke()};function r1(n,t){let e=new Rt,s=(Tt,D,Zt)=>{let[mt,me]=Ce(Tt,D);return new R(mt,Zt,me)},i=Math.atan2(tn[0],tn[1]),o=n.heightAt(...Ce(Vt.x,Vt.n0)),r=o+Vt.rise,a=r-.15,l=(Tt,D,Zt,mt,me,qt,Jt)=>{let C=new P(new lt(D-Tt,qt-me,mt-Zt).rotateY(i),Jt);return C.position.copy(s((Tt+D)/2,(Zt+mt)/2,(me+qt)/2)),e.add(C),C},c=Qe("#eef2f8",{roughness:.95}),h=Qe("#857d70",{roughness:.95}),f=Qe("#8f8b84",{roughness:.9}),d=Qe("#c9ccd0",{roughness:.35,metalness:.8}),u=Qe("#2b2e32",{roughness:.6,metalness:.4}),p=[],x=(Tt,D,Zt,mt,me)=>p.push({pts:Is(Tt,D,Zt,mt),top:me}),m=o-.6,g=11,y=(Vt.n1-Vt.n0)/g,w=w0(3);for(let Tt=0;Tt<g;Tt++){let D=Vt.n0+Tt*y,Zt=o+Vt.rise*(Tt+1)/g+(w()-.5)*.03;l(Vt.s0,Vt.s1,D,Vt.n1+.01,m,Zt,h),l(Vt.s0+.1,Vt.s1-.25-w()*.2,D+.06,D+y-.04,Zt,Zt+.025,c)}l(Vt.s0-.3,Vt.s1+.05,Vt.n1,Vt.end,m,r,f),l(Vt.s0+.05,Vt.s1-.5,Vt.n1+.1,Vt.end-.1,r,r+.02,c);let E=(Tt,D)=>Ha(256,256,EE,[Tt/1.6,D/1.6]),b=a-m,v=l(Le.s0,Le.s1,Le.n0,Le.n0+.35,m,a,Qe("#ffffff",{roughness:.95,map:E(Le.s1-Le.s0,b)})),M=l(Le.s1-.35,Le.s1,Le.n0+.35,Vt.n1+.2,m,a,Qe("#ffffff",{roughness:.95,map:E(Vt.n1-Le.n0,b)}));l(Le.s0,Le.s1-.35,Le.n0+.35,Le.n1,m,a-.05,Qe("#cfd6dc",{roughness:.95})),l(Le.s1-.35,Le.s1,Vt.n1+.2,Le.n1,m,a-.05,Qe("#cfd6dc",{roughness:.95})),x(Le.s0,Le.s1,Le.n0,Le.n1,a+1.6);let T=Qe("#2f4a30",{roughness:.9}),H=Qe("#e8edf2",{roughness:.95}),A=(Tt,D,Zt,mt)=>{let me=s(Tt,D,Zt),qt=new P(new xe(mt,10,8).scale(1,.75,1),T);qt.position.copy(me).add(new R(0,mt*.55,0)),e.add(qt);let Jt=new P(new xe(mt*.82,10,6,0,Math.PI*2,0,Math.PI*.42),H);Jt.position.copy(me).add(new R(0,mt*.62,0)),e.add(Jt)};for(let Tt=0;Tt<9;Tt++)A(Le.s0+.5+Tt*.58+w()*.2,Le.n0+.8+w()*.5,a-.05,.3+w()*.22);for(let Tt=0;Tt<5;Tt++)A(Le.s1-.7-w()*.3,Le.n0+1.6+Tt*.95,a-.05,.28+w()*.2);let I=new Ot({map:Ha(128,128,bE),alphaTest:.4,side:Te,roughness:.6}),N=Qe("#2f6e52",{roughness:.6,metalness:.3}),O=(Tt,D,Zt,mt)=>{let me=s(Tt,D,a),qt=s(Zt,mt,a),Jt=me.distanceTo(qt),C=me.clone().add(qt).multiplyScalar(.5),S=I.map.clone();S.repeat.set(Jt/.6,1.6/.6),S.needsUpdate=!0;let W=new P(new Pe(Jt,1.6),I.clone());W.material.map=S,W.position.copy(C).add(new R(0,.8,0)),W.rotation.y=Math.atan2(qt.x-me.x,qt.z-me.z)-Math.PI/2,e.add(W);for(let dt=0;dt<=Math.ceil(Jt/2.2);dt++){let It=me.clone().lerp(qt,dt/Math.ceil(Jt/2.2)),Nt=new P(new Xt(.03,.03,1.65,6),N);Nt.position.copy(It).add(new R(0,.82,0)),e.add(Nt)}let yt=new P(new Xt(.025,.025,Jt,6).rotateZ(Math.PI/2),N);yt.position.copy(C).add(new R(0,1.62,0)),yt.rotation.y=W.rotation.y,e.add(yt)};O(Le.s0+.1,Le.n0+1.5,Le.s1-.25,Le.n0+1.5),O(Le.s1-.2,Le.n0+1.5,Le.s1-.2,Le.n1-.05);let z=Vt.s0+.45,U=s(z,Vt.n0-.05,o),$=s(z,Vt.n1+.25,r),V=[];for(let Tt of[.95,.62]){let D=U.clone().add(new R(0,Tt,0)),Zt=$.clone().add(new R(0,Tt,0)),mt=new P(new Xt(.024,.024,D.distanceTo(Zt),10).rotateX(Math.PI/2),d);mt.position.copy(D.clone().add(Zt).multiplyScalar(.5)),mt.lookAt(Zt),e.add(mt),Tt>.9&&V.push(D,Zt)}for(let Tt of[0,.5,1]){let D=U.clone().lerp($,Tt),Zt=new P(new Xt(.028,.028,.95,8),d);Zt.position.copy(D).add(new R(0,.475,0)),e.add(Zt)}x(z-.05,z+.05,Vt.n0-.1,Vt.n1+.3,r+1);let ht=Qe("#e9e7e2",{roughness:.5}),Y=new Ot({color:"#3a3d40",roughness:.7});for(let[Tt,D]of[[3.35,r-.32],[3.35,r+.34]]){let Zt=l(Vt.s1-.32,Vt.s1+.03,Tt,Tt+.82,D,D+.6,ht),mt=new P(new Pn(.2,20),Y);mt.position.copy(s(Vt.s1-.33,Tt+.5,D+.3)),mt.rotation.y=Math.atan2(-We[0],-We[1]),e.add(mt)}l(Vt.s1-.3,Vt.s1,3.4,4.12,r+.94,r+.97,c),x(Vt.s1-.33,Vt.s1+.1,3.35,4.17,r+1);let j=l(Vt.s0-.3,Vt.s0,Le.n1,Vt.end,m,r+2,Qe("#ffffff",{roughness:.9,map:Ha(256,128,yE,[(Vt.end-Le.n1)/1.6,(r+2-m)/.8])}));x(Vt.s0-.3,Vt.s0,Le.n1,Vt.end,r+2),l(Vt.s0-.35,Vt.s0,Le.n1,Vt.end,r+2,r+2.06,c),l(Vt.s0-.3,Tn.s+.4,Vt.end,Vt.end+.2,m,r+1.2,Qe("#cfc8bb",{roughness:.9})),l(Vt.s0-.3,Tn.s+.4,Vt.end-.02,Vt.end+.22,r+1.2,r+1.25,c),x(Vt.s0-.3,Tn.s+.4,Vt.end,Vt.end+.2,r+1.2);let ot=Qe("#9a958c",{roughness:.85});for(let[Tt,D]of[[4.3,Tn.n-.75],[Tn.n+.75,Vt.end]]){l(Tn.s-.45,Tn.s,Tt,D,r,r+.38,ot);for(let Zt=Tt+.3;Zt<D-.2;Zt+=.55)A(Tn.s-.22,Zt,r+.36,.24+w()*.12);x(Tn.s-.45,Tn.s,Tt,D,r+.45)}let St=new P(new Pe(Vt.end-4.1,3),Qe("#ffffff",{roughness:.7,map:Ha(256,128,wE,[(Vt.end-4.1)/1.6,3/.8])}));St.position.copy(s(Tn.s-.015,(4.1+Vt.end)/2,r+1.5)),St.rotation.y=Math.atan2(-We[0],-We[1]),e.add(St);let Yt=s(Tn.s-.03,Tn.n,r),q=new Rt;q.position.copy(Yt),q.rotation.y=Math.atan2(-We[0],-We[1]),e.add(q);let X=Qe("#e4e0d8",{roughness:.8}),rt=Qe("#8e2a25",{roughness:.5,metalness:.4}),gt=Qe("#16181b",{roughness:.45,metalness:.6});for(let Tt of[-.78,.78])q.add(new P(new lt(.24,2.35,.3).translate(Tt,1.175,.05),X));q.add(new P(new lt(1.8,.14,.34).translate(0,2.42,.05),X)),q.add(new P(new lt(1.84,.04,.4).translate(0,2.51,.05),c));let Q=.63,Et=()=>{let Tt=new Rt;Tt.add(new P(new lt(Q,1.35,.04).translate(Q/2,1,0),gt));for(let[D,Zt]of[[.06,.04],[.32,.04],[1.68,.04],[2.02,.05]])Tt.add(new P(new lt(Q,Zt,.05).translate(Q/2,D,0),rt));for(let D of[.02,Q-.02])Tt.add(new P(new lt(.04,2,.05).translate(D,1.04,0),rt));for(let D=.08;D<Q-.04;D+=.075)for(let[Zt,mt]of[[.08,.3],[1.7,2]])Tt.add(new P(new Xt(.011,.011,mt-Zt,5).translate(D,(Zt+mt)/2,0),gt));return Tt},Wt=Et();Wt.position.set(-.66,0,.03),q.add(Wt);let Bt=Et();Bt.position.set(.66,0,.03),Bt.rotation.y=Math.PI,q.add(Bt),Wt.add(new P(new lt(.05,.12,.05).translate(Q-.06,1.05,.04),Qe("#c9a64a",{metalness:.8,roughness:.3})));let ne=(Tt,D,Zt)=>Yt.clone().add(new R(-tn[0]*Tt-We[0]*Zt,D,-tn[1]*Tt-We[1]*Zt));V.push(ne(-.9,2.58,.22),ne(.9,2.58,.22));let Dt=new P(new Pe(1.3,2.05),new Re({color:new Lt("#ffd9a0").multiplyScalar(1.4)}));Dt.position.set(0,1.03,-.06),q.add(Dt);let at=s(7.5,-.3,n.heightAt(...Ce(7.5,-.3))),vt=new P(new Xt(.12,.17,9,12).translate(0,4.5,0),Qe("#a7a49e",{roughness:.9}));vt.position.copy(at),e.add(vt);for(let Tt of[6.9,7.6,8.3]){let D=new P(new lt(1.1,.08,.08),u);D.position.copy(at).add(new R(0,Tt,0)),D.rotation.y=Math.atan2(We[0],We[1])-Math.PI/2,e.add(D)}let Mt=s(8.9,-1.4,at.y+6.55),Ut=at.clone().add(new R(0,6.2,0)),Ct=Ut.distanceTo(Mt),G=new P(new Xt(.04,.05,Ct,8).rotateX(Math.PI/2),u);G.position.copy(Ut.clone().add(Mt).multiplyScalar(.5)),G.lookAt(Mt),e.add(G);let et=new Rt;et.position.copy(Mt),et.lookAt(Mt.x+(Mt.x-Ut.x),Mt.y,Mt.z+(Mt.z-Ut.z)),e.add(et),et.add(new P(new lt(.34,.13,.62),u)),et.add(new P(new lt(.36,.03,.64).translate(0,.08,0),c));let zt=new P(new Pe(.26,.5).rotateX(Math.PI/2),new Re({color:new Lt("#ffe2b0").multiplyScalar(2.2),side:Te}));zt.position.y=-.07,et.add(zt),x(7.3,7.7,-.5,-.1,9);let Qt=s(8.05,-.12,n.heightAt(...Ce(8.05,-.12))),bt=new P(new Xt(.035,.035,2.95,8).translate(0,1.475,0),Qe("#8a8f94",{roughness:.4,metalness:.7}));bt.position.copy(Qt),e.add(bt);let L=new Rt;return L.position.copy(s(8.05+.8,-.15,Qt.y+2.45)),L.rotation.y=Math.atan2(-tn[0],-tn[1]),e.add(L),L.add(new P(new lt(1.52,.33,.03).translate(0,0,-.02),Qe("#3a2f2a",{roughness:.6}))),L.add(new P(new Pe(1.5,.31),new Re({map:Ha(768,160,vE),color:new Lt(.8,.8,.8)}))),x(8,8.1,-.17,-.07,3),{group:e,door:q,leaf:Wt,leafW:Q,rail:V,H2:r,yb:o,lotY:a,doorPos:Yt,yaw:i,cols:p,lamp:Mt.clone().add(new R(0,-.25,0))}}ce();ce();Ae();ce();Ae();var le={skin:0,top:1,bottom:2,hair:3,shoe:4,bag:5,inner:6,fore:7,thigh:8,shin:9,eye:10,sole:11},TE=12,Of={hipX:.095,hipY:.9,thigh:.43,armX:.262,armY:1.36};function pn(n,t){return n.setAttribute("aSlot",new be(new Float32Array(n.attributes.position.count).fill(t),1)),n}var Un=(n,t,e,[s,i,o],[r,a,l]=[1,1,1])=>pn(new xe(n,t.w,t.h).scale(r,a,l).translate(s,i,o),e),Ia=(n,t,e,s,i,o)=>pn(new Xt(n,t,e,s.c,1).translate(0,o-e/2,0),i),di=(n,t,e,s,[i,o,r])=>pn(new lt(n,t,e).translate(i,o,r),s),Pa=1.655;function SE(n,t,e,s,i,o,r,a=le.hair){return pn(new xe(t,n.w,n.h,0,Math.PI*2,0,e).scale(i,o,r).rotateX(s).translate(0,Pa+.008,-.01),a)}function rr(n,t,e,s,i,o,r=1,a=1){return pn(new xe(t,n.w,n.h,Math.PI/2+i,Math.PI*2-i*2,e,s-e).scale(r,1,a).rotateX(o).translate(0,Pa+.008,-.01),le.hair)}function c1(n=0){let t=n?{w:18,h:12,c:12,l:20}:{w:11,h:8,c:8,l:12},e=Math.PI,s=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435],[.06,1.462],[.001,1.47]].map(([m,g])=>new xt(m,g)),i=pn(new Us(s,t.l).scale(1.2,1,.78),le.top),o=$t([i,Un(.17,t,le.bottom,[0,.9,0],[1.12,.62,.84]),Un(.085,t,le.top,[-.215,1.352,0],[1,.9,1]),Un(.085,t,le.top,[.215,1.352,0],[1,.9,1]),Ia(.058,.064,.14,t,le.skin,1.54),Un(.185,t,le.skin,[0,Pa,0],[.94,1.06,.98]),Un(.042,t,le.skin,[-.172,1.645,-.005],[.45,1,.75]),Un(.042,t,le.skin,[.172,1.645,-.005],[.45,1,.75]),Un(.028,t,le.skin,[0,1.627,.178],[.85,1.1,1]),Un(.023,t,le.eye,[-.066,1.668,.163],[1,1.25,.6]),Un(.023,t,le.eye,[.066,1.668,.163],[1,1.25,.6]),di(.052,.011,.02,le.hair,[-.068,1.71,.162]),di(.052,.011,.02,le.hair,[.068,1.71,.162])]),r=(m=.2,g=.47*e,y=-.3,w=1,E=1,b=1.05)=>SE(t,m,g,y,w,E,b),a=[$t([r(),rr(t,.197,.4*e,.6*e,.95,-.3)]),$t([r(),rr(t,.198,.4*e,.8*e,1,-.3,1.02),pn(new fs(.16,.22,4,t.w).scale(1.12,1,.5).translate(0,1.47,-.105),le.hair)]),$t([r(),rr(t,.197,.4*e,.6*e,.95,-.3),Un(.066,t,le.hair,[0,1.71,-.2]),pn(new fs(.046,.16,3,t.c).rotateX(-.2).translate(0,1.585,-.235),le.hair)]),$t([r(.21,.47*e,-.15,1.05,1,1.06),rr(t,.212,.4*e,.74*e,.85,-.15,1.08,1.05)]),$t([pn(new xe(.205,t.w,t.h,0,e*2,0,.5*e).scale(1.02,.86,1.06).translate(0,Pa+.03,-.008),le.inner),pn(new Xt(.13,.13,.016,t.c*2,1,!1,-e/2,e).scale(1.35,1,1.15).rotateX(.12).translate(0,Pa+.045,.1),le.inner),rr(t,.197,.45*e,.6*e,1.1,-.3)]),$t([r(.196,.5*e,-.35,.98,1,1),rr(t,.19,.45*e,.58*e,1.1,-.35)])],l=$t([pn(new Xe(.13,.05,6,t.c+4,e*1.25).rotateX(e/2).rotateY(e*1.125).translate(0,1.43,-.01),le.top),Un(.13,t,le.top,[0,1.46,-.15],[1.25,.72,.8]),pn(new Xt(.008,.008,.13,4).translate(-.045,1.32,.152),le.inner),pn(new Xt(.008,.008,.13,4).translate(.045,1.32,.152),le.inner)]),c=$t([di(.1,.44,.02,le.inner,[0,1.17,.148]),pn(new Xe(.088,.03,6,t.c+4).rotateX(e/2).scale(1.05,1,.92).translate(0,1.44,0),le.top)]),h=pn(new Us([[.27,.6],[.25,.7],[.205,.84],[.175,.95]].map(([m,g])=>new xt(m,g)),t.l).scale(1,1,.86),le.bottom),f=$t([pn(new fs(.12,.18,4,t.w).scale(1.25,1,.62).translate(0,1.15,-.215),le.bag),di(.17,.12,.04,le.bag,[0,1.05,-.285]),di(.035,.3,.02,le.bag,[-.1,1.24,.142]),di(.035,.3,.02,le.bag,[.1,1.24,.142]),di(.035,.02,.3,le.bag,[-.11,1.4,-0]),di(.035,.02,.3,le.bag,[.11,1.4,-0])]),d=$t([pn(new lt(.035,.62,.02).rotateZ(.62).translate(.02,1.13,.155),le.bag),pn(new lt(.035,.62,.02).rotateZ(.62).translate(.02,1.13,-.155),le.bag),pn(new fs(.075,.12,3,t.c).rotateZ(e/2).scale(1,1,.55).translate(.2,.9,.05),le.bag)]),u=m=>{let g=pn(new Xt(.05,.042,.25,t.c).translate(0,-.125,0).rotateX(-.3).translate(0,-.31,0),le.fore),y=-.31-.27*Math.cos(.3),w=.27*Math.sin(.3);return $t([Un(.068,t,le.top,[0,0,0]),Ia(.068,.062,.2,t,le.top,0),Ia(.058,.052,.12,t,le.fore,-.2),Un(.052,t,le.fore,[0,-.31,0]),g,Un(.048,t,le.skin,[0,y,w],[.75,1.15,.95])]).rotateZ(m*.07)},p=$t([Un(.086,t,le.thigh,[0,0,0]),Ia(.088,.072,.43,t,le.thigh,0)]),x=$t([Un(.07,t,le.shin,[0,0,0]),Ia(.068,.05,.4,t,le.shin,0),pn(new fs(.058,.13,3,t.c).rotateX(e/2).scale(1.05,.72,1).translate(0,-.425,.05),le.shoe),di(.12,.025,.25,le.sole,[0,-.4575,.05])]);return{core:o,hair:a,hood:l,jacket:c,skirt:h,pack:f,sling:d,armL:u(-1),armR:u(1),thigh:p,shin:x}}var _E={skin:["#f3cfae","#efc4a0","#e8b98f","#e8b98f","#dcaa80","#c68c5f","#a8704a"],hair:["#141210","#1d1a19","#1d1a19","#2e2420","#2e2420","#3a2a20","#4a3426","#6b4a33","#8a5a3c","#b08860","#5a3a4a"],top:["#1f2a44","#2b2f36","#ececec","#ececec","#8a8f98","#c9b48f","#5b6b3a","#8fb8de","#7a2e3a","#d9d2c3","#3f7fd6","#e85d5d","#f2c14e","#47b37a","#d65c9a","#5ec4c9","#9a7b5f","#6f5bd6"],bottom:["#2d3a5c","#2d3a5c","#4a6a9a","#1f1f22","#1f1f22","#5a5f66","#c9b99a","#3b3530","#e8e4da"],skirt:["#1f1f22","#3b4a6b","#c9b99a","#7a2e3a","#d9d2c3","#6b7a5a"],shoe:["#f2f2f0","#f2f2f0","#f2f2f0","#1b1b1b","#1b1b1b","#8a6a4a","#c0c6cc","#2c4a6e"],bag:["#20262e","#20262e","#2c4a6e","#6b3b2b","#e3dccf","#3b5a3b","#7d8794","#a33a3a"],inner:["#f2f2f0","#d9d9d9","#2b2f36","#c9b48f","#8fb8de","#1f2a44"],tights:["#1b1b1b","#3a3236"]};var a1=new Set(["summer"]),RE=new Set(["spring","autumn"]),AE=new Set(["winter","late","early"]);function Uf(n,t="spring"){let e=h=>new Lt(h),s=n.skin||_E.skin[1],i=n.shirt||"#3f7fd6",o=n.pants||"#2d3440",r=!n.outer&&n.tee&&(a1.has(t)||RE.has(t)&&n.shorts),a=!n.skirt&&n.shorts&&a1.has(t),l=n.skirt?AE.has(t)?n.tights||"#1b1b1b":s:null,c=new Array(TE);return c[le.skin]=e(s),c[le.top]=e(i),c[le.bottom]=e(o),c[le.hair]=e(n.hair||"#1d1a19"),c[le.shoe]=e(n.shoe||"#f2f2f0"),c[le.bag]=e(n.bag||"#20262e"),c[le.inner]=e(n.inner||"#f2f2f0"),c[le.fore]=e(r?s:i),c[le.thigh]=e(l||o),c[le.shin]=e(l||(a?s:o)),c[le.eye]=e("#1a1716"),c[le.sole]=e("#f4f2ee"),c}function Gf(n,t){let e=n.attributes.aSlot.array,s=e.length,i=new Float32Array(s*3);for(let o=0;o<s;o++){let r=t[e[o]];i[o*3]=r.r,i[o*3+1]=r.g,i[o*3+2]=r.b}return n.setAttribute("color",new be(i,3)),n.deleteAttribute("aSlot"),n}var l1=null,CE=new Ot({vertexColors:!0,roughness:.55,metalness:.15});function HE(){let n=[],t=(x,m)=>{let g=new Lt(m),y=x.attributes.position.count,w=new Float32Array(y*3);for(let E=0;E<y;E++)w[E*3]=g.r,w[E*3+1]=g.g,w[E*3+2]=g.b;return x.setAttribute("color",new be(w,3)),n.push(x),x},e=new R(0,1,0),s=new sn,i=(x,m,g,y,w=10)=>{let E=new R(...x),b=new R(...m),v=b.clone().sub(E),M=v.length();s.setFromUnitVectors(e,v.normalize());let T=new Xt(g,g,M,w,1).applyQuaternion(s).translate((E.x+b.x)/2,(E.y+b.y)/2,(E.z+b.z)/2);t(T,y),t(new xe(g*1.02,w,6).translate(b.x,b.y,b.z),y)},o="#22a35a",r="#eef1f2",a="#1b1b1b",l="#9aa3a8",c=[0,.33,-.38],h=[0,.33,.68],f=[0,.29,.12];for(let[x,m,g]of[c,h]){t(new Xe(.3,.034,8,30).rotateY(Math.PI/2).translate(x,m,g),a),t(new Xe(.262,.014,5,26).rotateY(Math.PI/2).translate(x,m,g),l),t(new Xt(.032,.032,.11,10).rotateZ(Math.PI/2).translate(x,m,g),l);for(let y=0;y<6;y++)t(new lt(.005,.52,.005).rotateX(y*Math.PI/6).translate(x,m,g),"#c9ced2")}t(new Xe(.345,.03,4,16,Math.PI*.72).rotateZ(-Math.PI*.12).scale(1,1,1.6).rotateY(Math.PI/2).translate(...c),r),t(new Xe(.345,.03,4,16,Math.PI*.62).rotateZ(Math.PI*.38).scale(1,1,1.6).rotateY(Math.PI/2).translate(...h),r),i([0,.64,.56],[0,.47,.44],.036,o),i([0,.47,.44],[0,.34,.27],.036,o),i([0,.34,.27],f,.036,o),i(f,[0,.8,-.03],.03,o),i([0,.6,.565],[0,.88,.52],.034,o);for(let x of[-.055,.055])i([x*.4,.29,.1],[x,.33,-.38],.016,r,8),i([x*.5,.76,-.03],[x,.33,-.38],.016,r,8),i([x*.6,.62,.565],[x,.33,.68],.019,r,8);i([0,.8,-.03],[0,.93,-.045],.018,l,8),t(new fs(.07,.12,4,10).rotateX(Math.PI/2).scale(1.2,.48,1).translate(0,.955,-.02),a),i([0,.88,.52],[0,1.05,.49],.02,l,8),i([-.29,1.08,.4],[-.12,1.06,.49],.014,l,8),i([-.12,1.06,.49],[.12,1.06,.49],.014,l,8),i([.12,1.06,.49],[.29,1.08,.4],.014,l,8);for(let x of[-1,1])t(new Xt(.021,.021,.1,8).rotateZ(Math.PI/2).rotateY(x*.5).translate(x*.27,1.08,.41),a);let d=new R(0,.31-.33,-.38-.12);t(new fs(.06,.42,3,10).scale(.5,1,1).rotateX(Math.atan2(d.z,d.y)).translate(.075,.31,-.13),r);for(let x of[-1,1])t(new lt(.02,.17,.03).translate(0,-.07*x,.03*x).translate(x*.095,.29,.12),"#3a3f44"),t(new lt(.09,.022,.055).translate(x*.14,.29-.15*x,.12+.06*x),a);let u=.8,p=.92;t(new lt(.36,.015,.28).translate(0,p-.12,u),r);for(let x of[-1,1])t(new lt(.015,.24,.28).translate(x*.175,p,u),r);t(new lt(.36,.24,.015).translate(0,p,u-.135),r),t(new lt(.36,.24,.015).translate(0,p,u+.135),r),t(new lt(.3,.07,.01).translate(0,p+.03,u+.145),o);for(let x of[-1,1])i([x*.05,.42,.67],[x*.12,p-.12,u+.05],.009,l,6);return t(new Xt(.035,.03,.06,10).rotateX(Math.PI/2).translate(0,p-.07,u+.17),"#fff6c8"),i([.06,.28,-.04],[.13,.015,-.12],.011,l,6),t(new lt(.06,.03,.015).translate(0,.5,-.71),"#d23a3a"),$t(n)}function h1(){l1||=HE();let n=new P(l1,CE);return n.castShadow=!0,n}ce();var b0="#f1eee6",zE={\uD589\uC815\uD559\uACFC:"Public Administration",\uAD6D\uC81C\uAD00\uACC4\uD559\uACFC:"International Relations",\uACBD\uC81C\uD559\uBD80:"Economics",\uC0AC\uD68C\uBCF5\uC9C0\uD559\uACFC:"Social Welfare",\uC138\uBB34\uD559\uACFC:"Taxation",\uACBD\uC601\uD559\uBD80:"Business Administration",\uC804\uC790\uC804\uAE30\uCEF4\uD4E8\uD130\uACF5\uD559\uBD80:"Electrical & Computer Eng.",\uD654\uD559\uACF5\uD559\uACFC:"Chemical Engineering",\uAE30\uACC4\uC815\uBCF4\uACF5\uD559\uACFC:"Mechanical Engineering",\uC2E0\uC18C\uC7AC\uACF5\uD559\uACFC:"Materials Science",\uD1A0\uBAA9\uACF5\uD559\uACFC:"Civil Engineering",\uC601\uC5B4\uC601\uBB38\uD559\uACFC:"English Literature",\uAD6D\uC5B4\uAD6D\uBB38\uD559\uACFC:"Korean Literature",\uAD6D\uC0AC\uD559\uACFC:"Korean History",\uCCA0\uD559\uACFC:"Philosophy",\uC911\uAD6D\uC5B4\uBB38\uD654\uD559\uACFC:"Chinese Culture",\uC218\uD559\uACFC:"Mathematics",\uD1B5\uACC4\uD559\uACFC:"Statistics",\uBB3C\uB9AC\uD559\uACFC:"Physics",\uC0DD\uBA85\uACFC\uD559\uACFC:"Life Science",\uD658\uACBD\uC6D0\uC608\uD559\uACFC:"Environmental Horticulture",\uC735\uD569\uC751\uC6A9\uD654\uD559\uACFC:"Applied Chemistry","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uACF5\uD559)":"Architectural Engineering","\uAC74\uCD95\uD559\uBD80(\uAC74\uCD95\uD559)":"Architecture",\uB3C4\uC2DC\uACF5\uD559\uACFC:"Urban Planning",\uAD50\uD1B5\uACF5\uD559\uACFC:"Transportation Engineering",\uC870\uACBD\uD559\uACFC:"Landscape Architecture",\uB3C4\uC2DC\uD589\uC815\uD559\uACFC:"Urban Administration",\uB3C4\uC2DC\uC0AC\uD68C\uD559\uACFC:"Urban Sociology",\uACF5\uAC04\uC815\uBCF4\uACF5\uD559\uACFC:"Geoinformatics",\uD658\uACBD\uACF5\uD559\uBD80:"Environmental Engineering",\uC74C\uC545\uD559\uACFC:"Music",\uB514\uC790\uC778\uD559\uACFC:"Design",\uC870\uAC01\uD559\uACFC:"Sculpture",\uC2A4\uD3EC\uCE20\uACFC\uD559\uACFC:"Sport Science",\uC790\uC720\uC804\uACF5\uD559\uBD80:"Liberal Studies",\uCEF4\uD4E8\uD130\uACFC\uD559\uBD80:"Computer Science",\uC778\uACF5\uC9C0\uB2A5\uD559\uACFC:"Artificial Intelligence",\uCCA8\uB2E8\uC735\uD569\uD559\uBD80:"Convergence Studies"},ka='Georgia, "Times New Roman", "Noto Serif", serif';function u1(n,t,e){let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);let i=new ge(s);return i.colorSpace=re,i.anisotropy=4,i}var Vf=new Map,d1=(n,t)=>(Vf.has(n)||Vf.set(n,t()),Vf.get(n)),Wf=(n,t,e=512,s=512)=>d1(`m:${n}`,()=>{let i=new Ot({map:u1(e,s,t),transparent:!0,alphaTest:.35,roughness:.85,side:Te});return i.userData.shared=!0,i});function ar(n,t,e,s,i,{line:o=7,edge:r="#0d1730"}={}){n.font=`900 ${e}px ${ka}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=o,n.strokeStyle=r,n.strokeText(t,s,i),n.fillStyle="#f7f5ef",n.fillText(t,s,i)}function IE(n,t){return Wf(`back:${n}:${t}`,(e,s)=>{let i="UNIVERSITY",r=s/2,a=410,l=1.2;for(let f=0;f<i.length;f++){let d=-l/2+l*f/(i.length-1);e.save(),e.translate(r+Math.sin(d)*340,a-Math.cos(d)*340),e.rotate(d),ar(e,i[f],76,0,0,{line:8}),e.restore()}ar(e,"OF",54,r,186),ar(e,"SEOUL",130,r,292,{line:10});let c=zE[t]||"Since 1918",h=64;for(e.font=`italic 700 ${h}px ${ka}`;e.measureText(c).width>490&&h>30;)h-=2,e.font=`italic 700 ${h}px ${ka}`;e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=6,e.strokeStyle="#0d1730",e.strokeText(c,r,412),e.fillStyle="#f7f5ef",e.fillText(c,r,412)})}var p1={khu:["KYUNG HEE","UNIVERSITY"],hufs:["HANKUK UNIV.","HUFS"]};function PE(n,t){let[e,s]=p1[t];return Wf(`back:${n}:${t}`,(i,o)=>{let a=o/2,l=410,c=1.2,h=e.length,f=Math.min(76,Math.round(c*340/(h-1)*1.6));for(let u=0;u<h;u++){if(e[u]===" ")continue;let p=-c/2+c*u/(h-1);i.save(),i.translate(a+Math.sin(p)*340,l-Math.cos(p)*340),i.rotate(p),ar(i,e[u],f,0,0,{line:8}),i.restore()}let d=150;for(i.font=`900 ${d}px ${ka}`;i.measureText(s).width>450&&d>40;)d-=4,i.font=`900 ${d}px ${ka}`;ar(i,s,d,a,250,{line:10})})}function LE(){return Wf("front",(n,t,e)=>{n.fillStyle="#f2f0ea";for(let s=0;s<5;s++)n.beginPath(),n.arc(106,40+s*98,13,0,Math.PI*2),n.fill();ar(n,"S",205,360,190,{line:12})})}function kE(n){return d1(`rib:${n}`,()=>{let t=new Ot({map:u1(8,64,(e,s,i)=>{[n,b0,n,b0,n].forEach((o,r)=>{e.fillStyle=o,e.fillRect(0,r*i/5,s,i/5+1)})}),roughness:.9});return t.userData.shared=!0,t})}var La=[[.152,.86],[.158,.98],[.171,1.08],[.187,1.18],[.197,1.27],[.195,1.33],[.172,1.39],[.125,1.435]],NE=n=>{for(let t=1;t<La.length;t++)if(n<=La[t][1]){let[e,s]=La[t-1],[i,o]=La[t];return e+(i-e)*(n-s)/(o-s)}return La.at(-1)[0]};function f1(n,t,e,s,i=1.03,o=.78){let r=[];for(let a=0;a<=12;a++){let l=n+(t-n)*a/12;r.push(new xt(NE(l)*i,l))}return new Us(r,16,e,s).scale(1.2,1,o)}var pi={};function BE(){if(pi.back)return pi;pi.back=f1(.98,1.34,Math.PI-.8,1.6,1.035),pi.front=f1(.88,1.38,-.25,1.2,1.03),pi.hem=new Xt(.166,.162,.075,20,1,!0).scale(1.2,1,.93).translate(0,.895,0),pi.collar=new Xe(.09,.034,8,24).rotateX(Math.PI/2).scale(1.05,1,.92).translate(0,1.44,0);let n=t=>new Xt(.049,.047,.06,12,1,!0).translate(0,-.215,0).rotateX(-.3).translate(0,-.31,0).rotateZ(t*.07);return pi.cuffL=n(-1),pi.cuffR=n(1),pi}var po=(n,t,e)=>{let s=new P(t,e);return s.userData.keep=!0,s.castShadow=!1,n.add(s),s};function m1(n,t,e={}){let s=BE();if(e.uos!==!1?(po(n.body,s.back,IE(t,e.dept)),po(n.body,s.front,LE())):p1[e.school]&&po(n.body,s.back,PE(t,e.school)),e.lite)return;let o=kE(t);po(n.body,s.hem,o),po(n.body,s.collar,o),po(n.armL,s.cuffL,o),po(n.armR,s.cuffR,o)}var Xf=new Ot({vertexColors:!0,roughness:.78});Xf.userData.shared=!0;var DE=null;function Na(n={}){let t=DE||=c1(1),e={...n,bag:n.bag===void 0?"#20262e":n.bag},s=e.gwajam&&(e.gwajam===!0?{}:e.gwajam);s&&(e.outer=2,e.inner=e.shirt);let i=Uf(e,n.season),o=s?Uf({...e,shirt:s.sleeve||b0},n.season):i,r=new Rt,a=[t.core,t.hair[e.hairStyle??0]||t.hair[0]];e.outer===1?a.push(t.hood):e.outer===2&&a.push(t.jacket),e.skirt&&a.push(t.skirt),e.bag&&a.push(e.sling?t.sling:t.pack);let l=new P(Gf($t(a.map(y=>y.clone())),i),Xf);r.add(l);let c=(y,w,E,b,v=i)=>{let M=new Rt;return M.position.set(w,E,0),M.add(new P(Gf(y.clone(),v),Xf)),b.add(M),M},h=Of,f=c(t.thigh,-h.hipX,h.hipY,r),d=c(t.thigh,h.hipX,h.hipY,r),u=c(t.shin,0,-h.thigh,f),p=c(t.shin,0,-h.thigh,d),x=c(t.armL,-h.armX,h.armY,r,o),m=c(t.armR,h.armX,h.armY,r,o);r.traverse(y=>{y.isMesh&&(y.castShadow=!!n.shadows)});let g={root:r,legL:f,legR:d,kneeL:u,kneeR:p,armL:x,armR:m,body:l,phase:0};return s&&m1(g,e.shirt,s),g}var FE=new Re({color:"#9ad1ff",depthFunc:Bo,depthWrite:!1,fog:!1});function g1(n){n.root.traverse(t=>{t.isMesh&&(t.renderOrder=11)});for(let t of[n.body,n.armL.children[0],n.armR.children[0]]){let e=new P(t.geometry,FE);e.name="\uBCBD \uB108\uBA38 \uBE44\uCE68",e.renderOrder=10,e.castShadow=!1,e.userData.noGroundCheck=!0,t.add(e)}}var x1=.2,v0={walk:4.6*1.3,run:8*1.3,bike:11*1.3,bikeRun:16*1.3};function Da(n,t,e,s=!1){if(s){n.phase+=e*Math.min(t,11)*1.1;let h=Math.sin(n.phase);n.legL.rotation.x=-1.05+.3*h,n.legR.rotation.x=-1.05-.3*h,n.kneeL.rotation.x=1.25-.3*h,n.kneeR.rotation.x=1.25+.3*h,n.armL.rotation.x=n.armR.rotation.x=-.6,n.body.position.y=0;return}let i=Math.min(t/4.6,1.6),o=t>6;t>.05&&(n.phase+=e*(4+t*1.3));let r=(o?.8:.5)*Math.min(i,1.2),a=(o?1.3:.7)*Math.min(i,1),l=Math.sin(n.phase),c=Math.cos(n.phase);n.legL.rotation.x=r*l,n.legR.rotation.x=-r*l,n.kneeL.rotation.x=.04+a*Math.max(0,-c),n.kneeR.rotation.x=.04+a*Math.max(0,c),n.armL.rotation.x=-r*l*.85,n.armR.rotation.x=r*l*.85,n.body.position.y=Math.abs(c)*.04*Math.min(i,1)}var T0=class{constructor(t){this.keys=new Set,this.joy={x:0,y:0,active:!1},this.look={dx:0,dy:0},this.zoom=0,this.runToggle=!1,this.pressed=new Set,this.enabled=!0,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;let e=new Map;addEventListener("keydown",f=>{if(f.target.tagName==="INPUT"||f.target.tagName==="SELECT"||f.target.tagName==="TEXTAREA")return;let d=/^Key[A-Z]$/.test(f.code),u=d?f.code.slice(3).toLowerCase():f.key.toLowerCase();e.set(f.code,u),this.keys.has(u)||this.pressed.add(u),this.keys.add(u),[" ","arrowup","arrowdown","arrowleft","arrowright","alt","tab"].includes(u)&&f.preventDefault(),f.altKey&&d&&f.preventDefault(),(u==="enter"||u===" ")&&f.target.tagName==="BUTTON"&&!f.target.closest("#title")&&f.preventDefault()}),addEventListener("keyup",f=>{this.keys.delete(e.get(f.code)??f.key.toLowerCase()),e.delete(f.code),f.key==="Alt"&&f.preventDefault()}),addEventListener("blur",()=>this.keys.clear()),this.locked=!1,this.aim=!1,this.lockOK=()=>!1,document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),t.addEventListener("contextmenu",f=>f.preventDefault());let s=null;t.addEventListener("pointerdown",f=>{if(f.pointerType!=="touch"){if(f.button===2){this.aim=!0;return}if(!this.locked){if(this.lockOK()){t.requestPointerLock()?.catch?.(()=>{});return}s={x:f.clientX,y:f.clientY},t.setPointerCapture(f.pointerId)}}}),t.addEventListener("pointermove",f=>{if(f.pointerType!=="touch"){if(this.locked){this.look.dx+=f.movementX*.6,this.look.dy+=f.movementY*.6;return}s&&(this.look.dx+=f.clientX-s.x,this.look.dy+=f.clientY-s.y,s={x:f.clientX,y:f.clientY})}}),t.addEventListener("pointerup",f=>{s=null,f.button===2&&(this.aim=!1)}),addEventListener("blur",()=>{this.aim=!1});let i=null;t.addEventListener("pointerdown",f=>{i=f.button===0&&(f.pointerType==="touch"?f.clientX>innerWidth/2:this.locked)?{x:f.clientX,y:f.clientY,t:performance.now()}:null}),t.addEventListener("pointerup",f=>{i&&Math.hypot(f.clientX-i.x,f.clientY-i.y)<7&&performance.now()-i.t<350&&this.pressed.add("tap"),i=null}),t.addEventListener("wheel",f=>{this.zoom+=Math.sign(f.deltaY),f.preventDefault()},{passive:!1});let o=document.getElementById("stick"),r=o.querySelector("i"),a=new Map,l=null;t.addEventListener("touchstart",f=>{for(let u of f.changedTouches)u.clientX<innerWidth*.45&&![...a.values()].some(p=>p.kind==="joy")?(a.set(u.identifier,{kind:"joy",ox:u.clientX,oy:u.clientY}),o.style.left=`${u.clientX-60}px`,o.style.top=`${u.clientY-60}px`,o.style.bottom="auto",this.joy.active=!0):a.set(u.identifier,{kind:"look",x:u.clientX,y:u.clientY});let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");d.length===2&&(l=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY)),f.preventDefault()},{passive:!1}),t.addEventListener("touchmove",f=>{let d=[...f.touches].filter(u=>a.get(u.identifier)?.kind==="look");if(d.length===2&&l){let u=Math.hypot(d[0].clientX-d[1].clientX,d[0].clientY-d[1].clientY);this.zoom+=(l-u)*.03,l=u}for(let u of f.changedTouches){let p=a.get(u.identifier);if(p)if(p.kind==="joy"){let x=u.clientX-p.ox,m=u.clientY-p.oy,g=Math.hypot(x,m),y=50;g>y&&(x*=y/g,m*=y/g),this.joy.x=x/y,this.joy.y=m/y,r.style.transform=`translate(${x}px, ${m}px)`}else d.length<2&&(this.look.dx+=(u.clientX-p.x)*1.2,this.look.dy+=(u.clientY-p.y)*1.2,p.x=u.clientX,p.y=u.clientY)}f.preventDefault()},{passive:!1});let c=f=>{for(let d of f.changedTouches)a.get(d.identifier)?.kind==="joy"&&(this.joy={x:0,y:0,active:!1},r.style.transform="",o.style.left="28px",o.style.top="auto",o.style.bottom="36px"),a.delete(d.identifier);l=null};t.addEventListener("touchend",c),t.addEventListener("touchcancel",c);let h=(f,d)=>{let u=document.getElementById(f);u.addEventListener("touchstart",p=>{this.pressed.add(d),this.keys.add(d),p.preventDefault()},{passive:!1}),u.addEventListener("touchend",()=>this.keys.delete(d)),u.addEventListener("click",()=>this.pressed.add(d))};h("t-act","f"),h("t-jump"," "),document.getElementById("t-run").addEventListener("click",f=>{this.runToggle=!this.runToggle,f.currentTarget.classList.toggle("on",this.runToggle)})}move(){let t=0,e=0;(this.keys.has("w")||this.keys.has("arrowup")||this.keys.has("\u3148"))&&(e-=1),(this.keys.has("s")||this.keys.has("arrowdown")||this.keys.has("\u3134"))&&(e+=1),(this.keys.has("a")||this.keys.has("arrowleft")||this.keys.has("\u3141"))&&(t-=1),(this.keys.has("d")||this.keys.has("arrowright")||this.keys.has("\u3147"))&&(t+=1),this.joy.active&&(t+=this.joy.x,e+=this.joy.y);let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),{x:t,y:e,run:this.keys.has("shift")||this.runToggle}}consume(t){let e=this.pressed.has(t);return this.pressed.delete(t),e}endFrame(){this.pressed.clear(),this.look.dx=this.look.dy=0,this.zoom=0}},S0=class{constructor(t,e,s){this.world=t,this.ch=Na({...e,shadows:s.shadows}),g1(this.ch),this.obj=this.ch.root,this.bike=h1(),this.bike.traverse(i=>{i.isMesh&&(i.renderOrder=11)}),this.bike.visible=!1,this.bike.position.y=-x1,this.obj.add(this.bike),this.pos=new R,this.vy=0,this.heading=0,this.speed=0,this.onGround=!0,this.riding=!1,this.radius=.38,this.moved=0}place(t,e,s=0){this.pos.set(t,this.world.groundAt?this.world.groundAt(t,e):this.world.terrain.heightAt(t,e),e),this.heading=s,this.resolve(),this.sync()}setLook(t){let e=this.obj.parent,s=this.obj.position.clone(),i=this.obj.rotation.y;e?.remove(this.obj),this.obj.remove(this.bike),this.obj.traverse(o=>o.geometry?.dispose?.()),this.ch=Na({...t,shadows:!0}),g1(this.ch),this.obj=this.ch.root,this.obj.add(this.bike),this.obj.position.copy(s),this.obj.rotation.y=i,e?.add(this.obj)}setRiding(t){this.riding=t,this.bike.visible=t}sitDown(t){let s=t.y+.48;this.seat=t,this.speed=0,this.vy=0,this.riding&&this.setRiding(!1),this.pos.set(t.x+Math.sin(t.rot)*.08,s+.05-Of.hipY,t.z+Math.cos(t.rot)*.08),this.heading=t.rot+Math.PI,this.lift=0;let i=this.ch;i.legL.rotation.x=i.legR.rotation.x=-Math.PI/2,i.kneeL.rotation.x=i.kneeR.rotation.x=Math.PI/2,i.armL.rotation.x=i.armR.rotation.x=-.35,i.armL.rotation.z=i.armR.rotation.z=0,i.body.position.y=0,this.sync()}standUp(){let t=this.seat;t&&(this.seat=null,this.pos.x=t.x-Math.sin(t.rot)*.75,this.pos.z=t.z-Math.cos(t.rot)*.75,this.pos.y=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,t.y+.5):t.y)}update(t,e,s){if(this.seat){let b=e.enabled?e.move():{x:0,y:0};if(e.enabled&&(Math.hypot(b.x,b.y)>.3||e.consume(" ")))this.standUp();else{this.moved=0,this.running=!1,this.sync();return}}let i=e.enabled?e.move():{x:0,y:0,run:!1},o=s,r=-Math.sin(o),a=-Math.cos(o),l=Math.cos(o),c=-Math.sin(o),h=l*i.x-r*i.y,f=c*i.x-a*i.y,d=i.run;Math.hypot(h,f)<.05&&this.auto&&(h=this.auto[0],f=this.auto[1],d=!0);let u=Math.hypot(h,f),p=0;if(u>.05){h/=u,f/=u,p=(this.riding?d?v0.bikeRun:v0.bike:d?v0.run:v0.walk)*Math.min(u,1);let v=Math.atan2(h,f)-this.heading;v=Math.atan2(Math.sin(v),Math.cos(v)),this.heading+=v*Math.min(1,t*(this.riding?6:12))}this.speed+=(p-this.speed)*Math.min(1,t*(p>this.speed?8:10));let x=this.pos.x,m=this.pos.z;if(this.speed>.01){let b=Math.sin(this.heading),v=Math.cos(this.heading);this.pos.x+=b*this.speed*t,this.pos.z+=v*this.speed*t}let g=this.onGround&&this.world.belt?.(this.pos.x,this.pos.z,this.pos.y);g&&(this.pos.x+=g[0]*t,this.pos.z+=g[1]*t),this.resolve();let y=this.world.terrain,w=8;this.pos.x=Math.min(Math.max(this.pos.x,y.x0+w),y.x0+y.w-w),this.pos.z=Math.min(Math.max(this.pos.z,y.z0+w),y.z0+y.d-w),this.moved=Math.hypot(this.pos.x-x,this.pos.z-m),this.running=d&&this.speed>5&&!this.riding;let E=this.world.groundAt?this.world.groundAt(this.pos.x,this.pos.z,this.pos.y):y.heightAt(this.pos.x,this.pos.z);e.enabled&&e.consume(" ")&&this.onGround&&!this.riding&&(this.vy=6.2,this.onGround=!1),this.vy-=20*t,this.pos.y+=this.vy*t,this.pos.y<=E?(this.pos.y=E,this.vy=0,this.onGround=!0):this.onGround&&this.pos.y-E<.6?(this.pos.y=E,this.vy=0):this.onGround=!1;{let b=this.world.paveLift||(()=>0),v=this.world.groundAt||((A,I)=>y.heightAt(A,I)),M=b(this.pos.x,this.pos.z),T=0;if(this.riding){let A=Math.sin(this.heading),I=Math.cos(this.heading),N=[this.pos.x+A*.68,this.pos.z+I*.68],O=[this.pos.x-A*.38,this.pos.z-I*.38],z=v(...N,this.pos.y)+b(...N),U=v(...O,this.pos.y)+b(...O);T=Math.atan2(z-U,1.06),M=Math.min(Math.max(U+(z-U)*(.38/1.06)-this.pos.y,-.05),.3)}let H=Math.min(1,t*12);this.lift=(this.lift??M)+(M-(this.lift??M))*H,this.pitch=(this.pitch??0)+(T-(this.pitch??0))*H}if(Da(this.ch,this.onGround?this.speed:0,t,this.riding),this.reachT>0){this.reachT-=t;let b=Math.sin(Math.max(0,1-this.reachT/.4)*Math.PI);this.ch.armR.rotation.x=this.ch.armR.rotation.x*(1-b)-1.55*b}if(!this.onGround){let b=this.ch;b.legL.rotation.x=.5,b.legR.rotation.x=-.4,b.kneeL.rotation.x=.3,b.kneeR.rotation.x=.7}this.sync()}reachTo(t){this.seat||(this.heading=t,this.reachT=.4)}sync(){this.obj.position.copy(this.pos),this.obj.position.y+=(this.lift||0)+(this.riding?x1:0),this.bike.rotation.x=this.riding?-(this.pitch||0):0,this.obj.rotation.y=this.heading}resolve(){let t=this.radius;for(let e=0;e<3;e++){let s=!1;for(let i of this.world.grid.query(this.pos.x,this.pos.z,t+1)){let{x:o,z:r}=this.pos;if(o<i.minx-t||o>i.maxx+t||r<i.minz-t||r>i.maxz+t||i.bottom!==void 0&&this.pos.y+1.6<i.bottom||i.water&&this.world.groundAt&&this.world.groundAt(o,r)>i.level+.3)continue;let a=Hf(o,r,i.pts),l=Gp(o,r,i.pts);if(a||l.d<t){let c=o-l.x,h=r-l.z,f=Math.hypot(c,h);a&&(c=-c,h=-h),f<1e-6&&(c=l.nx,h=l.nz,f=Math.hypot(c,h)||1),this.pos.x=l.x+c/f*(t+.01),this.pos.z=l.z+h/f*(t+.01),s=!0}}if(!s)break}}},Ba=class{constructor(t,e){this.camera=t,this.world=e,this.yaw=-Math.PI/2,this.pitch=.32,this.minPitch=-.15,this.dist=5.5,this.cur=5.5,this.target=new R,this.fp=!1,this.fpEye=new R}setFP(t){t!==this.fp&&(this.fp=t,t?(this.tpPitch=this.pitch,this.pitch=.06,this.free=null):(this.pitch=this.tpPitch??.32,this.cur=.6,this.free=null))}get moveYaw(){return this.free?this.free.yaw:this.yaw}update(t,e,s,i){let o=!!e.keys?.has("alt");o&&(this.free||={yaw:this.yaw,pitch:this.pitch}),this.yaw-=e.look.dx*.005;let r=this.fp?-1.35:this.minPitch,a=Math.min(1.25,this.pitch+e.look.dy*.004);if(this.pitch=a>=r?a:this.pitch<r?Math.max(a,this.pitch+(r-this.pitch)*Math.min(1,t*3)):r,!o&&this.free){let u=Math.atan2(Math.sin(this.free.yaw-this.yaw),Math.cos(this.free.yaw-this.yaw)),p=Math.min(1,t*12);this.yaw+=u*p,this.pitch+=(this.free.pitch-this.pitch)*p,Math.abs(u)<.01&&Math.abs(this.free.pitch-this.pitch)<.01&&(this.yaw=this.free.yaw,this.pitch=this.free.pitch,this.free=null)}if(this.dist=Math.min(40,Math.max(3,this.dist+e.zoom*1.2)),this.fp){let u=this.fpEye.set(s.x,i??s.y+1.64,s.z),p=Math.cos(this.pitch);this.target.copy(u),this.camera.position.copy(u),this.camera.lookAt(u.x-Math.sin(this.yaw)*p,u.y-Math.sin(this.pitch),u.z-Math.cos(this.yaw)*p);return}let l=.55;this.target.lerp(new R(s.x+Math.cos(this.yaw)*l,s.y+1.6,s.z-Math.sin(this.yaw)*l),Math.min(1,t*12));let c=new R(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)),h=e.aim?Math.min(this.dist,2.4):this.dist,f=Math.min(80,Math.ceil(h/.5)),d=h;for(let u=1;u<=f;u++){let p=d*u/f,x=this.target.x+c.x*p,m=this.target.y+c.y*p,g=this.target.z+c.z*p,y=this.world.isBlocked(x,g,.3);if(y&&!y.water&&m<y.top+.5||m<this.world.terrain.heightAt(x,g)+.4){h=Math.max(1.2,p-.6);break}}this.cur+=(h-this.cur)*Math.min(1,t*(h<this.cur?18:e.aim===!1&&this.cur<2.6?10:4)),this.camera.position.copy(this.target).addScaledVector(c,this.cur),this.camera.lookAt(this.target)}};var Ps=(n,t={})=>new Ot({color:n,roughness:.85,...t}),_0=Ps("#f4f1ea",{roughness:1}),M1=Ps("#b31f2a",{roughness:.7}),OE=Ps("#141414",{roughness:.5}),Yf=Ps("#d9b24a",{roughness:.35,metalness:.7}),UE=1.655;function GE(n=.35){let t=new Rt;t.add(new P(new Xe(.19,.045,8,20).rotateX(Math.PI/2),_0));let e=new P(new cn(.185,.42,16,1,!0),M1);e.position.set(0,.2,0),t.add(e);let s=new Rt;s.position.set(0,.4,0),s.rotation.z=-n*2.2,t.add(s);let i=new P(new cn(.07,.22,10),M1);i.position.set(0,.08,0),s.add(i);let o=new P(new xe(.055,10,8),_0);return o.position.set(0,.2,0),s.add(o),t.position.set(0,UE+.11,-.015),t.rotation.x=-.18,t}function R0(n={}){let t=Na({skin:n.skin,shirt:"#b31f2a",pants:"#b31f2a",inner:"#f4f1ea",outer:2,hair:n.hair||"#191614",hairStyle:n.hairStyle??0,shoe:"#151515",bag:null,season:"winter"});t.body.add(GE(n.tilt??.35)),t.body.add(new P(new Xe(.168,.035,6,24).scale(1.2,1,.82).rotateX(Math.PI/2).translate(0,.98,0),OE)),t.body.add(new P(new lt(.11,.08,.03).translate(0,.98,.15),Yf)),t.body.add(new P(new Xe(.17,.045,6,24).scale(1.22,1,.86).rotateX(Math.PI/2).translate(0,.84,0),_0));for(let e of[t.armL,t.armR]){let s=new P(new Xe(.052,.026,6,14).rotateX(Math.PI/2).translate(0,-.5,0),_0);e.add(s)}return t}function qf(){let n=Na({shirt:"#b8915f",pants:"#2d3a5c",inner:"#2b2f36",outer:2,hair:"#1b1816",hairStyle:5,shoe:"#e9e6df",bag:null,season:"winter"});n.body.add(new P(new Xe(.1,.05,8,18).scale(1.1,1,1).rotateX(Math.PI/2).translate(0,1.47,0),Ps("#c8302e"))),n.body.add(new P(new lt(.08,.3,.04).translate(.06,1.3,.14),Ps("#c8302e")));let t=new Rt;t.add(new P(new Xt(.038,.038,.2,12).translate(0,-.1,0),Ps("#1d4d2b",{roughness:.15,metalness:.2}))),t.add(new P(new Xt(.014,.034,.1,10).translate(0,.05,0),Ps("#1d4d2b",{roughness:.15}))),t.add(new P(new Xt(.016,.016,.05,8).translate(0,.11,0),Yf)),t.add(new P(new Xt(.039,.039,.07,12).translate(0,-.1,0),Ps("#efe6cf"))),t.position.set(0,-.62,.04),t.rotation.x=.25,n.armR.add(t);let e=new Rt;return e.add(new P(new lt(.26,.28,.12).translate(0,-.2,0),Ps("#a8202b",{roughness:.6}))),e.add(new P(new lt(.27,.035,.125).translate(0,-.12,0),Yf)),e.add(new P(new Xe(.06,.01,6,12,Math.PI).translate(0,-.06,0),Ps("#d9b24a"))),e.position.set(0,-.6,.02),n.armL.add(e),n}function A0(n,t,e){n.phase=t,Da(n,e,0)}function Fa(n,t,e=0){n.legL.rotation.x=n.legR.rotation.x=0,n.kneeL.rotation.x=n.kneeR.rotation.x=.04,n.armL.rotation.x=n.armR.rotation.x=0,n.armL.rotation.z=n.armR.rotation.z=0,n.body.position.y=Math.sin(t*2.2+e)*.006}function Bi(n,t,e,s=0){Fa(n,t,s);let i=Math.sin(t*9+s)*.18*e;n.armL.rotation.x=-2.6*e,n.armR.rotation.x=-2.6*e,n.armL.rotation.z=-.35*e+i,n.armR.rotation.z=.35*e-i,n.body.position.y=Math.abs(Math.sin(t*7+s))*.05*e}ce();Ae();var ye=(n,t={})=>new Ot({color:n,roughness:.8,...t}),VE={H:2.45};function mi(n,t,e,s=[1,1]){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let o=new ge(i);return o.colorSpace=re,o.wrapS=o.wrapT=De,o.repeat.set(...s),o.anisotropy=4,o}var WE=()=>mi(256,256,(n,t,e)=>{let s=Hn(8);for(let i=0;i<e;i+=32)for(let o=i/32%2?-64:0;o<t;o+=128){let r=150+s()*30;n.fillStyle=`rgb(${r},${r*.72},${r*.48})`,n.fillRect(o,i,127,31),n.strokeStyle="rgba(80,50,30,.18)";for(let a=0;a<5;a++)n.beginPath(),n.moveTo(o,i+4+s()*24),n.lineTo(o+127,i+4+s()*24),n.stroke()}},[3,4]),XE=()=>mi(128,128,(n,t,e)=>{n.fillStyle="#efe9df",n.fillRect(0,0,t,e);let s=Hn(2);for(let i=0;i<400;i++)n.fillStyle=`rgba(${s()<.5?255:180},${s()<.5?250:170},${s()<.5?240:160},.12)`,n.fillRect(s()*t,s()*e,2,2)},[4,2]),YE=()=>mi(128,128,(n,t,e)=>{n.fillStyle="#9c1c25",n.fillRect(0,0,t,e),n.fillStyle="rgba(20,60,35,.75)";for(let s=0;s<t;s+=32)n.fillRect(s+8,0,12,e),n.fillRect(0,s+8,t,12);n.fillStyle="rgba(240,220,160,.5)";for(let s=0;s<t;s+=32)n.fillRect(s+26,0,2,e),n.fillRect(0,s+26,t,2)},[2,2]);function qE(n){return mi(1024,128,(t,e,s)=>{t.clearRect(0,0,e,s);let i=[...n],o=e/i.length;i.forEach((r,a)=>{if(r===" ")return;let l=a*o+o/2;t.fillStyle=a%2?"#1f6b3a":"#b71c1c",t.beginPath(),t.moveTo(l-o*.42,10),t.lineTo(l+o*.42,10),t.lineTo(l,s-6),t.closePath(),t.fill(),t.fillStyle="#fff6dc",t.font=`700 ${Math.round(o*.5)}px Cinzel, serif`,t.textAlign="center",t.fillText(r,l,62)})})}function $E(){let n=document.createElement("canvas");n.width=256,n.height=144;let t=new ge(n);t.colorSpace=re;let e=n.getContext("2d"),s=i=>{e.fillStyle="#1a0d08",e.fillRect(0,0,256,144),e.fillStyle="#4a2a1a",e.fillRect(40,112,176,14),e.fillRect(60,104,136,10);for(let o=0;o<26;o++){let r=60+o*53%140,a=.5+.5*Math.sin(i*9+o*1.7),l=30+a*50+o%3*8,c=e.createRadialGradient(r,110,2,r,110-l*.5,l*.7);c.addColorStop(0,"rgba(255,240,170,.9)"),c.addColorStop(.4,"rgba(255,140,40,.6)"),c.addColorStop(1,"rgba(120,20,0,0)"),e.fillStyle=c,e.beginPath(),e.ellipse(r,110-l*.4,10+a*6,l*.6,0,0,7),e.fill()}t.needsUpdate=!0};return s(0),{tex:t,draw:s}}var Qn=VE.H,C0=2.05,H0=.1,jE={hall:[-2.5,1.9,-2.8,0],room2:[-4.7,-.85,-6,-2.8],room1:[.2,4.7,-6.2,-2.8],kitchen:[1.9,3.95,-2.8,0],bath:[-4.2,-2.5,-1.55,-.2],front:[-1.4,-.4],door2:[-2.1,-1.3],door1:[.75,1.65],bathDoor:[-1.35,-.55]};function E1(){let n=new ji;n.background=new Lt("#120e0c");let t=new Rt;n.add(t);let e=[],s=[],i=jE,o=new P(new Pe(9.4,6.2).rotateX(-Math.PI/2).translate(0,0,-3.1),ye("#ffffff",{map:WE(),roughness:.55}));o.material.map.repeat.set(6,5),t.add(o);let r=mi(64,64,G=>{G.fillStyle="#9a958e",G.fillRect(0,0,64,64),G.fillStyle="#b9b4ac",G.fillRect(1,1,30,30),G.fillRect(33,33,30,30),G.fillStyle="#aaa59d",G.fillRect(33,1,30,30),G.fillRect(1,33,30,30)},[4,3]);t.add(new P(new Pe(1.4,1).rotateX(-Math.PI/2).translate(-.9,.005,-.5),ye("#ffffff",{map:r,roughness:.6}))),t.add(new P(new lt(1.4,.04,.04).translate(-.9,.02,-1),ye("#6b4f38")));let a=mi(64,64,G=>{G.fillStyle="#e8e4dc",G.fillRect(0,0,64,64),G.strokeStyle="#c9c3b8",G.lineWidth=2,G.strokeRect(0,0,32,32),G.strokeRect(32,32,32,32),G.strokeRect(32,0,32,32),G.strokeRect(0,32,32,32)},[4,6]);t.add(new P(new Pe(2.05,2.8).rotateX(-Math.PI/2).translate(2.925,.004,-1.4),ye("#ffffff",{map:a,roughness:.5}))),t.add(new P(new Pe(9.4,6.2).rotateX(Math.PI/2).translate(0,Qn,-3.1),ye("#f4f0ea",{roughness:1})));let l=ye("#ffffff",{map:XE(),roughness:.95}),c=(G,et,zt,Qt,bt=[])=>{let L=Math.abs(Qt-et)<1e-6,Tt=L?Math.min(G,zt):Math.min(et,Qt),D=L?Math.max(G,zt):Math.max(et,Qt),Zt=L?et:G,mt=(qt,Jt,C,S)=>{if(Jt-qt<.01)return;let W=L?new lt(Jt-qt,S-C,H0).translate((qt+Jt)/2,(C+S)/2,Zt):new lt(H0,S-C,Jt-qt).translate(Zt,(C+S)/2,(qt+Jt)/2);t.add(new P(W,l))},me=Tt;for(let[qt,Jt]of bt.slice().sort((C,S)=>C[0]-S[0]))mt(me,qt,0,Qn),mt(qt,Jt,C0,Qn),me=Jt;mt(me,D,0,Qn)};c(-2.5,0,4.7,0,[i.front]),c(-2.5,-2.8,-2.5,0),c(-4.7,-2.8,4.7,-2.8,[i.door2,i.door1]),c(-4.7,-6,-4.7,-2.8),c(-4.7,-6,-.85,-6),c(-.85,-6,-.85,-2.8),c(.2,-6.2,.2,-2.8),c(.2,-6.2,4.7,-6.2),c(4.7,-6.2,4.7,-2.8),c(3.95,-2.8,3.95,0);let h=ye("#7a5a40");for(let[G,et,zt,Qt]of[[-2.44,-2.74,1.9,-2.74],[.26,-6.14,4.64,-6.14],[.26,-6.14,.26,-2.86],[4.64,-6.14,4.64,-2.86],[-2.44,-2.74,-2.44,-.06]]){let bt=Math.hypot(zt-G,Qt-et),L=new lt(Math.abs(zt-G)>.01?bt:.02,.08,Math.abs(Qt-et)>.01?bt:.02).translate((G+zt)/2,.04,(et+Qt)/2);t.add(new P(L,h))}let f=ye("#e9e3d8",{roughness:.6}),d=ye("#8a6a4e"),u=(G,et=f)=>{let zt=new Rt;return zt.add(new P(new lt(G,2,.04).translate(G/2,1,0),et)),zt.add(new P(new xe(.03,8,6).translate(G-.08,1,.04),ye("#c9a54a",{metalness:.8,roughness:.3}))),zt},p=u(1,ye("#4b3a30",{roughness:.5}));p.position.set(-.4,0,-.02),p.rotation.y=Math.PI-1.35,t.add(p);let x=u(.8);x.position.set(-1.3,0,-2.8),x.rotation.y=Math.PI/2-.3,t.add(x);let m=u(.9);m.position.set(1.65,0,-2.8),m.rotation.y=Math.PI/2+.5,t.add(m);let g=u(.8);g.position.set(-2.44,0,-.55),g.rotation.y=Math.PI/2,t.add(g);let y=new P(new Pe(.2,.12),new Re({map:mi(64,40,G=>{G.fillStyle="#2b4f7a",G.fillRect(0,0,64,40),G.fillStyle="#fff",G.font="bold 24px sans-serif",G.textAlign="center",G.fillText("WC",32,29)})}));y.position.set(-2.43,1.6,-.95),y.rotation.y=Math.PI/2,t.add(y);for(let[G,et,zt]of[[i.door2[0],i.door2[1],-2.8],[i.door1[0],i.door1[1],-2.8],[i.front[0],i.front[1],0]]){t.add(new P(new lt(et-G+.12,.06,H0+.04).translate((G+et)/2,C0+.03,zt),d));for(let Qt of[G,et])t.add(new P(new lt(.06,C0,H0+.04).translate(Qt,C0/2,zt),d))}t.add(new P(new lt(.9,1,.38).translate(-1.95,.5,-.24),ye("#d8cfc2",{roughness:.6})));let w=Ni(.7,{snow:!1,seed:5});w.group.position.set(-1.95,1,-.24),t.add(w.group),s.push({obj:w.group,glows:w.glows});let E=Hn(3);for(let G=0;G<5;G++){let et=["#222","#e9e6df","#7a4a2a","#222","#c8302e"][G];for(let zt of[-.06,.06])t.add(new P(new lt(.1,.08,.26).rotateY(E()*.6-.3).translate(-1.3+G*.22+zt,.04,-.35-E()*.3),ye(et)))}let b=mi(128,96,G=>{G.fillStyle="#c49a64",G.fillRect(0,0,128,96),G.fillStyle="#a77e4a",G.fillRect(0,40,128,14),G.fillStyle="#2a2a2a",G.font="bold 26px sans-serif",G.textAlign="center",G.fillText("\uC774\uC0BF\uC9D0",64,34)}),v=ye("#ffffff",{map:b,roughness:1});for(let[G,et,zt,Qt,bt,L]of[[-.3,0,-2.45,.6,.45,.5],[-.3,.45,-2.45,.5,.38,.42],[.3,0,-2.5,.45,.4,.42]])t.add;for(let G=0;G<3;G++){let et=new Rt;et.position.set(-2.43,1.35,-1.7+G*.32),et.rotation.y=Math.PI/2,t.add(et);let zt=G%2?"#1f6b3a":"#b71c1c";et.add(new P(new lt(.12,.24,.04).translate(0,-.12,0),ye(zt))),et.add(new P(new lt(.17,.09,.04).translate(.03,-.27,0),ye(zt))),et.add(new P(new lt(.14,.06,.05),ye("#f4f1ea")))}let M=(G,et,zt,Qt,bt=.14,L=.025)=>{let Tt=ui(G,et,{n:zt,sag:bt,colors:Qt,bulb:L});t.add(Tt.group),s.push({obj:n,glows:Tt.glows})},T=(G,et,zt)=>new R(G,et,zt);M(T(-2.4,Qn-.1,-2.7),T(1.85,Qn-.1,-2.7),34,[_e.red,_e.gold,_e.green,_e.warm],.25),M(T(-2.4,Qn-.1,-.1),T(1.85,Qn-.1,-.1),30,[_e.warm,_e.gold],.2),M(T(-2.4,Qn-.1,-.1),T(-2.4,Qn-.1,-2.7),18,[_e.warm,_e.gold],.15);let H=new Rt;t.add(H),H.add(new P(new lt(.62,.86,1.9).translate(3.62,.43,-1.8),ye("#f1efea",{roughness:.5}))),H.add(new P(new lt(.66,.04,1.94).translate(3.6,.88,-1.8),ye("#3c3f44",{roughness:.3}))),H.add(new P(new lt(.4,.02,.5).translate(3.62,.9,-2.2),ye("#b8bcc2",{metalness:.8,roughness:.3}))),H.add(new P(new lt(.5,.6,1.6).translate(3.7,1.95,-1.9),ye("#f1efea",{roughness:.5}))),H.add(new P(new lt(.7,1.8,.68).translate(3.58,.9,-.42),ye("#d7dadf",{metalness:.4,roughness:.35})));let A=new P(new lt(.42,.05,.42).translate(3.55,.93,-1.45),ye("#ffffff",{map:mi(64,64,G=>{G.fillStyle="#f2efe8",G.fillRect(0,0,64,64),G.fillStyle="#c62828",G.font="bold 15px sans-serif",G.textAlign="center",G.fillText("PIZZA",32,37)})}));H.add(A),["#1d4d2b","#3b1520","#8ad19a"].forEach((G,et)=>{H.add(new P(new Xt(.04,.04,.26,12).translate(3.5,1.03,-1-et*.12),ye(G,{roughness:.12}))),H.add(new P(new Xt(.015,.035,.1,10).translate(3.5,1.21,-1-et*.12),ye(G,{roughness:.12})))}),M(T(3.4,1.62,-2.7),T(3.4,1.62,-1.1),16,[_e.red,_e.green,_e.gold],.08,.02);for(let[G,et,zt,Qt,bt,L]of[[.9,0,-3.6,.6,.45,.5],[.9,.45,-3.6,.55,.4,.45],[1.6,0,-4.3,.5,.42,.45],[2.6,0,-5.4,.6,.45,.5],[2.6,.45,-5.4,.5,.4,.4]])t.add(new P(new lt(Qt,bt,L).translate(G,et+bt/2,zt),v));let I=i.room2,N=I[2],O=new Rt;O.position.set(-2.75,1.35,N+.06),t.add(O),O.add(new P(new Pe(1.5,1.1),new Re({color:"#1d2a4a"})));for(let[G,et,zt,Qt]of[[1.6,.06,0,.58],[1.6,.06,0,-.58],[.05,1.15,0,0]])O.add(new P(new lt(G,et,.06).translate(zt,Qt,.02),ye("#f2f2f2")));for(let G of[-1,1])O.add(new P(new lt(.4,1.5,.05).translate(G*.95,-.05,.08),ye("#7a1c24",{roughness:1})));let z=[];for(let G=0;G<18;G++){let et=Hn(40+G);z.push(new Pn(.012+et()*.02,6).translate(-.7+et()*1.4,-.5+et()*1,.01))}O.add(new P($t(z),new Re({color:"#dfe8ff"})));for(let G=0;G<9;G++){let et=-3.5+G*.19;M(T(et,2,N+.1),T(et,.85+G%3*.1,N+.1),7,[_e.white],0,.018)}let U=new P(new Pe(3.2,.4),new Ot({map:qE("MERRY XMAS"),transparent:!0,roughness:.9,side:Te}));U.position.set(-2.8,2.15,N+.08),t.add(U);let $=I[0]+.55,V=N+.6,ht=Ni(1.75,{snow:!1,seed:9});ht.group.position.set($,0,V),t.add(ht.group),s.push({obj:ht.group,glows:ht.glows});for(let[G,et,zt,Qt,bt,L,Tt]of[[.3,.22,.3,"#b71c1c","#f2c75c",.45,.25],[.36,.28,.3,"#1f6b3a","#e8e2d0",.6,-.15],[.24,.18,.24,"#2d4f9e","#f2c75c",.1,.55],[.28,.2,.28,"#f2c75c","#b71c1c",.55,.6]]){let D=M0(G,et,zt,Qt,bt);D.position.set($+L,0,V+Tt),D.rotation.y=L*3,t.add(D)}let Y=new Rt;Y.position.set(I[1]-.58,0,N+.9),t.add(Y),Y.add(new P(new lt(1.05,.3,1.8).translate(0,.15,0),ye("#6b4a32"))),Y.add(new P(new lt(1,.18,1.75).translate(0,.39,0),ye("#f3efe8"))),Y.add(new P(new lt(1.06,.1,1.25).translate(0,.52,.27),ye("#ffffff",{map:YE(),roughness:1}))),Y.add(new P(new lt(.7,.14,.36).translate(0,.55,-.66),ye("#f6f3ee")));let j=new Rt;j.position.set(-.15,.6,-.45),Y.add(j),j.add(new P(new xe(.12,12,10).scale(1,1.1,.9),ye("#8a5a36"))),j.add(new P(new xe(.08,12,10).translate(0,.17,.02),ye("#8a5a36"))),j.add(new P(new xe(.025,8,6).translate(0,.16,.1),new Re({color:"#ff2a2a"})));let ot=new Rt;ot.position.set(I[0]+.25,0,-3.65),ot.rotation.y=Math.PI/2,t.add(ot),ot.add(new P(new lt(1.2,.45,.4).translate(0,.225,0),ye("#3b2a20"))),ot.add(new P(new lt(1,.6,.05).translate(0,.8,0),ye("#111")));let St=$E(),Yt=new P(new Pe(.94,.53),new Re({map:St.tex,toneMapped:!1}));Yt.position.set(0,.8,.03),ot.add(Yt);for(let G=0;G<3;G++){let et=new Rt;et.position.set(-.4+G*.4,.36,.22),ot.add(et);let zt=G%2?"#1f6b3a":"#b71c1c";et.add(new P(new lt(.11,.2,.04).translate(0,-.1,0),ye(zt))),et.add(new P(new lt(.16,.08,.04).translate(.03,-.22,0),ye(zt))),et.add(new P(new lt(.13,.05,.05),ye("#f4f1ea")))}let q=new Rt;q.position.set(-3,0,-4.55),t.add(q),q.add(new P(new lt(1.3,.04,.8).translate(0,.34,0),ye("#c59a6a",{roughness:.5})));for(let[G,et]of[[-.58,-.34],[.58,-.34],[-.58,.34],[.58,.34]])q.add(new P(new lt(.05,.32,.05).translate(G,.16,et),ye("#a57a4e")));let X=Hn(12),rt=["#e53935","#fdd835","#1e88e5","#43a047","#fb8c00","#8e24aa"];for(let G=0;G<7;G++){let et=new P(new xe(.11,10,8).scale(1,.45,.75),ye(rt[G%6],{roughness:.35,metalness:.2}));et.position.set(-.45+G%4*.3+X()*.05,.4,-.2+Math.floor(G/4)*.32+X()*.05),et.rotation.y=X()*3,q.add(et)}q.add(new P(new Xt(.14,.09,.07,16).translate(.05,.39,.05),ye("#f2f2f2",{roughness:.3})));let gt=[];for(let G=0;G<18;G++)gt.push(new xe(.025,6,4).scale(1,.4,1).translate(.05+(X()-.5)*.18,.43+X()*.02,.05+(X()-.5)*.18));q.add(new P($t(gt),ye("#e3b45a"))),["#1d4d2b","#3b1520","#8ad19a","#5a3b1a"].forEach((G,et)=>{let zt=new Rt;zt.position.set(-.5+et*.32,.36,.3-et%2*.08),q.add(zt),zt.add(new P(new Xt(.04,.04,.22,12).translate(0,.11,0),ye(G,{roughness:.12,metalness:.15,transparent:!0,opacity:.92}))),zt.add(new P(new Xt(.015,.035,.1,10).translate(0,.27,0),ye(G,{roughness:.12})))});for(let G=0;G<4;G++)q.add(new P(new Xt(.035,.028,.08,10).translate(-.3+G*.22,.4,-.32),ye("#f7f4ef")));for(let[G,et]of[[-1,0],[0,-.72],[0,.72]])t.add(new P(new lt(.48,.07,.48).translate(q.position.x+G,.035,q.position.z+et),ye("#c7433f",{roughness:1})));let Q=new Rt;Q.position.set(I[0]+.75,.01,-3.25),Q.rotation.y=.3,t.add(Q),Q.add(new P(new lt(.7,.01,.7),ye("#e9d7a8",{roughness:1})));for(let G=0;G<4;G++){let et=new P(new Xt(.02,.02,.2,8).rotateZ(Math.PI/2),ye("#c89a62"));et.position.set(-.15+G*.1,.03,.2-G*.06),et.rotation.y=G,Q.add(et)}let Et=[[I[0]+.06,N+.06],[I[1]-.06,N+.06],[I[1]-.06,I[3]-.06],[I[0]+.06,I[3]-.06]];for(let G=0;G<4;G++){let[et,zt]=Et[G],[Qt,bt]=Et[(G+1)%4];M(T(et,Qn-.08,zt),T(Qt,Qn-.08,bt),Math.round(Math.hypot(Qt-et,bt-zt)*6),[_e.warm,_e.warm,_e.gold],.18)}s.push({obj:n,glows:e});let Wt=E0(s,.16,{twinkle:.35});n.add(Wt),n.add(new to("#ffe2bf","#4a3428",.75));let Bt=new hn("#ffd7a8",7,7,2);Bt.position.set(-.5,Qn-.25,-1.3),n.add(Bt);let ne=new hn("#ffcf94",9,8,2);ne.position.set(-2.6,Qn-.3,-4),n.add(ne);let Dt=new hn("#ffb36b",5,5,2);Dt.position.set($+.3,1.2,V+.3),n.add(Dt);let at=new hn("#ff8a3c",2.5,4,2);at.position.set(I[0]+.7,.8,-3.65),n.add(at);let vt=new hn("#fff0d8",3,4,2);vt.position.set(3.3,1.5,-1.6),n.add(vt);let Mt=new hn("#b9a6ff",1.2,4,2);return Mt.position.set(2.4,2,-4.4),n.add(Mt),{scene:n,group:t,spots:{\uC548\uC900\uD638:[-1.2,-2],\uC815\uC1A1\uC724:[-3.6,-5.45],\uCC44\uBA85\uC11D:[-3,-5.5]},update:G=>{St.draw(G),Wt.material.uniforms.uT.value=G,at.intensity=2.2+Math.sin(G*11)*.5+Math.sin(G*17)*.3},door:[-.9,0],table:[q.position.x,q.position.z]}}ce();Ae();var jf=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Gn=(n,t,e)=>{let s=jf((e-n)/(t-n));return s*s*(3-2*s)},KE='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>',v1=n=>({pts:n,minx:Math.min(...n.map(t=>t[0])),maxx:Math.max(...n.map(t=>t[0])),minz:Math.min(...n.map(t=>t[1])),maxz:Math.max(...n.map(t=>t[1]))}),I0=(n,t,e,s)=>v1([[n,e],[t,e],[t,s],[n,s]]),ZE=[[-2.5,0,4.7,0],[-2.5,-2.8,-2.5,0],[-4.7,-2.8,4.7,-2.8,[[-2.1,-1.3],[.75,1.65]]],[-4.7,-6,-4.7,-2.8],[-4.7,-6,-.85,-6],[-.85,-6,-.85,-2.8],[.2,-6.2,.2,-2.8],[.2,-6.2,4.7,-6.2],[4.7,-6.2,4.7,-2.8],[3.95,-2.8,3.95,0]],JE=[[-2.4,-1.5,-.43,-.05],[-.6,0,-2.75,-2.2],[.075,.525,-2.75,-2.29],[3.3,3.95,-2.75,-.85],[3.23,3.95,-.76,-.05],[-4.7,-3.55,-6,-4.8],[-1.96,-.9,-6,-4.2],[-3.65,-2.35,-4.95,-4.15],[-4.7,-4.2,-4.2,-3.1],[.6,1.2,-3.85,-3.35],[1.35,1.85,-4.53,-4.07],[2.3,2.9,-5.65,-5.15]],T1=JE.map(n=>I0(...n));for(let[n,t,e,s,i=[]]of ZE){let o=Math.abs(s-t)<1e-6,r=o?Math.min(n,e):Math.min(t,s),a=o?Math.max(n,e):Math.max(t,s),l=o?t:n,c=r;for(let[h,f]of[...i,[a,a]])h-c>.01&&T1.push(o?I0(c,h,l-.05,l+.05):I0(l-.05,l+.05,c,h)),c=f}var QE=[[-2.45,3.9,-2.75,-.05],[-4.65,-.9,-5.95,-2.85],[.25,4.65,-6.15,-2.85],[-2.1,-1.3,-2.87,-2.73],[.75,1.65,-2.87,-2.73]],ty=(n,t)=>QE.some(e=>n>=e[0]&&n<=e[1]&&t>=e[2]&&t<=e[3]),z0=(n,t)=>t<-2.95&&n<-.85&&n>-4.7,$f=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],y1=[[-1.7,-2.2],[-1.7,-3.6]],ey=new Set(["MeshStandardMaterial","MeshBasicMaterial","MeshLambertMaterial","MeshPhongMaterial"]),ny=new Ot().onBeforeCompile,w1=n=>n?n.getHexString():"",sy=n=>n.onBeforeCompile!==ny||n.customProgramCacheKey!==hs.prototype.customProgramCacheKey?n.uuid:[n.type,w1(n.color),w1(n.emissive),n.emissiveIntensity,n.roughness,n.metalness,n.map?.uuid,n.emissiveMap?.uuid,n.normalMap?.uuid,n.roughnessMap?.uuid,n.metalnessMap?.uuid,n.alphaMap?.uuid,n.aoMap?.uuid,n.lightMap?.uuid,n.envMap?.uuid,n.side,n.flatShading,n.vertexColors,n.fog,n.toneMapped,n.opacity,n.alphaTest,n.polygonOffset,n.polygonOffsetFactor,n.polygonOffsetUnits,n.depthWrite,n.depthTest,n.wireframe,n.blending,n.colorWrite,JSON.stringify(n.defines||{})].join(",");function b1(n,t){n.updateMatrixWorld(!0);let e=new Map,s=new Map;n.traverse(a=>{a.isMesh&&s.set(a.geometry,(s.get(a.geometry)||0)+1)});let i=a=>{for(let l=a;l;l=l.parent)if(t.has(l)||!l.visible)return!0;return!1};n.traverse(a=>{if(!a.isMesh||a.children.length||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!ey.has(a.material.type)||a.material.transparent||a.geometry.morphAttributes.position||i(a)||a.matrixWorld.determinant()<=0)return;let l=a.geometry,c=[sy(a.material),Object.keys(l.attributes).sort().join(","),l.index?"i":"n",a.renderOrder,a.castShadow,a.receiveShadow].join("|");e.has(c)||e.set(c,[]),e.get(c).push(a)});let o=0,r=0;for(let a of e.values()){if(o+=a.length,a.length<2){r++;continue}let l=$t(a.map(h=>{let f=h.geometry.clone().applyMatrix4(h.matrixWorld);return f.clearGroups(),f}));if(!l){r+=a.length;continue}let c=new P(l,a[0].material);c.renderOrder=a[0].renderOrder,c.matrixAutoUpdate=!1,n.add(c),r++;for(let h of a)h.parent.remove(h),s.get(h.geometry)===1?h.geometry.dispose():s.set(h.geometry,s.get(h.geometry)-1)}return[o,r]}function S1(n){let{renderer:t,camera:e,scene:s,room:i,me:o,guestIn:r,santas:a,santaK:l,T:c,solids:h,HOARD:f,stairY:d,home:u,questLine:p,ring:x,beacon:m,walk:g,cum:y,S_RING:w,S_DOOR:E,RING:b,pointAt:v,snowPts:M,glow:T,glowSmall:H,fill:A,drawMini:I,project:N,lbl:O,sayEl:z,hud:U,intro:$,endcard:V,questEl:ht,qDist:Y,whereEl:j,promptEl:ot,fade:St,miniWrap:Yt,clockT:q,toastEl:X,setStage:rt,bgm:gt}=n,Q=B=>document.getElementById(B);document.body.classList.add("game"),window.__gameOn=!0,!n.merged&&!window.__noMerge&&(n.merged=[b1(s,new Set([o.root,u.leaf,x,m,p.mesh,M])),b1(i.scene,new Set([r.root,...Object.values(a).map(B=>B.root)]))],window.__merged=n.merged);let Et=new WeakMap,Wt=(B,Z,nt)=>{Et.get(B)!==Z&&(Et.set(B,Z),nt?B.innerHTML=Z:B.textContent=Z)},Bt=()=>(innerWidth<innerHeight?60:50)+(D.inside?12:0),ne=()=>{let B=Math.min(1,innerWidth/470,innerHeight/720);rt(innerWidth/B,innerHeight/B,B,Math.min(2,(devicePixelRatio||1)*B))};ne(),addEventListener("resize",ne);let Dt=new T0(t.domElement),at=Dt.isTouch;Q("touch").classList.toggle("hidden",!at),document.body.classList.toggle("touch-ui",at),ot.addEventListener("click",()=>Dt.pressed.add("f"));let vt=Q("help"),Mt=Q("aim"),Ut=Q("qlist");vt.innerHTML="\uC67C\uCABD\uC744 \uB04C\uC5B4 \uAC77\uAE30 \xB7 \uC624\uB978\uCABD\uC744 \uB04C\uC5B4 \uBC29\uD5A5 \xB7 \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uD655\uB300<br><b>F</b> \uC0C1\uD638\uC791\uC6A9 \xB7 <b>\u2912</b> \uC810\uD504 \xB7 <b>\uB2EC\uB9AC\uAE30</b> \uCF1C\uACE0 \uB044\uAE30";let Ct=h.map(B=>({pts:B.pts,minx:B.box[0],minz:B.box[1],maxx:B.box[2],maxz:B.box[3],top:B.top}));{let[B,Z]=f,nt=Math.hypot(Z[0]-B[0],Z[1]-B[1]),it=-(Z[1]-B[1])/nt*.15,pt=(Z[0]-B[0])/nt*.15;Ct.push(v1([[B[0]+it,B[1]+pt],[Z[0]+it,Z[1]+pt],[Z[0]-it,Z[1]-pt],[B[0]-it,B[1]-pt]]))}let G=(B,Z,nt)=>it=>B>it.minx-nt&&B<it.maxx+nt&&Z>it.minz-nt&&Z<it.maxz+nt,et={terrain:{heightAt:(B,Z)=>c.heightAt(B,Z),x0:c.x0,z0:c.z0,w:(c.nx-1)*c.step,d:(c.nz-1)*c.step},groundAt:(B,Z,nt)=>{let it=c.heightAt(B,Z),pt=d(B,Z);return pt-it<.02?it:nt===void 0||pt<=nt+.45?pt:it},grid:{query:(B,Z,nt)=>Ct.filter(G(B,Z,nt))},isBlocked:(B,Z)=>Ct.find(nt=>nt.top&&G(B,Z,0)(nt)&&fo(B,Z,nt.pts))||null},zt=()=>Object.entries(a).filter(([B])=>!(B==="\uC548\uC900\uD638"&&Nt())).map(([,B])=>{let{x:Z,z:nt}=B.root.position;return I0(Z-.22,Z+.22,nt-.22,nt+.22)}),Qt={terrain:{heightAt:()=>0,x0:-100,z0:-100,w:200,d:200},groundAt:()=>0,grid:{query:(B,Z,nt)=>T1.concat(zt()).filter(G(B,Z,nt))},isBlocked:(B,Z)=>ty(B,Z)?null:{top:99}},bt=new S0(et,{},{shadows:!1}),L=new Ba(e,et),Tt=new Ba(e,Qt);Dt.lockOK=()=>!D.busy&&D.card<=0&&!D.qlist;let D={t:0,inside:!1,stage:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,auto:!1,qlist:!1,fp:!1};window.__game=D,window.__player=bt,window.__renderer=t,window.__camPos=()=>e.position,window.__T={at:Ce,probe:(B,Z)=>{let[nt,it]=Ce(B,Z);return[+c.heightAt(nt,it).toFixed(2),+d(nt,it).toFixed(2)]},ring:b,up:Math.atan2(tn[0],tn[1]),toDoor:Math.atan2(We[0],We[1]),aim:B=>{bt.heading=B,(D.inside?Tt:L).yaw=B+Math.PI}};for(let B of X.children)B.style.display="none";V.querySelector(".ec-btns")||V.querySelector(".ec-card").insertAdjacentHTML("beforeend",'<div class="ec-btns"><button id="ec-stay" class="gold">\uACC4\uC18D \uB458\uB7EC\uBCF4\uAE30</button><button id="ec-again">\uCC98\uC74C\uBD80\uD130</button></div>'),Q("ec-stay").onclick=()=>{D.card=-1},Q("ec-again").onclick=()=>Jt();let Zt=[["\uC900\uD638\uB124 \uC0AC\uC800 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uD30C\uD2F0","\uB099\uC6D0\uAD50\uD68C \uC55E\uC5D0\uC11C \uC624\uB974\uB9C9\uC744 \uC62C\uB77C \uC548\uC900\uD638 \uC0AC\uC800\uB85C"],["\uC900\uD638\uB124 \uCCA0\uBB38 \uC5F4\uAE30","\uD3B8\uC9D1\uC0F5 \uC606 \uB3CC\uACC4\uB2E8\uC744 \uC62C\uB77C \uAC80\uC740 \uCCA0\uBB38 \uC55E\uC5D0\uC11C F"],["\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30","\uBCF5\uB3C4\uC5D0\uC11C \uAE30\uB2E4\uB9AC\uB294 \uC548\uC900\uD638\uC5D0\uAC8C \uAC00\uC11C F"],["\uBC292 \uD30C\uD2F0\uC5D0 \uD569\uB958\uD558\uAE30","\uC548\uC900\uD638\uB97C \uB530\uB77C \uC67C\uCABD \uC704 \uBC292\uB85C"],["\uD30C\uD2F0 \uC785\uC7A5 \uC644\uB8CC","\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4!"]];function mt(B){D.auto&&B!==D.stage&&W(!1,"",!0),D.stage=B,ht.style.opacity=1,Q("q-title").textContent=Zt[B][0],Q("q-desc").textContent=Zt[B][1],ht.classList.toggle("done",B===4),Ut.querySelector("ol").innerHTML=Zt.slice(0,4).map(([Z,nt],it)=>`<li class="${it<B?"ok":it===B?"now":""}"><b>${Z}</b><span>${nt}</span></li>`).join("")}function me(B,Z,nt="",it=2.4){let pt=document.createElement("div");pt.className="toast deco "+nt,pt.innerHTML=`${KE}${B?`<div class="t-k">${B}</div>`:""}<div class="t-m">${Z}</div>`,X.appendChild(pt),D.toasts.push({el:pt,t0:D.t,d:it})}function qt(B,Z,nt){D.inside=!1,bt.world=et,bt.ch=o,bt.obj=o.root,bt.radius=.38,bt.vy=0,bt.speed=0,bt.onGround=!0,bt.place(B,Z,nt),L.yaw=nt+Math.PI,L.cur=L.dist,L.target.set(B,bt.pos.y+1.6,Z)}function Jt(){for(let pt of D.toasts)pt.el.remove();Object.assign(D,{t:0,busy:null,talkT:-1,partyT:-1,card:0,toasts:[],bubble:null,started:!1,qlist:!1}),W(!1,"",!0);let[B,Z]=g[0],[nt,it]=g[1];qt(B,Z,Math.atan2(nt-B,it-Z)),u.leaf.rotation.y=0,u.doorLight.intensity=0;for(let[pt,At]of Object.entries(a)){let[wt,Ee]=i.spots[pt];At.root.position.set(wt,0,Ee)}D.fp&&Pt(!1),mt(0),Dt.enabled=!0}function C(B,Z,nt){let it={s:0,d:1e9};for(let pt=1;pt<g.length&&y[pt-1]<nt;pt++){let At=g[pt-1],wt=g[pt],Ee=wt[0]-At[0],Ie=wt[1]-At[1],Ue=Ee*Ee+Ie*Ie,he=jf(((B-At[0])*Ee+(Z-At[1])*Ie)/(Ue||1)),$e=Math.hypot(B-At[0]-Ee*he,Z-At[1]-Ie*he);$e<it.d&&(it={s:Math.min(nt,y[pt-1]+Math.sqrt(Ue)*he),d:$e})}return it}let S=()=>{let{x:B,z:Z}=bt.pos;if(!D.inside){if(D.stage>1)return null;let nt=D.stage===0?w:E,it=C(B,Z,nt),pt=[[B,Z]];for(let At=it.s+.5;At<nt;At+=.5)pt.push(v(At));return pt.push(v(nt)),D.stage===1&&pt.push([u.doorPos.x-We[0]*.5,u.doorPos.z-We[1]*.5]),pt}return D.stage===2?[[B,Z],[a.\uC548\uC900\uD638.root.position.x,a.\uC548\uC900\uD638.root.position.z]]:D.stage===3?[[B,Z],...Z<-2.85?y1.slice(1):y1]:null};function W(B=!D.auto,Z="",nt=!1){B&&!S()&&(me("","\u{1F9ED} \uB530\uB77C\uAC08 \uAE38\uC774 \uC5C6\uC5B4\uC694","mini",2.2),B=!1),B!==D.auto&&(D.auto=B,bt.auto=null,nt||me("",B?"\u{1F9ED} \uB178\uB780 \uAE38 \uC790\uB3D9 \uB530\uB77C\uAC00\uAE30 \uCF2C \xB7 \uB6F0\uC5B4\uC11C \uAC00\uC694 \xB7 G \uB85C \uB044\uAE30":`\u{1F9ED} \uC790\uB3D9 \uB530\uB77C\uAC00\uAE30 \uB054${Z?` (${Z})`:""}`,"mini",2.2))}function yt(){let B=Dt.move(),Z=S();if(Dt.enabled&&Math.hypot(B.x,B.y)>.3)return W(!1,"\uC9C1\uC811 \uC6C0\uC9C1\uC784");if(!Z)return W(!1,"\uAE38 \uC548\uB0B4\uAC00 \uB05D\uB0A8");let{x:nt,z:it}=bt.pos,pt=Z[Z.length-1];if(Math.hypot(pt[0]-nt,pt[1]-it)<(D.inside?D.stage===2?1.3:.9:.6))return bt.auto=null,W(!1,"\uB3C4\uCC29");let At=D.inside?1:1.6,wt=nt,Ee=it;for(let Ue=1;Ue<Z.length&&At>0;Ue++){let he=Math.hypot(Z[Ue][0]-wt,Z[Ue][1]-Ee);he>=At?(wt+=(Z[Ue][0]-wt)*At/he,Ee+=(Z[Ue][1]-Ee)*At/he,At=0):(At-=he,wt=Z[Ue][0],Ee=Z[Ue][1])}let Ie=Math.hypot(wt-nt,Ee-it)||1;bt.auto=[(wt-nt)/Ie,(Ee-it)/Ie]}function dt(B){D.busy={kind:B,t0:D.t,swapped:!1},bt.speed=0,Dt.enabled=!1,Dt.locked&&document.exitPointerLock(),W(!1,"",!0)}function It(){let B=D.busy;if(!B){St.style.opacity=0;return}let Z=D.t-B.t0;if(B.kind==="in"&&!B.swapped&&(u.leaf.rotation.y=1.45*Gn(0,.5,Z),u.doorLight.intensity=30*Gn(0,.4,Z)),St.style.opacity=Gn(.3,.8,Z)*(1-Gn(.85,1.35,Z)),Z>=.8&&!B.swapped)if(B.swapped=!0,B.kind==="in"){D.inside=!0,bt.world=Qt,bt.ch=r,bt.obj=r.root,bt.radius=.25,bt.vy=0,bt.speed=0,bt.onGround=!0;let nt=Math.atan2(-.35,-1.45);bt.place(-.85,-.55,nt),Tt.yaw=nt+Math.PI,Tt.cur=2,Tt.target.set(-.85,1.6,-.55),D.stage<2&&(mt(2),me("NEW QUEST","\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30","quest")),D.fpOut=D.fp,D.fp||Pt(!0),u.leaf.rotation.y=0,u.doorLight.intensity=0}else{let[nt,it]=Ce(Vt.x,Tn.n);qt(nt,it,Math.atan2(-We[0],-We[1])),D.fp!==!!D.fpOut&&Pt(!!D.fpOut)}Z>1.35&&(D.busy=null,Dt.enabled=!0)}let Nt=()=>D.talkT>=0&&D.t>D.talkT+2.2&&D.t<D.talkT+5;function ct(B,Z,nt,it){let pt=[0];for(let zn=1;zn<B.length;zn++)pt.push(pt[zn-1]+Math.hypot(B[zn][0]-B[zn-1][0],B[zn][1]-B[zn-1][1]));let At=pt[pt.length-1],wt=jf((it-Z)/(nt-Z)),Ee=wt*wt*(3-2*wt)*At,Ie=1;for(;Ie<pt.length-1&&pt[Ie]<Ee;)Ie++;let Ue=B[Ie-1],he=B[Ie],$e=(Ee-pt[Ie-1])/(pt[Ie]-pt[Ie-1]||1);return{x:Ue[0]+(he[0]-Ue[0])*$e,z:Ue[1]+(he[1]-Ue[1])*$e,yaw:Math.atan2(he[0]-Ue[0],he[1]-Ue[1]),speed:6*wt*(1-wt)*At/(nt-Z),moving:it>Z&&it<nt}}let ft=new Map;function Pt(B){D.fp=B;for(let Z of[L,Tt])B?(ft.set(Z,Z.pitch),Z.pitch=.05,Z.minPitch=-1.1):(Z.minPitch=-.15,Z.pitch=ft.get(Z)??.32);B||(o.root.visible=r.root.visible=!0),me("",B?"\u{1F441} 1\uC778\uCE6D \uC2DC\uC810 \xB7 V \uB85C \uB3CC\uC544\uAC00\uAE30":"\u{1F441} 3\uC778\uCE6D \uC2DC\uC810","mini",1.8)}let k=new R;function ut(B,Z){if(D.auto&&bt.auto){let nt=Math.atan2(Math.sin(bt.heading+Math.PI-B.yaw),Math.cos(bt.heading+Math.PI-B.yaw));B.yaw+=nt*Math.min(1,Z*4)}k.set(Math.sin(B.yaw)*Math.cos(B.pitch),Math.sin(B.pitch),Math.cos(B.yaw)*Math.cos(B.pitch)),e.position.set(bt.pos.x,bt.pos.y+1.55,bt.pos.z),e.lookAt(e.position.x-k.x,e.position.y-k.y,e.position.z-k.z),bt.obj.visible=!1}let st=(B,Z,nt,it=1)=>{let At=Math.atan2(Z-B.root.position.x,nt-B.root.position.z)-B.root.rotation.y;At=Math.atan2(Math.sin(At),Math.cos(At)),B.root.rotation.y+=At*it},kt=performance.now();function _t(B){let Z=Math.min(.05,(B-kt)/1e3);kt=B,D.t+=Z;let nt=D.t;Dt.enabled&&D.card<=0&&((Dt.consume("g")||Dt.consume("\u314E"))&&W(),(Dt.consume("q")||Dt.consume("\u3142"))&&(D.qlist=!D.qlist),(Dt.consume("m")||Dt.consume("\u3161"))&&Yt.classList.toggle("big"),(Dt.consume("v")||Dt.consume("\u314D"))&&Pt(!D.fp)),Dt.consume("escape")&&(D.qlist=!1,Yt.classList.remove("big")),D.qlist&&Dt.locked&&document.exitPointerLock(),Ut.classList.toggle("hidden",!D.qlist),D.auto&&yt();let it=D.inside?Tt:L;bt.update(Z,Dt,it.moveYaw),It();let{x:pt,z:At}=bt.pos,wt=null;if(D.inside){let he=a.\uC548\uC900\uD638;if(D.talkT<0)he.root.position.set($f[0][0],0,$f[0][1]),st(he,pt,At,Math.min(1,Z*6)),Bi(he,nt,Math.hypot(he.root.position.x-pt,he.root.position.z-At)<4?.55:0,0);else{let rn=ct($f,D.talkT+2.2,D.talkT+5,nt);he.root.position.set(rn.x,0,rn.z),rn.moving?(he.root.rotation.y=rn.yaw,he.phase=nt*7,Da(he,rn.speed,0)):(st(he,pt,At,Math.min(1,Z*5)),Bi(he,nt,D.partyT>=0?Gn(D.partyT,D.partyT+.4,nt)*.9:0,0))}for(let rn of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"]){let ms=a[rn];D.partyT>=0?(st(ms,pt,At,Math.min(1,Z*5)),Bi(ms,nt,Gn(D.partyT,D.partyT+.4,nt)*.9,l[rn])):(Fa(ms,nt,l[rn]),z0(pt,At)&&st(ms,pt,At,Math.min(1,Z*3)))}let $e=Math.hypot(he.root.position.x-pt,he.root.position.z-At);if(!D.busy&&D.stage===2&&$e<1.6&&(wt="\uC548\uC900\uD638\uC5D0\uAC8C \uC778\uC0AC\uD558\uAE30",Dt.consume("f")&&(D.talkT=nt,D.bubble={who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?",t0:nt,d:2.4},mt(3))),!D.busy&&!wt&&At>-.85&&pt>-1.5&&pt<-.3&&(wt="\uBC16\uC73C\uB85C \uB098\uAC00\uAE30",Dt.consume("f")&&dt("out")),D.stage===3&&z0(pt,At)&&D.partyT<0&&(D.partyT=nt,mt(4),me("QUEST COMPLETE","\uD30C\uD2F0 \uC785\uC7A5","done",2.4),D.bubble={who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}",t0:nt+.6,d:2.2}),D.partyT>=0&&D.card===0&&nt>D.partyT+3.2&&(D.card=1,Dt.locked&&document.exitPointerLock(),Dt.enabled=!1),Tt.update(Z,Dt,bt.pos),e.position.y>2.3){let rn=(2.3-Tt.target.y)/(e.position.y-Tt.target.y);e.position.lerpVectors(Tt.target,e.position,Math.max(.15,rn)),e.lookAt(Tt.target)}D.fp&&ut(Tt,Z),e.fov!==Bt()&&(e.fov=Bt(),e.updateProjectionMatrix());let[zn,Zs]=[u.doorPos.x,u.doorPos.z],gi=`in|${bt.heading.toFixed(2)}`;gi!==D.miniKey&&(D.miniKey=gi,I(zn,Zs,bt.heading,w)),Y.style.display="none",Wt(j,z0(pt,At)?"\uBC292 \xB7 \uD30C\uD2F0 \uBC29":pt>.2&&At<-2.85?"\uBC291":pt>1.9?"\uBD80\uC5CC":"\uC548\uC900\uD638 \uC0AC\uC800 \xB7 \uBCF5\uB3C4"),i.update(nt)}else{let he=D.stage===0?w:E,$e=C(pt,At,he);if(p.mesh.visible=D.stage<=1&&nt>2.4,p.mesh.visible){let ms=Array.from({length:Math.ceil((he-$e.s)/1.5)+1},(W0,wo)=>v(Math.min(he,$e.s+1.2+wo*1.5)));$e.d>2&&ms.unshift([pt,At]);let xr=`${$e.s.toFixed(1)}|${$e.d>2?`${pt.toFixed(1)},${At.toFixed(1)}`:""}|${he}`;xr!==D.lineKey&&(D.lineKey=xr,p.set(ms)),p.tex.offset.y=-nt*1.4}let zn=Math.sin(nt*1e3/300);x.visible=D.stage===0,x.material.opacity=.62+zn*.18,x.scale.setScalar(1+zn*.04);let Zs=Math.hypot(b[0]-pt,b[1]-At);m.visible=D.stage===0&&Zs>2.5,m.material.opacity=(.22+zn*.08)*Math.min(1,Math.max(.4,(Zs-2.5)/30)),D.stage===0&&Zs<2&&(mt(1),me("QUEST COMPLETE","\uC900\uD638\uB124 \uC0AC\uC800 \uB3C4\uCC29","done")),D.stage===0?(Y.style.display="",Wt(Y,`\uB0A8\uC740 \uAC70\uB9AC <b class="gold-text">${Math.round(Math.max(0,w-$e.s)+Math.max(0,$e.d-1.5))}m</b> \xB7 \uC624\uB974\uB9C9`,!0)):Y.style.display="none";let gi=bt.pos.y>u.H2-.4;!D.busy&&gi&&Math.hypot(u.doorPos.x-pt,u.doorPos.z-At)<1.3&&(wt="\uC900\uD638\uB124 \uC0AC\uC800 \uB4E4\uC5B4\uAC00\uAE30",Dt.consume("f")&&dt("in")),L.update(Z,Dt,bt.pos),D.fp&&ut(L,Z),e.fov!==Bt()&&(e.fov=Bt(),e.updateProjectionMatrix());let rn=`${pt.toFixed(1)}|${At.toFixed(1)}|${bt.heading.toFixed(2)}|${D.stage}`;rn!==D.miniKey&&(D.miniKey=rn,I(pt,At,bt.heading,D.stage===0?$e.s:w)),Wt(j,Zs<14||gi?"\uC548\uC900\uD638 \uC0AC\uC800":"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38"),M.material.uniforms.uT.value=nt,M.material.uniforms.uCenter.value.copy(e.position),M.material.uniforms.uSize.value=t.domElement.height/(2*Math.tan(Ii.degToRad(e.fov/2))),T.material.uniforms.uT.value=nt,H.material.uniforms.uT.value=nt,A.position.copy(e.position).add(new R(0,1,0))}e.updateMatrixWorld();for(let[he,$e]of Object.entries(a)){let zn=Math.hypot($e.root.position.x-pt,$e.root.position.z-At);N($e.root.position,2.25,O[he],D.inside&&D.card<=0&&(he==="\uC548\uC900\uD638"||z0(pt,At)||zn<3.5))}let Ee=D.bubble&&nt>=D.bubble.t0&&nt<D.bubble.t0+D.bubble.d?D.bubble:null;Ee&&D.inside?(z.textContent=Ee.text,z.classList.add("on"),N(a[Ee.who].root.position,2.62,z,!0)):(z.classList.remove("on"),z.style.opacity=0),U.style.opacity=Gn(1.8,2.4,nt)*(D.card>0?0:1),$.classList.toggle("hidden",nt>2.9),$.style.opacity=Gn(.1,.5,nt)*(1-Gn(2.2,2.8,nt)),$.style.transform=`translateY(${-Gn(2,2.8,nt)*30}px)`,nt>2.6&&!D.started&&(D.started=!0,me("LOCATION","\uC5F0\uD76C\uB3D9 \xB7 \uB099\uC6D0\uAD50\uD68C \uC55E"),me("NEW QUEST",Zt[0][0],"quest",2.8)),vt.style.opacity=at?Gn(2.4,2.9,nt)*(1-Gn(12,13,nt)):0,Mt.classList.toggle("off",D.card>0||D.qlist||!!D.busy);let Ie=1378+Math.floor(nt/20);Wt(q,`${String(Math.floor(Ie/60)%24).padStart(2,"0")}:${String(Ie%60).padStart(2,"0")}`),ot.classList.toggle("hidden",!wt),wt&&Wt(Q("prompt-t"),wt),ot.classList.toggle("press",Dt.keys.has("f"));for(let he of D.toasts){let $e=Gn(he.t0,he.t0+.25,nt)*(1-Gn(he.t0+he.d-.35,he.t0+he.d,nt));he.el.style.opacity=$e,he.el.style.transform=`translateY(${(1-Gn(he.t0,he.t0+.3,nt))*14}px)`,nt>he.t0+he.d&&he.el.remove()}D.toasts=D.toasts.filter(he=>nt<=he.t0+he.d),D.card>0&&(D.card=Math.min(1.8,D.card+Z)),D.card<0&&!Dt.enabled&&!D.busy&&(Dt.enabled=!0);let Ue=D.card>0?Gn(1,1.8,D.card):0;V.classList.toggle("hidden",Ue<=.001),V.style.opacity=Ue,V.querySelector(".ec-card").style.transform=`translateY(${(1-Ue)*40}px)`,Dt.endFrame(),t.render(D.inside?i.scene:s,e),requestAnimationFrame(_t)}Jt(),gt.loop=!0,gt.volume=.55,gt.currentTime=0,gt.play().catch(()=>{}),requestAnimationFrame(B=>{kt=B,_t(B)})}var Sn=n=>document.getElementById(n),Wa=new URLSearchParams(location.search),Jf=30.4,qa=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Oe=(n,t,e)=>{let s=qa((e-n)/(t-n));return s*s*(3-2*s)},Oa=(n,t,e)=>n+(t-n)*e,iy=Sn("scene"),Ks=new qc({canvas:iy,antialias:!0,preserveDrawingBuffer:Wa.has("noauto")}),Xa=540,O0=960,ru=()=>Math.min(innerWidth/540,innerHeight/960);function oy(n,t,e,s){Xa=n,O0=t;let i=Sn("stage");i.style.width=`${n}px`,i.style.height=`${t}px`,document.documentElement.style.setProperty("--k",e),Ks.setPixelRatio(s),Ks.setSize(n,t,!1),mn.aspect=n/t,mn.updateProjectionMatrix()}Ks.setPixelRatio(+(Wa.get("dpr")||Math.min(2.5,(devicePixelRatio||1)*ru())));Ks.setSize(Xa,O0,!1);Ks.outputColorSpace=re;Ks.toneMapping=ca;Ks.toneMappingExposure=1.15;var Me=new ji,mn=new Dn(58,Xa/O0,.1,2500);Me.fog=new Br("#232533",.014);var C1=Vp(),mr=C1.material.uniforms;mr.top.value.set("#0a1022");mr.horizon.value.set("#3a3548");mr.bottom.value.set("#1b2032");mr.sunDir.value.set(.3,-.4,.2).normalize();mr.cloud.value=.92;mr.stars.value=0;Me.add(C1);Me.add(new to("#7a84a6","#4a4048",.55));var H1=new aa("#a9b9ff",.45);H1.position.set(-40,80,-30);Me.add(H1);await Promise.all(["700 40px Cinzel","800 40px Hahmlet","600 20px Hahmlet"].map(n=>document.fonts.load(n))).catch(()=>{});var gr=await fetch("./xmas/scene.json").then(n=>n.json()),yn=new p0(gr.terrain),ry=gr.meta.church_front;{let{x0:n,z0:t,step:e,nx:s,nz:i}=yn,o=2,r=Math.floor((s-1)*e/o)+1,a=Math.floor((i-1)*e/o)+1,l=new Float32Array(r*a*3),c=new Float32Array(r*a*3),h=[],f=Hn(7),d=new Lt("#dde4ee"),u=new Lt("#7d7f7c");for(let x=0;x<a;x++)for(let m=0;m<r;m++){let g=n+m*o,y=t+x*o,w=x*r+m;l[w*3]=g,l[w*3+1]=yn.heightAt(g,y)-.02,l[w*3+2]=y;let E=d.clone().lerp(u,.04+f()*.1);c.set([E.r,E.g,E.b],w*3)}for(let x=0;x<a-1;x++)for(let m=0;m<r-1;m++){let g=x*r+m;h.push(g,g+r,g+1,g+1,g+r,g+r+1)}let p=new te;p.setAttribute("position",new be(l,3)),p.setAttribute("color",new be(c,3)),p.setIndex(h),p.computeVertexNormals(),Me.add(new P(p,new Ot({vertexColors:!0,roughness:.95})))}var z1=Yp({roads:gr.roads},yn);Me.add(z1);{let n=z1.children.find(t=>t.material?.roughness===.8);Me.add(new P(m0(Ff,2.8,yn,.09),n.material))}var hr=gr.buildings.find(n=>n.church);hr&&Object.assign(hr,{floors:2,fh:3.6,spec:"stucco"});for(let n of Df)n.home&&(n.spec="villaCShop");var au=gr.buildings.concat(Df),U0=$p(au,yn,{night:1.25});Me.add(U0.group);var Qf=U0.info.find(n=>n.b.home),ln=r1(yn,Qf);Me.add(ln.group);var Ls=[],Fi=[0,0,0],F0=[0,0],Oi=[1,0];if(hr){let n=U0.info.find(u=>u.b===hr),t=hr.pts[1],e=hr.pts[2],s=[(t[0]+e[0])/2,(t[1]+e[1])/2],i=Math.hypot(e[0]-t[0],e[1]-t[1]),o=[(e[1]-t[1])/i,-(e[0]-t[0])/i];F0=s,Oi=o;let r=Math.atan2(o[0],o[1]),a=t1(3.6);a.group.position.set(s[0]-o[0]*1,n.top+.1,s[1]-o[1]*1),a.group.rotation.y=r,Me.add(a.group),Ls.push({obj:a.group,glows:a.glows});let l=new hn("#ff3a3a",30,30,2);l.position.set(s[0]+o[0]*1.5,n.top+2,s[1]+o[1]*1.5),Me.add(l),Fi=[s[0]-o[0]*1,n.top+2,s[1]-o[1]*1];let c=document.createElement("canvas");c.width=640,c.height=160;let h=c.getContext("2d");h.fillStyle="#16264d",h.fillRect(0,0,640,160),h.strokeStyle="#f3efe6",h.lineWidth=6,h.strokeRect(10,10,620,140),h.fillStyle="#ffffff",h.font='800 92px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u271D \uB099\uC6D0\uAD50\uD68C",320,84);let f=new ge(c);f.colorSpace=re;let d=new P(new Pe(4.4,1.1),new Re({map:f}));d.position.set(s[0]+o[0]*.08,n.base+4.9,s[1]+o[1]*.08),d.rotation.y=r,Me.add(d)}{let n=document.createElement("canvas");n.width=512,n.height=96;let t=n.getContext("2d");t.fillStyle="#f3efe6",t.fillRect(0,0,512,96),t.fillStyle="#1c1c1c",t.font='600 50px "Pretendard Variable", "Noto Sans CJK KR", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("REFLECTION STORE",256,50);let e=new ge(n);e.colorSpace=re;let s=new P(new lt(3,.56,.12),[0,0,0,0,new Re({map:e}),new Ot({color:"#333"})].map((a,l)=>a||new Ot({color:"#2c2c2c"}))),[i,o]=Ce(14,.25);s.position.set(i,Qf.base+2.55,o),s.rotation.y=Math.atan2(-tn[0],-tn[1]),Me.add(s);let r=new hn("#fff0d8",6,6,2);r.position.set(i-tn[0]*.8,Qf.base+2.2,o-tn[1]*.8),Me.add(r)}var $s=[];for(let n of[-6,9,28]){let[t,e]=Ce(n,.6),s=Zp(t,yn.heightAt(t,e),e,y0+Math.PI/2);Me.add(s.group),$s.push(s)}for(let n=0;n<$s.length-1;n++)Me.add(Bf($s[n].top,$s[n+1].top,.6)),Me.add(Bf($s[n].mid,$s[n+1].mid,.8));for(let n of $s){let t=new hn("#ffc77f",120,30,2);t.position.copy(n.lamp).add(new R(0,-.3,0)),Me.add(t),Ls.push({obj:Me,glows:[{p:[n.lamp.x,n.lamp.y-.05,n.lamp.z],c:"#ffe3b0",ph:0}]})}{let[n,t]=Ce(5.5,11.2),e=yn.heightAt(n,t)+3.3,s=new hn("#ffd29a",40,14,2);s.position.set(n,e,t),Me.add(s),Ls.push({obj:Me,glows:[{p:[n,e,t],c:"#ffe3b0",ph:0}]})}var I1=(()=>{let n=[-58.4,37.9],t=[-12.7,2],e=Math.hypot(t[0]-n[0],t[1]-n[1]),s=[(t[0]-n[0])/e,(t[1]-n[1])/e],i=[s[1],-s[0]],o=([c,h])=>(c-n[0])*s[0]+(h-n[1])*s[1],r=c=>[n[0]+s[0]*c+i[0]*1.2,n[1]+s[1]*c+i[1]*1.2],a=o(ry),l=o([-18.6,3.6]);return[r(a),r(a+(l-a)/3),r(a+(l-a)*2/3),r(l)]})(),lu=[];{let n=[-50.5,22],t=[-17,-3.5],e=[t[0]-n[0],t[1]-n[1]],s=Math.hypot(...e),i=[-e[1]/s,e[0]/s],o=[];for(let r=0;r<=10;r++)o.push([n[0]+e[0]*r/10-i[0]*6.5,n[1]+e[1]*r/10-i[1]*6.5]);Me.add(Jp(o,yn,3.2)),lu.push(o[0],o[10])}for(let[n,t,e]of[[-18,-1.4,"#2b3340"],[22,-1.4,"#7c8792"]]){let[s,i]=Ce(n,t),o=Qp(e);o.position.set(s,yn.heightAt(s,i),i),o.rotation.y=y0,Me.add(o)}{let n=Hn(31),t=[],e=[],s=[],i=(l,c)=>au.some(h=>fo(l,c,h.pts)),o=Ce(0,0),r=0;for(let l=0;l<2400&&r<260;l++){let c=-10+n()*140,h=-110+n()*110;if((c-o[0])*tn[0]+(h-o[1])*tn[1]<14||i(c,h)||c<30&&h>-20)continue;let d=yn.heightAt(c,h),u=5+n()*6,p=1.4+n()*1.2;t.push(new Xt(.15,.22,u*.4,6).translate(c,d+u*.2,h)),e.push(new cn(p,u*.75,8).translate(c,d+u*.62,h)),s.push(new cn(p*.7,u*.28,8).translate(c,d+u*.86,h)),r++}let{mergeGeometries:a}=await Promise.resolve().then(()=>(Ae(),_p));Me.add(new P(a(t),new Ot({color:"#4b3a2c",roughness:.9}))),Me.add(new P(a(e),new Ot({color:"#23402f",roughness:.9}))),Me.add(new P(a(s),new Ot({color:"#e6ecf3",roughness:.95})))}{let n=za.slice();for(let p=0;p<n.length-1;p++){let[x,m]=n[p],[g,y]=n[p+1],w=[g-x,y-m],E=Math.hypot(...w),b=[-w[1]/E,w[0]/E],v=1.9,M=new R(x+b[0]*v,yn.heightAt(x,m)+3.4,m+b[1]*v),T=new R(g-b[0]*v,yn.heightAt(g,y)+3.4,y-b[1]*v),H=ui(M,T,{n:18,sag:.35,colors:[_e.warm,_e.warm,_e.gold]});Me.add(H.group),Ls.push({obj:Me,glows:H.glows})}for(let p=0;p<$s.length-1;p++){let x=$s[p].mid.clone().add(new R(0,-.9,0)),m=$s[p+1].mid.clone().add(new R(0,-.9,0)),g=ui(x,m,{n:30,sag:1,colors:[_e.red,_e.gold,_e.green,_e.blue]});Me.add(g.group),Ls.push({obj:Me,glows:g.glows})}let[t,e,s,i]=ln.rail;for(let[p,x,m]of[[t,e,26],[s,i,8]]){let g=ui(p.clone().add(new R(0,.05,0)),x.clone().add(new R(0,.05,0)),{n:m,sag:.08,colors:[_e.red,_e.green,_e.gold,_e.warm]});Me.add(g.group),Ls.push({obj:Me,glows:g.glows})}let o=Ca(.22);o.group.position.set(ln.leafW/2,1.2,.06),ln.leaf.add(o.group),Ls.push({obj:o.group,glows:o.glows});let[r,a]=Ce(7.3,3.4),l=Ni(2.4,{seed:3});l.group.position.set(r,ln.lotY-.05,a),Me.add(l.group),Ls.push({obj:l.group,glows:l.glows});let c=new hn("#ffd29a",26,16,2);c.position.copy(ln.lamp),Me.add(c),Ls.push({obj:Me,glows:[{p:[ln.lamp.x,ln.lamp.y+.16,ln.lamp.z],c:"#ffe2b0",ph:0,big:!0}]});let[h,f]=Ce(-3.2,.6),d=x0(1);d.position.set(h,yn.heightAt(h,f),f),d.rotation.y=y0+.6,Me.add(d);let u=new hn("#ffcf94",0,7,2);u.position.copy(ln.doorPos).add(new R(-We[0]*.8,1.6,-We[1]*.8)),Me.add(u),ln.doorLight=u}var G0=U0.info.map(n=>({pts:n.b.pts,top:n.top,box:n.b.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])}));{let n=s1(Me,yn,{road:I1,alley:za,solids:G0,hoard:lu,skip:[[...Ce(-3.2,.6),1.2],[...Ce(Vt.x,-1.6),2.3]]});Ls.push({obj:Me,glows:n.glows}),Ga=g0(n.small,.2,1),Ga.material.uniforms.uTw.value=.35,Me.add(Ga)}var Ga;for(let n of ln.cols)G0.push({pts:n.pts,top:n.top,box:n.pts.reduce((t,e)=>[Math.min(t[0],e[0]),Math.min(t[1],e[1]),Math.max(t[2],e[0]),Math.max(t[3],e[1])],[1e9,1e9,-1e9,-1e9])});var cu=E0(Ls,.55,{twinkle:.3});Me.add(cu);var dr=jp(16e3,{x:60,y:30,z:60});dr.material.uniforms.uSize.value=1;Me.add(dr);var V0=(n,t)=>{let e=Ce(0,0),s=(n-e[0])*We[0]+(t-e[1])*We[1],i=(n-e[0])*tn[0]+(t-e[1])*tn[1];return o1(s,i,ln.yb)??yn.heightAt(n,t)},Ua=new u0(Me,{groundAt:(n,t)=>V0(n,t)},Nf.main),[Ui,Gi]=Ce(Vt.x,-1.6),Ya=new P(new Xt(1.1,1.1,90,16,1,!0).translate(0,45,0),new Re({color:"#f0c96a",transparent:!0,opacity:.32,depthWrite:!1,side:Te,blending:Gs,fog:!1}));Ya.position.set(Ui,yn.heightAt(Ui,Gi),Gi);Me.add(Ya);var Mo=new P(new Qi(1.55,2.05,48).rotateX(-Math.PI/2),new Re({color:"#ecc56e",transparent:!0,opacity:.7,depthWrite:!1,fog:!1,toneMapped:!1}));Mo.renderOrder=2;Mo.position.set(Ui,yn.heightAt(Ui,Gi)+.1,Gi);Me.add(Mo);var Ns=[...I1,za[0],za[1],[Ui,Gi],Ce(Vt.x,Vt.n0),Ce(Vt.x,Vt.n1),Ce(Vt.x,Tn.n),Ce(Tn.s+.3,Tn.n)],Zn=[0];for(let n=1;n<Ns.length;n++)Zn.push(Zn[n-1]+Math.hypot(Ns[n][0]-Ns[n-1][0],Ns[n][1]-Ns[n-1][1]));var hu=Zn[Zn.length-1],Bs=Zn[Ns.length-5],_1=Zn[Ns.length-3];function Eo(n){n=qa(n,0,hu);let t=1;for(;t<Zn.length-1&&Zn[t]<n;)t++;let e=(n-Zn[t-1])/(Zn[t]-Zn[t-1]||1),s=Ns[t-1],i=Ns[t];return[s[0]+(i[0]-s[0])*e,s[1]+(i[1]-s[1])*e]}function tu(n,t=1.6){let e=Eo(n-t*.5),s=Eo(n+t);return Math.atan2(s[0]-e[0],s[1]-e[1])}var B0=Zn[Ns.length-2],qs=[[0,0],[3.2,0],[3.2+12.8*Zn[4]/Bs,Zn[4]],[16,Bs],[16.4,Bs],[16.4+2.8*(_1-Bs)/(B0-Bs),_1],[19.2,B0],[19.45,B0],[20,hu]],ks=qs[3][0],D0=qs[5][0],Ds=qs[6][0],lr=Ds+.05,js=Ds+.8,fr=25.6;function eu(n){for(let t=1;t<qs.length;t++)if(n<=qs[t][0]){let[e,s]=qs[t-1],[i,o]=qs[t],r=(n-e)/(i-e||1),a=t===2?r<.12?r*r/.24/.94:(r-.06)/.94:r;return s+(o-s)*qa(a)}return qs[qs.length-1][1]}var ay=n=>(eu(n+.05)-eu(n-.05))/.1,go=qf();window.__guestPos=()=>go.root.position;Me.add(go.root);var fu=new hn("#ffe6c8",7,14,2);Me.add(fu);var yo=E1(),xo={\uC548\uC900\uD638:R0({hairStyle:5,tilt:.45}),\uC815\uC1A1\uC724:R0({hairStyle:0,tilt:.25}),\uCC44\uBA85\uC11D:R0({hairStyle:0,tilt:.35})},P1={\uC548\uC900\uD638:0,\uC815\uC1A1\uC724:1.3,\uCC44\uBA85\uC11D:2.6};for(let[n,t]of Object.entries(xo)){let[e,s]=yo.spots[n];t.root.position.set(e,0,s),t.root.rotation.y=Math.atan2(-2-e,-3-s),yo.scene.add(t.root)}var ur=qf();yo.scene.add(ur.root);var Di=[[20,[-.75,1.95,1],[-1.35,1.1,-2.2]],[21.5,[-.45,1.9,.45],[-1.3,1.25,-2.2]],[22.6,[-.9,1.95,-.9],[-2.2,1.1,-4]],[23.6,[-1.7,1.85,-2.4],[-2.9,1,-5]],[24.3,[-1.88,1.9,-2.98],[-2.95,.95,-5.2]],[25.6,[-2,2.15,-3.2],[-3,.9,-5.35]]],ly=new Fn(Di.map(n=>new R(...n[1]))),cy=new Fn(Di.map(n=>new R(...n[2])));function hy(n){for(let t=1;t<Di.length;t++)if(n<=Di[t][0])return(t-1+(n-Di[t-1][0])/(Di[t][0]-Di[t-1][0]))/(Di.length-1);return 1}function Kf(n,t,e,s){let i=[0];for(let u=1;u<n.length;u++)i.push(i[u-1]+Math.hypot(n[u][0]-n[u-1][0],n[u][1]-n[u-1][1]));let o=i[i.length-1],r=qa((s-t)/(e-t)),a=r*r*(3-2*r),l=a*o,c=1;for(;c<i.length-1&&i[c]<l;)c++;let h=n[c-1],f=n[c],d=(l-i[c-1])/(i[c]-i[c-1]||1);return{x:h[0]+(f[0]-h[0])*d,z:h[1]+(f[1]-h[1])*d,yaw:Math.atan2(f[0]-h[0],f[1]-h[1]),speed:6*r*(1-r)*o/(e-t),moving:s>t&&s<e}}var R1=[[-.95,-.15],[-.8,-.6],[-.6,-.95]],A1=[[-.6,-.95],[-1.5,-2.35],[-1.7,-3.2],[-1.9,-3.9]],P0=[[-1.2,-2],[-1.65,-2.75],[-2.15,-3.55],[-2.15,-4.95],[-2.4,-5.45]],L0=(n,t)=>Math.atan2(t[0]-n[0],t[1]-n[1]),fy=Sn("labels"),uu={};for(let n of Object.keys(xo)){let t=document.createElement("div");t.className="lbl npc",t.textContent=n,fy.appendChild(t),uu[n]=t}var cr=Sn("say"),L1=Sn("toasts"),k1=[{t:2.2,d:2.4,html:'<div class="t-k">LOCATION</div><div class="t-m">\uC5F0\uD76C\uB3D9 \xB7 \uB099\uC6D0\uAD50\uD68C \uC55E</div>'},{t:4,d:2.4,html:'<div class="t-k">NEW QUEST</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \uD30C\uD2F0</div>',cls:"quest"},{t:ks+.4,d:2.2,html:'<div class="t-k">QUEST COMPLETE</div><div class="t-m">\uC900\uD638\uB124 \uC0AC\uC800 \uB3C4\uCC29</div>',cls:"done"}];for(let n of k1)n.el=document.createElement("div"),n.el.className="toast deco "+(n.cls||""),n.el.innerHTML='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>'+n.html,L1.appendChild(n.el);var uy=[{t:js+.7,d:2.1,who:"\uC548\uC900\uD638",text:"\uC654\uB0D0!! \uC220 \uD55C \uBCD1\uC774\uB791 \uC560\uC7A5\uD488\uC740?"},{t:js+3.3,d:2,who:"\uC815\uC1A1\uC724",text:"\uBA54\uB9AC \uD06C\uB9AC\uC2A4\uB9C8\uC2A4 \u{1F384}"}],N1=Sn("minimap"),ue=N1.getContext("2d");function B1(n,t,e,s){let i=N1.width,o=i/2,r=i/120;ue.save(),ue.clearRect(0,0,i,i),ue.beginPath(),ue.arc(o,o,o,0,7),ue.clip(),ue.fillStyle="#121a16",ue.fillRect(0,0,i,i);let a=h=>o+(h-n)*r,l=h=>o+(h-t)*r;ue.lineCap="round",ue.lineJoin="round";for(let h of gr.roads){let f={primary:14,secondary:11,tertiary:9,residential:6,service:3.6,footway:2,steps:2}[h.t];f&&(ue.strokeStyle="rgba(238,230,210,.30)",ue.lineWidth=f*r,ue.beginPath(),h.pts.forEach(([d,u],p)=>p?ue.lineTo(a(d),l(u)):ue.moveTo(a(d),l(u))),ue.stroke())}ue.strokeStyle="rgba(238,230,210,.30)";for(let[h,f]of[[Ff,2.8],[[Ce(Vt.x,Vt.n0),Ce(Vt.x,Vt.end)],1.5]])ue.lineWidth=f*r,ue.beginPath(),h.forEach(([d,u],p)=>p?ue.lineTo(a(d),l(u)):ue.moveTo(a(d),l(u))),ue.stroke();ue.fillStyle="#2b3a33";for(let h of au)ue.beginPath(),h.pts.forEach(([f,d],u)=>u?ue.lineTo(a(f),l(d)):ue.moveTo(a(f),l(d))),ue.closePath(),ue.fill();ue.strokeStyle="rgba(232,196,110,.95)",ue.lineWidth=2.4*r,ue.beginPath();let c=!0;for(let h=s;h<=Bs;h+=1){let[f,d]=Eo(h);c?(ue.moveTo(a(f),l(d)),c=!1):ue.lineTo(a(f),l(d))}ue.stroke(),ue.fillStyle="#7d1526",ue.strokeStyle="#ecc56e",ue.lineWidth=4,ue.beginPath(),ue.arc(a(Ui),l(Gi),3.6*r,0,7),ue.fill(),ue.stroke(),ue.translate(o,o),ue.rotate(-e+Math.PI),ue.fillStyle="#f5ebd3",ue.strokeStyle="#b88c43",ue.lineWidth=3,ue.beginPath(),ue.moveTo(0,-16),ue.lineTo(11,12),ue.lineTo(0,6),ue.lineTo(-11,12),ue.closePath(),ue.fill(),ue.stroke(),ue.restore()}var D1=Sn("minimap-wrap"),F1=Sn("c-time"),O1=Sn("q-dist"),U1=Sn("where"),nu=Sn("prompt"),su=Sn("fx-fade"),Va=Sn("intro"),pr=Sn("endcard"),G1=Sn("hud"),iu=Sn("quest");function V1(n){let t="";for(let e=0;e<=12;e++){let s=Math.PI*(1+e/12),i=e%2?70:92;t+=`M${(100+Math.cos(s)*24).toFixed(1)} ${(100+Math.sin(s)*24).toFixed(1)}L${(100+Math.cos(s)*i).toFixed(1)} ${(100+Math.sin(s)*i).toFixed(1)}`}return`<svg class="fan" viewBox="0 0 200 100"><defs><linearGradient id="${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbefc4"/><stop offset=".55" stop-color="#d6b264"/><stop offset="1" stop-color="#9a7333"/></linearGradient></defs>
    <g fill="none" stroke="url(#${n})" stroke-width="1.6"><path d="${t}"/><path d="M8 100A92 92 0 0 1 192 100"/><path d="M40 100A60 60 0 0 1 160 100" stroke-dasharray="2 4"/></g>
    <path d="M82 100A18 18 0 0 1 118 100Z" fill="url(#${n})"/><path d="M100 2l4 6-4 6-4-6z" fill="url(#${n})"/></svg>`}var k0=n=>'<svg class="corner ID" viewBox="0 0 40 40"><g fill="none" stroke="#d6b264" stroke-width="1.4"><path d="M1 40V1H40"/><path d="M6 40V6H40" stroke-opacity=".55"/><path d="M1 16H6M16 1V6"/></g><path d="M12 9l3 3-3 3-3-3z" fill="#d6b264"/></svg>'.replace("ID",n);Va.innerHTML=`${V1("fg1")}<div class="in-kicker">CHRISTMAS EVE</div><div class="in-title gold-text">\uBABB\uCE5C\uC18C\uC544\uB2C8\uACE0<br>\uC678\uBAA8\uC2B9\uC778\uC81C\uC5B4\uCA4C\uACE0 \uD30C\uD2F0</div><div class="rule">\u25C6</div><div class="in-sub">\uC5F0\uD76C\uB3D9 \xB7 \uC548\uC900\uD638 \uC0AC\uC800</div>`;pr.innerHTML=`
  <div class="ec-card">${k0("tl")}${k0("tr")}${k0("bl")}${k0("br")}
    ${V1("fg2")}
    <div class="ec-kicker">CHRISTMAS PARTY</div>
    <h1 class="gold-text">\uBABB\uCE5C\uC18C\uC544\uB2C8\uACE0<br>\uC678\uBAA8\uC2B9\uC778\uC81C\uC5B4\uCA4C\uACE0 \uD30C\uD2F0</h1>
    <div class="rule">\u25C6</div>
    <div class="ec-date gold-text">12. 24 \u2014 12. 25<small>CHRISTMAS EVE</small></div>
    <ul>
      <li><b>VENUE</b><span>\uC5F0\uD76C\uB3D9 \uC548\uC900\uD638 \uC0AC\uC800 (\uACE7 \uC774\uC0AC)</span></li>
      <li><b>BRING</b><span>\uC544\uBB34 \uC220 \uD55C \uBCD1 + \uC560\uC7A5\uD488 \uD558\uB098</span></li>
      <li><b>DRESS</b><span>\uC57D\uAC04 \uC704\uB300\uD55C \uAC1C\uCE20\uBE44 \uC465</span></li>
      <li><b>HOSTS</b><span>\uC548\uC900\uD638 \xB7 \uC815\uC1A1\uC724 \xB7 \uCC44\uBA85\uC11D</span></li>
      <li class="warn"><b>NOTE</b><span>\uBC24 11\uC2DC\uBD80\uD130 \uC870\uC6A9\uD788 (\uC717\uC9D1 \uBD80\uBD80\uB3C4 \uCD08\uB300\uD568)</span></li>
    </ul>
    <div class="ec-foot">\uC11C\uB300\uBB38\uAD6C \uC131\uC0B0\uB85C7\uAE38 \xB7 \uB9AC\uD504\uB809\uC158\uC2A4\uD1A0\uC5B4 \uC704</div>
  </div>`;var N0=new R;function ou(n,t,e,s){if(!s){e.style.opacity=0;return}N0.set(n.x,t,n.z).project(mn);let i=e.offsetWidth/2+10,o=Math.min(Xa-i,Math.max(i,(N0.x*.5+.5)*Xa)),r=Math.max(e.offsetHeight+8,(-N0.y*.5+.5)*O0);e.style.transform=`translate(${o}px, ${r}px) translate(-50%, -100%)`,e.style.opacity=N0.z<1?1:0}function dy(n,t,e,s,i,o){let r=Oe(1.7,2.4,n)*(1-Oe(fr-.2,fr+.3,n));G1.style.opacity=r,Va.classList.toggle("hidden",n>2.4),Va.style.opacity=Oe(.1,.5,n)*(1-Oe(1.6,2.2,n)),Va.style.transform=`translateY(${-Oe(1.4,2.2,n)*30}px)`;let a=Math.min(1380,Math.floor(Oa(1378,1380,qa(n/lr))));F1.textContent=`${String(Math.floor(a/60)).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`;let l=1-Oe(js+.3,js+.9,n);iu.style.opacity=Oe(3.8,4.2,n)*l,D1.style.opacity=l;let c=Math.max(0,Bs-t);O1.innerHTML=n<ks?`\uB0A8\uC740 \uAC70\uB9AC <b class="gold-text">${Math.round(c)}m</b> \xB7 \uC624\uB974\uB9C9`:'<span class="done">\u2726 ARRIVED</span>',iu.classList.toggle("done",n>=ks),U1.textContent=o?"":n>ks-1?"\uC548\uC900\uD638 \uC0AC\uC800":n>2.2?"\uC5F0\uD76C\uB3D9 \uC131\uC0B0\uB85C7\uAE38":"";let h=n>Ds-.75&&n<Ds+.15;nu.classList.toggle("hidden",!h),nu.classList.toggle("press",n>Ds-.25);for(let d of k1){let u=Oe(d.t,d.t+.25,n)*(1-Oe(d.t+d.d-.35,d.t+d.d,n));d.el.style.display=u>.001?"":"none",d.el.style.opacity=u,d.el.style.transform=`translateY(${(1-Oe(d.t,d.t+.3,n))*14}px) scale(${.96+.04*Oe(d.t,d.t+.3,n)})`}B1(e,s,i,t);let f=Oe(fr,fr+.8,n);pr.classList.toggle("hidden",f<=.001),pr.style.opacity=f,pr.querySelector(".ec-card").style.transform=`translateY(${(1-f)*40}px)`}var mo=new R,W1=new R;function py(n,t){let[e,s]=Eo(t),i=V0(e,s),o=tu(t+1,4),r=6.2;mo.set(e-Math.sin(o)*r,i+3.4,s-Math.cos(o)*r),mo.y=Math.max(mo.y,yn.heightAt(mo.x,mo.z)+1.4),W1.set(e+Math.sin(o)*4,i+1.2,s+Math.cos(o)*4)}var X1=(n,t)=>new R(F0[0]+Oi[0]*n,t,F0[1]+Oi[1]*n),my=X1(19,9.5).add(new R(-Oi[1]*4,0,Oi[0]*4)),gy=X1(13,4.2).add(new R(-Oi[1]*2.5,0,Oi[0]*2.5)),xy=new R(Fi[0],Fi[1]-.5,Fi[2]),My=new R(Fi[0],Fi[1]-3.2,Fi[2]);function Y1(n){return G0.some(t=>n.x>t.box[0]-.4&&n.x<t.box[2]+.4&&n.z>t.box[1]-.4&&n.z<t.box[3]+.4&&n.y<t.top+.3&&fo(n.x,n.z,t.pts))}function Ey(n,t){let e=n.clone().sub(t),s=new R;for(let i=0;i<=40;i++)if(s.copy(t).addScaledVector(e,i/40),Y1(s))return n.copy(t).addScaledVector(e,Math.max(.15,(i-2)/40)),n;return n}var yy=(()=>{let[n,t]=Ce(9.55,-5.8);return new R(n,ln.yb+2.1,t)})(),wy=(()=>{let[n,t]=Ce(Vt.x,4.6);return new R(n,ln.H2+.7,t)})(),by=(()=>{let[n,t]=Ce(9.3,2.5);return new R(n,ln.H2+1.75,t)})(),vy=ln.doorPos.clone().add(new R(0,1.1,0)),Zf=Me;window.__film=n=>{let t=eu(n),[e,s]=Eo(t),i=tu(t),o=ay(n),r=n>=js,a=V0(e,s);go.root.position.set(e,a,s),go.root.rotation.y=n>Ds-.3?Oa(tu(t),Math.atan2(We[0],We[1]),Oe(Ds-.6,Ds,n)):i,A0(go,t*2.3,o),ln.leaf.rotation.y=1.45*Oe(lr,lr+.5,n),ln.doorLight.intensity=30*Oe(lr,lr+.4,n);let l=n<ks;Ua.mesh.visible=l&&n>3.8,Ua.mesh.visible&&(Ua.set(Array.from({length:Math.ceil((Bs-t)/1.5)+1},(u,p)=>Eo(Math.min(Bs,t+1.2+p*1.5)))),Ua.tex.offset.y=-n*1.4);let c=Math.sin(n*1e3/300);Mo.visible=n<ks+.8,Mo.material.opacity=(.62+c*.18)*(1-Oe(ks+.3,ks+.8,n)),Mo.scale.setScalar(1+c*.04);let h=Math.hypot(Ui-e,Gi-s);if(Ya.visible=h>2.5&&n>3.8,Ya.material.opacity=(.22+c*.08)*Math.min(1,Math.max(.4,(h-2.5)/30)),r){let u=hy(n);mn.position.copy(ly.getPoint(u)),mn.lookAt(cy.getPoint(u)),mn.fov!==72&&(mn.fov=72,mn.updateProjectionMatrix()),Zf=yo.scene;let p=Kf(R1,20,20.9,n),x=Kf(A1,21.8,23.6,n),m=n<21.8?p:x;ur.root.position.set(m.x,0,m.z),ur.root.rotation.y=m.moving?m.yaw:n<21.8?Oa(p.yaw,L0(R1[2],P0[0]),Oe(20.7,21.1,n)):Oa(x.yaw,L0(A1[3],[-3,-4.55]),Oe(23.4,23.9,n)),m.moving?A0(ur,n*7,m.speed):Fa(ur,n,4);let g=xo.\uC548\uC900\uD638,y=Kf(P0,21.6,23.2,n);g.root.position.set(y.x,0,y.z),g.root.rotation.y=y.moving?y.yaw:n<21.6?L0(P0[0],[m.x,m.z]):Oa(y.yaw,L0(P0[4],[-2,-3]),Oe(23.1,23.5,n)),y.moving?A0(g,n*7,y.speed):n<21.6?Bi(g,n,.55*Oe(20.3,20.6,n)*(1-Oe(21.3,21.6,n)),0):Bi(g,n,Oe(23.3,23.7,n)*(1-.4*Oe(24.6,25.4,n)),0);for(let w of["\uC815\uC1A1\uC724","\uCC44\uBA85\uC11D"])Bi(xo[w],n,Oe(22.8,23.2,n)*(1-.4*Oe(24.6,25.4,n)),P1[w]);yo.update(n)}else{py(n,t);let u=1-Oe(2.3,4.4,n),p=Oe(0,2.8,n),x=my.clone().lerp(gy,p),m=xy.clone().lerp(My,p),g=n>=ks?1:0,y=n>=D0?1:0,w=yy.clone().add(new R(0,Oe(ks,D0,n)*.6,0)),E=new R(e,a+1.2,s).lerp(wy,.35),b=new R(e,a+1.3,s).lerp(vy,Oe(D0,Ds-.2,n));Ey(mo,new R(e,a+1.6,s)),mn.position.copy(mo).lerp(x,u).lerp(w,g).lerp(by,y);let v=W1.clone().lerp(m,u).lerp(E,g).lerp(b,y),M=Oe(Ds-.2,js,n);M>0&&(mn.position.lerp(ln.doorPos.clone().add(new R(-We[0]*1.3-tn[0]*.5,1.75,-We[1]*1.3-tn[1]*.5)),M*.85),v.lerp(ln.doorPos.clone().add(new R(0,1.1,0)),M)),mn.lookAt(v),mn.fov!==58&&(mn.fov=58,mn.updateProjectionMatrix()),Zf=Me}mn.updateMatrixWorld();for(let[u,p]of Object.entries(xo))ou(p.root.position,2.25,uu[u],r&&n<fr+.2&&(u==="\uC548\uC900\uD638"||n>22.7));let f=uy.find(u=>n>=u.t&&n<u.t+u.d);f&&r?(cr.textContent=f.text,cr.classList.add("on"),ou(xo[f.who].root.position,2.62,cr,!0)):(cr.classList.remove("on"),cr.style.opacity=0);let d=Oe(lr+.15,js,n)*(1-Oe(js,js+.45,n));return su.style.opacity=d,dr.material.uniforms.uT.value=n,dr.material.uniforms.uCenter.value.copy(mn.position),dr.material.uniforms.uSize.value=Ks.domElement.height/(2*Math.tan(Ii.degToRad(mn.fov/2))),cu.material.uniforms.uT.value=n,Ga.material.uniforms.uT.value=n,fu.position.copy(mn.position).add(new R(0,1,0)),dy(n,t,e,s,go.root.rotation.y,r),Ks.render(Zf,mn),{t:n,s:t,inside:r,blocked:!r&&Y1(mn.position)}};window.__info=()=>({DUR:Jf,T_RING:ks,T_TOP:D0,T_DOOR:Ds,T_IN:js,T_END:fr,LEN:hu,S_RING:Bs,KEYS:qs,CH_F:F0,CH_N:Oi,churchTop:Fi});window.__scenes={out:Me,in:yo.scene};window.__ready=!0;document.documentElement.style.setProperty("--k",Wa.has("noauto")?1:ru());if(!Wa.has("noauto")){addEventListener("resize",()=>{window.__gameOn||document.documentElement.style.setProperty("--k",ru())});let n=new Audio("./xmas/bgm.mp3");n.preload="auto";let t=Sn("player"),e=Sn("play"),s=0,i=!1,o=()=>{if(!i)return;let r=n.paused?(performance.now()-s)/1e3:n.currentTime;if(window.__film(Math.min(r,Jf-.05)),r>=Jf-.05){i=!1,e.querySelector("b").textContent="\uB2E4\uC2DC \uBCF4\uAE30",t.classList.remove("hidden");return}requestAnimationFrame(o)};e.addEventListener("click",()=>{t.classList.add("hidden"),n.currentTime=0,n.play().catch(()=>{}),s=performance.now(),i=!0,requestAnimationFrame(o)}),Sn("play-game").addEventListener("click",()=>{i=!1,t.classList.add("hidden"),pr.classList.add("hidden"),su.style.opacity=0,S1({renderer:Ks,camera:mn,scene:Me,room:yo,me:go,guestIn:ur,santas:xo,santaK:P1,T:yn,solids:G0,HOARD:lu,stairY:V0,home:ln,questLine:Ua,ring:Mo,beacon:Ya,walk:Ns,cum:Zn,S_RING:Bs,S_DOOR:B0,RING:[Ui,Gi],pointAt:Eo,snowPts:dr,glow:cu,glowSmall:Ga,fill:fu,drawMini:B1,project:ou,lbl:uu,sayEl:cr,hud:G1,intro:Va,endcard:pr,questEl:iu,qDist:O1,whereEl:U1,promptEl:nu,fade:su,miniWrap:D1,clockT:F1,toastEl:L1,setStage:oy,bgm:n})}),window.__film(+(Wa.get("t")||1.2)),t.classList.remove("hidden")}export{Jf as DUR};
