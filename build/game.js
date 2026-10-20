(()=>{var ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mu=0,Bc=1,gu=2;var zc=1,Ia=2,oi=3,qn=0,Ve=1,zn=2,Jn=0,Mi=1,ao=2,kc=3,Hc=4,_u=5,Oi=100,xu=101,vu=102,yu=103,Mu=104,bu=200,Su=201,wu=202,Eu=203,Jo=204,Ko=205,Tu=206,Au=207,Ru=208,Cu=209,Iu=210,Pu=211,Lu=212,Du=213,Uu=214,Pa=0,La=1,Da=2,ss=3,Ua=4,Na=5,Fa=6,Oa=7,Ba=0,Nu=1,Fu=2,Ei=0,za=1,ka=2,Ha=3,Zs=4,Va=5,Ga=6,Wa=7;var Vc=300,us=301,ds=302,$a=303,Xa=304,lo=306,Bs=1e3,Fi=1001,jo=1002,gn=1003,Ou=1004;var co=1005;var Yn=1006,qa=1007;var Vi=1008;var Kn=1009,Gc=1010,Wc=1011,Js=1012,Ya=1013,Gi=1014,jn=1015,vn=1016,Za=1017,Ja=1018,Ks=1020,$c=35902,Xc=35899,qc=1021,Yc=1022,kn=1023,zs=1026,js=1027,Ka=1028,ja=1029,Zc=1030,Qa=1031;var tl=1033,ho=33776,uo=33777,fo=33778,po=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,_l=37817,xl=37818,vl=37819,yl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,El=36283,Tl=36284,Al=36285,Rl=36286;var Ur=2300,Qo=2301,Zo=2302,Ic=2400,Pc=2401,Lc=2402;var Bu=3200,zu=3201;var Cl=0,ku=1,Ti="",en="srgb",rs="srgb-linear",Nr="linear",le="srgb";var is=7680;var Dc=519,Hu=512,Vu=513,Gu=514,Jc=515,Wu=516,$u=517,Xu=518,qu=519,Uc=35044;var Kc="300 es",Xn=2e3,Fr=2001;var ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,Ir=Math.PI/180,ks=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function jc(i,t){return(i%t+t)%t}function ff(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function pf(i,t,e){return i!==t?(e-i)/(t-i):0}function Pr(i,t,e){return(1-e)*i+e*t}function mf(i,t,e,n){return Pr(i,t,1-Math.exp(-e*n))}function gf(i,t=1){return t-Math.abs(jc(i,t*2)-t)}function _f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yf(i,t){return i+Math.random()*(t-i)}function Mf(i){return i*(.5-Math.random())}function bf(i){i!==void 0&&(Hh=i);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sf(i){return i*Ir}function wf(i){return i*ks}function Ef(i){return(i&i-1)===0&&i!==0}function Tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var tr={DEG2RAD:Ir,RAD2DEG:ks,generateUUID:Qs,clamp:qt,euclideanModulo:jc,mapLinear:ff,inverseLerp:pf,lerp:Pr,damp:mf,pingpong:gf,smoothstep:_f,smootherstep:xf,randInt:vf,randFloat:yf,randFloatSpread:Mf,seededRandom:bf,degToRad:Sf,radToDeg:wf,isPowerOfTwo:Ef,ceilPowerOfTwo:Tf,floorPowerOfTwo:Af,setQuaternionFromProperEuler:Rf,normalize:hn,denormalize:Fs},dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*_,b=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,d*b);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let x=a*b;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new D,Vh=new an,Xt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],b=s[1],y=s[4],x=s[7],T=s[2],E=s[5],S=s[8];return r[0]=o*_+a*b+l*T,r[3]=o*m+a*y+l*E,r[6]=o*d+a*x+l*S,r[1]=c*_+h*b+u*T,r[4]=c*m+h*y+u*E,r[7]=c*d+h*x+u*S,r[2]=f*_+p*b+g*T,r[5]=f*m+p*y+g*E,r[8]=f*d+p*x+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sc.makeScale(t,e)),this}rotate(t){return this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Xt;function Qc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=Or("canvas");return i.style.display="block",i}var Gh={};function Hs(i){i in Gh||(Gh[i]=!0,console.warn(i))}function Zu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cf(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:Wh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Wh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ie=Cf();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Or("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},If=0,Vs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pf=0,oc=new D,dn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Yn,o=Vi,a=kn,l=Kn,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Qs(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Vc;dn.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(p+1)/2,T=(d+1)/2,E=(h+f)/4,S=(u+_)/4,A=(g+m)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=S/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=S/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new dn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Br=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),Ro.subVectors(this.max,br),ws.subVectors(t.a,br),Es.subVectors(t.b,br),Ts.subVectors(t.c,br),Ci.subVectors(Es,ws),Ii.subVectors(Ts,Es),Qi.subVectors(ws,Ts);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-Qi.z,Qi.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,Qi.z,0,-Qi.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-Qi.y,Qi.x,0];return!ac(e,ws,Es,Ts,Ro)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,ws,Es,Ts,Ro))?!1:(Co.crossVectors(Ci,Ii),e=[Co.x,Co.y,Co.z],ac(e,ws,Es,Ts,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new D,new D,new D,new D,new D,new D,new D,new D],Gn=new D,Ao=new An,ws=new D,Es=new D,Ts=new D,Ci=new D,Ii=new D,Qi=new D,br=new D,Ro=new D,Co=new D,ts=new D;function ac(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Lf=new An,Sr=new D,lc=new D,bi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(lc)),this.expandByPoint(Sr.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gi=new D,cc=new D,Io=new D,Pi=new D,hc=new D,Po=new D,uc=new D,os=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cc.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Pi.dot(this.direction),l=-Pi.dot(Io),c=Pi.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(Io,f),p}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){hc.subVectors(e,t),Po.subVectors(n,t),uc.crossVectors(hc,Po);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let l=a*this.direction.dot(Po.crossVectors(Pi,Po));if(l<0)return null;let c=a*this.direction.dot(hc.cross(Pi));if(c<0||l+c>o)return null;let h=-a*Pi.dot(uc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Uf)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Li.crossVectors(n,En),Li.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Li.crossVectors(n,En)),Li.normalize(),Lo.crossVectors(En,Li),s[0]=Li.x,s[4]=Lo.x,s[8]=En.x,s[1]=Li.y,s[5]=Lo.y,s[9]=En.y,s[2]=Li.z,s[6]=Lo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],b=n[3],y=n[7],x=n[11],T=n[15],E=s[0],S=s[4],A=s[8],v=s[12],M=s[1],L=s[5],N=s[9],k=s[13],V=s[2],W=s[6],X=s[10],it=s[14],$=s[3],ut=s[7],_t=s[11],Tt=s[15];return r[0]=o*E+a*M+l*V+c*$,r[4]=o*S+a*L+l*W+c*ut,r[8]=o*A+a*N+l*X+c*_t,r[12]=o*v+a*k+l*it+c*Tt,r[1]=h*E+u*M+f*V+p*$,r[5]=h*S+u*L+f*W+p*ut,r[9]=h*A+u*N+f*X+p*_t,r[13]=h*v+u*k+f*it+p*Tt,r[2]=g*E+_*M+m*V+d*$,r[6]=g*S+_*L+m*W+d*ut,r[10]=g*A+_*N+m*X+d*_t,r[14]=g*v+_*k+m*it+d*Tt,r[3]=b*E+y*M+x*V+T*$,r[7]=b*S+y*L+x*W+T*ut,r[11]=b*A+y*N+x*X+T*_t,r[15]=b*v+y*k+x*it+T*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+_*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],b=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,y=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,x=h*_*c-g*u*c+g*a*p-o*_*p-h*a*d+o*u*d,T=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,E=e*b+n*y+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=b*S,t[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*S,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*d+n*l*d)*S,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*S,t[4]=y*S,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*S,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*S,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*S,t[8]=x*S,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*d-e*u*d)*S,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*d+e*a*d)*S,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*S,t[12]=T*S,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*S,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*S,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,b=l*c,y=l*h,x=l*u,T=n.x,E=n.y,S=n.z;return s[0]=(1-(_+d))*T,s[1]=(p+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(f+d))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+y)*S,s[9]=(m-b)*S,s[10]=(1-(f+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Xn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new D,Wn=new ce,Df=new D(0,0,0),Uf=new D(1,1,1),Li=new D,Lo=new D,En=new D,Xh=new ce,qh=new an,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,Yh=new D,Rs=new an,_i=new ce,Do=new D,wr=new D,Ff=new D,Of=new an,Zh=new D(1,0,0),Jh=new D(0,1,0),Kh=new D(0,0,1),jh={type:"added"},Bf={type:"removed"},Cs={type:"childadded",child:null},dc={type:"childremoved",child:null},He=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new _n,n=new an,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Xt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(wr,Do,this.up):_i.lookAt(Do,wr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(_i),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};He.DEFAULT_UP=new D(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new D,xi=new D,fc=new D,vi=new D,Is=new D,Ps=new D,Qh=new D,pc=new D,mc=new D,gc=new D,_c=new fe,xc=new fe,vc=new fe,Ni=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),xi.subVectors(n,e),fc.subVectors(t,e);let o=$n.dot($n),a=$n.dot(xi),l=$n.dot(fc),c=xi.dot(xi),h=xi.dot(fc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return _c.setScalar(0),xc.setScalar(0),vc.setScalar(0),_c.fromBufferAttribute(t,e),xc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_c,r.x),o.addScaledVector(xc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),xi.subVectors(t,e),$n.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ps.subVectors(r,n),pc.subVectors(t,n);let l=Is.dot(pc),c=Ps.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,s);let h=Is.dot(mc),u=Ps.dot(mc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Is,o);gc.subVectors(t,r);let p=Is.dot(gc),g=Ps.dot(gc);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ps,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Qh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Qh,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=jc(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yc(o,r,t+1/3),this.g=yc(o,r,t),this.b=yc(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ie.workingToColorSpace(on.copy(this),t),Math.round(qt(on.r*255,0,255))*65536+Math.round(qt(on.g*255,0,255))*256+Math.round(qt(on.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=en){ie.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Uo);let n=Pr(Di.h,Uo.h,e),s=Pr(Di.s,Uo.s,e),r=Pr(Di.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ft;ft.NAMES=Ju;var zf=0,si=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Mi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Ko,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new D,No=new dt,kf=0,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uc&&(t.usage=this.usage),t}};var kr=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hf=0,Fn=new ce,Mc=new He,Ls=new D,Tn=new An,Er=new An,Ye=new D,Ae=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qc(t)?Hr:kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(Tn.min,Er.min),Tn.expandByPoint(Ye),Ye.addVectors(Tn.max,Er.max),Tn.expandByPoint(Ye)):(Tn.expandByPoint(Er.min),Tn.expandByPoint(Er.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ye.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),Ye.add(Ls)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;let c=new D,h=new D,u=new D,f=new dt,p=new dt,g=new dt,_=new D,m=new D;function d(A,v,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[A].add(_),a[v].add(_),a[M].add(_),l[A].add(m),l[v].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,v=b.length;A<v;++A){let M=b[A],L=M.start,N=M.count;for(let k=L,V=L+N;k<V;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new D,x=new D,T=new D,E=new D;function S(A){T.fromBufferAttribute(s,A),E.copy(T);let v=a[A];y.copy(v),y.sub(T.multiplyScalar(T.dot(v))).normalize(),x.crossVectors(E,v);let L=x.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,v=b.length;A<v;++A){let M=b[A],L=M.start,N=M.count;for(let k=L,V=L+N;k<V;k+=3)S(t.getX(k+0)),S(t.getX(k+1)),S(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new ce,es=new os,Fo=new bi,eu=new D,Oo=new D,Bo=new D,zo=new D,bc=new D,ko=new D,nu=new D,Ho=new D,St=class extends He{constructor(t=new Ae,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,t),o?ko.addScaledVector(bc,h):ko.addScaledVector(bc.sub(e),h))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Fo.containsPoint(es.origin)===!1&&(es.intersectSphere(Fo,eu)===null||es.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),es.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,T=y;x<T;x+=3){let E=a.getX(x),S=a.getX(x+1),A=a.getX(x+2);s=Vo(this,d,t,n,c,h,u,E,S,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Vo(this,o,t,n,c,h,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,T=y;x<T;x+=3){let E=x,S=x+1,A=x+2;s=Vo(this,d,t,n,c,h,u,E,S,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=m,y=m+1,x=m+2;s=Vo(this,o,t,n,c,h,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vf(i,t,e,n,s,r,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qn,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Oo),i.getVertexPosition(l,Bo),i.getVertexPosition(c,zo);let h=Vf(i,t,e,n,Oo,Bo,zo,nu);if(h){let u=new D;Ni.getBarycoord(nu,Oo,Bo,zo,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,l,c,u,new dt)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,l,c,u,new dt)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Ni.getNormal(Oo,Bo,zo,f.normal),h.face=f,h.barycoord=u}return h}var me=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(_,m,d,b,y,x,T,E,S,A,v){let M=x/S,L=T/A,N=x/2,k=T/2,V=E/2,W=S+1,X=A+1,it=0,$=0,ut=new D;for(let _t=0;_t<X;_t++){let Tt=_t*L-k;for(let $t=0;$t<W;$t++){let he=$t*M-N;ut[_]=he*b,ut[m]=Tt*y,ut[d]=V,c.push(ut.x,ut.y,ut.z),ut[_]=0,ut[m]=0,ut[d]=E>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push($t/S),u.push(1-_t/A),it+=1}}for(let _t=0;_t<A;_t++)for(let Tt=0;Tt<S;Tt++){let $t=f+Tt+W*_t,he=f+Tt+W*(_t+1),ue=f+(Tt+1)+W*(_t+1),Kt=f+(Tt+1)+W*_t;l.push($t,he,Kt),l.push(he,ue,Kt),$+=6}a.addGroup(p,$,v),p+=$,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Gf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Qn={clone:fs,merge:ln},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vr=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new D,iu=new dt,su=new dt,ke=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Us=1,ia=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Ds,Us,t,e);s.layers=this.layers,this.add(s);let r=new ke(Ds,Us,t,e);r.layers=this.layers,this.add(r);let o=new ke(Ds,Us,t,e);o.layers=this.layers,this.add(o);let a=new ke(Ds,Us,t,e);a.layers=this.layers,this.add(a);let l=new ke(Ds,Us,t,e);l.layers=this.layers,this.add(l);let c=new ke(Ds,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gr=class extends dn{constructor(t=[],e=us,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sa=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Jn});r.uniforms.tEquirect.value=e;let o=new St(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Yn),new ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pe=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var as=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zn=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ra=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gn,h=gn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new ce,ru=new ce,Go=[],ou=new An,qf=new ce,Tr=new St,Ar=new bi,Si=class extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),ou.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Ar.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),ru.multiplyMatrices(n,Ns),Tr.matrixWorld=ru,Tr.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let l=Go[o];l.instanceId=r,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,Ka,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sc=new D,Yf=new D,Zf=new Xt,un=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new bi,Jf=new dt(.5,.5),Wo=new D,$s=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,o=new un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],b=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,d-g,T-b).normalize(),s[1].setComponents(c+o,p+h,d+g,T+b).normalize(),s[2].setComponents(c+a,p+u,d+_,T+y).normalize(),s[3].setComponents(c-a,p-u,d-_,T-y).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,d-m,T-x).normalize();else if(s[4].setComponents(c-l,p-f,d-m,T-x).normalize(),e===Xn)s[5].setComponents(c+l,p+f,d+m,T+x).normalize();else if(e===Fr)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Jf.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oa=new D,aa=new D,au=new ce,Rr=new os,$o=new bi,wc=new D,lu=new D,la=class extends He{constructor(t=new Ae,e=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)oa.fromBufferAttribute(e,s-1),aa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=oa.distanceTo(aa);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;au.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(au);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=h.getX(_),b=h.getX(_+1),y=Xo(this,t,Rr,l,d,b,_);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=Xo(this,t,Rr,l,_,m,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=Xo(this,t,Rr,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=Xo(this,t,Rr,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(oa.fromBufferAttribute(a,s),aa.fromBufferAttribute(a,r),e.distanceSqToSegment(oa,aa,wc,lu)>n)return;wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wc);if(!(c<t.near||c>t.far))return{distance:c,point:lu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cu=new D,hu=new D,Wr=class extends la{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cu.fromBufferAttribute(e,s),hu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cu.distanceTo(hu);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $r=class extends dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xr=class extends dn{constructor(t,e,n=Gi,s,r,o,a=gn,l=gn,c,h=zs,u=1){if(h!==zs&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yr=class i extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,g=n*2+r,_=s+1,m=new D,d=new D;for(let b=0;b<=g;b++){let y=0,x=0,T=0,E=0;if(b<=n){let v=b/n,M=v*Math.PI/2;x=-h-t*Math.cos(M),T=t*Math.sin(M),E=-t*Math.cos(M),y=v*u}else if(b<=n+r){let v=(b-n)/r;x=-h+v*e,T=t,E=0,y=u+v*f}else{let v=(b-n-r)/n,M=v*Math.PI/2;x=h+t*Math.sin(M),T=t*Math.cos(M),E=t*Math.sin(M),y=u+f+v*u}let S=Math.max(0,Math.min(1,y/p)),A=0;b===0?A=.5/s:b===g&&(A=-.5/s);for(let v=0;v<=s;v++){let M=v/s,L=M*Math.PI*2,N=Math.sin(L),k=Math.cos(L);d.x=-T*k,d.y=x,d.z=T*N,a.push(d.x,d.y,d.z),m.set(-T*k,E,T*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+A,S)}if(b>0){let v=(b-1)*_;for(let M=0;M<s;M++){let L=v+M,N=v+M+1,k=b*_+M,V=b*_+M+1;o.push(L,N,k),o.push(N,V,k)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var On=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(p,2));function b(){let x=new D,T=new D,E=0,S=(e-t)/n;for(let A=0;A<=r;A++){let v=[],M=A/r,L=M*(e-t)+t;for(let N=0;N<=s;N++){let k=N/s,V=k*l+a,W=Math.sin(V),X=Math.cos(V);T.x=L*W,T.y=-M*n+m,T.z=L*X,u.push(T.x,T.y,T.z),x.set(W,S,X).normalize(),f.push(x.x,x.y,x.z),p.push(k,1-M),v.push(g++)}_.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){let M=_[v][A],L=_[v+1][A],N=_[v+1][A+1],k=_[v][A+1];(t>0||v!==0)&&(h.push(M,L,k),E+=3),(e>0||v!==r-1)&&(h.push(L,N,k),E+=3)}c.addGroup(d,E,0),d+=E}function y(x){let T=g,E=new dt,S=new D,A=0,v=x===!0?t:e,M=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let L=g;for(let N=0;N<=s;N++){let V=N/s*l+a,W=Math.cos(V),X=Math.sin(V);S.x=v*X,S.y=m*M,S.z=v*W,u.push(S.x,S.y,S.z),f.push(0,M,0),E.x=W*.5+.5,E.y=X*.5*M+.5,p.push(E.x,E.y),g++}for(let N=0;N<s;N++){let k=T+N,V=L+N;x===!0?h.push(V,V+1,k):h.push(V+1,V,k),A+=3}c.addGroup(d,A,x===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class i extends On{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ca=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new D,x=new D,T=new D;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],x),p(e[E+2],T),l(y,x,T,b)}function l(b,y,x,T){let E=T+1,S=[];for(let A=0;A<=E;A++){S[A]=[];let v=b.clone().lerp(x,A/E),M=y.clone().lerp(x,A/E),L=E-A;for(let N=0;N<=L;N++)N===0&&A===E?S[A][N]=v:S[A][N]=v.clone().lerp(M,N/L)}for(let A=0;A<E;A++)for(let v=0;v<2*(E-A)-1;v++){let M=Math.floor(v/2);v%2===0?(f(S[A][M+1]),f(S[A+1][M]),f(S[A][M])):(f(S[A][M+1]),f(S[A+1][M+1]),f(S[A+1][M]))}}function c(b){let y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(b),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let b=new D;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let x=m(b)/2/Math.PI+.5,T=d(b)/Math.PI+.5;o.push(x,1-T)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],x=o[b+2],T=o[b+4],E=Math.max(y,x,T),S=Math.min(y,x,T);E>.9&&S<.1&&(y<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,y){let x=b*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){let b=new D,y=new D,x=new D,T=new D,E=new dt,S=new dt,A=new dt;for(let v=0,M=0;v<r.length;v+=9,M+=6){b.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),x.set(r[v+6],r[v+7],r[v+8]),E.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),T.copy(b).add(y).add(x).divideScalar(3);let L=m(T);_(E,M+0,b,L),_(S,M+2,y,L),_(A,M+4,x,L)}}function _(b,y,x,T){T<0&&b.x===1&&(o[y]=b.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Jr=class i extends ca{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new ce;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Kr=class extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ha=class extends Kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var qo=new D,Ec=new eh,Tc=new eh,Ac=new eh,qs=class extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ec.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Tc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Ac.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Tc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ac.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ec.calc(l),Tc.calc(l),Ac.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Kf(i,t){let e=1-i;return e*e*t}function jf(i,t){return 2*(1-i)*i*t}function Qf(i,t){return i*i*t}function Lr(i,t,e,n){return Kf(i,t)+jf(i,e)+Qf(i,n)}function tp(i,t){let e=1-i;return e*e*e*t}function ep(i,t){let e=1-i;return 3*e*e*i*t}function np(i,t){return 3*(1-i)*i*i*t}function ip(i,t){return i*i*i*t}function Dr(i,t,e,n,s){return tp(i,t)+ep(i,e)+np(i,n)+ip(i,s)}var ua=class extends Bn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,s.x,r.x,o.x,a.x),Dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends Bn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,s.x,r.x,o.x,a.x),Dr(t,s.y,r.y,o.y,a.y),Dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Bn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Bn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Bn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Bn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lr(t,s.x,r.x,o.x),Lr(t,s.y,r.y,o.y),Lr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(uu(a,l.x,c.x,h.x,u.x),uu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},sp=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:qs,CubicBezierCurve:ua,CubicBezierCurve3:da,EllipseCurve:Kr,LineCurve:fa,LineCurve3:pa,QuadraticBezierCurve:ma,QuadraticBezierCurve3:jr,SplineCurve:ga});var xn=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let y=0;y<c;y++){let x=y*u-r;g.push(x,-b,0),_.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let y=b+c*d,x=b+c*(d+1),T=b+1+c*(d+1),E=b+1+c*d;p.push(y,x,E),p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qr=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let b=[],y=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+x,1-y),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let y=h[d][b+1],x=h[d][b],T=h[d+1][b],E=h[d+1][b+1];(d!==0||o>0)&&p.push(y,x,E),(d!==n-1||l<Math.PI)&&p.push(x,T,E)}this.setIndex(p),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var to=class i extends Ae{constructor(t=new jr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new dt,h=new D,u=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Yt(u,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),d()}function m(y){h=t.getPointAt(y/e,h);let x=o.normals[y],T=o.binormals[y];for(let E=0;E<=s;E++){let S=E/s*Math.PI*2,A=Math.sin(S),v=-Math.cos(S);l.x=v*x.x+A*T.x,l.y=v*x.y+A*T.y,l.z=v*x.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let T=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),S=(s+1)*y+x,A=(s+1)*(y-1)+x;g.push(T,E,A),g.push(E,S,A)}}function b(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var eo=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pe=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var no=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_a=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xa=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,a=2*e-n;break;case Lc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:o=t,l=2*n-e;break;case Lc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+b*o[c+T]+y*o[l+T]+x*o[u+T];return r}},ya=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ma=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yo(e,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yo(t.times,Array),values:Yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Qo;var Bi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ur;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="color";var Sa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="number";var wa=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Cn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ur;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="vector";var Ta=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ku=new Ta,Aa=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},cs=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rc=new ce,du=new D,fu=new D,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fu),e.updateMatrixWorld(),Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var pu=new ce,Cr=new D,Cc=new D,Nc=class extends Ra{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cr),Cc.copy(n.position),Cc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cc),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,n.coordinateSystem,n.reversedDepth)}},so=class extends Ys{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hs=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fc=class extends Ra{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Fc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ca=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ro=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var nh="\\[\\]\\.:\\/",op=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",ap="[^"+nh.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",ih),cp=/(WCOD+)?/.source.replace("WCOD",ap),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),dp=new RegExp("^"+lp+cp+hp+up+"$"),fp=["material","materials","bones","map"],Oc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=dp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Oc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bv=new Float32Array(1);var ri=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var oo=class extends ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function sh(i,t,e,n){let s=pp(n);switch(e){case qc:return i*t;case Ka:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case Zc:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case Yc:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pp(i){switch(i){case Kn:case Gc:return{byteLength:1,components:1};case Js:case Wc:case vn:return{byteLength:2,components:1};case Za:case Ja:return{byteLength:2,components:4};case Gi:case Ya:case jn:return{byteLength:4,components:1};case $c:case Xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Md(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,Fp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$p=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,pm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ym=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,$m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,o0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,V0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G0=`#define PHONG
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
}`,W0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Z0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,j0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Q0=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:bp,alphahash_pars_fragment:Sp,alphamap_fragment:wp,alphamap_pars_fragment:Ep,alphatest_fragment:Tp,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Ip,batching_vertex:Pp,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Up,iridescence_fragment:Np,bumpmap_pars_fragment:Fp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:kp,color_fragment:Hp,color_pars_fragment:Vp,color_pars_vertex:Gp,color_vertex:Wp,common:$p,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:Jp,emissivemap_pars_fragment:Kp,colorspace_fragment:jp,colorspace_pars_fragment:Qp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:om,fog_fragment:am,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:dm,lights_pars_begin:fm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:_m,lights_phong_pars_fragment:xm,lights_physical_fragment:vm,lights_physical_pars_fragment:ym,lights_fragment_begin:Mm,lights_fragment_maps:bm,lights_fragment_end:Sm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Im,map_particle_pars_fragment:Pm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Um,morphcolor_vertex:Nm,morphnormal_vertex:Fm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:km,normal_pars_fragment:Hm,normal_pars_vertex:Vm,normal_vertex:Gm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:$m,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:jm,dithering_fragment:Qm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:_0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:y0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:E0,cube_frag:T0,depth_vert:A0,depth_frag:R0,distanceRGBA_vert:C0,distanceRGBA_frag:I0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:H0,meshnormal_frag:V0,meshphong_vert:G0,meshphong_frag:W0,meshphysical_vert:$0,meshphysical_frag:X0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:Z0,points_frag:J0,shadow_vert:K0,shadow_frag:j0,sprite_vert:Q0,sprite_frag:tg},gt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ai={basic:{uniforms:ln([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ln([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ln([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ln([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ln([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ln([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ln([gt.points,gt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ln([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ln([gt.common,gt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ln([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ln([gt.sprite,gt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:ln([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:ln([gt.lights,gt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ai.physical={uniforms:ln([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Il={r:0,b:0,g:0},ps=new _n,eg=new ce;function ng(i,t,e,n,s,r,o){let a=new ft(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,T=g(y);T===null?d(a,l):T&&T.isColor&&(d(T,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===lo)?(h===void 0&&(h=new St(new me(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:fs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(x.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(ps)),h.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,(u!==T||f!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new St(new xn(2,2),new Me({name:"BackgroundMaterial",uniforms:fs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,x){y.getRGB(Il,th(i)),n.buffers.color.setClear(Il.r,Il.g,Il.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:_,addToRenderList:m,dispose:b}}function ig(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,N,k,V){let W=!1,X=u(k,N,L);r!==X&&(r=X,c(r.object)),W=p(M,k,N,V),W&&g(M,k,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(M,L,N,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,N){let k=N.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let W=V[L.id];W===void 0&&(W={},V[L.id]=W);let X=W[k];return X===void 0&&(X=f(l()),W[k]=X),X}function f(M){let L=[],N=[],k=[];for(let V=0;V<e;V++)L[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function p(M,L,N,k){let V=r.attributes,W=L.attributes,X=0,it=N.getAttributes();for(let $ in it)if(it[$].location>=0){let _t=V[$],Tt=W[$];if(Tt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor)),_t===void 0||_t.attribute!==Tt||Tt&&_t.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(M,L,N,k){let V={},W=L.attributes,X=0,it=N.getAttributes();for(let $ in it)if(it[$].location>=0){let _t=W[$];_t===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let Tt={};Tt.attribute=_t,_t&&_t.data&&(Tt.data=_t.data),V[$]=Tt,X++}r.attributes=V,r.attributesNum=X,r.index=k}function _(){let M=r.newAttributes;for(let L=0,N=M.length;L<N;L++)M[L]=0}function m(M){d(M,0)}function d(M,L){let N=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;N[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),V[M]!==L&&(i.vertexAttribDivisor(M,L),V[M]=L)}function b(){let M=r.newAttributes,L=r.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==M[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function y(M,L,N,k,V,W,X){X===!0?i.vertexAttribIPointer(M,L,N,V,W):i.vertexAttribPointer(M,L,N,k,V,W)}function x(M,L,N,k){_();let V=k.attributes,W=N.getAttributes(),X=L.defaultAttributeValues;for(let it in W){let $=W[it];if($.location>=0){let ut=V[it];if(ut===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ut!==void 0){let _t=ut.normalized,Tt=ut.itemSize,$t=t.get(ut);if($t===void 0)continue;let he=$t.buffer,ue=$t.type,Kt=$t.bytesPerElement,et=ue===i.INT||ue===i.UNSIGNED_INT||ut.gpuType===Ya;if(ut.isInterleavedBufferAttribute){let nt=ut.data,bt=nt.stride,Nt=ut.offset;if(nt.isInstancedInterleavedBuffer){for(let At=0;At<$.locationSize;At++)d($.location+At,nt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<$.locationSize;At++)m($.location+At);i.bindBuffer(i.ARRAY_BUFFER,he);for(let At=0;At<$.locationSize;At++)y($.location+At,Tt/$.locationSize,ue,_t,bt*Kt,(Nt+Tt/$.locationSize*At)*Kt,et)}else{if(ut.isInstancedBufferAttribute){for(let nt=0;nt<$.locationSize;nt++)d($.location+nt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let nt=0;nt<$.locationSize;nt++)m($.location+nt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let nt=0;nt<$.locationSize;nt++)y($.location+nt,Tt/$.locationSize,ue,_t,Tt*Kt,Tt/$.locationSize*nt*Kt,et)}}else if(X!==void 0){let _t=X[it];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv($.location,_t);break;case 3:i.vertexAttrib3fv($.location,_t);break;case 4:i.vertexAttrib4fv($.location,_t);break;default:i.vertexAttrib1fv($.location,_t)}}}}b()}function T(){A();for(let M in n){let L=n[M];for(let N in L){let k=L[N];for(let V in k)h(k[V].object),delete k[V];delete L[N]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let N in L){let k=L[N];for(let V in k)h(k[V].object),delete k[V];delete L[N]}delete n[M.id]}function S(M){for(let L in n){let N=n[L];if(N[M.id]===void 0)continue;let k=N[M.id];for(let V in k)h(k[V].object),delete k[V];delete N[M.id]}}function A(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function sg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==kn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Kn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==jn&&!A)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function og(i){let t=this,e=null,n=0,s=!1,r=!1,o=new un,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,y=b*4,x=d.clippingState||null;l.value=x,x=h(g,f,y,p);for(let T=0;T!==y;++T)x[T]=e[T];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ag(i){let t=new WeakMap;function e(o,a){return a===$a?o.mapping=us:a===Xa&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$a||a===Xa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nr=4,ju=[.125,.215,.35,.446,.526,.582],_s=20,rh=new hs,Qu=new ft,oh=null,ah=0,lh=0,ch=!1,gs=(1+Math.sqrt(5))/2,er=1/gs,td=[new D(-gs,er,0),new D(gs,er,0),new D(-er,0,gs),new D(er,0,gs),new D(0,gs,-er),new D(0,gs,er),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],lg=new D,Wi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=lg}=r;oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oh,ah,lh),this._renderer.xr.enabled=ch,t.scissorTest=!1,Pl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oh=this._renderer.getRenderTarget(),ah=this._renderer.getActiveCubeFace(),lh=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:vn,format:kn,colorSpace:rs,depthBuffer:!1},s=ed(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ed(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(r)),this._blurMaterial=hg(r,t,e)}return s}_compileMaterial(t){let e=new St(this._lodPlanes[0],t);this._renderer.compile(e,rh)}_sceneToCubeUV(t,e,n,s,r){let l=new ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Qu),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Rn({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new St(new me,_),d=!1,b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,d=!0):(_.color.copy(Qu),d=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Pl(s,x*T,y>2?T:0,T,T),u.setRenderTarget(s),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===us||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Pl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,rh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=td[(s-r-1)%td.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_s-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let d=[],b=0;for(let S=0;S<_s;++S){let A=S/_,v=Math.exp(-A*A/2);d.push(v),S===0?b+=v:S<m&&(b+=2*v)}for(let S=0;S<d.length;S++)d[S]=d[S]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-nr?s-y+nr:0),E=4*(this._cubeSize-x);Pl(e,T,E,3*x,2*x),l.setRenderTarget(e),l.render(u,rh)}};function cg(i){let t=[],e=[],n=[],s=i,r=i-nr+1+ju.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-nr?l=ju[o-i+nr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,b=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){let S=E%3*2/3-1,A=E>2?0:-1,v=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];b.set(v,_*g*E),y.set(f,m*g*E);let M=[E,E,E,E,E,E];x.set(M,d*g*E)}let T=new Ae;T.setAttribute("position",new Ze(b,_)),T.setAttribute("uv",new Ze(y,m)),T.setAttribute("faceIndex",new Ze(x,d)),t.push(T),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ed(i,t,e){let n=new Je(i,t,e);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hg(i,t,e){let n=new Float32Array(_s),s=new D(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function nd(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function id(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function vh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ug(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===$a||l===Xa,h=l===us||l===ds;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Wi(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Wi(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function dg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let y=0,x=b.length;y<x;y+=3){let T=b[y+0],E=b[y+1],S=b[y+2];f.push(T,E,E,S,S,T)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,x=b.length/3-1;y<x;y+=3){let T=y+0,E=y+1,S=y+2;f.push(T,E,E,S,S,T)}}else return;let m=new(Qc(f)?Hr:kr)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function pg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*_[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*T*4*u),S=new Br(E,x,T,u);S.type=jn,S.needsUpdate=!0;let A=y*4;for(let M=0;M<u;M++){let L=m[M],N=d[M],k=b[M],V=x*T*4*M;for(let W=0;W<L.count;W++){let X=W*A;p===!0&&(s.fromBufferAttribute(L,W),E[V+X+0]=s.x,E[V+X+1]=s.y,E[V+X+2]=s.z,E[V+X+3]=0),g===!0&&(s.fromBufferAttribute(N,W),E[V+X+4]=s.x,E[V+X+5]=s.y,E[V+X+6]=s.z,E[V+X+7]=0),_===!0&&(s.fromBufferAttribute(k,W),E[V+X+8]=s.x,E[V+X+9]=s.y,E[V+X+10]=s.z,E[V+X+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new dt(x,T)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _g(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var bd=new dn,sd=new Xr(1,1),Sd=new Br,wd=new na,Ed=new Gr,rd=[],od=[],ad=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),We(e,n)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),We(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;ad.set(n),i.uniformMatrix4fv(this.addr,!1,ad),We(e,n)}}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=Jc,r=sd):r=bd,e.setTexture2D(t||r,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wd,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ed,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function Og(i){switch(i){case 5126:return xg;case 35664:return vg;case 35665:return yg;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}function Bg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hg(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Vg(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Gg(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $g(i,t){i.uniform1iv(this.addr,t)}function Xg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function Jg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function jg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bd,r[o])}function t_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wd,r[o])}function e_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ed,r[o])}function n_(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sd,r[o])}function i_(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Hg;case 35674:return Vg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return $g;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return Kg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function s_(i,t,e){let n=i.name,s=n.length;for(hh.lastIndex=0;;){let r=hh.exec(n),o=hh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hd(e,c===void 0?new uh(a,i,t):new dh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new fh(a),hd(e,u)),e=u}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);s_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var r_=37297,o_=0;function a_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var dd=new Xt;function l_(i){ie._getMatrix(dd,ie.workingColorSpace,i);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+a_(i.getShaderSource(t),a)}else return r}function c_(i,t){let e=l_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h_(i,t){let e;switch(t){case za:e="Linear";break;case ka:e="Reinhard";break;case Ha:e="Cineon";break;case Zs:e="ACESFilmic";break;case Ga:e="AgX";break;case Wa:e="Neutral";break;case Va:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new D;function u_(){ie.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function f_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function p_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function mo(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(m_,__)}var g_=new Map;function __(i,t){let e=Zt[t];if(e===void 0){let n=g_.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ph(e)}var x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(x_,v_)}function v_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function y_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ia?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function M_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case ds:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function S_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ba:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Fu:t="ENVMAP_BLENDING_ADD";break}return t}function w_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function E_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=y_(e),c=M_(e),h=b_(e),u=S_(e),f=w_(e),p=d_(e),g=f_(r),_=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),d.length>0&&(d+=`
`)):(m=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),d=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?h_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=ph(o),o=pd(o,e),o=md(o,e),a=ph(a),a=pd(a,e),a=md(a,e),o=gd(o),a=gd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=b+m+o,x=b+d+a,T=ud(s,s.VERTEX_SHADER,y),E=ud(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(T)||"",V=s.getShaderInfoLog(E)||"",W=N.trim(),X=k.trim(),it=V.trim(),$=!0,ut=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,E);else{let _t=fd(s,T,"vertex"),Tt=fd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+_t+`
`+Tt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||it==="")&&(ut=!1);ut&&(L.diagnostics={runnable:$,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:it,prefix:d}})}s.deleteShader(T),s.deleteShader(E),A=new ir(s,_),v=p_(s,_)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,r_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var T_=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gh(t),e.set(t,n)),n}},gh=class{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}};function A_(i,t,e,n,s,r,o){let a=new zr,l=new mh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,M,L,N,k){let V=N.fog,W=k.geometry,X=v.isMeshStandardMaterial?N.environment:null,it=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),$=it&&it.mapping===lo?it.image.height:null,ut=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let _t=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Tt=_t!==void 0?_t.length:0,$t=0;W.morphAttributes.position!==void 0&&($t=1),W.morphAttributes.normal!==void 0&&($t=2),W.morphAttributes.color!==void 0&&($t=3);let he,ue,Kt,et;if(ut){let kt=ai[ut];he=kt.vertexShader,ue=kt.fragmentShader}else he=v.vertexShader,ue=v.fragmentShader,l.update(v),Kt=l.getVertexShaderID(v),et=l.getFragmentShaderID(v);let nt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Nt=k.isInstancedMesh===!0,At=k.isBatchedMesh===!0,Gt=!!v.map,Re=!!v.matcap,U=!!it,oe=!!v.aoMap,zt=!!v.lightMap,Ut=!!v.bumpMap,wt=!!v.normalMap,te=!!v.displacementMap,mt=!!v.emissiveMap,Vt=!!v.metalnessMap,Ee=!!v.roughnessMap,Rt=v.anisotropy>0,I=v.clearcoat>0,w=v.dispersion>0,G=v.iridescence>0,Q=v.sheen>0,st=v.transmission>0,j=Rt&&!!v.anisotropyMap,Lt=I&&!!v.clearcoatMap,ht=I&&!!v.clearcoatNormalMap,Ct=I&&!!v.clearcoatRoughnessMap,Pt=G&&!!v.iridescenceMap,at=G&&!!v.iridescenceThicknessMap,xt=Q&&!!v.sheenColorMap,C=Q&&!!v.sheenRoughnessMap,O=!!v.specularMap,H=!!v.specularColorMap,F=!!v.specularIntensityMap,P=st&&!!v.transmissionMap,q=st&&!!v.thicknessMap,K=!!v.gradientMap,rt=!!v.alphaMap,tt=v.alphaTest>0,Y=!!v.alphaHash,ct=!!v.extensions,Mt=Ei;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let jt={shaderID:ut,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:ue,defines:v.defines,customVertexShaderID:Kt,customFragmentShaderID:et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:At,batchingColor:At&&k._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&k.instanceColor!==null,instancingMorph:Nt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:rs,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:Re,envMap:U,envMapMode:U&&it.mapping,envMapCubeUVHeight:$,aoMap:oe,lightMap:zt,bumpMap:Ut,normalMap:wt,displacementMap:f&&te,emissiveMap:mt,normalMapObjectSpace:wt&&v.normalMapType===ku,normalMapTangentSpace:wt&&v.normalMapType===Cl,metalnessMap:Vt,roughnessMap:Ee,anisotropy:Rt,anisotropyMap:j,clearcoat:I,clearcoatMap:Lt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Ct,dispersion:w,iridescence:G,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:Q,sheenColorMap:xt,sheenRoughnessMap:C,specularMap:O,specularColorMap:H,specularIntensityMap:F,transmission:st,transmissionMap:P,thicknessMap:q,gradientMap:K,opaque:v.transparent===!1&&v.blending===Mi&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:tt,alphaHash:Y,combine:v.combine,mapUv:Gt&&_(v.map.channel),aoMapUv:oe&&_(v.aoMap.channel),lightMapUv:zt&&_(v.lightMap.channel),bumpMapUv:Ut&&_(v.bumpMap.channel),normalMapUv:wt&&_(v.normalMap.channel),displacementMapUv:te&&_(v.displacementMap.channel),emissiveMapUv:mt&&_(v.emissiveMap.channel),metalnessMapUv:Vt&&_(v.metalnessMap.channel),roughnessMapUv:Ee&&_(v.roughnessMap.channel),anisotropyMapUv:j&&_(v.anisotropyMap.channel),clearcoatMapUv:Lt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:C&&_(v.sheenRoughnessMap.channel),specularMapUv:O&&_(v.specularMap.channel),specularColorMapUv:H&&_(v.specularColorMap.channel),specularIntensityMapUv:F&&_(v.specularIntensityMap.channel),transmissionMapUv:P&&_(v.transmissionMap.channel),thicknessMapUv:q&&_(v.thicknessMap.channel),alphaMapUv:rt&&_(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(wt||Rt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&(Gt||rt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:$t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:mt&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zn,flipSided:v.side===Ve,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ct&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&v.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function d(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(b(M,v),y(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function b(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function y(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){let M=g[v.type],L;if(M){let N=ai[M];L=Qn.clone(N.uniforms)}else L=v.uniforms;return L}function T(v,M){let L;for(let N=0,k=h.length;N<k;N++){let V=h[N];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new E_(i,M,v,r),h.push(L)),L}function E(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function S(v){l.remove(v)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:A}}function R_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||C_),n.length>1&&n.sort(f||xd),s.length>1&&s.sort(f||xd)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function I_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vd,i.set(n,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function P_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ft};break;case"SpotLight":e={position:new D,direction:new D,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":e={color:new ft,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function L_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var D_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N_(i){let t=new P_,e=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ce,o=new ce;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,b=0,y=0,x=0,T=0,E=0,S=0;c.sort(U_);for(let v=0,M=c.length;v<M;v++){let L=c[v],N=L.color,k=L.intensity,V=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],k);S++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,$=e.get(L);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=X,p++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(N).multiplyScalar(k),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;let it=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,it.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=it.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=W,x++}_++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(N).multiplyScalar(k),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let it=L.shadow,$=e.get(L);$.shadowIntensity=it.intensity,$.shadowBias=it.bias,$.shadowNormalBias=it.normalBias,$.shadowRadius=it.radius,$.shadowMapSize=it.mapSize,$.shadowCameraNear=it.camera.near,$.shadowCameraFar=it.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=X,g++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(k),X.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==T||A.numLightProbes!==S)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=T,A.numLightProbes=S,n.version=D_++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let y=c[d];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function yd(i){let t=new N_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function F_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yd(i),t.set(s,[a])):r>=o.length?(a=new yd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function z_(i,t,e){let n=new $s,s=new dt,r=new dt,o=new fe,a=new _a({depthPacking:zu}),l=new xa,c={},h=e.maxTextureSize,u={[qn]:Ve,[Ve]:qn,[zn]:zn},f=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:O_,fragmentShader:B_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new St(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let d=this.type;this.render=function(E,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Jn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=d!==oi&&this.type===oi,V=d===oi&&this.type!==oi;for(let W=0,X=E.length;W<X;W++){let it=E[W],$=it.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ut=$.getFrameExtents();if(s.multiply(ut),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,$.mapSize.y=r.y)),$.map===null||k===!0||V===!0){let Tt=this.type!==oi?{minFilter:gn,magFilter:gn}:{};$.map!==null&&$.map.dispose(),$.map=new Je(s.x,s.y,Tt),$.map.texture.name=it.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let _t=$.getViewportCount();for(let Tt=0;Tt<_t;Tt++){let $t=$.getViewport(Tt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),N.viewport(o),$.updateMatrices(it,Tt),n=$.getFrustum(),x(S,A,$.camera,it,this.type)}$.isPointLightShadow!==!0&&this.type===oi&&b($,A),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(v,M,L)};function b(E,S){let A=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Je(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,A,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,A,p,_,null)}function y(E,S,A,v){let M=null,L=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let N=M.uuid,k=S.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let W=V[k];W===void 0&&(W=M.clone(),V[k]=W,S.addEventListener("dispose",T)),M=W}if(M.visible=S.visible,M.wireframe=S.wireframe,v===oi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=A}return M}function x(E,S,A,v,M){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===oi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let k=t.update(E),V=E.material;if(Array.isArray(V)){let W=k.groups;for(let X=0,it=W.length;X<it;X++){let $=W[X],ut=V[$.materialIndex];if(ut&&ut.visible){let _t=y(E,ut,v,M);E.onBeforeShadow(i,E,S,A,k,_t,$),i.renderBufferDirect(A,null,k,_t,E,$),E.onAfterShadow(i,E,S,A,k,_t,$)}}}else if(V.visible){let W=y(E,V,v,M);E.onBeforeShadow(i,E,S,A,k,W,null),i.renderBufferDirect(A,null,k,W,E,null),E.onAfterShadow(i,E,S,A,k,W,null)}}let N=E.children;for(let k=0,V=N.length;k<V;k++)x(N[k],S,A,v,M)}function T(E){E.target.removeEventListener("dispose",T);for(let A in c){let v=c[A],M=E.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var k_={[Pa]:La,[Da]:Fa,[Ua]:Oa,[ss]:Na,[La]:Pa,[Fa]:Da,[Oa]:Ua,[Na]:ss};function H_(i,t){function e(){let P=!1,q=new fe,K=null,rt=new fe(0,0,0,0);return{setMask:function(tt){K!==tt&&!P&&(i.colorMask(tt,tt,tt,tt),K=tt)},setLocked:function(tt){P=tt},setClear:function(tt,Y,ct,Mt,jt){jt===!0&&(tt*=Mt,Y*=Mt,ct*=Mt),q.set(tt,Y,ct,Mt),rt.equals(q)===!1&&(i.clearColor(tt,Y,ct,Mt),rt.copy(q))},reset:function(){P=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,K=null,rt=null,tt=null;return{setReversed:function(Y){if(q!==Y){let ct=t.get("EXT_clip_control");Y?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),q=Y;let Mt=tt;tt=null,this.setClear(Mt)}},getReversed:function(){return q},setTest:function(Y){Y?nt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(Y){K!==Y&&!P&&(i.depthMask(Y),K=Y)},setFunc:function(Y){if(q&&(Y=k_[Y]),rt!==Y){switch(Y){case Pa:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Y}},setLocked:function(Y){P=Y},setClear:function(Y){tt!==Y&&(q&&(Y=1-Y),i.clearDepth(Y),tt=Y)},reset:function(){P=!1,K=null,rt=null,tt=null,q=!1}}}function s(){let P=!1,q=null,K=null,rt=null,tt=null,Y=null,ct=null,Mt=null,jt=null;return{setTest:function(kt){P||(kt?nt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(kt){q!==kt&&!P&&(i.stencilMask(kt),q=kt)},setFunc:function(kt,Qe,ae){(K!==kt||rt!==Qe||tt!==ae)&&(i.stencilFunc(kt,Qe,ae),K=kt,rt=Qe,tt=ae)},setOp:function(kt,Qe,ae){(Y!==kt||ct!==Qe||Mt!==ae)&&(i.stencilOp(kt,Qe,ae),Y=kt,ct=Qe,Mt=ae)},setLocked:function(kt){P=kt},setClear:function(kt){jt!==kt&&(i.clearStencil(kt),jt=kt)},reset:function(){P=!1,q=null,K=null,rt=null,tt=null,Y=null,ct=null,Mt=null,jt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,y=null,x=null,T=null,E=null,S=new ft(0,0,0),A=0,v=!1,M=null,L=null,N=null,k=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec($)[1]),X=it>=1):$.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=it>=2);let ut=null,_t={},Tt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),he=new fe().fromArray(Tt),ue=new fe().fromArray($t);function Kt(P,q,K,rt){let tt=new Uint8Array(4),Y=i.createTexture();i.bindTexture(P,Y),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<K;ct++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(q+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return Y}let et={};et[i.TEXTURE_2D]=Kt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(ss),Ut(!1),wt(Bc),nt(i.CULL_FACE),oe(Jn);function nt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Nt(P,q){return u[P]!==q?(i.bindFramebuffer(P,q),u[P]=q,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=q),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=q),!0):!1}function At(P,q){let K=p,rt=!1;if(P){K=f.get(q),K===void 0&&(K=[],f.set(q,K));let tt=P.textures;if(K.length!==tt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,ct=tt.length;Y<ct;Y++)K[Y]=i.COLOR_ATTACHMENT0+Y;K.length=tt.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function Gt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Re={[Oi]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};Re[yu]=i.MIN,Re[Mu]=i.MAX;let U={[bu]:i.ZERO,[Su]:i.ONE,[wu]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Iu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Pu]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(P,q,K,rt,tt,Y,ct,Mt,jt,kt){if(P===Jn){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(nt(i.BLEND),_=!0),P!==_u){if(P!==m||kt!==v){if((d!==Oi||x!==Oi)&&(i.blendEquation(i.FUNC_ADD),d=Oi,x=Oi),kt)switch(P){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,y=null,T=null,E=null,S.set(0,0,0),A=0,m=P,v=kt}return}tt=tt||q,Y=Y||K,ct=ct||rt,(q!==d||tt!==x)&&(i.blendEquationSeparate(Re[q],Re[tt]),d=q,x=tt),(K!==b||rt!==y||Y!==T||ct!==E)&&(i.blendFuncSeparate(U[K],U[rt],U[Y],U[ct]),b=K,y=rt,T=Y,E=ct),(Mt.equals(S)===!1||jt!==A)&&(i.blendColor(Mt.r,Mt.g,Mt.b,jt),S.copy(Mt),A=jt),m=P,v=!1}function zt(P,q){P.side===zn?bt(i.CULL_FACE):nt(i.CULL_FACE);let K=P.side===Ve;q&&(K=!K),Ut(K),P.blending===Mi&&P.transparent===!1?oe(Jn):oe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;a.setTest(rt),rt&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),mt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function wt(P){P!==mu?(nt(i.CULL_FACE),P!==L&&(P===Bc?i.cullFace(i.BACK):P===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),L=P}function te(P){P!==N&&(X&&i.lineWidth(P),N=P)}function mt(P,q,K){P?(nt(i.POLYGON_OFFSET_FILL),(k!==q||V!==K)&&(i.polygonOffset(q,K),k=q,V=K)):bt(i.POLYGON_OFFSET_FILL)}function Vt(P){P?nt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Ee(P){P===void 0&&(P=i.TEXTURE0+W-1),ut!==P&&(i.activeTexture(P),ut=P)}function Rt(P,q,K){K===void 0&&(ut===null?K=i.TEXTURE0+W-1:K=ut);let rt=_t[K];rt===void 0&&(rt={type:void 0,texture:void 0},_t[K]=rt),(rt.type!==P||rt.texture!==q)&&(ut!==K&&(i.activeTexture(K),ut=K),i.bindTexture(P,q||et[P]),rt.type=P,rt.texture=q)}function I(){let P=_t[ut];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function st(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ct(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pt(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function at(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(P){he.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),he.copy(P))}function C(P){ue.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ue.copy(P))}function O(P,q){let K=c.get(q);K===void 0&&(K=new WeakMap,c.set(q,K));let rt=K.get(P);rt===void 0&&(rt=i.getUniformBlockIndex(q,P.name),K.set(P,rt))}function H(P,q){let rt=c.get(q).get(P);l.get(q)!==rt&&(i.uniformBlockBinding(q,rt,P.__bindingPointIndex),l.set(q,rt))}function F(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,_t={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,y=null,x=null,T=null,E=null,S=new ft(0,0,0),A=0,v=!1,M=null,L=null,N=null,k=null,V=null,he.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:bt,bindFramebuffer:Nt,drawBuffers:At,useProgram:Gt,setBlending:oe,setMaterial:zt,setFlipSided:Ut,setCullFace:wt,setLineWidth:te,setPolygonOffset:mt,setScissorTest:Vt,activeTexture:Ee,bindTexture:Rt,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Pt,texImage3D:at,updateUBOMapping:O,uniformBlockBinding:H,texStorage2D:ht,texStorage3D:Ct,texSubImage2D:Q,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:Lt,scissor:xt,viewport:C,reset:F}}function V_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return p?new OffscreenCanvas(I,w):Or("canvas")}function _(I,w,G){let Q=1,st=Rt(I);if((st.width>G||st.height>G)&&(Q=G/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(Q*st.width),Lt=Math.floor(Q*st.height);u===void 0&&(u=g(j,Lt));let ht=w?g(j,Lt):u;return ht.width=j,ht.height=Lt,ht.getContext("2d").drawImage(I,0,0,j,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+Lt+")."),ht}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,w,G,Q,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=w;if(w===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),w===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let Lt=st?Nr:ie.getTransfer(Q);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Lt===le?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(I,w){let G;return I?w===null||w===Gi||w===Ks?G=i.DEPTH24_STENCIL8:w===jn?G=i.DEPTH32F_STENCIL8:w===Js&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gi||w===Ks?G=i.DEPTH_COMPONENT24:w===jn?G=i.DEPTH_COMPONENT32F:w===Js&&(G=i.DEPTH_COMPONENT16),G}function T(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==gn&&I.minFilter!==Yn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=I.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&h.delete(w)}function S(I){let w=I.target;w.removeEventListener("dispose",S),M(w)}function A(I){let w=n.get(I);if(w.__webglInit===void 0)return;let G=I.source,Q=f.get(G);if(Q){let st=Q[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&v(I),Object.keys(Q).length===0&&f.delete(G)}n.remove(I)}function v(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let G=I.source,Q=f.get(G);delete Q[w.__cacheKey],o.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let st=0;st<w.__webglFramebuffer[Q].length;st++)i.deleteFramebuffer(w.__webglFramebuffer[Q][st]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let G=I.textures;for(let Q=0,st=G.length;Q<st;Q++){let j=n.get(G[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(I)}let L=0;function N(){L=0}function k(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function V(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function W(I,w){let G=n.get(I);if(I.isVideoTexture&&Vt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function X(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){et(G,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function it(I,w){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){et(G,I,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function $(I,w){let G=n.get(I);if(I.version>0&&G.__version!==I.version){nt(G,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}let ut={[Bs]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},_t={[gn]:i.NEAREST,[Ou]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},Tt={[Hu]:i.NEVER,[qu]:i.ALWAYS,[Vu]:i.LESS,[Jc]:i.LEQUAL,[Gu]:i.EQUAL,[Xu]:i.GEQUAL,[Wu]:i.GREATER,[$u]:i.NOTEQUAL};function $t(I,w){if(w.type===jn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Yn||w.magFilter===qa||w.magFilter===co||w.magFilter===Vi||w.minFilter===Yn||w.minFilter===qa||w.minFilter===co||w.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ut[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ut[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ut[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,_t[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,_t[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Tt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==co&&w.minFilter!==Vi||w.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));let Q=w.source,st=f.get(Q);st===void 0&&(st={},f.set(Q,st));let j=V(w);if(j!==I.__cacheKey){st[j]===void 0&&(st[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[j].usedTimes++;let Lt=st[I.__cacheKey];Lt!==void 0&&(st[I.__cacheKey].usedTimes--,Lt.usedTimes===0&&v(w)),I.__cacheKey=j,I.__webglTexture=st[j].texture}return G}function ue(I,w,G){return Math.floor(Math.floor(I/G)/w)}function Kt(I,w,G,Q){let j=I.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,Q,w.data);else{j.sort((at,xt)=>at.start-xt.start);let Lt=0;for(let at=1;at<j.length;at++){let xt=j[Lt],C=j[at],O=xt.start+xt.count,H=ue(C.start,w.width,4),F=ue(xt.start,w.width,4);C.start<=O+1&&H===F&&ue(C.start+C.count-1,w.width,4)===H?xt.count=Math.max(xt.count,C.start+C.count-xt.start):(++Lt,j[Lt]=C)}j.length=Lt+1;let ht=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let at=0,xt=j.length;at<xt;at++){let C=j[at],O=Math.floor(C.start/4),H=Math.ceil(C.count/4),F=O%w.width,P=Math.floor(O/w.width),q=H,K=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,F),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,F,P,q,K,G,Q,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function et(I,w,G){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);let st=he(I,w),j=w.source;e.bindTexture(Q,I.__webglTexture,i.TEXTURE0+G);let Lt=n.get(j);if(j.version!==Lt.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let ht=ie.getPrimaries(ie.workingColorSpace),Ct=w.colorSpace===Ti?null:ie.getPrimaries(w.colorSpace),Pt=w.colorSpace===Ti||ht===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let at=_(w.image,!1,s.maxTextureSize);at=Ee(w,at);let xt=r.convert(w.format,w.colorSpace),C=r.convert(w.type),O=y(w.internalFormat,xt,C,w.colorSpace,w.isVideoTexture);$t(Q,w);let H,F=w.mipmaps,P=w.isVideoTexture!==!0,q=Lt.__version===void 0||st===!0,K=j.dataReady,rt=T(w,at);if(w.isDepthTexture)O=x(w.format===js,w.type),q&&(P?e.texStorage2D(i.TEXTURE_2D,1,O,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,O,at.width,at.height,0,xt,C,null));else if(w.isDataTexture)if(F.length>0){P&&q&&e.texStorage2D(i.TEXTURE_2D,rt,O,F[0].width,F[0].height);for(let tt=0,Y=F.length;tt<Y;tt++)H=F[tt],P?K&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,H.width,H.height,xt,C,H.data):e.texImage2D(i.TEXTURE_2D,tt,O,H.width,H.height,0,xt,C,H.data);w.generateMipmaps=!1}else P?(q&&e.texStorage2D(i.TEXTURE_2D,rt,O,at.width,at.height),K&&Kt(w,at,xt,C)):e.texImage2D(i.TEXTURE_2D,0,O,at.width,at.height,0,xt,C,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){P&&q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,O,F[0].width,F[0].height,at.depth);for(let tt=0,Y=F.length;tt<Y;tt++)if(H=F[tt],w.format!==kn)if(xt!==null)if(P){if(K)if(w.layerUpdates.size>0){let ct=sh(H.width,H.height,w.format,w.type);for(let Mt of w.layerUpdates){let jt=H.data.subarray(Mt*ct/H.data.BYTES_PER_ELEMENT,(Mt+1)*ct/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Mt,H.width,H.height,1,xt,jt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,H.width,H.height,at.depth,xt,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,O,H.width,H.height,at.depth,0,H.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?K&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,H.width,H.height,at.depth,xt,C,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,O,H.width,H.height,at.depth,0,xt,C,H.data)}else{P&&q&&e.texStorage2D(i.TEXTURE_2D,rt,O,F[0].width,F[0].height);for(let tt=0,Y=F.length;tt<Y;tt++)H=F[tt],w.format!==kn?xt!==null?P?K&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,H.width,H.height,xt,H.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,O,H.width,H.height,0,H.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?K&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,H.width,H.height,xt,C,H.data):e.texImage2D(i.TEXTURE_2D,tt,O,H.width,H.height,0,xt,C,H.data)}else if(w.isDataArrayTexture)if(P){if(q&&e.texStorage3D(i.TEXTURE_2D_ARRAY,rt,O,at.width,at.height,at.depth),K)if(w.layerUpdates.size>0){let tt=sh(at.width,at.height,w.format,w.type);for(let Y of w.layerUpdates){let ct=at.data.subarray(Y*tt/at.data.BYTES_PER_ELEMENT,(Y+1)*tt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,at.width,at.height,1,xt,C,ct)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,C,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,at.width,at.height,at.depth,0,xt,C,at.data);else if(w.isData3DTexture)P?(q&&e.texStorage3D(i.TEXTURE_3D,rt,O,at.width,at.height,at.depth),K&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,C,at.data)):e.texImage3D(i.TEXTURE_3D,0,O,at.width,at.height,at.depth,0,xt,C,at.data);else if(w.isFramebufferTexture){if(q)if(P)e.texStorage2D(i.TEXTURE_2D,rt,O,at.width,at.height);else{let tt=at.width,Y=at.height;for(let ct=0;ct<rt;ct++)e.texImage2D(i.TEXTURE_2D,ct,O,tt,Y,0,xt,C,null),tt>>=1,Y>>=1}}else if(F.length>0){if(P&&q){let tt=Rt(F[0]);e.texStorage2D(i.TEXTURE_2D,rt,O,tt.width,tt.height)}for(let tt=0,Y=F.length;tt<Y;tt++)H=F[tt],P?K&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,xt,C,H):e.texImage2D(i.TEXTURE_2D,tt,O,xt,C,H);w.generateMipmaps=!1}else if(P){if(q){let tt=Rt(at);e.texStorage2D(i.TEXTURE_2D,rt,O,tt.width,tt.height)}K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,C,at)}else e.texImage2D(i.TEXTURE_2D,0,O,xt,C,at);m(w)&&d(Q),Lt.__version=j.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function nt(I,w,G){if(w.image.length!==6)return;let Q=he(I,w),st=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let j=n.get(st);if(st.version!==j.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);let Lt=ie.getPrimaries(ie.workingColorSpace),ht=w.colorSpace===Ti?null:ie.getPrimaries(w.colorSpace),Ct=w.colorSpace===Ti||Lt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,xt=[];for(let Y=0;Y<6;Y++)!Pt&&!at?xt[Y]=_(w.image[Y],!0,s.maxCubemapSize):xt[Y]=at?w.image[Y].image:w.image[Y],xt[Y]=Ee(w,xt[Y]);let C=xt[0],O=r.convert(w.format,w.colorSpace),H=r.convert(w.type),F=y(w.internalFormat,O,H,w.colorSpace),P=w.isVideoTexture!==!0,q=j.__version===void 0||Q===!0,K=st.dataReady,rt=T(w,C);$t(i.TEXTURE_CUBE_MAP,w);let tt;if(Pt){P&&q&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,F,C.width,C.height);for(let Y=0;Y<6;Y++){tt=xt[Y].mipmaps;for(let ct=0;ct<tt.length;ct++){let Mt=tt[ct];w.format!==kn?O!==null?P?K&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,0,0,Mt.width,Mt.height,O,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,F,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,0,0,Mt.width,Mt.height,O,H,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,F,Mt.width,Mt.height,0,O,H,Mt.data)}}}else{if(tt=w.mipmaps,P&&q){tt.length>0&&rt++;let Y=Rt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,F,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(at){P?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,xt[Y].width,xt[Y].height,O,H,xt[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,F,xt[Y].width,xt[Y].height,0,O,H,xt[Y].data);for(let ct=0;ct<tt.length;ct++){let jt=tt[ct].image[Y].image;P?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,0,0,jt.width,jt.height,O,H,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,F,jt.width,jt.height,0,O,H,jt.data)}}else{P?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,O,H,xt[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,F,O,H,xt[Y]);for(let ct=0;ct<tt.length;ct++){let Mt=tt[ct];P?K&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,0,0,O,H,Mt.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,F,O,H,Mt.image[Y])}}}m(w)&&d(i.TEXTURE_CUBE_MAP),j.__version=st.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function bt(I,w,G,Q,st,j){let Lt=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),Ct=y(G.internalFormat,Lt,ht,G.colorSpace),Pt=n.get(w),at=n.get(G);if(at.__renderTarget=w,!Pt.__hasExternalTextures){let xt=Math.max(1,w.width>>j),C=Math.max(1,w.height>>j);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,j,Ct,xt,C,w.depth,0,Lt,ht,null):e.texImage2D(st,j,Ct,xt,C,0,Lt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,st,at.__webglTexture,0,te(w)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,st,at.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(I,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let Q=w.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,j=x(w.stencilBuffer,st),Lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=te(w);mt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,j,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,I)}else{let Q=w.textures;for(let st=0;st<Q.length;st++){let j=Q[st],Lt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),Ct=y(j.internalFormat,Lt,ht,j.colorSpace),Pt=te(w);G&&mt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Ct,w.width,w.height):mt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let st=Q.__webglTexture,j=te(w);if(w.depthTexture.format===zs)mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(w.depthTexture.format===js)mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Gt(I){let w=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=Q}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Q=I.texture.mipmaps;Q&&Q.length>0?At(w.__webglFramebuffer[0],I):At(w.__webglFramebuffer,I)}else if(G){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),Nt(w.__webglDepthbuffer[Q],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}else{let Q=I.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Nt(w.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(I,w,G){let Q=n.get(I);w!==void 0&&bt(Q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Gt(I)}function U(I){let w=I.texture,G=n.get(I),Q=n.get(w);I.addEventListener("dispose",S);let st=I.textures,j=I.isWebGLCubeRenderTarget===!0,Lt=st.length>1;if(Lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ht]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)G.__webglFramebuffer[ht][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)G.__webglFramebuffer[ht]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let ht=0,Ct=st.length;ht<Ct;ht++){let Pt=n.get(st[ht]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&mt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ht=0;ht<st.length;ht++){let Ct=st[ht];G.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ht]);let Pt=r.convert(Ct.format,Ct.colorSpace),at=r.convert(Ct.type),xt=y(Ct.internalFormat,Pt,at,Ct.colorSpace,I.isXRRenderTarget===!0),C=te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,C,xt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,G.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),$t(i.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)bt(G.__webglFramebuffer[ht][Ct],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct);else bt(G.__webglFramebuffer[ht],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(w)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ht=0,Ct=st.length;ht<Ct;ht++){let Pt=st[ht],at=n.get(Pt),xt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,at.__webglTexture),$t(xt,Pt),bt(G.__webglFramebuffer,I,Pt,i.COLOR_ATTACHMENT0+ht,xt,0),m(Pt)&&d(xt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),$t(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)bt(G.__webglFramebuffer[Ct],I,w,i.COLOR_ATTACHMENT0,ht,Ct);else bt(G.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ht,0);m(w)&&d(ht),e.unbindTexture()}I.depthBuffer&&Gt(I)}function oe(I){let w=I.textures;for(let G=0,Q=w.length;G<Q;G++){let st=w[G];if(m(st)){let j=b(I),Lt=n.get(st).__webglTexture;e.bindTexture(j,Lt),d(j),e.unbindTexture()}}}let zt=[],Ut=[];function wt(I){if(I.samples>0){if(mt(I)===!1){let w=I.textures,G=I.width,Q=I.height,st=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(I),ht=w.length>1;if(ht)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Ct=I.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let at=n.get(w[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,st,i.NEAREST),l===!0&&(zt.length=0,Ut.length=0,zt.push(i.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(zt.push(j),Ut.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let at=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function te(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ee(I,w){let G=I.colorSpace,Q=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==rs&&G!==Ti&&(ie.getTransfer(G)===le?(Q!==kn||st!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Rt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=it,this.setTextureCube=$,this.rebindTextures=Re,this.setupRenderTarget=U,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=mt}function G_(i,t){function e(n,s=Ti){let r,o=ie.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===kn)return i.RGBA;if(n===zs)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Zc)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Tl||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Me({vertexShader:W_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new _h,d={},b=e.getContextAttributes(),y=null,x=null,T=[],E=[],S=new dt,A=null,v=new ke;v.viewport=new fe;let M=new ke;M.viewport=new fe;let L=[v,M],N=new Ca,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let nt=T[et];return nt===void 0&&(nt=new Gs,T[et]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(et){let nt=T[et];return nt===void 0&&(nt=new Gs,T[et]=nt),nt.getGripSpace()},this.getHand=function(et){let nt=T[et];return nt===void 0&&(nt=new Gs,T[et]=nt),nt.getHandSpace()};function W(et){let nt=E.indexOf(et.inputSource);if(nt===-1)return;let bt=T[nt];bt!==void 0&&(bt.update(et.inputSource,et.frame,c||o),bt.dispatchEvent({type:et.type,data:et.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let et=0;et<T.length;et++){let nt=E[et];nt!==null&&(E[et]=null,T[et].disconnect(nt))}k=null,V=null,m.reset();for(let et in d)delete d[et];t.setRenderTarget(y),p=null,f=null,u=null,s=null,x=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,At=null;b.depth&&(At=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=b.stencil?js:zs,Nt=b.stencil?Ks:Gi);let Gt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Je(f.textureWidth,f.textureHeight,{format:kn,type:Kn,depthTexture:new Xr(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Je(p.framebufferWidth,p.framebufferHeight,{format:kn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(et){for(let nt=0;nt<et.removed.length;nt++){let bt=et.removed[nt],Nt=E.indexOf(bt);Nt>=0&&(E[Nt]=null,T[Nt].disconnect(bt))}for(let nt=0;nt<et.added.length;nt++){let bt=et.added[nt],Nt=E.indexOf(bt);if(Nt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(bt),Nt=Gt;break}else if(E[Gt]===null){E[Gt]=bt,Nt=Gt;break}if(Nt===-1)break}let At=T[Nt];At&&At.connect(bt)}}let $=new D,ut=new D;function _t(et,nt,bt){$.setFromMatrixPosition(nt.matrixWorld),ut.setFromMatrixPosition(bt.matrixWorld);let Nt=$.distanceTo(ut),At=nt.projectionMatrix.elements,Gt=bt.projectionMatrix.elements,Re=At[14]/(At[10]-1),U=At[14]/(At[10]+1),oe=(At[9]+1)/At[5],zt=(At[9]-1)/At[5],Ut=(At[8]-1)/At[0],wt=(Gt[8]+1)/Gt[0],te=Re*Ut,mt=Re*wt,Vt=Nt/(-Ut+wt),Ee=Vt*-Ut;if(nt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ee),et.translateZ(Vt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),At[10]===-1)et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Rt=Re+Vt,I=U+Vt,w=te-Ee,G=mt+(Nt-Ee),Q=oe*U/I*Rt,st=zt*U/I*Rt;et.projectionMatrix.makePerspective(w,G,Q,st,Rt,I),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Tt(et,nt){nt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(nt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let nt=et.near,bt=et.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),N.near=M.near=v.near=nt,N.far=M.far=v.far=bt,(k!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=et.layers.mask|6,v.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Nt=et.parent,At=N.cameras;Tt(N,Nt);for(let Gt=0;Gt<At.length;Gt++)Tt(At[Gt],Nt);At.length===2?_t(N,v,M):N.projectionMatrix.copy(v.projectionMatrix),$t(et,N,Nt)};function $t(et,nt,bt){bt===null?et.matrix.copy(nt.matrixWorld):(et.matrix.copy(bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(nt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ks*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(et){return d[et]};let he=null;function ue(et,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Nt=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Nt=!0);for(let U=0;U<bt.length;U++){let oe=bt[U],zt=null;if(p!==null)zt=p.getViewport(oe);else{let wt=u.getViewSubImage(f,oe);zt=wt.viewport,U===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let Ut=L[U];Ut===void 0&&(Ut=new ke,Ut.layers.enable(U),Ut.viewport=new fe,L[U]=Ut),Ut.matrix.fromArray(oe.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(oe.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(zt.x,zt.y,zt.width,zt.height),U===0&&(N.matrix.copy(Ut.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Nt===!0&&N.cameras.push(Ut)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let U=u.getDepthInformation(bt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<bt.length;U++){let oe=bt[U].camera;if(oe){let zt=d[oe];zt||(zt=new qr,d[oe]=zt);let Ut=u.getCameraImage(oe);zt.sourceTexture=Ut}}}}for(let bt=0;bt<T.length;bt++){let Nt=E[bt],At=T[bt];Nt!==null&&At!==void 0&&At.update(Nt,nt,c||o)}he&&he(et,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Kt=new Md;Kt.setAnimationLoop(ue),this.setAnimationLoop=function(et){he=et},this.dispose=function(){}}},ms=new _n,X_=new ce;function q_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,th(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ve&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ve&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,ms.copy(x),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(ms)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let x=y.program;n.uniformBlockBinding(b,x)}function c(b,y){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(b,T);let E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let y=u();b.__bindingPointIndex=y;let x=i.createBuffer(),T=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],x=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,S=x.length;E<S;E++){let A=Array.isArray(x[E])?x[E]:[x[E]];for(let v=0,M=A.length;v<M;v++){let L=A[v];if(p(L,E,v,T)===!0){let N=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],V=0;for(let W=0;W<k.length;W++){let X=k[W],it=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,N+V,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,V),V+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,x,T){let E=b.value,S=y+"_"+x;if(T[S]===void 0)return typeof E=="number"||typeof E=="boolean"?T[S]=E:T[S]=E.clone(),!0;{let A=T[S];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return T[S]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(b){let y=b.uniforms,x=0,T=16;for(let S=0,A=y.length;S<A;S++){let v=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,L=v.length;M<L;M++){let N=v[M],k=Array.isArray(N.value)?N.value:[N.value];for(let V=0,W=k.length;V<W;V++){let X=k[V],it=_(X),$=x%T,ut=$%it.boundary,_t=$+ut;x+=ut,_t!==0&&T-_t<it.storage&&(x+=T-_t),N.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=it.storage}}}let E=x%T;return E>0&&(x+=T-E),b.__size=x,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Dl=class{constructor(t={}){let{canvas:e=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=en;let E=0,S=0,A=null,v=-1,M=null,L=new fe,N=new fe,k=null,V=new ft(0),W=0,X=e.width,it=e.height,$=1,ut=null,_t=null,Tt=new fe(0,0,X,it),$t=new fe(0,0,X,it),he=!1,ue=new $s,Kt=!1,et=!1,nt=new ce,bt=new D,Nt=new fe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Re(){return A===null?$:1}let U=n;function oe(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",rt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),U===null){let B="webgl2";if(U=oe(B,R),U===null)throw oe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,Ut,wt,te,mt,Vt,Ee,Rt,I,w,G,Q,st,j,Lt,ht,Ct,Pt,at,xt,C,O,H,F;function P(){zt=new dg(U),zt.init(),O=new G_(U,zt),Ut=new rg(U,zt,t,O),wt=new H_(U,zt),Ut.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),te=new mg(U),mt=new R_,Vt=new V_(U,zt,wt,mt,Ut,O,te),Ee=new ag(x),Rt=new ug(x),I=new Mp(U),H=new ig(U,I),w=new fg(U,I,te,H),G=new _g(U,w,I,te),at=new gg(U,Ut,Vt),ht=new og(mt),Q=new A_(x,Ee,Rt,zt,Ut,H,ht),st=new q_(x,mt),j=new I_,Lt=new F_(zt),Pt=new ng(x,Ee,Rt,wt,G,p,l),Ct=new z_(x,G,Ut),F=new Y_(U,te,Ut,wt),xt=new sg(U,zt,te),C=new pg(U,zt,te),te.programs=Q.programs,x.capabilities=Ut,x.extensions=zt,x.properties=mt,x.renderLists=j,x.shadowMap=Ct,x.state=wt,x.info=te}P();let q=new xh(x,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(X,it,!1))},this.getSize=function(R){return R.set(X,it)},this.setSize=function(R,B,Z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,it=B,e.width=Math.floor(R*$),e.height=Math.floor(B*$),Z===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(X*$,it*$).floor()},this.setDrawingBufferSize=function(R,B,Z){X=R,it=B,$=Z,e.width=Math.floor(R*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Tt)},this.setViewport=function(R,B,Z,J){R.isVector4?Tt.set(R.x,R.y,R.z,R.w):Tt.set(R,B,Z,J),wt.viewport(L.copy(Tt).multiplyScalar($).round())},this.getScissor=function(R){return R.copy($t)},this.setScissor=function(R,B,Z,J){R.isVector4?$t.set(R.x,R.y,R.z,R.w):$t.set(R,B,Z,J),wt.scissor(N.copy($t).multiplyScalar($).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){wt.setScissorTest(he=R)},this.setOpaqueSort=function(R){ut=R},this.setTransparentSort=function(R){_t=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,Z=!0){let J=0;if(R){let z=!1;if(A!==null){let lt=A.texture.format;z=lt===tl||lt===Qa||lt===ja}if(z){let lt=A.texture.type,vt=lt===Kn||lt===Gi||lt===Js||lt===Ks||lt===Za||lt===Ja,It=Pt.getClearColor(),Et=Pt.getClearAlpha(),Bt=It.r,Ht=It.g,Dt=It.b;vt?(g[0]=Bt,g[1]=Ht,g[2]=Dt,g[3]=Et,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Bt,_[1]=Ht,_[2]=Dt,_[3]=Et,U.clearBufferiv(U.COLOR,0,_))}else J|=U.COLOR_BUFFER_BIT}B&&(J|=U.DEPTH_BUFFER_BIT),Z&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",rt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Pt.dispose(),j.dispose(),Lt.dispose(),mt.dispose(),Ee.dispose(),Rt.dispose(),G.dispose(),H.dispose(),F.dispose(),Q.dispose(),q.dispose(),q.removeEventListener("sessionstart",ae),q.removeEventListener("sessionend",ni),Te.stop()};function K(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=te.autoReset,B=Ct.enabled,Z=Ct.autoUpdate,J=Ct.needsUpdate,z=Ct.type;P(),te.autoReset=R,Ct.enabled=B,Ct.autoUpdate=Z,Ct.needsUpdate=J,Ct.type=z}function tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Y(R){let B=R.target;B.removeEventListener("dispose",Y),ct(B)}function ct(R){Mt(R),mt.remove(R)}function Mt(R){let B=mt.get(R).programs;B!==void 0&&(B.forEach(function(Z){Q.releaseProgram(Z)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,Z,J,z,lt){B===null&&(B=At);let vt=z.isMesh&&z.matrixWorld.determinant()<0,It=Fe(R,B,Z,J,z);wt.setMaterial(J,vt);let Et=Z.index,Bt=1;if(J.wireframe===!0){if(Et=w.getWireframeAttribute(Z),Et===void 0)return;Bt=2}let Ht=Z.drawRange,Dt=Z.attributes.position,ee=Ht.start*Bt,_e=(Ht.start+Ht.count)*Bt;lt!==null&&(ee=Math.max(ee,lt.start*Bt),_e=Math.min(_e,(lt.start+lt.count)*Bt)),Et!==null?(ee=Math.max(ee,0),_e=Math.min(_e,Et.count)):Dt!=null&&(ee=Math.max(ee,0),_e=Math.min(_e,Dt.count));let De=_e-ee;if(De<0||De===1/0)return;H.setup(z,J,It,Z,Et);let Se,ye=xt;if(Et!==null&&(Se=I.get(Et),ye=C,ye.setIndex(Se)),z.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*Re()),ye.setMode(U.LINES)):ye.setMode(U.TRIANGLES);else if(z.isLine){let Ft=J.linewidth;Ft===void 0&&(Ft=1),wt.setLineWidth(Ft*Re()),z.isLineSegments?ye.setMode(U.LINES):z.isLineLoop?ye.setMode(U.LINE_LOOP):ye.setMode(U.LINE_STRIP)}else z.isPoints?ye.setMode(U.POINTS):z.isSprite&&ye.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ye.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,Ce=z._multiDrawCounts,se=z._multiDrawCount,Sn=Et?I.get(Et).bytesPerElement:1,bs=mt.get(J).currentProgram.getUniforms();for(let wn=0;wn<se;wn++)bs.setValue(U,"_gl_DrawID",wn),ye.render(Ft[wn]/Sn,Ce[wn])}else if(z.isInstancedMesh)ye.renderInstances(ee,De,z.count);else if(Z.isInstancedBufferGeometry){let Ft=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,Ft);ye.renderInstances(ee,De,Ce)}else ye.render(ee,De)};function jt(R,B,Z){R.transparent===!0&&R.side===zn&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,qe(R,B,Z),R.side=qn,R.needsUpdate=!0,qe(R,B,Z),R.side=zn):qe(R,B,Z)}this.compile=function(R,B,Z=null){Z===null&&(Z=R),d=Lt.get(Z),d.init(B),y.push(d),Z.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),R!==Z&&R.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let J=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let lt=z.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){let It=lt[vt];jt(It,Z,z),J.add(It)}else jt(lt,Z,z),J.add(lt)}),d=y.pop(),J},this.compileAsync=function(R,B,Z=null){let J=this.compile(R,B,Z);return new Promise(z=>{function lt(){if(J.forEach(function(vt){mt.get(vt).currentProgram.isReady()&&J.delete(vt)}),J.size===0){z(R);return}setTimeout(lt,10)}zt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let kt=null;function Qe(R){kt&&kt(R)}function ae(){Te.stop()}function ni(){Te.start()}let Te=new Md;Te.setAnimationLoop(Qe),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(R){kt=R,q.setAnimationLoop(R),R===null?Te.stop():Te.start()},q.addEventListener("sessionstart",ae),q.addEventListener("sessionend",ni),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,A),d=Lt.get(R,y.length),d.init(B),y.push(d),nt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ue.setFromProjectionMatrix(nt,Xn,B.reversedDepth),et=this.localClippingEnabled,Kt=ht.init(this.clippingPlanes,et),m=j.get(R,b.length),m.init(),b.push(m),q.enabled===!0&&q.isPresenting===!0){let lt=x.xr.getDepthSensingMesh();lt!==null&&Qt(lt,B,-1/0,x.sortObjects)}Qt(R,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ut,_t),Gt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Gt&&Pt.addToRenderList(m,R),this.info.render.frame++,Kt===!0&&ht.beginShadows();let Z=d.state.shadowsArray;Ct.render(Z,R,B),Kt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,z=m.transmissive;if(d.setupLights(),B.isArrayCamera){let lt=B.cameras;if(z.length>0)for(let vt=0,It=lt.length;vt<It;vt++){let Et=lt[vt];de(J,z,R,Et)}Gt&&Pt.render(R);for(let vt=0,It=lt.length;vt<It;vt++){let Et=lt[vt];Le(m,R,Et,Et.viewport)}}else z.length>0&&de(J,z,R,B),Gt&&Pt.render(R),Le(m,R,B);A!==null&&S===0&&(Vt.updateMultisampleRenderTarget(A),Vt.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(x,R,B),H.resetDefaultState(),v=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],Kt===!0&&ht.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Qt(R,B,Z,J){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ue.intersectsSprite(R)){J&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);let vt=G.update(R),It=R.material;It.visible&&m.push(R,vt,It,Z,Nt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ue.intersectsObject(R))){let vt=G.update(R),It=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Nt.copy(vt.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(It)){let Et=vt.groups;for(let Bt=0,Ht=Et.length;Bt<Ht;Bt++){let Dt=Et[Bt],ee=It[Dt.materialIndex];ee&&ee.visible&&m.push(R,vt,ee,Z,Nt.z,Dt)}}else It.visible&&m.push(R,vt,It,Z,Nt.z,null)}}let lt=R.children;for(let vt=0,It=lt.length;vt<It;vt++)Qt(lt[vt],B,Z,J)}function Le(R,B,Z,J){let z=R.opaque,lt=R.transmissive,vt=R.transparent;d.setupLightsView(Z),Kt===!0&&ht.setGlobalState(x.clippingPlanes,Z),J&&wt.viewport(L.copy(J)),z.length>0&&tn(z,B,Z),lt.length>0&&tn(lt,B,Z),vt.length>0&&tn(vt,B,Z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function de(R,B,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new Je(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?vn:Kn,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let lt=d.state.transmissionRenderTarget[J.id],vt=J.viewport||L;lt.setSize(vt.z*x.transmissionResolutionScale,vt.w*x.transmissionResolutionScale);let It=x.getRenderTarget(),Et=x.getActiveCubeFace(),Bt=x.getActiveMipmapLevel();x.setRenderTarget(lt),x.getClearColor(V),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Gt&&Pt.render(Z);let Ht=x.toneMapping;x.toneMapping=Ei;let Dt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),Kt===!0&&ht.setGlobalState(x.clippingPlanes,J),tn(R,Z,J),Vt.updateMultisampleRenderTarget(lt),Vt.updateRenderTargetMipmap(lt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let _e=0,De=B.length;_e<De;_e++){let Se=B[_e],ye=Se.object,Ft=Se.geometry,Ce=Se.material,se=Se.group;if(Ce.side===zn&&ye.layers.test(J.layers)){let Sn=Ce.side;Ce.side=Ve,Ce.needsUpdate=!0,fi(ye,Z,J,Ft,Ce,se),Ce.side=Sn,Ce.needsUpdate=!0,ee=!0}}ee===!0&&(Vt.updateMultisampleRenderTarget(lt),Vt.updateRenderTargetMipmap(lt))}x.setRenderTarget(It,Et,Bt),x.setClearColor(V,W),Dt!==void 0&&(J.viewport=Dt),x.toneMapping=Ht}function tn(R,B,Z){let J=B.isScene===!0?B.overrideMaterial:null;for(let z=0,lt=R.length;z<lt;z++){let vt=R[z],It=vt.object,Et=vt.geometry,Bt=vt.group,Ht=vt.material;Ht.allowOverride===!0&&J!==null&&(Ht=J),It.layers.test(Z.layers)&&fi(It,B,Z,Et,Ht,Bt)}}function fi(R,B,Z,J,z,lt){R.onBeforeRender(x,B,Z,J,z,lt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(x,B,Z,J,R,lt),z.transparent===!0&&z.side===zn&&z.forceSinglePass===!1?(z.side=Ve,z.needsUpdate=!0,x.renderBufferDirect(Z,B,J,z,R,lt),z.side=qn,z.needsUpdate=!0,x.renderBufferDirect(Z,B,J,z,R,lt),z.side=zn):x.renderBufferDirect(Z,B,J,z,R,lt),R.onAfterRender(x,B,Z,J,z,lt)}function qe(R,B,Z){B.isScene!==!0&&(B=At);let J=mt.get(R),z=d.state.lights,lt=d.state.shadowsArray,vt=z.state.version,It=Q.getParameters(R,z.state,lt,B,Z),Et=Q.getProgramCacheKey(It),Bt=J.programs;J.environment=R.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(R.isMeshStandardMaterial?Rt:Ee).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",Y),Bt=new Map,J.programs=Bt);let Ht=Bt.get(Et);if(Ht!==void 0){if(J.currentProgram===Ht&&J.lightsStateVersion===vt)return Ln(R,It),Ht}else It.uniforms=Q.getUniforms(R),R.onBeforeCompile(It,x),Ht=Q.acquireProgram(It,Et),Bt.set(Et,Ht),J.uniforms=It.uniforms;let Dt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Dt.clippingPlanes=ht.uniform),Ln(R,It),J.needsLights=pn(R),J.lightsStateVersion=vt,J.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=Ht,J.uniformsList=null,Ht}function Vn(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=ir.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Ln(R,B){let Z=mt.get(R);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Fe(R,B,Z,J,z){B.isScene!==!0&&(B=At),Vt.resetTextureUnits();let lt=B.fog,vt=J.isMeshStandardMaterial?B.environment:null,It=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rs,Et=(J.isMeshStandardMaterial?Rt:Ee).get(J.envMap||vt),Bt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ht=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!Z.morphAttributes.position,ee=!!Z.morphAttributes.normal,_e=!!Z.morphAttributes.color,De=Ei;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(De=x.toneMapping);let Se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=Se!==void 0?Se.length:0,Ft=mt.get(J),Ce=d.state.lights;if(Kt===!0&&(et===!0||R!==M)){let cn=R===M&&J.id===v;ht.setState(J,R,cn)}let se=!1;J.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ce.state.version||Ft.outputColorSpace!==It||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==Et||J.fog===!0&&Ft.fog!==lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ht.numPlanes||Ft.numIntersection!==ht.numIntersection)||Ft.vertexAlphas!==Bt||Ft.vertexTangents!==Ht||Ft.morphTargets!==Dt||Ft.morphNormals!==ee||Ft.morphColors!==_e||Ft.toneMapping!==De||Ft.morphTargetsCount!==ye)&&(se=!0):(se=!0,Ft.__version=J.version);let Sn=Ft.currentProgram;se===!0&&(Sn=qe(J,B,z));let bs=!1,wn=!1,Mr=!1,Ie=Sn.getUniforms(),Un=Ft.uniforms;if(wt.useProgram(Sn.program)&&(bs=!0,wn=!0,Mr=!0),J.id!==v&&(v=J.id,wn=!0),bs||M!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ie.setValue(U,"projectionMatrix",R.projectionMatrix),Ie.setValue(U,"viewMatrix",R.matrixWorldInverse);let mn=Ie.map.cameraPosition;mn!==void 0&&mn.setValue(U,bt.setFromMatrixPosition(R.matrixWorld)),Ut.logarithmicDepthBuffer&&Ie.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ie.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,wn=!0,Mr=!0)}if(z.isSkinnedMesh){Ie.setOptional(U,z,"bindMatrix"),Ie.setOptional(U,z,"bindMatrixInverse");let cn=z.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ie.setValue(U,"boneTexture",cn.boneTexture,Vt))}z.isBatchedMesh&&(Ie.setOptional(U,z,"batchingTexture"),Ie.setValue(U,"batchingTexture",z._matricesTexture,Vt),Ie.setOptional(U,z,"batchingIdTexture"),Ie.setValue(U,"batchingIdTexture",z._indirectTexture,Vt),Ie.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Ie.setValue(U,"batchingColorTexture",z._colorsTexture,Vt));let Nn=Z.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&at.update(z,Z,Sn),(wn||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,Ie.setValue(U,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Un.envMap.value=Et,Un.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(Un.envMapIntensity.value=B.environmentIntensity),wn&&(Ie.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&Dn(Un,Mr),lt&&J.fog===!0&&st.refreshFogUniforms(Un,lt),st.refreshMaterialUniforms(Un,J,$,it,d.state.transmissionRenderTarget[R.id]),ir.upload(U,Vn(Ft),Un,Vt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ir.upload(U,Vn(Ft),Un,Vt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ie.setValue(U,"center",z.center),Ie.setValue(U,"modelViewMatrix",z.modelViewMatrix),Ie.setValue(U,"normalMatrix",z.normalMatrix),Ie.setValue(U,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let cn=J.uniformsGroups;for(let mn=0,nc=cn.length;mn<nc;mn++){let ji=cn[mn];F.update(ji,Sn),F.bind(ji,Sn)}}return Sn}function Dn(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function pn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,B,Z){let J=mt.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),mt.get(R.texture).__webglTexture=B,mt.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let Z=mt.get(R);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0};let pi=U.createFramebuffer();this.setRenderTarget=function(R,B=0,Z=0){A=R,E=B,S=Z;let J=!0,z=null,lt=!1,vt=!1;if(R){let Et=mt.get(R);if(Et.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Et.__webglFramebuffer===void 0)Vt.setupRenderTarget(R);else if(Et.__hasExternalTextures)Vt.rebindTextures(R,mt.get(R.texture).__webglTexture,mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Dt=R.depthTexture;if(Et.__boundDepthTexture!==Dt){if(Dt!==null&&mt.has(Dt)&&(R.width!==Dt.image.width||R.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(vt=!0);let Ht=mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?z=Ht[B][Z]:z=Ht[B],lt=!0):R.samples>0&&Vt.useMultisampledRTT(R)===!1?z=mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?z=Ht[Z]:z=Ht,L.copy(R.viewport),N.copy(R.scissor),k=R.scissorTest}else L.copy(Tt).multiplyScalar($).floor(),N.copy($t).multiplyScalar($).floor(),k=he;if(Z!==0&&(z=pi),wt.bindFramebuffer(U.FRAMEBUFFER,z)&&J&&wt.drawBuffers(R,z),wt.viewport(L),wt.scissor(N),wt.setScissorTest(k),lt){let Et=mt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Et.__webglTexture,Z)}else if(vt){let Et=B;for(let Bt=0;Bt<R.textures.length;Bt++){let Ht=mt.get(R.textures[Bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Bt,Ht.__webglTexture,Z,Et)}}else if(R!==null&&Z!==0){let Et=mt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,Z)}v=-1},this.readRenderTargetPixels=function(R,B,Z,J,z,lt,vt,It=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et){wt.bindFramebuffer(U.FRAMEBUFFER,Et);try{let Bt=R.textures[It],Ht=Bt.format,Dt=Bt.type;if(!Ut.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-J&&Z>=0&&Z<=R.height-z&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It),U.readPixels(B,Z,J,z,O.convert(Ht),O.convert(Dt),lt))}finally{let Bt=A!==null?mt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,B,Z,J,z,lt,vt,It=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Et=Et[vt]),Et)if(B>=0&&B<=R.width-J&&Z>=0&&Z<=R.height-z){wt.bindFramebuffer(U.FRAMEBUFFER,Et);let Bt=R.textures[It],Ht=Bt.format,Dt=Bt.type;if(!Ut.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ee),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+It),U.readPixels(B,Z,J,z,O.convert(Ht),O.convert(Dt),0);let _e=A!==null?mt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,_e);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Zu(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.deleteBuffer(ee),U.deleteSync(De),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,Z=0){let J=Math.pow(2,-Z),z=Math.floor(R.image.width*J),lt=Math.floor(R.image.height*J),vt=B!==null?B.x:0,It=B!==null?B.y:0;Vt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,vt,It,z,lt),wt.unbindTexture()};let To=U.createFramebuffer(),yr=U.createFramebuffer();this.copyTextureToTexture=function(R,B,Z=null,J=null,z=0,lt=null){lt===null&&(z!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=z,z=0):lt=0);let vt,It,Et,Bt,Ht,Dt,ee,_e,De,Se=R.isCompressedTexture?R.mipmaps[lt]:R.image;if(Z!==null)vt=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,Ht=Z.min.y,Dt=Z.isBox3?Z.min.z:0;else{let Nn=Math.pow(2,-z);vt=Math.floor(Se.width*Nn),It=Math.floor(Se.height*Nn),R.isDataArrayTexture?Et=Se.depth:R.isData3DTexture?Et=Math.floor(Se.depth*Nn):Et=1,Bt=0,Ht=0,Dt=0}J!==null?(ee=J.x,_e=J.y,De=J.z):(ee=0,_e=0,De=0);let ye=O.convert(B.format),Ft=O.convert(B.type),Ce;B.isData3DTexture?(Vt.setTexture3D(B,0),Ce=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Vt.setTexture2DArray(B,0),Ce=U.TEXTURE_2D_ARRAY):(Vt.setTexture2D(B,0),Ce=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let se=U.getParameter(U.UNPACK_ROW_LENGTH),Sn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),bs=U.getParameter(U.UNPACK_SKIP_PIXELS),wn=U.getParameter(U.UNPACK_SKIP_ROWS),Mr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Se.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Se.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Dt);let Ie=R.isDataArrayTexture||R.isData3DTexture,Un=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Nn=mt.get(R),cn=mt.get(B),mn=mt.get(Nn.__renderTarget),nc=mt.get(cn.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,mn.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let ji=0;ji<Et;ji++)Ie&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(R).__webglTexture,z,Dt+ji),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.get(B).__webglTexture,lt,De+ji)),U.blitFramebuffer(Bt,Ht,vt,It,ee,_e,vt,It,U.DEPTH_BUFFER_BIT,U.NEAREST);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||mt.has(R)){let Nn=mt.get(R),cn=mt.get(B);wt.bindFramebuffer(U.READ_FRAMEBUFFER,To),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,yr);for(let mn=0;mn<Et;mn++)Ie?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nn.__webglTexture,z,Dt+mn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nn.__webglTexture,z),Un?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,lt,De+mn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,lt),z!==0?U.blitFramebuffer(Bt,Ht,vt,It,ee,_e,vt,It,U.COLOR_BUFFER_BIT,U.NEAREST):Un?U.copyTexSubImage3D(Ce,lt,ee,_e,De+mn,Bt,Ht,vt,It):U.copyTexSubImage2D(Ce,lt,ee,_e,Bt,Ht,vt,It);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Un?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ce,lt,ee,_e,De,vt,It,Et,ye,Ft,Se.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,lt,ee,_e,De,vt,It,Et,ye,Se.data):U.texSubImage3D(Ce,lt,ee,_e,De,vt,It,Et,ye,Ft,Se):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,lt,ee,_e,vt,It,ye,Ft,Se.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,lt,ee,_e,Se.width,Se.height,ye,Se.data):U.texSubImage2D(U.TEXTURE_2D,lt,ee,_e,vt,It,ye,Ft,Se);U.pixelStorei(U.UNPACK_ROW_LENGTH,se),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Sn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bs),U.pixelStorei(U.UNPACK_SKIP_ROWS,wn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Mr),lt===0&&B.generateMipmaps&&U.generateMipmap(Ce),wt.unbindTexture()},this.initRenderTarget=function(R){mt.get(R).__webglFramebuffer===void 0&&Vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Vt.setTextureCube(R,0):R.isData3DTexture?Vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Vt.setTexture2DArray(R,0):Vt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){E=0,S=0,A=null,wt.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Td={type:"change"},Mh={type:"start"},Rd={type:"end"},Nl=new os,Ad=new un,Z_=Math.cos(70*tr.DEG2RAD),$e=new D,yn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yh=1e-6,Fl=class extends oo{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:Hi.ROTATE,TWO:Hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new an,this._lastTargetPosition=new D,this._quat=new an().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ri,this._sphericalDelta=new ri,this._scale=1,this._panOffset=new D,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new D,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=K_.bind(this),this._onPointerDown=J_.bind(this),this._onPointerUp=j_.bind(this),this._onContextMenu=rx.bind(this),this._onMouseWheel=ex.bind(this),this._onKeyDown=nx.bind(this),this._onTouchStart=ix.bind(this),this._onTouchMove=sx.bind(this),this._onMouseDown=Q_.bind(this),this._onMouseMove=tx.bind(this),this._interceptControlDown=ox.bind(this),this._interceptControlUp=ax.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Td),this.update(),this.state=xe.NONE}update(t=null){let e=this.object.position;$e.copy(e).sub(this.target),$e.applyQuaternion(this._quat),this._spherical.setFromVector3($e),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if($e.setFromSpherical(this._spherical),$e.applyQuaternion(this._quatInverse),e.copy(this.target).add($e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=$e.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=$e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Nl.origin.copy(this.object.position),Nl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nl.direction))<Z_?this.object.lookAt(this.target):(Ad.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nl.intersectPlane(Ad,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yh||this._lastTargetPosition.distanceToSquared(this.target)>yh?(this.dispatchEvent(Td),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){$e.setFromMatrixColumn(e,0),$e.multiplyScalar(-t),this._panOffset.add($e)}_panUp(t,e){this.screenSpacePanning===!0?$e.setFromMatrixColumn(e,1):($e.setFromMatrixColumn(e,0),$e.crossVectors(this.object.up,$e)),$e.multiplyScalar(t),this._panOffset.add($e)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;$e.copy(s).sub(this.target);let r=$e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function J_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function K_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function j_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rd),this.state=xe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Q_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case ki.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case ki.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Mh)}function tx(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ex(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(Mh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rd))}function nx(i){this.enabled!==!1&&this._handleKeyDown(i)}function ix(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Hi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case Hi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case Hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(Mh)}function sx(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function rx(i){this.enabled!==!1&&i.preventDefault()}function ox(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ax(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lx=new hs(-1,1,1,-1,0,1),bh=class extends Ae{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},cx=new bh,$i=class{constructor(t){this._mesh=new St(cx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,lx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ol=class extends In{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qn.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $i(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var go=class extends In{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Bl=class extends In{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var zl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ol(rr),this.copyPass.material.blending=Jn,this.clock=new ro}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}go!==void 0&&(o instanceof go?n=!0:o instanceof Bl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var kl=class extends In{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ft}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Cd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ft(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var or=class i extends In{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,o,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Je(r,o,{type:vn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Je(r,o,{type:vn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Cd;this.highPassUniforms=Qn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qn.clone(rr.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:rr.vertexShader,fragmentShader:rr.fragmentShader,blending:ao,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ft,this._oldClearAlpha=1,this._basic=new Rn,this._fsQuad=new $i(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};or.BlurDirectionX=new dt(1,0);or.BlurDirectionY=new dt(0,1);var _o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Hl=class extends In{constructor(){super(),this.uniforms=Qn.clone(_o.uniforms),this.material=new eo({name:_o.name,uniforms:this.uniforms,vertexShader:_o.vertexShader,fragmentShader:_o.fragmentShader}),this._fsQuad=new $i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var re={uTime:{value:0},uDefAmp:{value:0},uSpanA:{value:-50},uSpanB:{value:50},uSpans:{value:1},uShake:{value:0},uGlowColor:{value:new ft(1,.1,.05)},uGlow:{value:0},uScanX:{value:-1e5},uScanColor:{value:new ft(.25,.85,1)},uScanWidth:{value:4},uViz:{value:0},uReveal:{value:1e5},uInflate:{value:.4},uStressScale:{value:.6}};function Id(i){let t=re,e=t.uSpanA.value,n=t.uSpanB.value,s=(i-e)/(n-e);if(s<=0||s>=1)return 0;let r=s*t.uSpans.value;return t.uDefAmp.value*Math.sin(Math.PI*(r-Math.floor(r)))}var hx=`
uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake;
varying vec3 vBWorld;
varying float vObjY;
float bSpanT(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`,ux=`
vec4 bLocal = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  bLocal = instanceMatrix * bLocal;
#endif
vObjY = transformed.y;
vec4 bWorld = modelMatrix * bLocal;
float bT = bSpanT(bWorld.x);
float bD = bT < 0.0 ? 0.0 : uDefAmp * sin(3.14159265 * bT);
bWorld.y -= bD;
float bShake = uShake * (bT < 0.0 ? 0.15 : 0.4 + 0.6 * sin(3.14159265 * bT));
bWorld.y += sin(uTime * 31.0 + bWorld.x * 0.37) * bShake * 0.12;
bWorld.z += sin(uTime * 23.0 + bWorld.x * 0.21) * bShake * 0.18;
vBWorld = bWorld.xyz;
vec4 mvPosition = viewMatrix * bWorld;
gl_Position = projectionMatrix * mvPosition;
`,dx=`
uniform float uTime, uGlow, uScanX, uScanWidth, uViz, uStressScale, uSpanA, uSpanB, uSpans, uReveal;
uniform vec3 uGlowColor, uScanColor;
uniform float uStressBase, uStressPeak, uRole, uHalfH;
varying vec3 vBWorld;
varying float vObjY;
vec3 bStressRamp(float s){
  s = clamp(s, 0.0, 1.0);
  vec3 c0 = vec3(0.10, 0.35, 0.95);
  vec3 c1 = vec3(0.10, 0.85, 0.45);
  vec3 c2 = vec3(1.00, 0.85, 0.10);
  vec3 c3 = vec3(1.00, 0.18, 0.08);
  if (s < 0.33) return mix(c0, c1, s / 0.33);
  if (s < 0.66) return mix(c1, c2, (s - 0.33) / 0.33);
  return mix(c2, c3, (s - 0.66) / 0.34);
}
float bSpanTF(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`,fx=`
#include <color_fragment>
vec3 bVizColor = vec3(0.0);
if (uViz > 0.5 && uViz < 1.5) {
  float t = bSpanTF(vBWorld.x);
  float shape = t < 0.0 ? 0.0 : 4.0 * t * (1.0 - t);
  float s = (t < 0.0 ? uStressBase * 0.7 : mix(uStressBase, uStressPeak, shape)) * uStressScale;
  bVizColor = bStressRamp(s);
  diffuseColor.rgb = bVizColor;
} else if (uViz > 1.5) {
  vec3 cC = vec3(0.16, 0.45, 1.0);
  vec3 cT = vec3(1.0, 0.28, 0.16);
  vec3 cN = vec3(0.55, 0.6, 0.66);
  if (uRole > 1.5) {
    float k = clamp(vObjY / max(uHalfH, 0.001), -1.0, 1.0);
    bVizColor = k > 0.0 ? mix(cN, cC, k) : mix(cN, cT, -k);
  } else if (uRole > 0.5) bVizColor = cT;
  else if (uRole < -0.5) bVizColor = cC;
  else bVizColor = cN;
  diffuseColor.rgb = bVizColor;
}
`,px=`
#include <emissivemap_fragment>
{
  vec3 bV = normalize(vViewPosition);
  float bRim = pow(1.0 - clamp(abs(dot(bV, normal)), 0.0, 1.0), 2.0);
  totalEmissiveRadiance += uGlowColor * uGlow * (0.6 + 2.4 * bRim);
  float bScan = smoothstep(uScanWidth, 0.0, abs(vBWorld.x - uScanX));
  totalEmissiveRadiance += uScanColor * bScan * 2.2;
  if (uViz > 0.5) totalEmissiveRadiance += bVizColor * 0.45;
  totalEmissiveRadiance += uScanColor * smoothstep(3.0, 0.0, uReveal - vBWorld.x) * 3.0;
}
`,mx={c:-1,t:1,b:2,n:0},Pd=new Me({uniforms:re,transparent:!0,depthWrite:!1,blending:Mi,vertexShader:`
    uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake, uInflate;
    varying vec3 vN;
    varying vec3 vW;
    float bSpanT(float x){
      float t = (x - uSpanA) / (uSpanB - uSpanA);
      if (t <= 0.0 || t >= 1.0) return -1.0;
      return fract(t * uSpans);
    }
    void main(){
      vec4 w = modelMatrix * vec4(position, 1.0);
      vec3 n = normalize(mat3(modelMatrix) * normal);
      w.xyz += n * uInflate;
      float t = bSpanT(w.x);
      float d = t < 0.0 ? 0.0 : uDefAmp * sin(3.14159265 * t);
      w.y -= d;
      float sh = uShake * (t < 0.0 ? 0.15 : 0.4 + 0.6 * sin(3.14159265 * t));
      w.y += sin(uTime * 31.0 + w.x * 0.37) * sh * 0.12;
      w.z += sin(uTime * 23.0 + w.x * 0.21) * sh * 0.18;
      vW = w.xyz;
      vN = n;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,fragmentShader:`
    uniform vec3 uGlowColor;
    uniform float uGlow, uReveal;
    varying vec3 vN;
    varying vec3 vW;
    void main(){
      if (vW.x > uReveal) discard;
      vec3 V = normalize(cameraPosition - vW);
      float rim = 1.0 - abs(dot(V, normalize(vN)));
      float a = clamp((pow(rim, 1.6) * 0.85 + 0.12) * uGlow * 0.42, 0.0, 0.8);
      gl_FragColor = vec4(uGlowColor * (0.9 + uGlow * 0.6), a);
    }`});function Hn(i={}){let t=new Pe({color:i.color??13421772,metalness:i.metalness??.2,roughness:i.roughness??.6,map:i.map||null,side:i.side??qn});t.userData.bridge=!0;let e={uStressBase:{value:i.sb??.3},uStressPeak:{value:i.sp??.6},uRole:{value:mx[i.role??"n"]},uHalfH:{value:i.halfH??1}};return t.userData.local=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,re,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+hx).replace("#include <project_vertex>",ux),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+dx).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`).replace("#include <color_fragment>",fx).replace("#include <emissivemap_fragment>",px)},t.customProgramCacheKey=()=>"bridge-v1",t}var Ue={now:0,frame:0},Vl=[],Sh=new Set;function Wt(i){return new Promise(t=>Vl.push({t:Ue.now+Math.max(0,i),resolve:t}))}var Mn={linear:i=>i,inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,out:i=>1-Math.pow(1-i,3),in:i=>i*i*i,outBack:i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)};function Ke(i,t,e=Mn.inOut){return new Promise(n=>{let s={start:Ue.now,duration:Math.max(1e-4,i),fn:t,easing:e,resolve:n};Sh.add(s),t(e(0))})}function wh(i){Ue.now+=i,Ue.frame++;for(let t of[...Sh]){let e=Math.min(1,(Ue.now-t.start)/t.duration);t.fn(t.easing(e)),e>=1&&(Sh.delete(t),t.resolve())}for(let t=Vl.length-1;t>=0;t--)Vl[t].t<=Ue.now&&Vl.splice(t,1)[0].resolve()}var Gl=class{constructor(t,{quality:e="high"}={}){this.canvas=t;let n=this.renderer=new Dl({canvas:t,antialias:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,e==="high"?1.5:1)),n.shadowMap.enabled=!0,n.shadowMap.type=Ia,n.toneMapping=Zs,n.toneMappingExposure=.6,n.outputColorSpace=en,this.camera=new ke(42,16/9,.5,12e3),this.camera.position.set(80,40,80),this.target=new D,this.controls=new Fl(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.enabled=!1,this.controls.addEventListener("start",()=>{this.userControl=!0});let s=new dt;n.getDrawingBufferSize(s),this.rt=new Je(s.x||1,s.y||1,{type:vn,samples:4}),this.composer=new zl(n,this.rt),this.renderPass=new kl(new Zn,this.camera),this.bloom=new or(new dt(256,256),.6,.5,2.6),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(new Hl),this.world=null,this.orbitSpeed=0,this.shift=0,this.shiftTarget=0,this.shiftY=0,this.shiftYTarget=0,this.sway=null,this.userControl=!1,this.flying=!1,this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.camera.aspect=t/e,this.applyShift()}applyShift(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;Math.abs(this.shift)<.5&&Math.abs(this.shiftY)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(t,e,-this.shift,this.shiftY,t,e),this.camera.updateProjectionMatrix()}setShift(t,e=0){this.shiftTarget=t,this.shiftYTarget=e}snapShift(){this.shift=this.shiftTarget,this.shiftY=this.shiftYTarget,this.applyShift()}setWorld(t,{pos:e,target:n}={}){this.world=t,this.renderPass.scene=t.scene,this.renderer.toneMappingExposure=t.exposure??.6,t.applySpan?.(),this.jumpTo(e||t.cam.pos,n||t.cam.target)}jumpTo(t,e){this.camera.position.copy(t),this.target.copy(e),this.controls.target.copy(e),this.camera.lookAt(e),this.userControl=!1,this.sway&&(this.sway.base=null)}flyTo(t,e,n=2,s=Mn.inOut){let r=this.camera.position.clone(),o=this.target.clone(),a=t.clone(),l=e.clone(),c=new ri().setFromVector3(r.clone().sub(o)),h=new ri().setFromVector3(a.clone().sub(l)),u=h.theta-c.theta;return u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2),this.flying=!0,this.userControl=!1,this.sway&&(this.sway.base=null),Ke(n,f=>{this.target.lerpVectors(o,l,f);let p=new ri(c.radius+(h.radius-c.radius)*f,c.phi+(h.phi-c.phi)*f,c.theta+u*f);this.camera.position.setFromSpherical(p).add(this.target),this.controls.target.copy(this.target),this.camera.lookAt(this.target),f>=1&&(this.flying=!1)},s)}setOrbit(t){this.orbitSpeed=t,t&&(this.sway=null)}setSway(t,e=40){this.sway=t?{amp:t,period:e,t:0,base:null}:null,t&&(this.orbitSpeed=0)}setInteractive(t){this.controls.enabled=t,t||(this.userControl=!1)}step(t,e,n=!0){if(re.uTime.value=e,Math.abs(this.shiftTarget-this.shift)>.3||Math.abs(this.shiftYTarget-this.shiftY)>.3){let s=Math.min(1,t*6);this.shift+=(this.shiftTarget-this.shift)*s,this.shiftY+=(this.shiftYTarget-this.shiftY)*s,this.applyShift()}if(this.world&&this.world.update(t,e),this.sway&&!this.flying&&!this.userControl){let s=this.sway;s.base||(s.base=this.camera.position.clone().sub(this.target),s.t=0),s.t+=t;let r=s.base.clone().applyAxisAngle(new D(0,1,0),s.amp*Math.sin(2*Math.PI*s.t/s.period));this.camera.position.copy(this.target).add(r),this.camera.lookAt(this.target)}if(this.orbitSpeed&&!this.flying&&!this.userControl){let s=this.camera.position.clone().sub(this.target);s.applyAxisAngle(new D(0,1,0),this.orbitSpeed*t),this.camera.position.copy(this.target).add(s),this.camera.lookAt(this.target)}this.controls.enabled&&!this.flying&&(this.controls.update(),this.target.copy(this.controls.target)),n&&this.composer.render(t)}};var ci=i=>Math.round(i*100)/100,yt=(i,t,e,n)=>`M${i} ${t}h${e}v${n}h${-e}z`,ar=(i,t,e,n,s)=>`M${i+s} ${t}h${e-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${n-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${-(e-2*s)}a${s} ${s} 0 0 1 ${-s} ${-s}v${-(n-2*s)}a${s} ${s} 0 0 1 ${s} ${-s}z`,Xe=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0z`,Eh=(i,t=4,e=44,n=2.4,s=4)=>{let r=`M${t} ${i}`;for(let o=t,a=0;o<e-.01;o+=s,a++)r+=`q${s/2} ${a%2?n:-n} ${s} 0`;return r},ne=i=>`<path fill-rule="evenodd" d="${i}"/>`,fn=(i,t=2)=>`<path d="${i}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,ti=(i,t=4,e=44,n=3,s=2.4,r=4)=>fn(Eh(i,t,e,s,r),n),gx={home:'<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.7h4.6v-5.6h3.8v5.6h4.6V9"/>',map:'<path d="M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"/><path d="M9 4.5v13M15 6.6v13"/>',library:'<rect x="3.5" y="4.5" width="4" height="15"/><rect x="9" y="4.5" width="4" height="15"/><path d="m14.6 5.9 3.9-1.1 3.6 13.4-3.9 1.1z"/><path d="M3.5 8.5h4M9 8.5h4"/>',book:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/>',settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10 8.3 5.6 3.7-5.6 3.7z" fill="currentColor"/>',pause:'<rect x="6.5" y="5.5" width="3.5" height="13"/><rect x="14" y="5.5" width="3.5" height="13"/>',rewind:'<path d="M11.5 6.5 4.5 12l7 5.5zM19.5 6.5 12.5 12l7 5.5z"/>',forward:'<path d="m12.5 6.5 7 5.5-7 5.5zM4.5 6.5l7 5.5-7 5.5z"/>',back:'<path d="M19 12H5.5M11 6l-6 6 6 6"/>',next:'<path d="M5 12h13.5M13 6l6 6-6 6"/>',exit:'<path d="M10.5 4.5h-6v15h6"/><path d="M9.5 12h11M16.5 8l4 4-4 4"/>',menu:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',"caret-down":'<path d="M7 9.5h10L12 15.5z" fill="currentColor"/>',checkbox:'<rect x="4.5" y="4.5" width="15" height="15"/>',"checkbox-on":'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.7 3.7h16.6v16.6H3.7zm3.6 8.6 1.6-1.6 2.3 2.3 4.9-4.9 1.6 1.6-6.5 6.5z"/>',radio:'<circle cx="12" cy="12" r="8"/>',"radio-on":'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',calc:'<rect x="5" y="2.8" width="14" height="18.4" rx="1.5"/><rect x="8" y="5.8" width="8" height="3.6"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.6h.01M12 16.6h.01M15.5 16.6h.01" stroke-width="2.6"/>',check:'<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',warning:'<path d="M12 3.6 2.8 19.6h18.4z"/><path d="M12 9.5v4.6M12 16.9h.01"/>',fail:'<path d="M8.1 3h7.8L21 8.1v7.8L15.9 21H8.1L3 15.9V8.1z"/><path d="m9 9 6 6M15 9l-6 6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 3 3 5.4-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',star:'<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',wind:'<path d="M3 9h11.5a2.8 2.8 0 1 0-2.8-2.8M3 13h15.5a2.8 2.8 0 1 1-2.8 2.8M3 17h7"/>',quake:'<path d="M2.5 12h3.5l2-5 3 11 2.6-8 1.8 4H21.5"/>',flow:'<path d="M3 9c2 0 2-1.6 4-1.6S9 9 11 9s2-1.6 4-1.6S17 9 19 9"/><path d="M3 14c2 0 2-1.6 4-1.6S9 14 11 14s2-1.6 4-1.6S17 14 19 14"/><path d="m18 16.5 3 2-3 2"/><path d="M3 18.5h18"/>',span:'<path d="M3 6v12M21 6v12M6 12h12M8.6 9.2 5.8 12l2.8 2.8M15.4 9.2l2.8 2.8-2.8 2.8"/>',height:'<path d="M6 3h12M6 21h12M12 6v12M9.2 8.6 12 5.8l2.8 2.8M9.2 15.4 12 18.2l2.8-2.8"/>',ground:'<path d="M3 7.5h18M3 12h18M3 16.5h18"/><path d="M6 7.5v4.5M11 12v4.5M16 7.5v4.5M8 16.5v4M18 16.5v4"/>',ship:'<path d="M3 15.5h18l-2.4 4.2H5.4z"/><path d="M6 15.5V11h12v4.5M9 11V7.5h5V11M11.5 7.5V4"/>',pier:'<path d="M3 7h18M7 7v11M17 7v11M4 20h6M14 20h6"/>',cost:'<circle cx="12" cy="12" r="9"/><path d="M10 17V7.5h3.2a2.6 2.6 0 0 1 0 5.2H8.5M8.5 15h5"/>',stress:'<rect x="3" y="4" width="18" height="16"/><path d="M3 15c4 0 4-6 9-6s5 6 9 6"/><path d="M7.5 4v16M12 4v16M16.5 4v16" stroke-width="1" opacity=".55"/>',forces:'<path d="M2.5 12h5M7.5 12 5 9.5M7.5 12 5 14.5M21.5 12h-5M16.5 12l2.5-2.5M16.5 12l2.5 2.5"/><rect x="9" y="9.5" width="6" height="5"/>',orbit:'<ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><path d="m17.6 5.2 2.8 3-3.8.9"/><circle cx="12" cy="12" r="2"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',hint:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.4V16h5v-.8c0-1 .3-1.8 1.1-2.4A6 6 0 0 0 12 3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',layers:'<path d="m12 3.5 9 4.6-9 4.6-9-4.6z"/><path d="m3 12.2 9 4.6 9-4.6M3 16.2l9 4.6 9-4.6"/>',graph:'<path d="M3.5 20.5h17M5.5 17l4-5 3.5 3 5.5-8"/><path d="M15 7h3.5v3.5"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',chevron:'<path d="m9 6 6 6-6 6"/>',lock:'<rect x="5" y="10.5" width="14" height="10"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',trophy:'<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>'},Ld=(i,t,e=1)=>{let n=p=>ci(p*e),s=n(3.7),r=Xe(i,ci(t+s),s),o=ci(t+n(9)),a=ci(t+n(22)),l=ci(t+n(36)),c=n(4.6),h=n(2.6),u=n(.85),f=`M${ci(i-c)} ${ci(o+h)}a${h} ${h} 0 0 1 ${h} ${-h}h${ci(2*c-2*h)}a${h} ${h} 0 0 1 ${h} ${h}V${a}h${n(-.4)}V${l}h${n(-3.3)}V${ci(a+n(1.5))}h${ci(-2*u)}V${l}h${n(-3.3)}V${a}h${n(-.4)}z`;return r+f},Dd={"br-beam":ne(yt(3,9,42,6.5)+yt(10,17.5,10,3.2)+yt(28,17.5,10,3.2)+"M12.3 20.7h5.4l-.8 15.8h-3.8zM30.3 20.7h5.4l-.8 15.8h-3.8z")+ti(41.5),"br-truss":ne(yt(2,30.5,44,4.5))+fn("M5.5 30.5 11 13H37l5.5 17.5M11 13l6.5 17.5L24 13l6.5 17.5L37 13",3.2)+ti(41),"br-arch":ne(yt(2,10,44,4.5)+"M5 36C8 23 15 17.5 24 17.5S40 23 43 36h-5.5C35.6 27 31 22.4 24 22.4S12.4 27 10.5 36zM2 36h9.4l2.6 8H2zM46 36h-9.4L34 44h12z")+ne(yt(10.8,14.5,2.7,10.5)+yt(16.9,14.5,2.7,6)+yt(28.4,14.5,2.7,6)+yt(34.5,14.5,2.7,10.5))+ti(40.5,17,31,2.6,2.4,3.5),"br-cantilever":ne(yt(2,25,44,3.6))+fn("M3.5 26.5 13 8.5l9.5 18M3.5 26.5C8 27 11.5 31 13 38c1.5-7 5-11 9.5-11.5M25.5 26.5 35 8.5l9.5 18M25.5 26.5C30 27 33.5 31 35 38c1.5-7 5-11 9.5-11.5",3)+fn("M8.2 18v9.5M17.8 18v9.5M30.2 18v9.5M39.8 18v9.5",2)+ne(yt(11.2,7,3.6,34)+yt(33.2,7,3.6,34))+ti(44),"br-cable":ne("M22.6 4h2.8l1.3 34h-5.4z")+ne(yt(2,27,44,4.5))+fn("M24 7 4.5 27M24 10.5l-13 16.5M24 14l-6.5 13M24 7l19.5 20M24 10.5l13 16.5M24 14l6.5 13",1.9)+ti(42),"br-suspension":ne(yt(11,5.5,3.6,32.5)+yt(33.4,5.5,3.6,32.5))+ne(yt(2,27,44,4.5))+fn("M2.5 22.5Q8 16 12.8 7Q24 40 35.2 7Q40 16 45.5 22.5",2.6)+fn("M17 17v10M20.5 21.5V27M24 23v4M27.5 21.5V27M31 17v10",1.6)+ti(42),"br-pontoon":ne(yt(3,12,42,5)+"M7.5 17h2v3.5h-2zM23 17h2v3.5h-2zM38.5 17h2v3.5h-2zM3 20.5h11l-1.8 6.5H4.8zM18.5 20.5h11l-1.8 6.5h-7.4zM34 20.5h11l-1.8 6.5h-7.4z")+ti(32)+ti(38.5),"loc-canal":ne(yt(3,6,11,38)+yt(5.5,9.5,2.3,3.4)+yt(9.2,9.5,2.3,3.4)+yt(5.5,15.5,2.3,3.4)+yt(9.2,15.5,2.3,3.4)+yt(5.5,21.5,2.3,3.4)+yt(9.2,21.5,2.3,3.4)+yt(34,12,11,32)+yt(36.5,15.5,2.3,3.4)+yt(40.2,15.5,2.3,3.4)+yt(36.5,21.5,2.3,3.4)+yt(40.2,21.5,2.3,3.4)+"M16 26h16v10.5h-2.2a5.8 5.8 0 0 0-11.6 0H16z")+ti(41,16.5,31.5,2.6,2.2,3.75),"loc-river":ne("M2 27 10.5 13.5 15 19l1.7-2.7 3.3-1.2 2 1.7 2-1.7 3.2 1.2L34 27zM22 8l4.1 6.5-2.1-1.2-2 1.7-2-1.7-2.1 1.2zM40 7l4.5 8H42l4 7H34l4-7h-2.5z"+yt(38.8,22,2.4,5))+fn(Eh(33,3,45,3.2,6),3)+fn(Eh(40.5,3,45,3.2,6),3),"loc-gorge":ne("M2 12h13.5v7h2.2v7h2v7h2V40h4.6v-7h2v-7h2v-7h2.2v-5H46v30H2zM8 3l3.6 7.4H4.4zM40 5l3.6 7.4h-7.2z"),"loc-strait":ne("M37 13h4l.4 5.5h-4.8zM36.45 20.7h5.1l.31 4.3h-5.72zM35.98 27.2h6.04l.38 5.3h-6.8z"+yt(36,7.8,6,3.6)+"M35.5 6.3 39 3l3.5 3.3zM31 35.5l3-3h10l3 3zM3 27h25l-3.4 6.5H6.6z"+yt(7,21,9.5,4.4)+yt(10,16.5,3.2,3)+yt(18,22,7.5,3.4))+ti(38.5,3,45)+ti(44,3,45),"loc-valley":ne(Xe(36,9.5,4.6)+"M2 28v-7c5-7 12-8.5 17-3.5 2 2 3.5 4.5 5 7.5 2.5-3.5 5.5-5.5 9.5-5.5 4.5 0 8.5 2 12.5 5.5V28zM22.2 31.5h3.6v1.2h-3.6zM18.3 35.5h11.4v1.7H18.3zM11.6 41.2h24.8v2.3H11.6z")+fn("M23 30 7 46M25 30l16 16",2.2),"loc-lake":ne("M14.78 19a11 11 0 0 1 18.44 0zM13.92 20.6h20.16l.5 1.4H13.42zM13.09 23.6h21.82l.09 1.4H13z"+yt(2,27,44,2.5)+ar(4.4,9,3.2,8.5,1.6)+ar(40.4,12.5,3.2,7.5,1.6)+"M8.2 27c0-6 1.6-10.5 4.6-14-1.3 4.4-2.1 9-2.1 14zM39.6 27c0-5-1.2-8.6-3.8-11.4.7 3.6 1.2 7.2 1.2 11.4z")+fn("M6 27V17M42 27v-7",1.8)+fn("M12 33.5h24M16 38.5h16M20.5 43.5h7",2.6),"load-ped":ne(Ld(16.5,5,1)+Ld(32,15,.78))+fn("M21.6 24.5 27.6 27.6",1.8),"load-car":ne("M4 31v-4.5c0-1.6 1-2.6 2.5-3l5-1 4.7-6.7c.7-1 1.8-1.6 3-1.6H30.5c1.2 0 2.2.5 3 1.3l6.2 6.6 3.3.9c1.3.4 2 1.4 2 2.7V31h-3.5a5.8 5.8 0 0 0-11.5 0H19.2a5.8 5.8 0 0 0-11.5 0zM18.3 21.6 21.2 17h4.5v4.6zM27.8 17h3.1l4.4 4.6h-7.5z"+Xe(13.45,31,4.3)+Xe(13.45,31,1.5)+Xe(35.95,31,4.3)+Xe(35.95,31,1.5)),"load-truck":ne(ar(3,9,27,22.5,1.2)+"M32 15.5h6.2c1.2 0 2.2.6 2.8 1.6l3.6 6.2c.3.6.4 1.2.4 1.8v6.4H32zM34.4 18h3.6l3 5.4h-6.6z"+Xe(10,35.8,3.8)+Xe(10,35.8,1.3)+Xe(19.5,35.8,3.8)+Xe(19.5,35.8,1.3)+Xe(38.5,35.8,3.8)+Xe(38.5,35.8,1.3)),"load-train":ne("M14 4.5h20c3 0 5 2 5 5V33c0 2.5-1.8 4-4 4H13c-2.2 0-4-1.5-4-4V9.5c0-3 2-5 5-5z"+ar(12.8,9.5,10.4,10.5,1.2)+ar(24.8,9.5,10.4,10.5,1.2)+Xe(15.5,29,2.3)+Xe(32.5,29,2.3)+yt(20,28,8,2.2)+"M14.5 38.5h4.3l-3.5 5H11zM33.5 38.5h-4.3l3.5 5H37z"+yt(5,43.5,38,2.6)),"th-history":ne("M3 7h42v14h-3.4v-4.4a3 3 0 0 0-6 0V21h-3.6v-4.4a3 3 0 0 0-6 0V21h-4.2v-4.4a3 3 0 0 0-6 0V21H12.4v-4.4a3 3 0 0 0-6 0V21H3zM3 23h42v21h-3.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34A5.2 5.2 0 0 0 6.2 34v10H3z"),"th-types":ne(yt(3,6,19,4)+yt(6.2,12,3.4,9)+yt(15.4,12,3.4,9)+yt(26,6,19,3.6)+"M26.5 21.5c1.4-7 4.4-10.6 9-10.6s7.6 3.6 9 10.6h-3.8c-1-4.2-2.6-6.6-5.2-6.6s-4.2 2.4-5.2 6.6z"+yt(3,36.5,19,3.6)+yt(26,38,19,3.6))+ne(yt(6.2,26.5,3,16)+yt(15.8,26.5,3,16))+fn("M3.5 33 7.7 27.5Q12.5 40.5 17.3 27.5l4.2 5.5",2.2)+fn("M27.5 38 31 28.5h9l3.5 9.5M31 28.5l4.5 9.5 4.5-9.5",2.8),"th-forces":ne(yt(15.5,17.5,17,14)+"M2 23h5.5v-4l6 5.5-6 5.5v-4H2zM46 23h-5.5v-4l-6 5.5 6 5.5v-4h5.5zM22.5 2.5h3v6.5h4l-5.5 6.5L18.5 9h4zM22.5 46.5h3V40h4l-5.5-6.5-5.5 6.5h4z"),"th-loads":ne("M3 30q21 4.5 42 0v4q-21 4.5-42 0zM6.5 36.5 2.5 43h8zM41.5 36.5l-4 6.5h8zM14 29.5 17 15h14l3 14.5z"+Xe(24,10,5)+Xe(24,10,2.3)),"th-materials":ne("M3 6h18v5.5h-6.5v25H21V42H3v-5.5h6.5v-25H3z"+yt(25,6,9.2,5.9)+yt(35.8,6,9.2,5.9)+yt(25,13.5,4.4,5.9)+yt(31,13.5,8,5.9)+yt(40.6,13.5,4.4,5.9)+yt(25,21,9.2,5.9)+yt(35.8,21,9.2,5.9)+yt(25,28.5,4.4,5.9)+yt(31,28.5,8,5.9)+yt(40.6,28.5,4.4,5.9)+yt(25,36,9.2,6)+yt(35.8,36,9.2,6)),"th-calc":ne("M9 4h20v11h10v29H9zM31 5.5V13h7.5z"+yt(13.5,9.5,11,2.4)+yt(13.5,15,11,2.4)+yt(13.5,20.5,21,2.4)+"M13.5 32 21 39.5 34.5 26l-3-3L21 33.5 16.5 29z"),"set-control":ne(ar(15,8,18,32,9)+yt(22.6,12.5,2.8,8)+yt(15,21.5,18,1.6))+ne("M2.5 24 9 18.5v11zM45.5 24 39 18.5v11z"),"set-graphics":ne(yt(4,7,40,27)+yt(8,11,32,19))+ne("M11 27.5l8.5-9.5 6 6.5 4-4.5 7.5 7.5z"+Xe(33,15.5,2.4))+ne("M20 34h8l2 5H18z"+yt(13,39,22,3)),"set-sound":ne("M4 18h7.5L22 9.5v29L11.5 30H4z")+ne(yt(26.5,20,3.2,8)+yt(31.8,15,3.2,18)+yt(37.1,10,3.2,28)+yt(42.4,17,3.2,14)),"set-about":ne(Xe(24,24,20)+yt(21.4,20.5,5.2,16)+Xe(24,13.5,3.1))},_x={...gx,...Dd},Ud=i=>i in Dd;function Be(i,t=""){let e=Ud(i);return`<svg class="ic ${e?"ic-game":""} ${t}"${e?"":' fill="none" stroke-width="1.6"'} aria-hidden="true"><use href="#i-${i}"/></svg>`}function Nd(){let i=Object.entries(_x).map(([e,n])=>Ud(e)?`<symbol id="i-${e}" viewBox="0 0 48 48" fill="currentColor" stroke="none">${n}</symbol>`:`<symbol id="i-${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${n}</symbol>`).join(""),t=document.createElement("div");t.style.display="none",t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${i}</svg>`,document.body.prepend(t)}var Wl=`<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <path fill="#FFFFFF" fill-rule="evenodd" d="M13 6.5 16.25 3.5 19.5 6.5V48H13zM44.5 6.5 47.75 3.5 51 6.5V48h-6.5zM14.95 11h2.6v8h-2.6zM46.45 11h2.6v8h-2.6z"/>
  <path fill="#FFFFFF" d="M2 36h60v7H2zM2 48h60v4.5H2zM9 56.5h46V60H9z"/>
  <path fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linejoin="round" d="M4 37Q10.5 25 16.25 8Q32 58 47.75 8Q53.5 25 60 37"/>
  <path fill="none" stroke="#FFFFFF" stroke-width="2.2" d="M22.3 23.5v13M27 29.5v7M32 31.5v5M37 29.5v7M41.7 23.5v13"/>
</svg>`;var Xi={rock:{name:"\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0441\u043A\u0430\u043B\u0430",acc:"\u0441\u043A\u0430\u043B\u0443"},gravel:{name:"\u0413\u0440\u0430\u0432\u0438\u0439 \u0438 \u043F\u043B\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0441\u043E\u043A",short:"\u0433\u0440\u0430\u0432\u0438\u0439",acc:"\u0433\u0440\u0430\u0432\u0438\u0439"},clay:{name:"\u0421\u0443\u0433\u043B\u0438\u043D\u043E\u043A",short:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A",acc:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A"},silt:{name:"\u0421\u043B\u0430\u0431\u044B\u0439 \u0438\u043B\u0438\u0441\u0442\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0438\u043B",acc:"\u0438\u043B"}},qi=[{id:"canal",name:"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u043A\u0430\u043D\u0430\u043B",region:"\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0446\u0435\u043D\u0442\u0440 \u0433\u043E\u0440\u043E\u0434\u0430",icon:"loc-canal",difficulty:1,span:42,height:6,flow:.3,wind:20,seismic:0,ground:"gravel",maxPiers:1,fairway:18,waves:.2,recommendedLoad:"cars",ideal:["beam","arch"],brief:"\u0423\u0437\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B \u043C\u0435\u0436\u0434\u0443 \u0433\u0440\u0430\u043D\u0438\u0442\u043D\u044B\u043C\u0438 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438. \u041F\u043E \u043A\u0430\u043D\u0430\u043B\u0443 \u0445\u043E\u0434\u044F\u0442 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0443 \u0440\u0443\u0441\u043B\u0430 \u043D\u0443\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043C\u043E\u0441\u0442\u043E\u043C \u0434\u043B\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043E\u0432 \u0438 \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",facts:["\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 18 \u043C","\u041F\u043B\u043E\u0442\u043D\u043E\u0435 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0435 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435","\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0435 \u0442\u0435\u0447\u0435\u043D\u0438\u0435"],scene:{kind:"canal",span:46,deckY:6.2,waterY:0,bankY:4.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[20,18,68],target:[0,4.5,0]},view:{pos:[150,112,200],target:[0,0,0]}}},{id:"river",name:"\u0411\u0443\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430",region:"\u041F\u0440\u0435\u0434\u0433\u043E\u0440\u044C\u044F, \u0442\u0430\u0451\u0436\u043D\u044B\u0439 \u0440\u0430\u0439\u043E\u043D",icon:"loc-river",difficulty:2,span:120,height:16,flow:4.5,wind:22,seismic:6,ground:"rock",maxPiers:2,fairway:0,waves:1,recommendedLoad:"trucks",ideal:["truss","arch"],brief:"\u0413\u043E\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430 \u0441 \u043F\u043E\u0440\u043E\u0433\u0430\u043C\u0438 \u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C\u044E \u0442\u0435\u0447\u0435\u043D\u0438\u044F 4,5 \u043C/\u0441. \u0412\u0435\u0441\u043D\u043E\u0439 \u2014 \u043B\u0435\u0434\u043E\u0445\u043E\u0434 \u0438 \u043F\u0430\u0432\u043E\u0434\u043E\u043A. \u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0431\u044B\u0441\u0442\u0440\u043E \u043F\u043E\u0434\u043C\u044B\u0432\u0430\u0435\u0442.",task:"\u041F\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043C\u043E\u0441\u0442 \u0434\u043B\u044F \u043B\u0435\u0441\u043E\u0432\u043E\u0437\u043E\u0432 \u0438 \u0433\u0440\u0443\u0437\u043E\u0432\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u0431\u0443\u0440\u043D\u0443\u044E \u0440\u0435\u043A\u0443.",facts:["\u0422\u0435\u0447\u0435\u043D\u0438\u0435 4,5 \u043C/\u0441","\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C 6 \u0431\u0430\u043B\u043B\u043E\u0432"],scene:{kind:"river",span:72,deckY:13,waterY:0,bankY:9,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[48,34,92],target:[0,6,0]},view:{pos:[200,150,250],target:[0,2,0]}}},{id:"gorge",name:"\u0413\u043E\u0440\u043D\u043E\u0435 \u0443\u0449\u0435\u043B\u044C\u0435",region:"\u0412\u044B\u0441\u043E\u043A\u043E\u0433\u043E\u0440\u044C\u0435",icon:"loc-gorge",difficulty:3,span:260,height:170,flow:2,wind:28,seismic:7,ground:"rock",maxPiers:0,fairway:0,waves:0,recommendedLoad:"trucks",ideal:["arch"],brief:"\u041E\u0442\u0432\u0435\u0441\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u0433\u043B\u0443\u0431\u0438\u043D\u0430 170 \u043C. \u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0434\u043D\u043E \u0443\u0449\u0435\u043B\u044C\u044F \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u2014 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0443\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0446\u0435\u043B\u0438\u043A\u043E\u043C.",task:"\u041F\u0440\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u0430\u0432\u0442\u043E\u0434\u043E\u0440\u043E\u0433\u0443 \u0447\u0435\u0440\u0435\u0437 \u0443\u0449\u0435\u043B\u044C\u0435 \u0434\u043B\u044F \u0433\u0440\u0443\u0437\u043E\u0432\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430.",facts:["\u0413\u043B\u0443\u0431\u0438\u043D\u0430 170 \u043C","\u041F\u043E\u0440\u044B\u0432\u0438\u0441\u0442\u044B\u0439 \u0432\u0435\u0442\u0435\u0440 28 \u043C/\u0441","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C 7 \u0431\u0430\u043B\u043B\u043E\u0432"],scene:{kind:"gorge",span:112,deckY:70,waterY:0,bankY:66,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[42,62,162],target:[0,56,0]},view:{pos:[60,250,390],target:[0,30,-10]}}},{id:"strait",name:"\u041C\u043E\u0440\u0441\u043A\u043E\u0439 \u043F\u0440\u043E\u043B\u0438\u0432",region:"\u041F\u043E\u0431\u0435\u0440\u0435\u0436\u044C\u0435, \u0432\u044B\u0445\u043E\u0434 \u0432 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0435 \u043C\u043E\u0440\u0435",icon:"loc-strait",difficulty:4,span:1280,height:67,flow:1.8,wind:34,seismic:6,ground:"silt",maxPiers:2,fairway:900,waves:2.5,recommendedLoad:"trucks",ideal:["suspension"],brief:"\u0428\u0438\u0440\u043E\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0438\u0432 \u0441 \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u044B\u043C \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E\u043C: \u043F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C \u0434\u043E\u043B\u0436\u043D\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u043A\u0440\u0443\u043F\u043D\u044B\u0435 \u0441\u0443\u0434\u0430. \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440 \u0441 \u043C\u043E\u0440\u044F \u0438 \u0441\u043B\u0430\u0431\u043E\u0435 \u0438\u043B\u0438\u0441\u0442\u043E\u0435 \u0434\u043D\u043E.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C, \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044F \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440.",facts:["\u0428\u0438\u0440\u0438\u043D\u0430 1 280 \u043C","\u041F\u043E\u0434\u043C\u043E\u0441\u0442\u043E\u0432\u043E\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442 67 \u043C","\u0412\u0435\u0442\u0435\u0440 \u0434\u043E 34 \u043C/\u0441"],scene:{kind:"strait",span:230,deckY:30,waterY:0,bankY:14,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[150,62,230],target:[0,28,0]},view:{pos:[420,290,500],target:[0,0,0]}}},{id:"valley",name:"\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430",region:"\u0420\u0430\u0432\u043D\u0438\u043D\u0430, \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C",icon:"loc-valley",difficulty:2,span:420,height:32,flow:.5,wind:18,seismic:0,ground:"clay",maxPiers:10,fairway:0,waves:0,recommendedLoad:"rail",ideal:["truss","beam"],brief:"\u041F\u043E\u043B\u043E\u0433\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430 \u0441 \u0440\u0443\u0447\u044C\u0451\u043C \u0438 \u043F\u043E\u0439\u043C\u043E\u0439 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 420 \u043C. \u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E, \u043D\u043E \u0433\u0440\u0443\u043D\u0442 \u2014 \u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A, \u0431\u0435\u0437 \u0441\u043A\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",task:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0443\u044E \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C \u0447\u0435\u0440\u0435\u0437 \u0434\u043E\u043B\u0438\u043D\u0443 (\u0432\u0438\u0430\u0434\u0443\u043A).",facts:["\u0414\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 420 \u043C","\u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u043F\u043E\u0440\u044B","\u0422\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],scene:{kind:"valley",span:170,deckY:24,waterY:0,bankY:20,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[100,52,150],target:[0,19,0]},view:{pos:[400,270,470],target:[0,10,0]}}},{id:"lake",name:"\u041E\u0437\u0451\u0440\u043D\u0430\u044F \u043F\u0440\u043E\u0442\u043E\u043A\u0430",region:"\u0417\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439, \u0442\u0438\u0445\u0430\u044F \u0432\u043E\u0434\u0430",icon:"loc-lake",difficulty:2,span:310,height:2.5,flow:.15,wind:16,seismic:0,ground:"silt",maxPiers:6,fairway:0,waves:.4,recommendedLoad:"cars",ideal:["pontoon"],brief:"\u0422\u0438\u0445\u0430\u044F \u043F\u0440\u043E\u0442\u043E\u043A\u0430 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 310 \u043C \u0438 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439 14 \u043C. \u0414\u043D\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u043E \u0442\u043E\u043B\u0441\u0442\u044B\u043C \u0441\u043B\u043E\u0435\u043C \u0438\u043B\u0430 \u2014 \u043E\u043F\u043E\u0440\u044B \u043E\u0431\u043E\u0439\u0434\u0443\u0442\u0441\u044F \u043E\u0447\u0435\u043D\u044C \u0434\u043E\u0440\u043E\u0433\u043E. \u0422\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0447\u0442\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442.",task:"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043D\u0435\u0434\u043E\u0440\u043E\u0433\u0443\u044E \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0443 \u0434\u043B\u044F \u0442\u0443\u0440\u0438\u0441\u0442\u043E\u0432 \u0438 \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",facts:["\u0413\u043B\u0443\u0431\u0438\u043D\u0430 14 \u043C","\u0421\u043B\u0430\u0431\u044B\u0439 \u0438\u043B\u0438\u0441\u0442\u044B\u0439 \u0433\u0440\u0443\u043D\u0442","\u0422\u0435\u0447\u0435\u043D\u0438\u0435 0,15 \u043C/\u0441"],scene:{kind:"lake",span:150,deckY:2.2,waterY:0,bankY:2.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[44,52,130],target:[0,1,0]},view:{pos:[330,220,400],target:[0,0,0]}}}],hi=i=>qi.find(t=>t.id===i);var lr=[{id:"beam",name:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439",full:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-beam",material:"\u041F\u0440\u0435\u0434\u043D\u0430\u043F\u0440\u044F\u0436\u0451\u043D\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 60 \u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:60,multiSpan:!0,capacity:75,windLimit:40,seismicLimit:8.5,railFactor:1,needsRock:!1,costPerM:1.2,color:12170410,summary:"\u0421\u0430\u043C\u0430\u044F \u043F\u0440\u043E\u0441\u0442\u0430\u044F \u0438 \u0440\u0430\u0441\u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0451\u043D\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430: \u0431\u0430\u043B\u043A\u0430 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431. \u0412\u0435\u0440\u0445 \u0431\u0430\u043B\u043A\u0438 \u0441\u0436\u0430\u0442, \u043D\u0438\u0437 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442.",pros:["\u0414\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u0441\u044F","\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0432\u0438\u0430\u0434\u0443\u043A\u043E\u0432 \u0441 \u043C\u043D\u043E\u0433\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"],cons:["\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440","\u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0443\u044F\u0437\u0432\u0438\u043C\u044B \u0434\u043B\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F"],examples:["\u0411\u043E\u043B\u044C\u0448\u0438\u043D\u0441\u0442\u0432\u043E \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432","\u0412\u0438\u0430\u0434\u0443\u043A\u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u044B\u0445 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0435\u0439"],theory:"forces"},{id:"truss",name:"\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0444\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-truss",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 160 \u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:160,multiSpan:!0,capacity:90,windLimit:45,seismicLimit:8,railFactor:1.05,needsRock:!1,costPerM:1.8,color:4157274,summary:"\u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0438\u0437 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432: \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u0442\u0435\u0440\u0436\u0435\u043D\u044C \u043B\u0438\u0431\u043E \u0441\u0436\u0430\u0442, \u043B\u0438\u0431\u043E \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442. \u041B\u0451\u0433\u043A\u0430\u044F \u0438 \u043E\u0447\u0435\u043D\u044C \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0436\u0435\u043B\u0435\u0437\u043D\u044B\u0445 \u0434\u043E\u0440\u043E\u0433.",pros:["\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C \u2014 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u041C\u0430\u043B\u044B\u0439 \u0432\u0435\u0441 \u043F\u0440\u0438 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u043A\u0440\u0430\u0441\u043A\u0438 \u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F","\u041C\u043D\u043E\u0433\u043E \u0443\u0437\u043B\u043E\u0432 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439"],examples:["\u041C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0415\u043D\u0438\u0441\u0435\u0439 \u0432 \u041A\u0440\u0430\u0441\u043D\u043E\u044F\u0440\u0441\u043A\u0435 (1899)","\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u0412\u043E\u043B\u0433\u0443"],theory:"types"},{id:"arch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439",full:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443",icon:"br-arch",material:"\u0421\u0442\u0430\u043B\u044C \u0438 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 550 \u043C",maxSpan:550,multiSpan:!1,capacity:80,windLimit:45,seismicLimit:9,railFactor:.95,needsRock:!0,costPerM:2.4,color:14275268,summary:"\u0410\u0440\u043A\u0430 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u0432 \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0440\u0430\u0441\u043F\u043E\u0440. \u041D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",pros:["\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435 \u0443\u0449\u0435\u043B\u044C\u044F \u0431\u0435\u0437 \u043E\u043F\u043E\u0440","\u0414\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u0435\u043D \u0438 \u043A\u0440\u0430\u0441\u0438\u0432"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u043E\u0432","\u0421\u043B\u043E\u0436\u043D\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436 \u0430\u0440\u043A\u0438"],examples:["\u041C\u043E\u0441\u0442 \u0427\u0430\u043E\u0442\u044F\u043D\u044C\u043C\u044D\u043D\u044C, \u041A\u0438\u0442\u0430\u0439 (552 \u043C)","\u0420\u0438\u043C\u0441\u043A\u0438\u0439 \u0430\u043A\u0432\u0435\u0434\u0443\u043A \u041F\u043E\u043D-\u0434\u044E-\u0413\u0430\u0440"],theory:"forces"},{id:"cantilever",name:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-cantilever",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 550 \u043C",maxSpan:550,multiSpan:!1,capacity:85,windLimit:42,seismicLimit:7.5,railFactor:1,needsRock:!1,costPerM:2.6,color:10238762,summary:"\u0414\u0432\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 \u043D\u0430\u0432\u0441\u0442\u0440\u0435\u0447\u0443 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0443 \u043E\u0442 \u043E\u043F\u043E\u0440 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u043E\u0439 \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u0439. \u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0431\u0435\u0437 \u043B\u0435\u0441\u043E\u0432 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.",pros:["\u041C\u043E\u043D\u0442\u0430\u0436 \u0431\u0435\u0437 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u043E\u043F\u043E\u0440 \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435","\u0412\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],cons:["\u041E\u0447\u0435\u043D\u044C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u044B\u0439 \u0438 \u0434\u043E\u0440\u043E\u0433\u043E\u0439","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0435"],examples:["\u0424\u043E\u0440\u0442-\u0411\u0440\u0438\u0434\u0436, \u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0438\u044F (1890)","\u041A\u0432\u0435\u0431\u0435\u043A\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u041A\u0430\u043D\u0430\u0434\u0430 (549 \u043C)"],theory:"history"},{id:"cable",name:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439",full:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0434\u0432\u0443\u043C\u044F \u043F\u0438\u043B\u043E\u043D\u0430\u043C\u0438",icon:"br-cable",material:"\u0421\u0442\u0430\u043B\u044C, \u0432\u044B\u0441\u043E\u043A\u043E\u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u043D\u0430\u0442\u044B",spanRange:"\u0434\u043E 1 100 \u043C",maxSpan:1100,multiSpan:!1,capacity:60,windLimit:48,seismicLimit:9,railFactor:.85,needsRock:!1,costPerM:3.5,color:15659765,summary:"\u041F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u043E \u043A \u043F\u0438\u043B\u043E\u043D\u0430\u043C \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u043A\u0430\u043D\u0430\u0442\u0430\u043C\u0438 \u2014 \u0432\u0430\u043D\u0442\u0430\u043C\u0438. \u0412\u0430\u043D\u0442\u044B \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B, \u043F\u0438\u043B\u043E\u043D\u044B \u0441\u0436\u0430\u0442\u044B.",pros:["\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043F\u0440\u0438 \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438","\u0425\u043E\u0440\u043E\u0448\u0430\u044F \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C"],cons:["\u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u044B","\u0414\u043E\u0440\u043E\u0433\u0438\u0435 \u043A\u0430\u043D\u0430\u0442\u044B \u0438 \u0438\u0445 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435"],examples:["\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u0412\u043B\u0430\u0434\u0438\u0432\u043E\u0441\u0442\u043E\u043A (1 104 \u043C)","\u041C\u043E\u0441\u0442 \u0421\u0443\u0442\u0443\u043D, \u041A\u0438\u0442\u0430\u0439 (1 088 \u043C)"],theory:"types"},{id:"suspension",name:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439",full:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043D\u0435\u0441\u0443\u0449\u0438\u043C\u0438 \u043A\u0430\u0431\u0435\u043B\u044F\u043C\u0438",icon:"br-suspension",material:"\u0421\u0442\u0430\u043B\u044C, \u043A\u0430\u0431\u0435\u043B\u0438 \u0438\u0437 \u043F\u0440\u043E\u0432\u043E\u043B\u043E\u043A",spanRange:"\u0434\u043E 2 000 \u043C",maxSpan:2e3,multiSpan:!1,capacity:45,windLimit:50,seismicLimit:9,railFactor:.5,needsRock:!1,costPerM:4.5,color:12863532,summary:"\u0413\u043B\u0430\u0432\u043D\u044B\u0435 \u043A\u0430\u0431\u0435\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B \u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0432 \u0430\u043D\u043A\u0435\u0440\u0430\u0445 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430\u0445; \u0431\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438 \u0432\u0438\u0441\u0438\u0442 \u043D\u0430 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430\u0445.",pros:["\u0420\u0435\u043A\u043E\u0440\u0434\u043D\u044B\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u2014 \u0434\u043E 2 \u043A\u043C","\u041D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0443"],cons:["\u0413\u0438\u0431\u043A\u0438\u0439: \u043F\u043B\u043E\u0445\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0432\u0435\u0442\u0440\u0443 (\u0444\u043B\u0430\u0442\u0442\u0435\u0440)"],examples:["\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u0412\u043E\u0440\u043E\u0442\u0430, \u0421\u0428\u0410 (1 280 \u043C)","\u041C\u043E\u0441\u0442 \u0427\u0430\u043D\u0430\u043A\u043A\u0430\u043B\u0435-1915, \u0422\u0443\u0440\u0446\u0438\u044F (2 023 \u043C)"],theory:"calc"},{id:"pontoon",name:"\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439",full:"\u041F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-pontoon",material:"\u0421\u0442\u0430\u043B\u044C, \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0435 \u043F\u043E\u043D\u0442\u043E\u043D\u044B",spanRange:"\u043B\u044E\u0431\u043E\u0439 \u2014 \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435",maxSpan:1e5,multiSpan:!1,floating:!0,capacity:24,windLimit:22,seismicLimit:9,railFactor:.3,needsRock:!1,costPerM:.6,color:5925752,summary:"\u041D\u0430\u0441\u0442\u0438\u043B \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0445 \u043F\u043E\u043D\u0442\u043E\u043D\u0430\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u0438\u043B\u0430 \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430. \u0421\u0442\u0440\u043E\u0438\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u043E, \u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435.",pros:["\u041E\u0447\u0435\u043D\u044C \u0434\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F","\u041D\u0435 \u043D\u0443\u0436\u043D\u044B \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0441\u043B\u0430\u0431\u043E\u043C \u0434\u043D\u0435"],cons:["\u0411\u043E\u0438\u0442\u0441\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F, \u0432\u043E\u043B\u043D \u0438 \u0432\u0435\u0442\u0440\u0430","\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E"],examples:["\u041C\u043E\u0441\u0442 \u042D\u0432\u0435\u0440\u0433\u0440\u0438\u043D-\u041F\u043E\u0439\u043D\u0442, \u0421\u0428\u0410","\u0412\u043E\u0435\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u041F\u041C\u041F"],theory:"types"}],Pn=i=>lr.find(t=>t.id===i);var Th=[{id:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F",short:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u044B",icon:"load-ped",q:6,dyn:1,note:"\u0422\u043E\u043B\u043F\u0430 \u043B\u044E\u0434\u0435\u0439, 4 \u043A\u041F\u0430 \u043D\u0430 \u0442\u0440\u043E\u0442\u0443\u0430\u0440"},{id:"cars",name:"\u041B\u0435\u0433\u043A\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442",short:"\u041B\u0435\u0433\u043A\u043E\u0432\u044B\u0435",icon:"load-car",q:18,dyn:1,note:"\u041F\u043E\u0442\u043E\u043A \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439"},{id:"trucks",name:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u041014)",short:"\u0413\u0440\u0443\u0437\u043E\u0432\u044B\u0435",icon:"load-truck",q:30,dyn:1,note:"\u041D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u041014 \u043F\u043E \u0421\u041F 35.13330"},{id:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F (\u042114)",short:"\u041F\u043E\u0435\u0437\u0434",icon:"load-train",q:48,dyn:1.1,note:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0441\u043E\u0441\u0442\u0430\u0432, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1"}],Yi=[{id:"low",name:"\u041D\u0438\u0437\u043A\u0430\u044F",k:.8},{id:"mid",name:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",k:1},{id:"high",name:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",k:1.25}],cr=i=>Th.find(t=>t.id===i);var xx=`
<svg class="diagram" viewBox="0 0 620 210" role="img" aria-label="\u0420\u0430\u0431\u043E\u0442\u0430 \u0431\u0430\u043B\u043A\u0438 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431">
  <defs>
    <marker id="arD" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 0 L5 10z" fill="currentColor"/></marker>
  </defs>
  <g fill="none" stroke="currentColor" stroke-width="2">
    <path d="M40 60 Q280 120 520 60" stroke="#C9C9CC" stroke-width="3" stroke-dasharray="6 6"/>
  </g>
  <rect x="40" y="70" width="480" height="40" fill="var(--c-panel-3)" stroke="currentColor" stroke-width="2"/>
  <rect x="40" y="70" width="480" height="13" fill="var(--c-compress)" opacity=".55"/>
  <rect x="40" y="97" width="480" height="13" fill="var(--c-tension)" opacity=".55"/>
  <path d="M60 130 l-18 32 h36z M500 130 l-18 32 h36z" fill="var(--c-panel-3)" stroke="currentColor" stroke-width="2" transform="translate(0 -20)"/>
  <g stroke="currentColor" stroke-width="2.4" marker-end="url(#arD)">
    <line x1="200" y1="10" x2="200" y2="62"/><line x1="280" y1="10" x2="280" y2="62"/><line x1="360" y1="10" x2="360" y2="62"/>
  </g>
  <text x="280" y="190" text-anchor="middle" class="d-cap">\u0421\u0432\u0435\u0440\u0445\u0443 \u0431\u0430\u043B\u043A\u0430 \u0441\u0436\u0430\u0442\u0430 (\u0441\u0438\u043D\u0438\u0439), \u0441\u043D\u0438\u0437\u0443 \u2014 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u0430 (\u043A\u0440\u0430\u0441\u043D\u044B\u0439)</text>
  <text x="530" y="82" class="d-lbl">\u0441\u0436\u0430\u0442\u0438\u0435</text><text x="530" y="110" class="d-lbl">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</text>
</svg>`,vx=`
<svg class="diagram" viewBox="0 0 560 210" role="img" aria-label="\u0420\u0430\u0441\u043F\u043E\u0440 \u0430\u0440\u043A\u0438">
  <defs>
    <marker id="arA" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 0 L5 10z" fill="currentColor"/></marker>
  </defs>
  <path d="M30 170 H110 V150 Q280 10 450 150 V170 H530" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M110 150 Q280 10 450 150" fill="none" stroke="var(--c-compress)" stroke-width="12" opacity=".6"/>
  <path d="M20 170 h90 v30 h-90z M450 170 h90 v30 h-90z" fill="var(--c-panel-3)" stroke="currentColor" stroke-width="2"/>
  <g stroke="#C9C9CC" stroke-width="3" marker-end="url(#arA)">
    <line x1="150" y1="140" x2="90" y2="176"/><line x1="410" y1="140" x2="470" y2="176"/>
  </g>
  <g stroke="currentColor" stroke-width="2.4" marker-end="url(#arA)"><line x1="280" y1="0" x2="280" y2="56"/></g>
  <text x="280" y="125" text-anchor="middle" class="d-cap">\u0410\u0440\u043A\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u0441\u0436\u0430\u0442\u0430</text>
  <text x="62" y="140" text-anchor="middle" class="d-lbl">\u0440\u0430\u0441\u043F\u043E\u0440</text><text x="500" y="140" text-anchor="middle" class="d-lbl">\u0440\u0430\u0441\u043F\u043E\u0440</text>
</svg>`,yx=`
<svg class="diagram" viewBox="0 0 560 210" role="img" aria-label="\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442: \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u043A\u0430\u0431\u0435\u043B\u044F, \u0441\u0436\u0430\u0442\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u043E\u0432">
  <path d="M20 40 L130 40 Q280 165 430 40 L540 40" fill="none" stroke="var(--c-tension)" stroke-width="5"/>
  <path d="M20 40 L20 175 M540 40 L540 175" stroke="currentColor" stroke-width="2" stroke-dasharray="4 5"/>
  <rect x="122" y="30" width="16" height="160" fill="var(--c-compress)" opacity=".75"/>
  <rect x="422" y="30" width="16" height="160" fill="var(--c-compress)" opacity=".75"/>
  <g stroke="currentColor" stroke-width="1.5">
    <line x1="160" y1="62" x2="160" y2="150"/><line x1="190" y1="83" x2="190" y2="150"/><line x1="220" y1="99" x2="220" y2="150"/><line x1="250" y1="109" x2="250" y2="150"/><line x1="280" y1="112" x2="280" y2="150"/><line x1="310" y1="109" x2="310" y2="150"/><line x1="340" y1="99" x2="340" y2="150"/><line x1="370" y1="83" x2="370" y2="150"/><line x1="400" y1="62" x2="400" y2="150"/>
  </g>
  <rect x="20" y="150" width="520" height="10" fill="var(--c-panel-3)" stroke="currentColor" stroke-width="2"/>
  <text x="280" y="196" text-anchor="middle" class="d-cap">\u041A\u0430\u0431\u0435\u043B\u0438 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B, \u043F\u0438\u043B\u043E\u043D\u044B \u0441\u0436\u0430\u0442\u044B, \u0430\u043D\u043A\u0435\u0440\u044B \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442 \u043A\u0430\u0431\u0435\u043B\u0438 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443</text>
</svg>`,Mx=`
<svg class="diagram" viewBox="0 0 560 170" role="img" aria-label="\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F">
  <rect x="30" y="49" width="500" height="8" fill="#444"/>
  <rect x="30" y="49" width="300" height="8" fill="var(--c-ok)"/>
  <rect x="30" y="109" width="500" height="8" fill="#444"/>
  <rect x="30" y="109" width="500" height="8" fill="var(--c-fail)"/>
  <line x1="430" y1="28" x2="430" y2="140" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="434" y="24" class="d-lbl">u = 1 (\u043F\u0440\u0435\u0434\u0435\u043B)</text>
  <text x="30" y="88" class="d-lbl">u = 0,6 \u2192 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K \u2248 1,7</text>
  <text x="30" y="150" class="d-lbl">u = 1,25 \u2192 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438</text>
</svg>`,xs=[{id:"history",title:"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F",icon:"th-history",minutes:6,lead:"\u041C\u043E\u0441\u0442\u044B \u2014 \u043E\u0434\u043D\u0438 \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u0434\u0440\u0435\u0432\u043D\u0438\u0445 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0445 \u0441\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u0438\u0439. \u0418\u0445 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432: \u0434\u0435\u0440\u0435\u0432\u043E, \u043A\u0430\u043C\u0435\u043D\u044C, \u0447\u0443\u0433\u0443\u043D, \u0441\u0442\u0430\u043B\u044C, \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D.",body:`
      <h3>\u041E\u0442 \u0431\u0440\u0435\u0432\u043D\u0430 \u0434\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u0439 \u0430\u0440\u043A\u0438</h3>
      <p>\u041F\u0435\u0440\u0432\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u2014 \u0431\u0440\u0451\u0432\u043D\u0430, \u043F\u0435\u0440\u0435\u0431\u0440\u043E\u0448\u0435\u043D\u043D\u044B\u0435 \u0447\u0435\u0440\u0435\u0437 \u0440\u0443\u0447\u0435\u0439, \u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0442\u0440\u043E\u043F\u044B \u0438\u0437 \u043B\u0438\u0430\u043D. \u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u0439 \u043F\u0440\u043E\u0440\u044B\u0432 \u0441\u043E\u0432\u0435\u0440\u0448\u0438\u043B\u0438 \u0440\u0438\u043C\u043B\u044F\u043D\u0435: \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0435 \u0430\u0440\u043A\u0438 \u0441 \u0446\u0435\u043C\u0435\u043D\u0442\u043D\u044B\u043C \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u043E\u043C \u0441\u0442\u043E\u044F\u0442 \u0434\u043E \u0441\u0438\u0445 \u043F\u043E\u0440. \u0410\u043A\u0432\u0435\u0434\u0443\u043A <b>\u041F\u043E\u043D-\u0434\u044E-\u0413\u0430\u0440</b> \u0432\u043E \u0424\u0440\u0430\u043D\u0446\u0438\u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u0432 I \u0432\u0435\u043A\u0435 \u043D. \u044D.</p>
      <h3>\u042D\u043F\u043E\u0445\u0430 \u043C\u0435\u0442\u0430\u043B\u043B\u0430</h3>
      <p>\u0412 1779 \u0433\u043E\u0434\u0443 \u0432 \u0410\u043D\u0433\u043B\u0438\u0438 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F <b>\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0439 \u043C\u043E\u0441\u0442</b> \u0447\u0435\u0440\u0435\u0437 \u0421\u0435\u0432\u0435\u0440\u043D \u2014 \u043F\u0435\u0440\u0432\u044B\u0439 \u0432 \u043C\u0438\u0440\u0435 \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0438\u0437 \u0447\u0443\u0433\u0443\u043D\u0430. \u0412 XIX \u0432\u0435\u043A\u0435 \u0441\u0442\u0430\u043B\u044C \u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u044B\u0435 \u0434\u043E\u0440\u043E\u0433\u0438 \u043F\u043E\u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043B\u0438 \u043F\u0440\u043E\u0447\u043D\u044B\u0445 \u0444\u0435\u0440\u043C \u0438 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432. \u0412 1890 \u0433\u043E\u0434\u0443 \u043E\u0442\u043A\u0440\u044B\u0442 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439 <b>\u0424\u043E\u0440\u0442-\u0411\u0440\u0438\u0434\u0436</b> \u0432 \u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0438\u0438.</p>
      <h3>\u0420\u043E\u0441\u0441\u0438\u0439\u0441\u043A\u0430\u044F \u0448\u043A\u043E\u043B\u0430</h3>
      <p>\u041C\u0435\u0445\u0430\u043D\u0438\u043A <b>\u0418\u0432\u0430\u043D \u041A\u0443\u043B\u0438\u0431\u0438\u043D</b> \u0432 1776 \u0433\u043E\u0434\u0443 \u0438\u0441\u043F\u044B\u0442\u0430\u043B \u043C\u043E\u0434\u0435\u043B\u044C \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u043E\u0433\u043E \u043E\u0434\u043D\u043E\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0430\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u041D\u0435\u0432\u0443 \u0434\u043B\u0438\u043D\u043E\u0439 \u043E\u043A\u043E\u043B\u043E 300 \u043C. \u041F\u0440\u043E\u0444\u0435\u0441\u0441\u043E\u0440 <b>\u041B\u0430\u0432\u0440 \u041F\u0440\u043E\u0441\u043A\u0443\u0440\u044F\u043A\u043E\u0432</b> \u0441\u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043B \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0415\u043D\u0438\u0441\u0435\u0439 \u0432 \u041A\u0440\u0430\u0441\u043D\u043E\u044F\u0440\u0441\u043A\u0435 (1899), \u0443\u0434\u043E\u0441\u0442\u043E\u0435\u043D\u043D\u044B\u0439 \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u043C\u0435\u0434\u0430\u043B\u0438 \u0412\u0441\u0435\u043C\u0438\u0440\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0438 \u0432 \u041F\u0430\u0440\u0438\u0436\u0435. \u0412 2012 \u0433\u043E\u0434\u0443 \u0432\u043E \u0412\u043B\u0430\u0434\u0438\u0432\u043E\u0441\u0442\u043E\u043A\u0435 \u043E\u0442\u043A\u0440\u044B\u0442 <b>\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442</b> \u2014 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 1 104 \u043C.</p>
      <h3>\u041C\u043E\u0441\u0442\u044B-\u0440\u0435\u043A\u043E\u0440\u0434\u0441\u043C\u0435\u043D\u044B</h3>
      <p>\u0421\u0430\u043C\u044B\u0439 \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0441\u0440\u0435\u0434\u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u2014 \u0443 \u043C\u043E\u0441\u0442\u0430 <b>\u0427\u0430\u043D\u0430\u043A\u043A\u0430\u043B\u0435-1915</b> \u0447\u0435\u0440\u0435\u0437 \u0414\u0430\u0440\u0434\u0430\u043D\u0435\u043B\u043B\u044B (2 023 \u043C, 2022 \u0433\u043E\u0434). \u0421\u0430\u043C\u044B\u043C \u043F\u0440\u043E\u0442\u044F\u0436\u0451\u043D\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C \u0420\u043E\u0441\u0441\u0438\u0438 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F <b>\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442</b> \u2014 19 \u043A\u043C.</p>`,quiz:{q:"\u0418\u0437 \u043A\u0430\u043A\u043E\u0433\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430 \u0431\u044B\u043B \u043F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043F\u0435\u0440\u0432\u044B\u0439 \u0432 \u043C\u0438\u0440\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 (1779)?",options:["\u0421\u0442\u0430\u043B\u044C","\u0427\u0443\u0433\u0443\u043D","\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439"],answer:1}},{id:"types",title:"\u0422\u0438\u043F\u044B \u043C\u043E\u0441\u0442\u043E\u0432",icon:"th-types",minutes:8,lead:"\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442, \u043A\u0430\u043A \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \xAB\u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0443\u0435\u0442\xBB \u043F\u043E \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438 \u043A \u043E\u043F\u043E\u0440\u0430\u043C \u0438 \u0432 \u0433\u0440\u0443\u043D\u0442. \u041E\u0442 \u044D\u0442\u043E\u0433\u043E \u0437\u0430\u0432\u0438\u0441\u044F\u0442 \u043F\u0440\u043E\u043B\u0451\u0442, \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0438 \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F.",body:`
      <table class="t-table">
        <thead><tr><th>\u0422\u0438\u043F</th><th>\u041A\u0430\u043A \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442</th><th>\u0422\u0438\u043F\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442</th></tr></thead>
        <tbody>
          <tr><td>\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439</td><td>\u0418\u0437\u0433\u0438\u0431 \u0431\u0430\u043B\u043A\u0438 \u043C\u0435\u0436\u0434\u0443 \u043E\u043F\u043E\u0440\u0430\u043C\u0438</td><td>\u0434\u043E 60 \u043C</td></tr>
          <tr><td>\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0441\u0442\u0435\u0440\u0436\u043D\u0435\u0439 \u0440\u0435\u0448\u0451\u0442\u043A\u0438</td><td>\u0434\u043E 160 \u043C</td></tr>
          <tr><td>\u0410\u0440\u043E\u0447\u043D\u044B\u0439</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0430\u0440\u043A\u0438, \u0440\u0430\u0441\u043F\u043E\u0440 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430</td><td>\u0434\u043E 550 \u043C</td></tr>
          <tr><td>\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439</td><td>\u041A\u043E\u043D\u0441\u043E\u043B\u0438, \u0443\u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0448\u0435\u043D\u043D\u044B\u0435 \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u043C\u0438</td><td>\u0434\u043E 550 \u043C</td></tr>
          <tr><td>\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439</td><td>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0432\u0430\u043D\u0442, \u0441\u0436\u0430\u0442\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u043E\u0432</td><td>\u0434\u043E 1 100 \u043C</td></tr>
          <tr><td>\u0412\u0438\u0441\u044F\u0447\u0438\u0439</td><td>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0433\u043B\u0430\u0432\u043D\u044B\u0445 \u043A\u0430\u0431\u0435\u043B\u0435\u0439</td><td>\u0434\u043E 2 000 \u043C</td></tr>
          <tr><td>\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439</td><td>\u041F\u043B\u0430\u0432\u0443\u0447\u0435\u0441\u0442\u044C (\u0437\u0430\u043A\u043E\u043D \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430)</td><td>\u043B\u044E\u0431\u043E\u0439 \u043D\u0430 \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u0435</td></tr>
        </tbody>
      </table>
      <p>\u0415\u0441\u043B\u0438 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E, \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0434\u0435\u043B\u044F\u0442 \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432 \u2014 \u0442\u0430\u043A \u0441\u0442\u0440\u043E\u044F\u0442 <b>\u0432\u0438\u0430\u0434\u0443\u043A\u0438</b>. \u0415\u0441\u043B\u0438 \u043D\u0435\u043B\u044C\u0437\u044F (\u0433\u043B\u0443\u0431\u043E\u043A\u043E\u0435 \u0443\u0449\u0435\u043B\u044C\u0435, \u0431\u0443\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430, \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440) \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430, \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0432\u0441\u0451 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 7 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u2014 \u043F\u043E \u043E\u0434\u043D\u043E\u0439 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0442\u0438\u043F. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u043E\u0441\u0442\u044B \u0432 3D \u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0443\u0441\u0438\u043B\u0438\u0439.</div>`,quiz:{q:"\u041A\u0430\u043A\u043E\u0439 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0441\u0430\u043C\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442?",options:["\u0410\u0440\u043E\u0447\u043D\u044B\u0439","\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439","\u0412\u0438\u0441\u044F\u0447\u0438\u0439"],answer:2}},{id:"forces",title:"\u0421\u0436\u0430\u0442\u0438\u0435, \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435, \u0438\u0437\u0433\u0438\u0431",icon:"th-forces",minutes:7,lead:"\u041B\u044E\u0431\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0430 \u043C\u043E\u0441\u0442 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u044F. \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u0443 \u0432\u0430\u0436\u043D\u043E, \u0447\u0442\u043E\u0431\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u043B \u0442\u0430\u043A, \u043A\u0430\u043A \xAB\u0443\u0434\u043E\u0431\u043D\u043E\xBB \u0435\u0433\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0443.",body:`
      <h3>\u0411\u0430\u043B\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431</h3>
      ${xx}
      <p>\u041F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439 \u0431\u0430\u043B\u043A\u0430 \u043F\u0440\u043E\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0412\u0435\u0440\u0445\u043D\u0438\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430 \u0443\u043A\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u2014 <span class="c-compress">\u0441\u0436\u0430\u0442\u0438\u0435</span>, \u043D\u0438\u0436\u043D\u0438\u0435 \u0443\u0434\u043B\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u2014 <span class="c-tension">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>. \u0411\u0435\u0442\u043E\u043D \u0445\u043E\u0440\u043E\u0448\u043E \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0436\u0430\u0442\u0438\u044E, \u043D\u043E \u043F\u043B\u043E\u0445\u043E \u2014 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u044E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u043D\u0438\u0436\u043D\u044E\u044E \u0437\u043E\u043D\u0443 \u043A\u043B\u0430\u0434\u0443\u0442 \u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443.</p>
      <h3>\u0410\u0440\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435</h3>
      ${vx}
      <p>\u0410\u0440\u043A\u0430 \xAB\u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442\xBB \u0431\u0435\u0440\u0435\u0433\u0430 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0438\u043B\u043E\u0439 \u2014 <b>\u0440\u0430\u0441\u043F\u043E\u0440\u043E\u043C</b>. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0430\u0440\u043E\u0447\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0441\u0442\u0440\u043E\u044F\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435: \u0441\u043B\u0430\u0431\u044B\u0439 \u0433\u0440\u0443\u043D\u0442 \u0441\u0434\u0432\u0438\u043D\u0435\u0442\u0441\u044F \u0438 \u0430\u0440\u043A\u0430 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u0442\u0441\u044F.</p>
      <h3>\u041A\u0430\u0431\u0435\u043B\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0430 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</h3>
      ${yx}
      <p>\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u0430\u043D\u0430\u0442 \u0438\u0437 \u0442\u044B\u0441\u044F\u0447 \u043F\u0440\u043E\u0432\u043E\u043B\u043E\u043A \u043F\u0440\u0435\u043A\u0440\u0430\u0441\u043D\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435, \u043D\u043E \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435. \u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u044D\u0442\u043E \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u043E \u043D\u0430 100%.</p>`,quiz:{q:"\u041A\u0430\u043A\u043E\u0435 \u0443\u0441\u0438\u043B\u0438\u0435 \u0438\u0441\u043F\u044B\u0442\u044B\u0432\u0430\u0435\u0442 \u0430\u0440\u043A\u0430 \u043C\u043E\u0441\u0442\u0430?",options:["\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435","\u0421\u0436\u0430\u0442\u0438\u0435","\u041A\u0440\u0443\u0447\u0435\u043D\u0438\u0435"],answer:1}},{id:"loads",title:"\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043D\u0430 \u043C\u043E\u0441\u0442",icon:"th-loads",minutes:7,lead:"\u041C\u043E\u0441\u0442 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442 \u043D\u0430 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u043A: \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0435\u0441, \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442, \u0432\u0435\u0442\u0435\u0440, \u0441\u043D\u0435\u0433, \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0443 \u0438 \u043E\u0441\u043E\u0431\u044B\u0435 \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F.",body:`
      <h3>\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</h3>
      <p>\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0435\u0441 \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F, \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u043E\u0433\u0440\u0430\u0436\u0434\u0435\u043D\u0438\u0439. \u0414\u043B\u044F \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u043E\u043D \u043C\u043E\u0436\u0435\u0442 \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u043E\u0431\u0449\u0435\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438.</p>
      <h3>\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043F\u043E\u0434\u0432\u0438\u0436\u043D\u044B\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</h3>
      <ul>
        <li><b>\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F</b> \u2014 \u0442\u043E\u043B\u043F\u0430 \u043B\u044E\u0434\u0435\u0439 \u043D\u0430 \u0442\u0440\u043E\u0442\u0443\u0430\u0440\u0430\u0445.</li>
        <li><b>\u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u0430\u044F \u041014 \u0438 \u041D14</b> \u2014 \u043D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u044B\u0435 \u0441\u0445\u0435\u043C\u044B \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439 \u0438 \u0442\u044F\u0436\u0451\u043B\u043E\u0433\u043E \u043E\u0434\u0438\u043D\u043E\u0447\u043D\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 (\u0421\u041F 35.13330 \xAB\u041C\u043E\u0441\u0442\u044B \u0438 \u0442\u0440\u0443\u0431\u044B\xBB).</li>
        <li><b>\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F \u042114</b> \u2014 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043E\u0442 \u043F\u043E\u0435\u0437\u0434\u043E\u0432; \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F <b>\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442</b>, \u0442\u0430\u043A \u043A\u0430\u043A \u043F\u043E\u0435\u0437\u0434 \u0440\u0430\u0441\u043A\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043F\u0440\u043E\u043B\u0451\u0442.</li>
      </ul>
      <h3>\u041A\u043B\u0438\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0438 \u043E\u0441\u043E\u0431\u044B\u0435 \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F</h3>
      <p>\u0412\u0435\u0442\u0435\u0440 \u0434\u0430\u0432\u0438\u0442 \u043D\u0430 \u043F\u0440\u043E\u043B\u0451\u0442 \u0438 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F. \u0412 \u0441\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0440\u0430\u0439\u043E\u043D\u0430\u0445 (7\u20139 \u0431\u0430\u043B\u043B\u043E\u0432) \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u044E\u0442 \u0441\u0435\u0439\u0441\u043C\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044E \u0438 \u0443\u0441\u0438\u043B\u0435\u043D\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B. \u041D\u0430 \u0440\u0435\u043A\u0430\u0445 \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043B\u044C\u0434\u0430 \u0438 \u0440\u0430\u0437\u043C\u044B\u0432 \u0434\u043D\u0430 \u0443 \u043E\u043F\u043E\u0440.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0412\u044B \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0435 \u0442\u0438\u043F \u0438 \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F, \u0430 \u0432\u0435\u0442\u0435\u0440, \u0441\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u0438 \u0433\u0440\u0443\u043D\u0442 \u0437\u0430\u0434\u0430\u0451\u0442 \u0441\u0430\u043C\u0430 \u043B\u043E\u043A\u0430\u0446\u0438\u044F.</div>`,quiz:{q:"\u0427\u0442\u043E \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442?",options:["\u0412\u0435\u0441 \u0441\u043D\u0435\u0433\u0430","\u0420\u0430\u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u043C\u0441\u044F \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043E\u043C","\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0443 \u0441\u0442\u0430\u043B\u0438"],answer:1}},{id:"materials",title:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0438 \u043E\u043F\u043E\u0440\u044B",icon:"th-materials",minutes:5,lead:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0432\u0435\u0441, \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0438 \u0434\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u043D\u043E\u0441\u0442\u044C \u043C\u043E\u0441\u0442\u0430, \u0430 \u043E\u043F\u043E\u0440\u044B \u2014 \u0442\u043E, \u043A\u0430\u043A \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u0433\u0440\u0443\u043D\u0442.",body:`
      <table class="t-table">
        <thead><tr><th>\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B</th><th>\u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430</th><th>\u0421\u043B\u0430\u0431\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430</th></tr></thead>
        <tbody>
          <tr><td>\u041A\u0430\u043C\u0435\u043D\u044C</td><td>\u0421\u0436\u0430\u0442\u0438\u0435, \u0434\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u043D\u043E\u0441\u0442\u044C</td><td>\u041D\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435, \u0442\u044F\u0436\u0451\u043B\u044B\u0439</td></tr>
          <tr><td>\u0414\u0435\u0440\u0435\u0432\u043E</td><td>\u041B\u0451\u0433\u043A\u043E\u0435, \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0435</td><td>\u0413\u043D\u0438\u0451\u0442, \u0433\u043E\u0440\u0438\u0442</td></tr>
          <tr><td>\u0421\u0442\u0430\u043B\u044C</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</td><td>\u041A\u043E\u0440\u0440\u043E\u0437\u0438\u044F, \u043D\u0443\u0436\u043D\u0430 \u043E\u043A\u0440\u0430\u0441\u043A\u0430</td></tr>
          <tr><td>\u0416\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D</td><td>\u0414\u0451\u0448\u0435\u0432, \u043F\u0440\u043E\u0447\u0435\u043D \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435</td><td>\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0432\u0435\u0441</td></tr>
          <tr><td>\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0442\u044B</td><td>\u041B\u0451\u0433\u043A\u0438\u0435, \u043D\u0435 \u0440\u0436\u0430\u0432\u0435\u044E\u0442</td><td>\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C</td></tr>
        </tbody>
      </table>
      <h3>\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F</h3>
      <p>\u041B\u0443\u0447\u0448\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u2014 \u0441\u043A\u0430\u043B\u0430. \u041D\u0430 \u0441\u043B\u0430\u0431\u044B\u0445 \u0433\u0440\u0443\u043D\u0442\u0430\u0445 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u0441\u0432\u0430\u0438 \u0434\u043B\u0438\u043D\u043E\u0439 \u0434\u0435\u0441\u044F\u0442\u043A\u0438 \u043C\u0435\u0442\u0440\u043E\u0432. \u0412 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u0440\u0435\u043A\u0435 \u0432\u043E\u0434\u0430 \u0432\u044B\u043C\u044B\u0432\u0430\u0435\u0442 \u0433\u0440\u0443\u043D\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u043E\u043F\u043E\u0440 \u2014 \u044D\u0442\u043E \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F <b>\u0440\u0430\u0437\u043C\u044B\u0432</b>, \u043E\u0434\u043D\u0430 \u0438\u0437 \u0447\u0430\u0441\u0442\u044B\u0445 \u043F\u0440\u0438\u0447\u0438\u043D \u0430\u0432\u0430\u0440\u0438\u0439 \u043C\u043E\u0441\u0442\u043E\u0432.</p>`,quiz:{q:"\u041F\u043E\u0447\u0435\u043C\u0443 \u0432 \u043D\u0438\u0436\u043D\u044E\u044E \u0447\u0430\u0441\u0442\u044C \u0431\u0435\u0442\u043E\u043D\u043D\u043E\u0439 \u0431\u0430\u043B\u043A\u0438 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443?",options:["\u0414\u043B\u044F \u043A\u0440\u0430\u0441\u043E\u0442\u044B","\u0411\u0435\u0442\u043E\u043D \u043F\u043B\u043E\u0445\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435","\u0427\u0442\u043E\u0431\u044B \u043C\u043E\u0441\u0442 \u0431\u044B\u043B \u043B\u0435\u0433\u0447\u0435"],answer:1}},{id:"calc",title:"\u0420\u0430\u0441\u0447\u0451\u0442 \u0438 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438",icon:"th-calc",minutes:6,lead:"\u0420\u0430\u0441\u0447\u0451\u0442 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0445\u0432\u0430\u0442\u0438\u0442 \u043B\u0438 \u043C\u043E\u0441\u0442\u0443 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438. \u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043F\u043E \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F\u043C.",body:`
      <h3>\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F</h3>
      ${Mx}
      <p>\u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 <b>u = \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 / \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C</b>. \u0415\u0441\u043B\u0438 u \u2264 1 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0432\u0435\u043B\u0438\u0447\u0438\u043D\u0430 K = 1/u \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 <b>\u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438</b>.</p>
      <h3>\u0414\u0432\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0439</h3>
      <ul>
        <li><b>\u041F\u0435\u0440\u0432\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043F\u043E\u0442\u0435\u0440\u044F \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438: \u0440\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435, \u043F\u043E\u0442\u0435\u0440\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438, \u043E\u043F\u0440\u043E\u043A\u0438\u0434\u044B\u0432\u0430\u043D\u0438\u0435.</li>
        <li><b>\u0412\u0442\u043E\u0440\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043D\u0435\u043F\u0440\u0438\u0433\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u043A \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0439 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438: \u0447\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0433\u0438\u0431\u044B, \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F, \u0442\u0440\u0435\u0449\u0438\u043D\u044B.</li>
      </ul>
      <h3>\u0423\u0440\u043E\u043A \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437</h3>
      <p>\u0412 1940 \u0433\u043E\u0434\u0443 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437 \u0432 \u0421\u0428\u0410 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u043B\u0441\u044F \u043F\u0440\u0438 \u0432\u0435\u0442\u0440\u0435 \u0432\u0441\u0435\u0433\u043E \u043E\u043A\u043E\u043B\u043E 19 \u043C/\u0441: \u0443\u0437\u043A\u043E\u0435 \u0438 \u0433\u0438\u0431\u043A\u043E\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u0432\u043E\u0448\u043B\u043E \u0432 \u0430\u0432\u0442\u043E\u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F (\u0444\u043B\u0430\u0442\u0442\u0435\u0440). \u0421 \u0442\u0435\u0445 \u043F\u043E\u0440 \u0432\u0441\u0435 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043C\u043E\u0441\u0442\u044B \u043F\u0440\u043E\u0434\u0443\u0432\u0430\u044E\u0442 \u0432 \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0442\u0440\u0443\u0431\u0430\u0445.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0435\u0441\u043B\u0438 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u0430\u0451\u0442 u &gt; 1, \u043C\u043E\u0441\u0442 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F <span class="c-fail">\u043A\u0440\u0430\u0441\u043D\u044B\u043C</span> \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u043E\u0442\u043A\u0430\u0437\u0430.</div>`,quiz:{q:"\u0427\u0435\u043C\u0443 \u0440\u0430\u0432\u0435\u043D \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K, \u0435\u0441\u043B\u0438 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F u = 0,5?",options:["0,5","1","2"],answer:2}}],$l=i=>xs.find(t=>t.id===i);var Ot=(i,t=0)=>Number(i).toLocaleString("ru-RU",{minimumFractionDigits:t,maximumFractionDigits:t}),ge="\xA0",vs=i=>Ot(i,i<1&&Math.round(i*100)%10!==0?2:1),ei=(i,[t,e,n])=>{if(!Number.isInteger(i))return e;let s=Math.abs(i)%100,r=s%10;return s>10&&s<20?n:r===1?t:r>=2&&r<=4?e:n},Ji=["\u0431\u0430\u043B\u043B","\u0431\u0430\u043B\u043B\u0430","\u0431\u0430\u043B\u043B\u043E\u0432"],bx=i=>Ot(i,Number.isInteger(i)?0:1),hr={ok:{label:"\u041C\u043E\u0441\u0442 \u043F\u0440\u043E\u0448\u0451\u043B \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435",short:"\u041D\u0430\u0434\u0451\u0436\u043D\u043E"},warn:{label:"\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442, \u043D\u043E \u043D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435",short:"\u041D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435"},fail:{label:"\u041C\u043E\u0441\u0442 \u043D\u0435 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443",short:"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435"}};function Zi(i,t){if(t.floating)return{spans:1,effSpan:0,piers:0};if(!t.multiSpan)return{spans:1,effSpan:i.span,piers:0};let e=Math.max(1,Math.ceil(i.span/(t.maxSpan*.85))),n=Math.min(i.maxPiers+1,e);return{spans:n,effSpan:i.span/n,piers:n-1}}function Fd(i,t,e,n="mid"){let s=Yi.find(S=>S.id===n)||Yi[1],r=Zi(i,t),o=t.floating?0:r.effSpan/t.maxSpan,a=e.id==="rail"?1/t.railFactor:1,l=e.q*e.dyn*s.k,c=l*a,h=t.capacity*(1.15-.35*Math.min(o,1.2))/Math.max(1,o),u=[];{let S=t.floating?.1:o,A;t.floating?A="\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043B\u0435\u0436\u0430\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435 \u2014 \u0434\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430.":r.spans>1?A=`${r.spans} ${ei(r.spans,["\u043F\u0440\u043E\u043B\u0451\u0442","\u043F\u0440\u043E\u043B\u0451\u0442\u0430","\u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432"])} \u043F\u043E ${Ot(r.effSpan)}${ge}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${Ot(t.maxSpan)}${ge}\u043C.`:A=`\u041F\u0440\u043E\u043B\u0451\u0442 ${Ot(i.span)}${ge}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C ${Ot(t.maxSpan)}${ge}\u043C.`;let v="";S>1&&(t.multiSpan?i.maxPiers===0?v=`${t.name} \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${Ot(t.maxSpan)}${ge}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${Ot(i.span)}${ge}\u043C \u2014 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E.`:v=`\u0414\u0430\u0436\u0435 \u0441 ${i.maxPiers} ${ei(i.maxPiers,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u043E\u0439 \u043E\u043F\u043E\u0440\u043E\u0439","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"])} \u043F\u0440\u043E\u043B\u0451\u0442 ${Ot(r.effSpan)}${ge}\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${Ot(t.maxSpan)}${ge}\u043C.`:v=`${t.name} \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${Ot(t.maxSpan)}${ge}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${Ot(i.span)}${ge}\u043C.`),u.push({id:"span",name:"\u0414\u043B\u0438\u043D\u0430 \u043F\u0440\u043E\u043B\u0451\u0442\u0430",u:S,text:A,fail:v,theory:"types"})}{let S=c/h,A=`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${Ot(l,1)}${ge}\u043A\u041D/\u043C \xB7 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C ${Ot(h/a,1)}${ge}\u043A\u041D/\u043C.`,v="";S>1&&(v=e.id==="rail"&&t.railFactor<.9?`${t.name} \u043C\u043E\u0441\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0433\u0438\u0431\u043A\u0438\u0439 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432: \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E.`:`\u041F\u043E\u0433\u043E\u043D\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${Ot(l,1)}${ge}\u043A\u041D/\u043C \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u043D\u0435\u0441\u0443\u0449\u0443\u044E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F (${Ot(h/a,1)}${ge}\u043A\u041D/\u043C).`),u.push({id:"strength",name:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C",u:S,text:A,fail:v,theory:"loads"})}{let S=c/t.capacity*(.55+.6*Math.min(o,3))*(t.floating,1),A=e.id==="rail"?600:400,v=Math.round(A/Math.max(S,.05)),M=`\u041F\u0440\u043E\u0433\u0438\u0431 \u2248 L/${Ot(v)} \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C L/${A}.`,L=S>1?`\u041F\u0440\u043E\u0433\u0438\u0431 \u0432 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (L/${Ot(v)}) \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E L/${A} \u2014 \u043C\u043E\u0441\u0442 \xAB\u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442\xBB.`:"";u.push({id:"stiffness",name:"\u0416\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C (\u043F\u0440\u043E\u0433\u0438\u0431)",u:S,text:M,fail:L,theory:"calc"})}{let S=i.wind/t.windLimit*(1+.25*Math.min(o,1.5)),A=`\u0412\u0435\u0442\u0435\u0440 ${Ot(i.wind)}${ge}\u043C/\u0441 \xB7 \u043F\u0440\u0435\u0434\u0435\u043B \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438 ${Ot(t.windLimit)}${ge}\u043C/\u0441.`,v=S>1?`\u0412\u0435\u0442\u0435\u0440 ${Ot(i.wind)}${ge}\u043C/\u0441 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (\u0432\u0441\u043F\u043E\u043C\u043D\u0438\u0442\u0435 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437, 1940).`:"";u.push({id:"wind",name:"\u0412\u0435\u0442\u0440\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",u:S,text:A,fail:v,theory:"calc"})}{let S=i.seismic/t.seismicLimit,A=i.seismic?`\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C ${i.seismic}${ge}${ei(i.seismic,Ji)} \xB7 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 ${bx(t.seismicLimit)}${ge}${ei(t.seismicLimit,Ji)}.`:"\u0420\u0430\u0439\u043E\u043D \u043D\u0435\u0441\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u043D.",v=S>1?`\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0437\u0435\u043C\u043B\u0435\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435 \u0441\u0438\u043B\u043E\u0439 ${i.seismic}${ge}${ei(i.seismic,Ji)}.`:"";u.push({id:"seismic",name:"\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",u:S,text:A,fail:v,theory:"loads"})}{let S=.35,A=`\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u2014 ${Xi[i.ground].short}.`,v="",M={rock:0,gravel:.1,clay:.15,silt:.25}[i.ground];if(t.floating)i.height>15?(S=2.4,v="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435, \u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435\u043C."):(S=Math.max(i.flow/1.2,i.waves/1,.2),A=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${vs(i.flow)}${ge}\u043C/\u0441 \xB7 \u0432\u043E\u043B\u043D\u0430 ${Ot(i.waves,1)}${ge}\u043C.`,S>1&&(v=i.flow>1.2?`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${vs(i.flow)}${ge}\u043C/\u0441 \u0441\u043E\u0440\u0432\u0451\u0442 \u043F\u043E\u043D\u0442\u043E\u043D\u044B \u0441 \u044F\u043A\u043E\u0440\u0435\u0439.`:`\u0412\u043E\u043B\u043D\u044B \u0432\u044B\u0441\u043E\u0442\u043E\u0439 ${Ot(i.waves,1)}${ge}\u043C \u0440\u0430\u0437\u0440\u0443\u0448\u0430\u0442 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043D\u0430\u0441\u0442\u0438\u043B.`));else if(t.needsRock)S={rock:.45,gravel:.8,clay:1.25,silt:1.7}[i.ground],A=`\u0420\u0430\u0441\u043F\u043E\u0440 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u043D\u0430 ${Xi[i.ground].acc}.`,S>1&&(v=`\u0410\u0440\u043A\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0440\u0430\u0441\u043F\u043E\u0440 \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u043A\u0430\u043B\u0430, \u0430 \u0437\u0434\u0435\u0441\u044C ${Xi[i.ground].name.toLowerCase()}.`);else if(t.multiSpan&&Zi(i,t).piers>0){let L=Zi(i,t).piers;S=.35+i.flow/3+M*1.2,A=`${L} ${ei(L,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u0430\u044F \u043E\u043F\u043E\u0440\u0430","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440"])} \xB7 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 ${vs(i.flow)}${ge}\u043C/\u0441.`,S>1&&(v=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${vs(i.flow)}${ge}\u043C/\u0441 \u043F\u043E\u0434\u043C\u043E\u0435\u0442 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435.`)}else S=({cable:.5,suspension:.5,cantilever:.45}[t.id]||.35)+M;u.push({id:"ground",name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B",u:S,text:A,fail:v,theory:"materials"})}if(i.fairway>0){let S,A="";if(t.floating)S=2,A="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E.";else{let v=Zi(i,t).effSpan;S=i.fairway/v,S>1&&(A=`\u041E\u043F\u043E\u0440\u044B \u0441\u0443\u0436\u0430\u044E\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u0434\u043E ${Ot(v)}${ge}\u043C \u043F\u0440\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0445 ${Ot(i.fairway)}${ge}\u043C.`)}u.push({id:"fairway",name:"\u0421\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442",u:S,text:`\u0422\u0440\u0435\u0431\u0443\u0435\u043C\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u0441\u0443\u0434\u043E\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u2014 ${Ot(i.fairway)}${ge}\u043C.`,fail:A,theory:"types"})}let f=Math.max(...u.map(S=>S.u)),p=f>1?"fail":f>.8?"warn":"ok",g=1/Math.max(f,.01),_=u.reduce((S,A)=>A.u>S.u?A:S,u[0]),m={ped:.6,cars:1,trucks:1.2,rail:1.4}[e.id],d=i.span*t.costPerM*m,b=i.ideal.includes(t.id),y=0;p!=="fail"&&(y=b&&p==="ok"?3:p==="ok"?2:1);let x;p==="fail"?x=_.fail||"\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.":p==="warn"?x=`\u0412\u0441\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B, \u043D\u043E \xAB${_.name.toLowerCase()}\xBB \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0430 \u043D\u0430 ${Math.round(_.u*100)}% \u2014 \u0437\u0430\u043F\u0430\u0441\u0430 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435\u0442.`:b?x=`${t.full} \u2014 \u043E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438.`:x="\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438 \u0435\u0441\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0435 \u0438 \u0434\u0435\u0448\u0451\u0432\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435.";let T=hr[p].label,E=hr[p].short;return p==="fail"&&(_.id==="fairway"?(T="\u041C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",E="\u041D\u0435 \u0433\u043E\u0434\u0438\u0442\u0441\u044F"):(_.id==="span"||_.id==="ground")&&(T="\u0421\u0445\u0435\u043C\u0430 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438",E="\u041D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442")),{status:p,title:T,short:E,stars:y,safety:g,maxU:f,checks:u,worst:_,verdict:x,cost:d,layout:Zi(i,t),q:l,capacity:h,ideal:b}}function Od(i){return i>=1e3?`${Ot(i/1e3,1)} \u043C\u043B\u0440\u0434 \u20BD`:`${Ot(i)} \u043C\u043B\u043D \u20BD`}var dr=class extends Zn{constructor(){super();let t=new me;t.deleteAttribute("uv");let e=new Pe({side:Ve}),n=new Pe,s=new so(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new St(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Si(t,n,6),a=new He;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new St(t,ur(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new St(t,ur(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new St(t,ur(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new St(t,ur(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new St(t,ur(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new St(t,ur(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ur(i){return new no({color:0,emissive:16777215,emissiveIntensity:i})}function Ah(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let g=Bd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ze(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ki(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ai=new Uint8Array(512);{let i=Ki(1337),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){let n=Math.floor(i()*(e+1));[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Ai[e]=t[e&255]}var fr=(i,t,e)=>{let n=i&7,s=n<4?t:e,r=n<4?e:t;return(n&1?-s:s)+(n&2?-2*r:2*r)},zd=i=>i*i*i*(i*(i*6-15)+10);function Rh(i,t){let e=Math.floor(i)&255,n=Math.floor(t)&255;i-=Math.floor(i),t-=Math.floor(t);let s=zd(i),r=zd(t),o=Ai[e]+n,a=Ai[e+1]+n,l=fr(Ai[o],i,t)+s*(fr(Ai[a],i-1,t)-fr(Ai[o],i,t)),c=fr(Ai[o+1],i,t-1)+s*(fr(Ai[a+1],i-1,t-1)-fr(Ai[o+1],i,t-1));return(l+r*(c-l))*.35}function bn(i,t,e=5,n=2,s=.5){let r=0,o=.5,a=1;for(let l=0;l<e;l++)r+=o*Rh(i*a,t*a),a*=n,o*=s;return r}var be=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ve=(i,t,e)=>Math.min(e,Math.max(t,i)),pr=(i,t,e)=>i+(t-i)*e;function mr(i,t,e,{repeat:n=!0,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new $r(r);return n&&(a.wrapS=a.wrapT=Bs),s&&(a.colorSpace=en),a.anisotropy=4,a}function Ch(i,t,e,n,s,r,o=2){let a=Ki(r);for(let l=0;l<n;l++)i.fillStyle=s[Math.floor(a()*s.length)],i.globalAlpha=.05+a()*.12,i.fillRect(a()*t,a()*e,o,o);i.globalAlpha=1}var je={};function kd(){return je.road||(je.road=mr(512,256,(i,t,e)=>{i.fillStyle="#3a3d42",i.fillRect(0,0,t,e),Ch(i,t,e,9e3,["#22252a","#55585e","#2c2f33"],3),i.fillStyle="#e9e6dc",i.fillRect(0,14,t,6),i.fillRect(0,e-20,t,6),i.fillStyle="#f2c94c";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-3,80,6)}))}function Xl(){return je.rail||(je.rail=mr(512,256,(i,t,e)=>{i.fillStyle="#6b6258",i.fillRect(0,0,t,e),Ch(i,t,e,16e3,["#4a433b","#8d8377","#3b352f","#a39a8e"],5,3);for(let n=6;n<t;n+=32)i.fillStyle="#4a3a2c",i.fillRect(n,56,16,144),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(n+13,56,3,144);i.fillStyle="#b8bcc2",i.fillRect(0,86,t,8),i.fillRect(0,162,t,8),i.fillStyle="#e4e7eb",i.fillRect(0,87,t,3),i.fillRect(0,163,t,3)}))}function Hd(){return je.concrete||(je.concrete=mr(256,256,(i,t,e)=>{i.fillStyle="#cfcac0",i.fillRect(0,0,t,e),Ch(i,t,e,7e3,["#9d978c","#e6e1d6","#b3ada2"],11,2),i.strokeStyle="rgba(0,0,0,.08)";for(let n=0;n<e;n+=64)i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke()}))}function ql(){return je.grid||(je.grid=mr(512,512,(i,t,e)=>{i.fillStyle="#0a0d13",i.fillRect(0,0,t,e),i.strokeStyle="rgba(62,109,211,.18)",i.lineWidth=1;for(let n=0;n<=t;n+=32)i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,e),i.stroke(),i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke();i.strokeStyle="rgba(62,109,211,.42)",i.lineWidth=2,i.strokeRect(1,1,t-2,e-2)},{}))}function Vd(){return je.strata||(je.strata=mr(8,128,(i,t,e)=>{i.fillStyle="#9c9c9c",i.fillRect(0,0,t,e),i.fillStyle="#ffffff",i.fillRect(0,0,t,2),i.fillStyle="#6e6e6e",i.fillRect(0,2,t,3),i.fillStyle="#c8c8c8",i.fillRect(0,64,t,1)}))}function Gd(){return je.lane||(je.lane=mr(512,256,(i,t,e)=>{i.fillStyle="#2c3038",i.fillRect(0,0,t,e),i.fillStyle="#c9ced8",i.fillRect(0,14,t,4),i.fillRect(0,e-18,t,4),i.fillStyle="#9aa1ad";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-2,72,4)}))}var Sx=new D(1,0,0),wx=new D(0,1,0),Ih=new me(1,1,1),Ph=new On(1,1,1,10,1),ot=(i,t,e)=>new D(i,t,e);function ui(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Jt(i,t,e,n,s,r,o=1){let a=new D().subVectors(e,t),l=a.length(),c;return o>1?c=new St(new me(l,s,n,o,1,1),r):(c=new St(Ih,r),c.scale.set(l,s,n)),c.position.addVectors(t,e).multiplyScalar(.5),c.quaternion.setFromUnitVectors(Sx,a.normalize()),i.add(ui(c)),c}function xo(i,t,e,n,s,r=1){let o=new D().subVectors(e,t),a=o.length(),l;return r>1?l=new St(new On(n,n,a,8,r),s):(l=new St(Ph,s),l.scale.set(n,a,n)),l.position.addVectors(t,e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(wx,o.normalize()),i.add(ui(l)),l}function di(i,t,e,n,s,r,o,a,l=1){let c=new St(new me(e-t,s-n,o-r,l,1,1),a);return c.position.set((t+e)/2,(n+s)/2,(r+o)/2),i.add(ui(c)),c}function Wd(i,t,e,n,s=120){let r=new qs(t),o=new St(new to(r,s,e,8,!1),n);return i.add(ui(o)),o}function ys(i,t="steel"){let e=t==="steel",n=Hd(),s={color:i,metalness:e?.55:.05,roughness:e?.42:.82,map:e?null:n},r=kd().clone(),o=Xl().clone();return r.needsUpdate=o.needsUpdate=!0,{roadMap:r,railMap:o,road:Hn({color:16777215,roughness:.9,map:r,role:"b",sb:.25,sp:.75,halfH:.3}),slab:Hn({color:12104617,roughness:.85,map:n,role:"b",sb:.25,sp:.75,halfH:.35}),curb:Hn({color:10131086,roughness:.8,map:n,role:"n"}),rail:Hn({color:14212578,metalness:.7,roughness:.35,role:"n"}),concrete:Hn({color:12433582,roughness:.88,map:n,role:"c",sb:.5,sp:.5}),comp:(a=.6,l=.6)=>Hn({...s,role:"c",sb:a,sp:l}),tens:(a=.6,l=.6,c=i)=>Hn({...s,color:c,role:"t",sb:a,sp:l}),bend:(a,l=.25,c=1)=>Hn({...s,role:"b",sb:l,sp:c,halfH:a}),neutral:()=>Hn({...s,role:"n"}),cable:(a=.6,l=.9)=>Hn({color:15330801,metalness:.8,roughness:.3,role:"t",sb:a,sp:l})}}function Ms(i,t,e,n,s,r){let o=n-e,a=ve(Math.round(o/1.5),6,220),l=(e+n)/2,c=new St(new me(o,.7,r,a,1,1),t.slab);c.position.set(l,s-.45,0),i.add(ui(c));let h=new xn(o,r-2.2,a,1);h.rotateX(-Math.PI/2);let u=new St(h,t.road);u.position.set(l,s-.08,0),u.receiveShadow=!0,i.add(u),t.roadMap.repeat.set(o/12,1),t.railMap.repeat.set(o/9,1);for(let m of[-1,1]){let d=new St(new me(o,.32,1.1,a,1,1),t.curb);d.position.set(l,s+.02,m*(r/2-.55)),i.add(ui(d));for(let b of[.62,1.12]){let y=new St(new me(o,.1,.1,a,1,1),t.rail);y.position.set(l,s+.18+b,m*(r/2-.1)),i.add(y)}}let f=Math.max(2,Math.floor(o/2.4)),p=new Si(Ih,t.rail,f*2),g=new ce,_=0;for(let m=0;m<f;m++){let d=e+(m+.5)*o/f;for(let b of[-1,1])g.compose(ot(d,s+.75,b*(r/2-.1)),new an,ot(.1,1.2,.1)),p.setMatrixAt(_++,g)}p.castShadow=!0,i.add(p)}function Yl(i,t,e,n,s,r,o=7){for(let a of[-1,1]){let l=a*(e/2-1),c=a*(e/2+o);di(i,Math.min(l,c),Math.max(l,c),Math.min(r,n)-16,n-.8,-s/2-1.2,s/2+1.2,t.concrete)}}function Lh(i,t,e,n,s,r,o,a){let c=r-1.1;for(let h of[-o*.27,o*.27]){let u=c-s;if(u<=.2)continue;let f=new St(Ph,t);f.scale.set(a,u,a),f.position.set(n,s+u/2,h),i.add(ui(f))}if(di(i,n-a*1.3,n+a*1.3,c,r,-o*.5,o*.5,e),r-s>22){let h=s+(c-s)*.5;di(i,n-a*.6,n+a*.6,h-.5,h+.5,-o*.27,o*.27,e)}}function Ex(i){let{S:t,D:e,W:n,spans:s}=i,r=new pe,o=ys(i.color,"concrete"),a=t/s,l=ve(a*.06,1.1,3.4),c=e-.8,h=o.bend(l/2,.25,1);for(let f of[-n*.3,0,n*.3]){let p=new St(new me(t+2,l,1.1,s*24,1,1),h);p.position.set(0,c-l/2,f),r.add(ui(p))}Ms(r,o,-t/2-1,t/2+1,e,n);let u=o.comp(.55,.55);for(let f=1;f<s;f++){let p=-t/2+f*a;Lh(r,u,o.concrete,p,i.groundAt(p)-2,c-l,n,ve(a*.03,.6,1.4))}return Yl(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function Tx(i){let{S:t,D:e,W:n,spans:s}=i,r=new pe,o=ys(i.color,"steel"),a=t/s,l=ve(a*.15,4.5,16),c=Math.max(6,2*Math.round(a/(l*1.1)/2)),h=a/c,u=n/2+.45,f=e-.55,p=f+l,g=o.comp(.35,1),_=o.tens(.35,1),m=o.comp(.5,.35),d=o.tens(.95,.3),b=o.neutral(),y=o.bend(.5,.3,.6),x=ve(l*.06,.5,.9);for(let T=0;T<s;T++){let E=-t/2+T*a;for(let S of[-u,u]){Jt(r,ot(E,f,S),ot(E+a,f,S),x,x*1.1,_,c*3),Jt(r,ot(E+h,p,S),ot(E+a-h,p,S),x*1.1,x*1.1,g,c*3),Jt(r,ot(E,f,S),ot(E+h,p,S),x*1.1,x*1.1,g,4),Jt(r,ot(E+a,f,S),ot(E+a-h,p,S),x*1.1,x*1.1,g,4);for(let A=1;A<c;A++)Jt(r,ot(E+A*h,f,S),ot(E+A*h,p,S),x*.7,x*.7,m,2);for(let A=1;A<c/2;A++)Jt(r,ot(E+A*h,p,S),ot(E+(A+1)*h,f,S),x*.6,x*.6,d,2),Jt(r,ot(E+(c-A)*h,p,S),ot(E+(c-A-1)*h,f,S),x*.6,x*.6,d,2)}for(let S=1;S<c;S++){let A=E+S*h;Jt(r,ot(A,p,-u),ot(A,p,u),.35,.45,b),S<c-1&&(Jt(r,ot(A,p,-u),ot(A+h,p,u),.18,.18,b),Jt(r,ot(A,p,u),ot(A+h,p,-u),.18,.18,b))}for(let S=0;S<=c;S++)Jt(r,ot(E+S*h,f-.5,-u),ot(E+S*h,f-.5,u),.5,.8,y);T>0&&Lh(r,o.comp(.55,.55),o.concrete,E,i.groundAt(E)-2,f-1,n+1.5,ve(a*.025,.7,1.5))}return Ms(r,o,-t/2-1,t/2+1,e,n),Yl(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function Ax(i){let{S:t,D:e,W:n}=i,s=new pe,r=ys(i.color,(i.showroom,"concrete")),o=1/0;for(let h=1;h<20;h++)o=Math.min(o,i.groundAt(-t/2+t*h/20));let a=e-Math.max(o,i.waterY??-1e9),l=r.comp(.95,.45),c=36;if(a>t*.15){let h=Math.min(t*.24,a-2.5),f=e-1.7-h,p=y=>f+h*(1-Math.pow(2*y/t,2)),g=n*.32;for(let y of[-g,g])for(let x=0;x<c;x++){let T=-t/2+t*x/c,E=-t/2+t*(x+1)/c,S=Math.abs((T+E)/t),A=ve(t*.022,1.2,3.2)*(1+S*.6);Jt(s,ot(T,p(T),y),ot(E,p(E),y),1.5,A,l)}let _=r.comp(.5,.45),m=Math.max(8,Math.round(t/6)),d=e-.8-1.3;for(let y=1;y<m;y++){let x=-t/2+t*y/m,T=p(x);if(!(d-T<.8)){for(let E of[-g,g])Jt(s,ot(x,T,E),ot(x,d,E),.8,.8,_,3);Jt(s,ot(x,d-.4,-g),ot(x,d-.4,g),.6,.8,r.concrete)}}for(let y=2;y<c;y+=4){let x=-t/2+t*y/c;Jt(s,ot(x,p(x),-g),ot(x,p(x),g),.6,.9,r.neutral())}let b=r.bend(.65,.3,.5);for(let y of[-g,g]){let x=new St(new me(t+2,1.3,1,120,1,1),b);x.position.set(0,e-.8-.65,y),s.add(ui(x))}for(let y of[-1,1])di(s,y*t/2-4,y*t/2+4,f-6,f+2.5,-n/2,n/2,r.concrete)}else{let h=t*.2,u=e-.6,f=m=>u+h*(1-Math.pow(2*m/t,2)),p=n/2+.5;for(let m of[-p,p]){for(let d=0;d<c;d++){let b=-t/2+t*d/c,y=-t/2+t*(d+1)/c;Jt(s,ot(b,f(b),m),ot(y,f(y),m),.9,ve(t*.018,.8,2.2),l)}Jt(s,ot(-t/2,u,m),ot(t/2,u,m),.7,.9,r.tens(.6,.8),120)}let g=r.tens(.55,.55),_=Math.max(10,Math.round(t/4));for(let m=1;m<_;m++){let d=-t/2+t*m/_;for(let b of[-p,p])xo(s,ot(d,f(d),b),ot(d,u+.4,b),.07,g)}for(let m=6;m<=c-6;m+=4){let d=-t/2+t*m/c;Jt(s,ot(d,f(d),-p),ot(d,f(d),p),.35,.45,r.neutral())}}return Ms(s,r,-t/2-1,t/2+1,e,n),Yl(s,r,t,e,n,i.bankY),{group:s,mats:r,spans:1}}function Rx(i){let{S:t,D:e,W:n}=i,s=new pe,r=ys(i.color,"steel"),o=t*.26,a=t*.3,l=ve(t*.05,3.5,9),c=ve(t*.2,10,48),h=t/2+o,u=T=>{let E=Math.abs(Math.abs(T)-t/2),S=Math.abs(T)>t/2?o:a;return E>S?l:l+(c-l)*Math.pow(1-E/S,1.4)},f=2*Math.round(t/9/2)+2*Math.round(o/(t/18)),p=[];for(let T=0;T<=f;T++)p.push(-h+2*h*T/f);let g=n/2+.6,_=e-.55,m=ve(t*.006,.55,1.2),d=r.comp(.95,.3),b=r.tens(.95,.3),y=r.comp(.6,.3),x=r.tens(.8,.3);for(let T of[-g,g]){Jt(s,ot(-h,_,T),ot(h,_,T),m,m*1.2,d,f*3);for(let E=0;E<f;E++){let S=p[E],A=p[E+1];Jt(s,ot(S,_+u(S),T),ot(A,_+u(A),T),m,m*1.2,b),Jt(s,ot(S,_,T),ot(S,_+u(S),T),m*.75,m*.75,y,3),E%2===0?Jt(s,ot(S,_,T),ot(A,_+u(A),T),m*.6,m*.6,x,3):Jt(s,ot(S,_+u(S),T),ot(A,_,T),m*.6,m*.6,x,3)}Jt(s,ot(h,_,T),ot(h,_+u(h),T),m*.75,m*.75,y,3)}for(let T=1;T<f;T++){let E=p[T];Jt(s,ot(E,_+u(E),-g),ot(E,_+u(E),g),.4,.5,r.neutral()),Jt(s,ot(E,_-.5,-g),ot(E,_-.5,g),.5,.8,r.bend(.4))}for(let T of[-1,1]){let E=T*t/2,S=i.groundAt(E-T*2);di(s,E-4,E+4,Math.min(S,i.bankY)-12,_-.9,-n/2-2.5,n/2+2.5,r.concrete);let A=T*h;di(s,A-2.5,A+2.5,i.bankY-12,_-.9,-n/2-1.5,n/2+1.5,r.concrete)}return Ms(s,r,-h,h,e,n),{group:s,mats:r,spans:1}}function Cx(i){let{S:t,D:e,W:n}=i,s=new pe,r=ys(i.color,"steel"),o=ve(t*.26,18,95),a=t*.34,l=t/2,c=r.comp(.7,.7),h=r.bend(.7,.3,.55),u=new St(new me(t+2*a,1.4,n+.6,260,1,1),h);u.position.set(0,e-.8-.7,0),s.add(ui(u));let f=r.cable(.45,.95),p=ve(Math.round(t/9),8,16),g=ve(t*.012,1.2,3.2);for(let _ of[-1,1]){let m=_*l,d=i.groundAt(m+_*3),b=e+o*.6;for(let y of[-1,1])Jt(s,ot(m,Math.min(d,e-4)-3,y*(n/2+2.4)),ot(m,b,y*.8),g,g,c,10);Jt(s,ot(m,b,0),ot(m,e+o,0),g*1.2,g*1.1,c,8),Jt(s,ot(m,e-2.4,-(n/2+2.2)),ot(m,e-2.4,n/2+2.2),g,1.4,r.concrete),Jt(s,ot(m,e+o*.25,-(n/2+1.5)),ot(m,e+o*.25,n/2+1.5),g*.8,1.1,c);for(let y=1;y<=p;y++){let x=e+o*(.66+.31*y/p),T=m-_*(l-4)*y/p,E=m+_*(a-3)*y/p;for(let S of[-1,1])xo(s,ot(m,x,S*.35),ot(T,e+.1,S*(n/2+.1)),.11,f),xo(s,ot(m,x,S*.35),ot(E,e+.1,S*(n/2+.1)),.11,f)}for(let y of[.55,1]){let x=_*(l+a*y);Lh(s,r.concrete,r.concrete,x,i.bankY-10,e-2.2,n,.9)}}return Ms(s,r,-l-a,l+a,e,n),{group:s,mats:r,spans:1}}function Ix(i){let{S:t,D:e,W:n}=i,s=new pe,r=ys(i.color,"steel"),o=t/2,a=ve(t*.17,16,72),l=t*.27,c=n/2+1,h=e+a,u=e+2.2,f=T=>u+(h-u)*Math.pow(T/o,2),p=r.comp(.75,.75),g=ve(t*.012,1.4,3.6);for(let T of[-1,1]){let E=T*o,S=i.groundAt(E+T*3);for(let v of[-c,c])Jt(s,ot(E,Math.min(S,e-4)-3,v),ot(E,h+1.6,v),g,g*1.2,p,12);for(let v of[.98,.7,.42])Jt(s,ot(E,e+a*v,-c),ot(E,e+a*v,c),g*.8,g*.9,p);Jt(s,ot(E,e-2.6,-c),ot(E,e-2.6,c),g*.8,1.4,p),di(s,E-g,E+g,h+1.6,h+2.4,-c-g*.6,c+g*.6,r.neutral());let A=T*(o+l);di(s,A-6,A+6,i.bankY-10,e+3,-c-3,c+3,r.concrete)}let _=r.tens(.95,.6),m=r.cable(.6,.6);for(let T of[-c,c]){let E=[];for(let S=0;S<=40;S++){let A=-o+t*S/40;E.push(ot(A,f(A),T))}Wd(s,E,ve(t*.0028,.3,.75),_,160);for(let S of[-1,1]){let A=[];for(let v=0;v<=12;v++){let M=v/12,L=S*(o+l*M),N=h+(e+3-h)*M-Math.sin(Math.PI*M)*a*.06;A.push(ot(L,N,T))}Wd(s,A,ve(t*.0028,.3,.75),_,40)}}let d=ve(Math.round(t/5),16,60);for(let T=1;T<d;T++){let E=-o+t*T/d;for(let S of[-c,c])xo(s,ot(E,f(E),S),ot(E,e+.1,S),.06,m)}let b=ve(t*.012,1.4,3.2),y=r.bend(b/2,.3,.7),x=r.tens(.6,.4);for(let T of[-c+.3,c-.3]){Jt(s,ot(-o-l*.9,e-.8-b,T),ot(o+l*.9,e-.8-b,T),.4,.4,y,260),Jt(s,ot(-o-l*.9,e-.9,T),ot(o+l*.9,e-.9,T),.4,.4,y,260);let E=Math.round((t+l*1.8)/(b*1.4));for(let S=0;S<E;S++){let A=-o-l*.9+(t+l*1.8)*S/E,v=-o-l*.9+(t+l*1.8)*(S+1)/E;S%2?Jt(s,ot(A,e-.9,T),ot(v,e-.8-b,T),.22,.22,x):Jt(s,ot(A,e-.8-b,T),ot(v,e-.9,T),.22,.22,x)}}return Ms(s,r,-o-l*.9,o+l*.9,e,n),{group:s,mats:r,spans:1}}function Px(i){let{S:t,D:e,W:n}=i,s=new pe,r=ys(i.color,"steel"),o=i.waterY??0,a=o+1.35,l=7,c=-t/2+l,h=t/2-l,f=Math.max(3,Math.round((h-c)/8)),p=r.comp(.5,.5),g=Hn({color:i.color,metalness:.4,roughness:.5,role:"c",sb:.5,sp:.5}),_=(h-c)/f;for(let d=0;d<f;d++){let b=c+d*_+.2,y=c+(d+1)*_-.2;if(di(s,b,y,o-1.1,a-.6,-n/2-.8,n/2+.8,g,4),di(s,b+.4,y-.4,a-.65,a-.55,-n/2-.6,n/2+.6,r.rail),d%2===0)for(let x of[-1,1])xo(s,ot((b+y)/2,o-.6,x*(n/2+.6)),ot((b+y)/2+3,o-9,x*(n/2+7)),.06,r.cable())}Ms(s,r,c,h,a,n);for(let d of[-1,1]){let b=ot(d*(t/2+1),e-.45,0),y=ot(d*(t/2-l),a-.45,0);Jt(s,b,y,n,.7,r.slab,6);let x=ot(d*(t/2+1),e-.07,0),T=ot(d*(t/2-l),a-.07,0);Jt(s,x,T,n-2.2,.02,r.road,6);for(let E of[-1,1])Jt(s,ot(x.x,e+1.3,E*(n/2-.1)),ot(T.x,a+1.3,E*(n/2-.1)),.1,.1,r.rail)}return Yl(s,r,t+2,e,n,i.bankY,6),{group:s,mats:r,spans:1,surfaceY:d=>{let b=Math.abs(d);return b>=t/2+1?e:b<=t/2-l?a:a+(e-a)*(b-(t/2-l))/(l+1)},spanA:c,spanB:h}}var Lx={beam:Ex,truss:Tx,arch:Ax,cantilever:Rx,cable:Cx,suspension:Ix,pontoon:Px};function Zl(i,t){let e=Lx[i]({spans:1,bankY:t.D-2,waterY:0,...t}),n=t.D;e.type=i,e.spanA??(e.spanA=-t.S/2),e.spanB??(e.spanB=t.S/2),e.surfaceY??(e.surfaceY=()=>n);let s=new pe;return e.group.updateMatrixWorld(!0),e.group.traverse(r=>{if(!r.isMesh||r.isInstancedMesh)return;let o=new St(r.geometry,Pd);r.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.renderOrder=5,s.add(o)}),s.visible=!1,e.group.add(s),e.halo=s,e.setSurface=r=>{let o=e.mats.road;o.map=r==="rail"?e.mats.railMap:e.mats.roadMap,o.needsUpdate=!0},e.dispose=()=>{e.group.traverse(r=>{r.geometry&&r.geometry!==Ih&&r.geometry!==Ph&&r.geometry.dispose()})},e}var Dx=`
varying vec3 vWorld;
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ux=`
uniform float uTime, uFlowSpeed, uDensity, uLane, uOpacity, uLineK;
uniform vec3 uColor, uSheen, uLine;
varying vec3 vWorld;
#include <fog_pars_fragment>
float hash(float n){ return fract(sin(n * 127.1 + 11.3) * 43758.5453); }
float flowLines(vec2 p, float lane, float seed){
  float lx = p.x / lane;
  float id = floor(lx);
  float r1 = hash(id + seed), r2 = hash(id * 1.71 + 3.1 + seed), r3 = hash(id * 2.33 + 7.7 + seed);
  float on = step(r1, uDensity);
  float dx = abs(fract(lx) - 0.5 - (r2 - 0.5) * 0.6) * lane;
  float px = max(fwidth(p.x), 1e-4);
  float pz = fwidth(p.y);
  float w = 0.035 * lane;
  float hw = max(w, px * 0.75);
  float line = (1.0 - smoothstep(hw - px * 0.5, hw + px * 0.5, dx)) * (w / hw);
  float period = lane * (10.0 + 16.0 * r3);
  float speed = uFlowSpeed * (0.7 + 0.6 * r2);
  float ph = fract((p.y - uTime * speed) / period + r1 * 5.0);
  float duty = 0.18 + 0.5 * uDensity;
  float dash = smoothstep(0.0, duty * 0.7, ph) * (1.0 - smoothstep(duty * 0.85, duty, ph));
  // \u0432\u0434\u0430\u043B\u0438 \u043B\u0438\u043D\u0438\u0438 \u043C\u0435\u043B\u044C\u0447\u0435 \u043F\u0438\u043A\u0441\u0435\u043B\u044F \u2014 \u043F\u043B\u0430\u0432\u043D\u043E \u0433\u0430\u0441\u0438\u043C, \u0447\u0442\u043E\u0431\u044B \u043D\u0435 \u0431\u044B\u043B\u043E \u043C\u0443\u0430\u0440\u0430
  float fade = (1.0 - smoothstep(lane * 0.25, lane * 0.6, px)) * (1.0 - smoothstep(period * 0.04, period * 0.12, pz));
  return line * dash * on * fade;
}
void main(){
  vec3 V = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
  vec3 col = mix(uColor, uSheen, fres * 0.55);
  float a = flowLines(vWorld.xz, uLane, 0.0) + 0.7 * flowLines(vWorld.xz + vec2(uLane * 0.5, 0.0), uLane * 2.6, 19.0);
  a = clamp(a * uLineK, 0.0, 1.0);
  col = mix(col, uLine, a);
  gl_FragColor = vec4(col, clamp(uOpacity + a * 0.25, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function $d({x0:i,x1:t,z0:e,z1:n,y:s=0,color:r=927046,sheen:o=1586786,line:a=9417461,flowSpeed:l=.5,density:c=.2,lane:h=2,opacity:u=.82,lineK:f=.55,sides:p=null}){let g=new pe,_=new xn(t-i,n-e,1,1);_.rotateX(-Math.PI/2),_.translate((i+t)/2,0,(e+n)/2);let m=new Me({vertexShader:Dx,fragmentShader:Ux,fog:!0,transparent:!0,depthWrite:!1,uniforms:Qn.merge([gt.fog,{uTime:{value:0},uFlowSpeed:{value:l},uDensity:{value:c},uLane:{value:h},uOpacity:{value:u},uLineK:{value:f},uColor:{value:new ft(r)},uSheen:{value:new ft(o)},uLine:{value:new ft(a)}}])}),d=new St(_,m);if(d.position.y=s,d.renderOrder=2,g.add(d),p){let b=new Rn({color:new ft(r).lerp(new ft(o),.35),transparent:!0,opacity:Math.min(1,u+.06),depthWrite:!1,side:zn}),y=new St(p,b);y.renderOrder=1,g.add(y)}return g.userData.update=b=>{m.uniforms.uTime.value=b},g}var Nx=new me(1,1,1),Fx=new On(.42,.42,.3,12).rotateX(Math.PI/2),Ox=new Yr(.28,1,3,8),gr=[14240571,3108822,15790320,2238513,15905076,3972461,9080729,8077237],Dh=new Map,sn=(i,t={})=>{let e=i+JSON.stringify(t);return Dh.has(e)||Dh.set(e,new Pe({color:i,roughness:.45,metalness:.3,...t})),Dh.get(e)},Uh=()=>sn(1779251,{roughness:.15,metalness:.6}),Bx=()=>sn(1710618,{roughness:.9,metalness:0});function nn(i,t,e,n,s,r,o,a){let l=new St(Nx,a);return l.scale.set(t,e,n),l.position.set(s,r,o),l.castShadow=!0,i.add(l),l}function Nh(i,t,e){for(let n of t)for(let s of[-e,e]){let r=new St(Fx,Bx());r.position.set(n,.42,s),i.add(r)}}function zx(i){let t=new pe;return nn(t,4.3,.85,1.9,0,.8,0,sn(i)),nn(t,2.3,.7,1.7,-.25,1.55,0,Uh()),nn(t,2.1,.08,1.72,-.25,1.94,0,sn(i)),nn(t,.1,.2,.5,2.16,.9,.6,sn(16774352,{emissive:16773312,emissiveIntensity:.6})),nn(t,.1,.2,.5,2.16,.9,-.6,sn(16774352,{emissive:16773312,emissiveIntensity:.6})),Nh(t,[-1.35,1.35],.86),t.userData.len=4.3,t}function kx(i){let t=new pe;return nn(t,2.3,2.5,2.4,3.6,1.85,0,sn(i)),nn(t,.15,1,2.1,4.75,2.45,0,Uh()),nn(t,7.2,2.9,2.5,-1.3,2.25,0,sn(15263976,{roughness:.6})),nn(t,7.2,.25,2.52,-1.3,3.05,0,sn(i)),nn(t,9.6,.4,2,.2,.75,0,sn(2763306)),Nh(t,[-4,-2.8,1,3.8],1.05),t.userData.len=9.8,t}function Xd(i,t){let e=new pe,n=i?15:14;if(i)nn(e,n,3.4,3.1,0,2.6,0,sn(t)),nn(e,.2,1.1,2.6,n/2+.05,3.4,0,Uh()),nn(e,n,.35,3.15,0,4.1,0,sn(3159098)),nn(e,n*.98,.35,3.12,0,1.55,0,sn(15921906));else{nn(e,n,3.1,3,0,2.5,0,sn(t,{roughness:.7}));for(let s=-2;s<=2;s++)nn(e,.12,2.6,3.04,s*2.6,2.5,0,sn(0,{roughness:.9,transparent:!0,opacity:.25}))}return nn(e,n-1,.6,2.4,0,.8,0,sn(2302755)),Nh(e,[-n/2+2,-n/2+3.2,n/2-3.2,n/2-2],.75),e.userData.len=n,e}function Hx(i){let t=new pe,e=new St(Ox,sn(i,{metalness:0}));return e.position.y=.8,e.castShadow=!0,t.add(e),t.userData.len=.8,t}var Jl=class{constructor(t){this.group=new pe,t.add(this.group),this.items=[],this.speedK=1,this.kind=null}clear(){for(let t of this.items)this.group.remove(t.mesh);this.items=[],this.kind=null}start(t,e){this.clear(),this.kind=t,this.opts=e,this.speedK=1;let n=Ki(7),{from:s,to:r,W:o}=e,a=r-s,l=(c,h,u,f,p)=>{c.rotation.y=f>0?0:Math.PI,this.group.add(c),this.items.push({mesh:c,x:h,z:u,dir:f,speed:p})};if(t==="rail"){let c=[Xd(!0,12991279)],h=[4020864,7041116,10249796,4020864,6255728,7041116,10249796,4020864];for(let f of h)c.push(Xd(!1,f));let u=s+10;for(let f of c)l(f,u,0,1,11),u-=f.userData.len+.7;this.trainLen=s+10-u}else if(t==="ped"){let c=Math.round(a/2.2);for(let h=0;h<c;h++){let u=n()>.5?1:-1,f=(u>0?1:-1)*(o/2-.55+(n()-.5)*.5);l(Hx(gr[Math.floor(n()*gr.length)]),s+n()*a,f,u,2.2+n()*.8)}}else{let c=t==="trucks",u=Math.floor(a/(c?20:15));for(let f of[1,-1])for(let p=0;p<u;p++){let g=c?kx(gr[Math.floor(n()*gr.length)]):zx(gr[Math.floor(n()*gr.length)]),_=s+(p+n()*.4+(f<0?.5:0))*a/u;l(g,_,f*(o/4-.1),f,c?9:13)}}this.update(0)}update(t){if(!this.kind)return;let{from:e,to:n,surfaceAt:s}=this.opts,r=n-e;for(let o of this.items){o.x+=o.dir*o.speed*this.speedK*t,this.kind==="rail"?o.x>n+6&&(o.x-=r+this.trainLen):o.dir>0&&o.x>n?o.x-=r:o.dir<0&&o.x<e&&(o.x+=r);let a=s(o.x),l=(s(o.x+1.2)-s(o.x-1.2))/2.4;o.mesh.position.set(o.x,a+(this.kind==="ped"?.2:0),o.z),o.mesh.rotation.z=o.dir>0?Math.atan(l):-Math.atan(l),o.mesh.visible=o.x>e-1&&o.x<n+1}}};var Ne={bg:461069,bed:1712432,land:2830912,high:4278876,rock:3818066,side:4015964,road:1909291,tree:3820122,block:3489100,roof:4805478,hull:4608095,light:9213608,rim:4091347,water:927046},vo=(i,t,e)=>{let n=[];for(let s=i;s<=e+1e-6;s+=t)n.push(+s.toFixed(3));return n},Vx={canal:{W:9,X:124,Z:100,nx:62,nz:50,base:-10,strata:2.4,levels:[-3,4.2],flow:{speed:1.4,density:.16,lane:1.6}},river:{W:9,X:186,Z:150,nx:96,nz:78,base:-12,strata:3.4,levels:[-3.6,-1.6,.5,3.3,6.1,9,12.55,...vo(16.5,4,60)],flow:{speed:9,density:.88,lane:1.3}},gorge:{W:9,X:232,Z:180,nx:96,nz:76,base:-14,strata:6.5,levels:[-2,7.5,16.5,25.5,34.5,43.5,52.5,60.5,66,69.55,...vo(78,9,140)],flow:{speed:6,density:.62,lane:1.2}},strait:{W:11,X:430,Z:330,nx:96,nz:80,base:-32,strata:5,levels:[-22,-12,-4,1.2,7.5,14,21.5,29.55,...vo(37,8,120)],flow:{speed:2.4,density:.16,lane:5.5}},valley:{W:9,X:350,Z:250,nx:96,nz:72,base:-10,strata:4,levels:[-1.2,.4,4,8,12,16,20,23.55,...vo(27.5,4,90)],flow:{speed:2.2,density:.3,lane:.9}},lake:{W:9,X:330,Z:260,nx:96,nz:76,base:-20,strata:4,levels:[-14,-8,-3,.8,1.75,4.5,...vo(8,4,60)],flow:{speed:.5,density:.08,lane:4.5}}};function Gx(i,t,e){let n=t/2;switch(i){case"canal":return s=>Math.abs(s)<n+.2?-3:e;case"river":return(s,r)=>{let o=9*Math.sin(r*.011)*be(40,170,Math.abs(r)),a=Math.abs(s-o),l=n*.72,c=bn(s*.03,r*.03,3);if(a<l)return-2.6+c*1.8+be(l-9,l,a)*2.8;if(a<n+4){let f=(a-l)/(n+4-l);return pr(.2,e,be(0,1,f))+c*2*(1-f)}let h=a-n-4,u=bn(s*.008+3.1,r*.008,2);return e+h*.1+Math.max(0,u+.15)*52*be(0,110,h)};case"gorge":return(s,r)=>{let o=Math.abs(r),a=s-bn(r*.006,3.3,2)*30*be(30,170,o),l=Math.abs(a),c=9+bn(r*.02,1.1,2)*4,h=bn(s*.03,r*.03,2),u=n+2+bn(r*.01,9.1,2)*14*be(40,160,o);if(l<c)return-1.5+Rh(s*.1,r*.1)*.4;if(l<u){let p=(l-c)/(u-c);return e*(.12*p+.88*Math.pow(p,2.1))+h*7*Math.sin(Math.PI*p)}let f=l-u;return e+1+be(30,190,f)*64*ve(.35+bn(s*.006+1.3,r*.006,2)*1.3,0,1)};case"strait":return(s,r)=>{let o=Math.abs(r),a=n+6+be(60,330,o)*60+bn(r*.006,7.7,2)*50*be(40,300,o),l=Math.abs(s),c=bn(s*.008,r*.008,2);if(l<a-40)return-22;if(l<a)return pr(-22,1.6,be(a-40,a,l));let h=l-a;return 1.6+be(0,16,h)*(e-1.2)+be(20,280,h)*Math.max(0,22+c*56)};case"valley":return(s,r)=>{let o=12*Math.sin(r*.012+1)*be(20,120,Math.abs(r)),a=Math.abs(s-o),l=bn(s*.012,r*.012,2);if(a<6.5)return-.9;if(a<n+6){let h=(a-6.5)/(n+6-6.5);return .5+(e-.4)*Math.pow(be(0,1,h),1.25)+l*3*Math.sin(Math.PI*h)}let c=a-n-6;return e+.3+be(0,220,c)*Math.max(0,20+l*32)};case"lake":default:return(s,r)=>{let o=Math.abs(r),a=n-3+be(50,230,o)*(70+bn(r*.01,3.1,2)*30)+bn(r*.008,1.7,2)*12*be(20,120,o),l=Math.abs(s),c=bn(s*.01,r*.01,2);if(l<a-30)return-12+c*3;if(l<a)return pr(-12,e-.7,be(a-30,a,l));let h=l-a;return e-.7+be(0,30,h)*1.4+be(40,300,h)*Math.max(0,12+c*24)}}}function qd(i,t,e){let n=[];for(let r=0;r<=t;r++)n.push(-i+2*i*r/t);for(let r of e)Math.abs(r)<i-.5&&n.push(r);n.sort((r,o)=>r-o);let s=[];for(let r of n)(!s.length||r-s[s.length-1]>.05)&&s.push(r);return s}function Yd(i,t){let e=i.length-2;if(t<=i[0])return 0;if(t>=i[e+1])return e;let n=0,s=e;for(;n<s;){let r=n+s+1>>1;i[r]<=t?n=r:s=r-1}return n}var Kl=(i,t)=>{let e=0;for(;e+1<i.length&&i[e+1]<=t;)e++;return e},Oh=class{constructor(t,e,n,s){this.xs=t,this.zs=e,this.nx=t.length,this.nz=e.length;let r=this.H=new Float64Array(this.nx*this.nz),o=1/0;for(let a=0;a<this.nz;a++)for(let l=0;l<this.nx;l++){let c=n(t[l],e[a]);for(let h of s)Math.abs(c-h)<.002&&(c=h+.003);r[a*this.nx+l]=c,o=Math.min(o,c)}this.levels=s.slice(),o<this.levels[0]&&(this.levels[0]=o-.01)}h(t,e){return this.H[e*this.nx+t]}lin(t,e){let{xs:n,zs:s}=this;t=ve(t,n[0],n[this.nx-1]),e=ve(e,s[0],s[this.nz-1]);let r=Yd(n,t),o=Yd(s,e),a=(t-n[r])/(n[r+1]-n[r]),l=(e-s[o])/(s[o+1]-s[o]),c=this.h(r,o),h=this.h(r+1,o),u=this.h(r,o+1),f=this.h(r+1,o+1);return a>=l?c+(h-c)*a+(f-h)*l:c+(f-u)*a+(u-c)*l}q(t){let e=this.levels;return t<e[0]?e[0]:e[Kl(e,t)]}at(t,e){return this.q(this.lin(t,e))}};function Zd(i,t,e){let n=[];for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],a=e?r[2]>=t:r[2]<t,l=e?o[2]>=t:o[2]<t;if(a&&n.push(r),a!==l){let c=(t-r[2])/(o[2]-r[2]);n.push([r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,t])}}return n}function Wx(i,t,e){let n=[],s=[],r=[],o=i.levels,a=(g,_,m,d)=>{n.push(g[0],g[1],g[2],_[0],_[1],_[2],m[0],m[1],m[2]),s.push(d.r,d.g,d.b,d.r,d.g,d.b,d.r,d.g,d.b)},l=(g,_,m)=>{for(let d=1;d+1<g.length;d++){let b=g[0],y=g[d],x=g[d+1],T=(y[1]-b[1])*(x[0]-b[0])-(y[0]-b[0])*(x[1]-b[1]);Math.abs(T)<1e-9||(T>0?a([b[0],_,b[1]],[y[0],_,y[1]],[x[0],_,x[1]],m):a([b[0],_,b[1]],[x[0],_,x[1]],[y[0],_,y[1]],m))}},c=(g,_,m,d)=>{let b=[];for(let L=0;L<3;L++){let N=g[L],k=g[(L+1)%3];if(N[2]<_!=k[2]<_){let V=(_-N[2])/(k[2]-N[2]);b.push([N[0]+(k[0]-N[0])*V,N[1]+(k[1]-N[1])*V])}}if(b.length!==2)return;let[y,x]=b,T=g[0];for(let L of g)L[2]<T[2]&&(T=L);let E=(y[0]+x[0])/2,S=(y[1]+x[1])/2,A=x[0]-y[0];-(x[1]-y[1])*(T[0]-E)+A*(T[1]-S)<0&&([y,x]=[x,y]);let M=t("wall",m,E,S,d);a([y[0],m,y[1]],[x[0],m,x[1]],[x[0],d,x[1]],M),a([y[0],m,y[1]],[x[0],d,x[1]],[y[0],d,y[1]],M),d>e&&r.push(y[0],d+.04,y[1],x[0],d+.04,x[1])},h=g=>{let _=Math.min(g[0][2],g[1][2],g[2][2]),m=Math.max(g[0][2],g[1][2],g[2][2]),d=Kl(o,_),b=Kl(o,m);for(let y=d;y<=b;y++){let x=g;if(y>d&&(x=Zd(x,o[y],!0)),y<b&&(x=Zd(x,o[y+1],!1)),x.length>=3){let T=0,E=0;for(let S of x)T+=S[0],E+=S[1];l(x,o[y],t("top",o[y],T/x.length,E/x.length))}y<b&&c(g,o[y+1],o[y],o[y+1])}},{xs:u,zs:f}=i;for(let g=0;g<i.nz-1;g++)for(let _=0;_<i.nx-1;_++){let m=[u[_],f[g],i.h(_,g)],d=[u[_+1],f[g],i.h(_+1,g)],b=[u[_],f[g+1],i.h(_,g+1)],y=[u[_+1],f[g+1],i.h(_+1,g+1)];h([m,d,y]),h([m,y,b])}let p=new Ae;return p.setAttribute("position",new Yt(n,3)),p.setAttribute("color",new Yt(s,3)),p.computeVertexNormals(),{geo:p,lip:r}}function $x(i,t,e){let n=i.levels,s=[];for(let r=0;r<t.length;r++){let o=e(r);if(r>0){let a=e(r-1),l=o>a,c=n.filter(h=>h>Math.min(a,o)&&h<=Math.max(a,o));l||c.reverse();for(let h of c){let u=(h-a)/(o-a),f=t[r-1]+(t[r]-t[r-1])*u,p=i.q(h-1e-4);s.push([f,l?p:h],[f,l?h:p])}}s.push([t[r],i.q(o)])}return s}function Xx(i,t,e,n){let s=[];for(let[r,o]of i)Math.abs(r-t)<.001?s.push([r,o],[r,Math.max(o,n)]):Math.abs(r-e)<.001?s.push([r,Math.max(o,n)],[r,o]):r>t&&r<e?s.push([r,Math.max(o,n)]):s.push([r,o]);return s}function qx(i,{X:t,Z:e,base:n,waterY:s,rimW:r,road:o}){let a=[],l=[],c=[],h=[],u=i.xs,f=i.zs,p=[{cs:u,h:m=>i.h(m,i.nz-1),p:(m,d)=>[m,d,e],n:[0,0,1]},{cs:u,h:m=>i.h(m,0),p:(m,d)=>[m,d,-e],n:[0,0,-1]},{cs:f,h:m=>i.h(i.nx-1,m),p:(m,d)=>[t,d,m],n:[1,0,0],road:!0},{cs:f,h:m=>i.h(0,m),p:(m,d)=>[-t,d,m],n:[-1,0,0],road:!0}],g=(m,d,b,y,x,T,E)=>{let S=[b[0]-d[0],b[1]-d[1],b[2]-d[2]],A=[x[0]-d[0],x[1]-d[1],x[2]-d[2]],v=[S[1]*A[2]-S[2]*A[1],S[2]*A[0]-S[0]*A[2],S[0]*A[1]-S[1]*A[0]],L=v[0]*T[0]+v[1]*T[1]+v[2]*T[2]<0?[d,y,b,d,x,y]:[d,b,y,d,y,x];for(let N of L)m.push(N[0],N[1],N[2]);if(E)for(let N of L)E.push((N[0]+N[2])/8,N[1])};for(let m of p){let d=$x(i,m.cs,m.h);m.road&&o&&(d=Xx(d,-o.half,o.half,o.y));let b=(T,E)=>[T[0]+m.n[0]*E,T[1],T[2]+m.n[2]*E];for(let T=1;T<d.length;T++){let[E,S]=d[T-1],[A,v]=d[T];A-E>1e-4&&(g(a,m.p(E,S),m.p(A,v),m.p(A,n),m.p(E,n),m.n,l),S<s-.001&&v<s-.001&&g(c,m.p(E,s),m.p(A,s),m.p(A,v),m.p(E,S),m.n))}let y=d.map(([T,E])=>[T,Math.max(E,s)]),x=r/2;for(let T=1;T<y.length;T++){let[E,S]=y[T-1],[A,v]=y[T],M=A-E,L=v-S,N=Math.hypot(M,L);if(N<1e-4)continue;let k=M/N,V=L/N,W=[E-k*x,S-V*x],X=[A+k*x,v+V*x],it=-V*x,$=k*x;g(h,b(m.p(W[0]+it,W[1]+$),.08),b(m.p(X[0]+it,X[1]+$),.08),b(m.p(X[0]-it,X[1]-$),.08),b(m.p(W[0]-it,W[1]-$),.08),m.n)}}let _=(m,d)=>{let b=new Ae;return b.setAttribute("position",new Yt(m,3)),d&&b.setAttribute("uv",new Yt(d,2)),b.computeVertexNormals(),b};return{side:_(a,l),water:c.length?_(c):null,rim:_(h)}}var Yx=new Zr(1,1,6,1).translate(0,.5,0),Jd=new me(1,1,1).translate(0,.5,0),Zx=new Jr(1,0),Jx=(()=>{let i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,4,1],[3,2,5],[0,1,2],[0,2,3]],e=[];for(let s of t)for(let r of s)e.push(...i[r]);let n=new Ae;return n.setAttribute("position",new Yt(e,3)),n.computeVertexNormals(),n})(),yo=(i={})=>new Pe({color:16777215,roughness:.82,metalness:.05,flatShading:!0,...i});function Mo(i,t,e,n=yo()){if(!e.length)return null;let s=new Si(t,n,e.length),r=new ce,o=new an,a=new _n,l=new ft;return e.forEach((c,h)=>{a.set(c.rx||0,c.ry||0,c.rz||0),o.setFromEuler(a),r.compose(new D(c.x,c.y,c.z),o,new D(c.sx,c.sy,c.sz)),s.setMatrixAt(h,r),s.setColorAt(h,l.set(c.c))}),s.castShadow=s.receiveShadow=!0,i.add(s),s}function Kd(i){let t=i.map(({w:e,h:n,d:s,x:r=0,y:o=0,z:a=0,c:l,ry:c=0,sz:h=1})=>{let u=new me(e,n,s);c&&u.rotateY(c),h!==1&&u.scale(1,1,h),u.translate(r,o,a);let f=new ft(l),p=new Float32Array(u.attributes.position.count*3);for(let g=0;g<p.length;g+=3)f.toArray(p,g);return u.setAttribute("color",new Ze(p,3)),u});return Ah(t)}var Kx=(i,t,e,n)=>{let s=n.x-e.x,r=n.z-e.z,o=ve(((i-e.x)*s+(t-e.z)*r)/(s*s+r*r||1),0,1);return Math.hypot(i-e.x-s*o,t-e.z-r*o)};function jl(i,{count:t,accept:e,seed:n,size:s=[6,10],area:r}){let{F:o,X:a,Z:l,W:c}=i,h=Ki(n),u=[],f=0;for(;u.length<t&&f<t*40;){f++;let p=(h()-.5)*2*(r?.[0]??a-8),g=(h()-.5)*2*(r?.[1]??l-8),_=o.at(p,g),m=1.6;if(o.at(p+m,g)!==_||o.at(p-m,g)!==_||o.at(p,g+m)!==_||o.at(p,g-m)!==_||Math.abs(g)<c/2+10||i.avoid&&Kx(p,g,i.avoid[0],i.avoid[1])<16||!e(p,g,_,h))continue;let d=s[0]+h()*(s[1]-s[0]),b=.92+h()*.16;u.push({x:p,y:_-.2,z:g,sx:d*.3,sy:d,sz:d*.3,ry:h()*3,c:new ft(Ne.tree).multiplyScalar(b)})}return Mo(i.scene,Yx,u)}function jx(i){let{scene:t,S:e,bankY:n,W:s,X:r,Z:o,rnd:a,clip:l}=i,c=e/2,h=[],u=[{x0:c+13,d:15,h:[11,18]},{x0:c+13+15+9,d:17,h:[14,26]},{x0:c+13+15+9+17+9,d:16,h:[12,30]}];for(let m of[-1,1])for(let d of u){if(d.x0+d.d>r-3)continue;let b=-o+4,y=0;for(;b<o-8;){let x=13+a()*11,T=Math.min(b+x,o-4);if(b<s/2+8&&T>-s/2-8){b=s/2+8,y=0;continue}if(T-b>6){let E=d.h[0]+a()*(d.h[1]-d.h[0]),S=.86+a()*.26;h.push({x:m*(d.x0+d.d/2),y:n,z:(b+T)/2,sx:d.d,sy:E,sz:T-b-1.2,c:new ft(Ne.block).multiplyScalar(S)})}y++,b=T+(y%3===0?8:1.2)}}Mo(t,Jd,h,yo({roughness:.9}));let f=new Rn({color:new ft(Ne.rim).multiplyScalar(1.5)});for(let m of[-1,1]){let d=new St(new me(.22,.22,2*o),f);d.position.set(m*(c+.3),n+.02,0),t.add(d)}let p=yo({vertexColors:!0,clippingPlanes:l}),g=new St(Kd([{w:4.2,h:1.1,d:15,y:.25,c:Ne.light},{w:4.2/Math.SQRT2,h:1.1,d:4.2/Math.SQRT2,ry:Math.PI/4,sz:1.6,y:.25,z:7.5,c:Ne.light},{w:3.3,h:1.3,d:9.5,y:1.4,z:-.8,c:Ne.hull}]),p);g.castShadow=!0,g.position.x=-c*.36,t.add(g);let _=2*o+40;return m=>{g.position.z=o+20-(m*3.2+60)%_,g.rotation.y=Math.PI}}function Qx(i){let{scene:t,F:e,S:n,bankY:s,rnd:r}=i;jl(i,{count:46,seed:11,size:[8,13],accept:(l,c,h)=>h>=s&&Math.abs(l)>n/2+8});let o=[],a=0;for(;o.length<14&&a<600;){a++;let l=(r()-.5)*n*.8,c=(r()-.5)*260,h=e.at(l,c);if(h>-.5||Math.abs(c)<10)continue;let u=1.4+r()*2.2;o.push({x:l,y:Math.max(h,-1.4)+u*.25,z:c,sx:u,sy:u*.75,sz:u*.9,rx:r()*3,ry:r()*6,c:new ft(Ne.rock).multiplyScalar(.9+r()*.25)})}return Mo(t,Zx,o),null}function tv(i){let{bankY:t}=i;return jl(i,{count:34,seed:21,size:[9,14],accept:(e,n,s)=>s>=t&&s<t+30}),null}function ev(i){let{scene:t,F:e,S:n,Z:s,clip:r}=i,o=n/2+30,a=-72,l=e.at(o,a),c=new St(new On(1.8,2.8,24,12).translate(0,12,0),yo({color:6121337,flatShading:!1}));c.position.set(o,l,a),c.castShadow=!0,t.add(c);let h=new St(new On(1.5,1.5,2.4,12),new Rn({color:new ft(11126015).multiplyScalar(1.2)}));h.position.set(o,l+25.4,a),t.add(h);let u=yo({vertexColors:!0,clippingPlanes:r}),f=(_,m)=>{let d=_*.16,b=[{w:d,h:4,d:_,y:.6,c:Ne.hull},{w:d/Math.SQRT2,h:4,d:d/Math.SQRT2,ry:Math.PI/4,sz:1.9,y:.6,z:_/2,c:Ne.hull},{w:d*.92,h:7,d:6,y:5.6,z:-_*.4,c:Ne.light}];m&&b.push({w:d*.82,h:4.6,d:_*.62,y:4.9,z:_*.08,c:5792890});let y=new St(Kd(b),u);return y.castShadow=!0,t.add(y),y},p=[{m:f(66,!0),x:-14,speed:5,off:0},{m:f(36,!1),x:54,speed:-7,off:380}],g=2*s+220;return _=>{for(let m of p){let d=((_*m.speed+m.off)%g+g)%g-g/2;m.m.position.set(m.x,0,d),m.m.rotation.y=m.speed>0?0:Math.PI}}}function nv(i){let{scene:t,F:e,S:n,rnd:s,bankY:r}=i,o=[],a=[],l=0;for(;o.length<15&&l<900;){l++;let c=n/2+46+s()*130,h=34+s()*140,u=6+s()*3,f=9+s()*4,p=e.at(c,h),g=Math.max(u,f)*.75;if(e.at(c+g,h+g)!==p||e.at(c-g,h-g)!==p||e.at(c+g,h-g)!==p||e.at(c-g,h+g)!==p||o.some(d=>Math.hypot(d.x-c,d.z-h)<15))continue;let _=(s()-.5)*.5+(s()>.5?Math.PI/2:0),m=.9+s()*.2;o.push({x:c,y:p,z:h,sx:u,sy:4,sz:f,ry:_,c:new ft(Ne.light).multiplyScalar(.5*m)}),a.push({x:c,y:p+4,z:h,sx:u+.8,sy:3,sz:f+.6,ry:_,c:new ft(Ne.roof).multiplyScalar(m)})}return Mo(t,Jd,o),Mo(t,Jx,a),jl(i,{count:40,seed:41,size:[7,11],accept:(c,h,u)=>u>=r-8&&Math.abs(c)>24&&!(c>n/2+30&&h>20&&h<190)}),null}function iv(i){let{bankY:t}=i;return jl(i,{count:64,seed:51,size:[8,13],accept:(e,n,s)=>s>=t-.5}),null}var sv={canal:jx,river:Qx,gorge:tv,strait:ev,valley:nv,lake:iv};function rv(i,t,e,n,s,r){let o=Gd().clone(),a=Xl().clone();o.needsUpdate=a.needsUpdate=!0;let l=r-(n/2+.5);o.repeat.set(l/12,1),a.repeat.set(l/9,1);let c=new Pe({map:o,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=Math.max(8,Math.round(l/2.5)),u=[],f=[],p=[],g=s/2+.6,_=new ft(2304308),m=new ft(Ne.rock).multiplyScalar(.92),d=(S,A,v,M,L)=>{let N=[A[0]-S[0],A[1]-S[1],A[2]-S[2]],k=[v[0]-S[0],v[1]-S[1],v[2]-S[2]],V=[N[1]*k[2]-N[2]*k[1],N[2]*k[0]-N[0]*k[2],N[0]*k[1]-N[1]*k[0]],W=V[0]*M[0]+V[1]*M[1]+V[2]*M[2]<0?[S,v,A]:[S,A,v];for(let X of W)f.push(X[0],X[1],X[2]),p.push(L.r,L.g,L.b)},b=(S,A,v,M,L,N)=>{d(S,A,v,L,N),d(S,v,M,L,N)},y=(S,A,v)=>{let M=A-t.at(S,v*(g+1.5)),L=v*(g+ve(M*1.05,.8,10));return[S,Math.min(A-.4,t.at(S,L)-.3),L]};for(let S of[-1,1]){let A=S*(n/2+.5),v=new xn(l,s-2.2,h,1);v.rotateX(-Math.PI/2);let M=v.attributes.position;for(let V=0;V<M.count;V++){let W=A+S*(M.getX(V)+l/2);M.setX(V,W),M.setY(V,e(W)-.06)}if(S<0){let V=v.index.array;for(let W=0;W<V.length;W+=3)[V[W+1],V[W+2]]=[V[W+2],V[W+1]]}v.computeVertexNormals(),u.push(v);for(let V=0;V<h;V++){let W=A+S*l*V/h,X=A+S*l*(V+1)/h,it=e(W)-.12,$=e(X)-.12;b([W,it,g],[X,$,g],[X,$,-g],[W,it,-g],[0,1,0],_);for(let ut of[1,-1])b([W,it,ut*g],[X,$,ut*g],y(X,$,ut),y(W,it,ut),[0,.6,ut],m)}let L=e(A)-.12,N=y(A,L,1),k=y(A,L,-1);b([A,L,g],[A,L,-g],k,N,[-S,0,0],m)}let x=new St(Ah(u),c);x.receiveShadow=!0,i.add(x);let T=new Ae;T.setAttribute("position",new Yt(f,3)),T.setAttribute("color",new Yt(p,3)),T.computeVertexNormals();let E=new St(T,new Pe({vertexColors:!0,roughness:.92,metalness:.02,flatShading:!0}));return E.receiveShadow=E.castShadow=!0,i.add(E),{setSurface(S){c.map=S==="rail"?a:o,c.color.set(S==="rail"?10133674:16777215),c.needsUpdate=!0}}}var _r={top:461069,horizon:1121587};function Bh({top:i=_r.top,horizon:t=_r.horizon}={}){let e=new Me({uniforms:{cTop:{value:new ft(i)},cHor:{value:new ft(t)}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
        gl_Position.z = gl_Position.w; // \u0432\u0441\u0435\u0433\u0434\u0430 \u043D\u0430 \u0434\u0430\u043B\u044C\u043D\u0435\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438
      }`,fragmentShader:`
      uniform vec3 cTop;
      uniform vec3 cHor;
      varying vec3 vDir;
      void main() {
        float y = normalize(vDir).y;
        float k = 1.0 - smoothstep(-0.02, 0.42, y);
        gl_FragColor = vec4(mix(cTop, cHor, k * k), 1.0);
        #include <colorspace_fragment>
      }`,side:Ve,depthWrite:!1,fog:!1}),n=new St(new Qr(5e3,32,16),e);return n.frustumCulled=!1,n.renderOrder=-10,n}var Fh=new WeakMap;function ov(i){if(!Fh.has(i)){let t=new Wi(i);Fh.set(i,t.fromScene(new dr,.04).texture),t.dispose()}return Fh.get(i)}function jd(i,t){let e=i.scene,n=Vx[e.kind],s=e.span,r=e.deckY,o=n.W,a=e.bankY,l=e.waterY,{X:c,Z:h}=n,u=s/2,f=new Zn;t.localClippingEnabled=!0;let p=Math.hypot(c,h);f.background=new ft(Ne.bg),f.add(Bh()),f.fog=new as(_r.horizon,p*(e.fogNear??1.5),p*(e.fogFar??4.2)),f.environment=ov(t),f.environmentIntensity=.25;let g=ql().clone();g.needsUpdate=!0;let _=Math.max(40,Math.round(p/6/10)*10),m=p*14;g.repeat.set(m/_,m/_);let d=new St(new xn(m,m),new Pe({map:g,roughness:.9,metalness:0,color:12110046}));d.rotation.x=-Math.PI/2,d.position.y=n.base-.05,d.receiveShadow=!0,f.add(d);let b=tr.degToRad(e.sun.azimuth),y=tr.degToRad(e.sun.elevation),x=new D(Math.cos(y)*Math.sin(b),Math.sin(y),Math.cos(y)*Math.cos(b)),T=new wi(16774114,e.sun.intensity??2.5),E=p*.9+20;T.position.copy(x).multiplyScalar(E*2),T.target.position.set(0,0,0),T.castShadow=!0,T.shadow.mapSize.set(2048,2048),Object.assign(T.shadow.camera,{left:-E,right:E,top:E,bottom:-E,near:1,far:E*4}),T.shadow.bias=-5e-4,T.shadow.normalBias=Math.max(.4,E/400),f.add(T,T.target);let S=new wi(7321343,1.1);S.position.set(-Math.sin(b)*140,70,-Math.cos(b)*140),f.add(S),f.add(new cs(11456767,1712688,.42));let A=Gx(e.kind,s,a),v=o/2+3.5,M=Rt=>pr(r-.45,Math.max(1.2,A(Rt,0))-.3,be(u+28,u+140,Math.abs(Rt))),L=(Rt,I)=>{let w=A(Rt,I),G=Math.abs(Rt);if(G>u){let Q=(1-be(v,v+18,Math.abs(I)))*be(u+.5,u+7,G);Q>0&&(w=pr(w,M(Rt),Q))}return w},N=Rt=>M(Rt)+.42,k=[u,-u,u+.2,-u-.2,u+.5,-u-.5,u+7,-u-7],V=[o/2+.6,-o/2-.6,v,-v,v+9,-v-9,v+18,-v-18],W=new Oh(qd(c,n.nx,k),qd(h,n.nz,V),L,n.levels),X=new ft(Ne.bed),it=new ft(Ne.land),$=new ft(Ne.high),ut=new ft(Ne.rock),_t=Math.max(12,n.levels[n.levels.length-1]-a)*.6,Tt=new ft,$t=(Rt,I,w,G,Q)=>{if(Rt==="top")return I<l?Tt.copy(X).lerp(it,.25*be(-8,0,I)).clone():Tt.copy(it).lerp($,be(a,a+_t,I)).clone();if(Q<=l)return Tt.copy(X).multiplyScalar(1.2).clone();let st=Kl(n.levels,I)%2?.94:1.04;return Tt.copy(ut).multiplyScalar(st).clone()},{geo:he,lip:ue}=Wx(W,$t,l+.1),Kt=new St(he,new Pe({vertexColors:!0,roughness:.92,metalness:.02}));Kt.castShadow=Kt.receiveShadow=!0,f.add(Kt);let et=new Ae;et.setAttribute("position",new Yt(ue,3)),f.add(new Wr(et,new Xs({color:6254736,transparent:!0,opacity:.5})));let nt=qx(W,{X:c,Z:h,base:n.base,waterY:l,rimW:ve(p/420,.3,1.1),road:{half:o/2+.6,y:N(c)-.12}}),bt=Vd().clone();bt.needsUpdate=!0;{let Rt=nt.side.attributes.uv;for(let I=0;I<Rt.count;I++)Rt.setY(I,Rt.getY(I)/n.strata)}let Nt=new St(nt.side,new Pe({color:Ne.side,map:bt,roughness:.95}));Nt.receiveShadow=!1,f.add(Nt),f.add(new St(nt.rim,new Rn({color:new ft(Ne.rim).multiplyScalar(1.6)})));let At=$d({x0:-c+.02,x1:c-.02,z0:-h+.02,z1:h-.02,y:l,color:Ne.water,flowSpeed:n.flow.speed,density:n.flow.density,lane:n.flow.lane,sides:nt.water});f.add(At);let Gt=new D(...e.cam.pos),Re=new D(...e.cam.target);Math.abs(Gt.x)<c&&Math.abs(Gt.z)<h&&(Gt.y=Math.max(Gt.y,W.at(Gt.x,Gt.z)+10));let U=[new un(new D(0,0,1),h-.3),new un(new D(0,0,-1),h-.3)],oe=Ki(s*7+3),zt=sv[e.kind]({scene:f,F:W,S:s,D:r,W:o,X:c,Z:h,bankY:a,rnd:oe,clip:U,avoid:[Gt,Re]}),Ut=rv(f,W,N,s,o,c),wt=new pe;f.add(wt);let te=new Jl(f),mt=null,Vt=Rt=>W.at(Rt,0),Ee={kind:"location",id:i.id,loc:i,scene:f,S:s,D:r,W:o,waterY:l,bankY:a,exposure:e.exposure,traffic:te,get bridge(){return mt},cam:{pos:Gt,target:Re},view:e.view?{pos:new D(...e.view.pos),target:new D(...e.view.target)}:null,heightAt:(Rt,I)=>W.at(Rt,I),groundAt:Vt,setBridge(Rt,I=1,w){return this.clearBridge(),mt=Zl(Rt,{S:s,D:r,W:o,spans:I,groundAt:Vt,waterY:l,bankY:a,color:w}),wt.add(mt.group),this.applySpan(),mt},applySpan(){mt&&(re.uSpanA.value=mt.spanA,re.uSpanB.value=mt.spanB,re.uSpans.value=mt.spans)},clearBridge(){te.clear(),mt&&(wt.remove(mt.group),mt.dispose(),mt=null)},setSurface(Rt){Ut.setSurface(Rt),mt?.setSurface(Rt)},surfaceAt(Rt){return Math.abs(Rt)<=s/2+1?mt?mt.surfaceY(Rt)-Id(Rt):r:N(Rt)-.08},startTraffic(Rt){let I=Math.min(s*.7+60,220);te.start(Rt,{from:-s/2-I*.5,to:s/2+I*.5,W:o,surfaceAt:w=>Ee.surfaceAt(w)})},update(Rt,I){At.userData.update(I),zt&&zt(I),te.update(Rt)}};return Ee}var av={beam:12,truss:10,arch:24,cantilever:12,cable:14,suspension:14,pontoon:2.4},lv={beam:2};function Qd(i){let t=new Zn;t.background=new ft(_r.top),t.add(Bh()),t.fog=new as(_r.horizon,260,620);let e=new Wi(i);t.environment=e.fromScene(new dr,.04).texture,t.environmentIntensity=.35,e.dispose();let n=new wi(16774114,2.6);n.position.set(120,160,90),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:10,far:600}),n.shadow.bias=-4e-4,n.shadow.normalBias=.4,t.add(n);let s=new wi(7321343,1.4);s.position.set(-140,60,-120),t.add(s),t.add(new cs(11456767,1712688,.7));let r=ql().clone();r.needsUpdate=!0,r.repeat.set(40,40);let o=new St(new xn(1600,1600),new Pe({map:r,roughness:.9,metalness:0,color:12110046}));o.rotation.x=-Math.PI/2,o.position.y=-.6,o.receiveShadow=!0,t.add(o);let a=90,l=9,c=new Pe({color:1780544,roughness:.6,metalness:.25}),h=new Pe({color:2793983,emissive:2793983,emissiveIntensity:.7}),u=new Pe({color:399920,roughness:.8,metalness:0}),f=new St(new me(a+2,.6,70),u);f.position.set(0,.1,0),t.add(f);let p=new pe;t.add(p);let g=new pe;t.add(g);let _=null,m=12;function d(y){p.clear();for(let x of[-1,1]){let E=y-.8,S=new St(new me(70,E+.6,70),c);S.position.set(x*(a/2+70/2),(E-.6)/2,0),S.receiveShadow=S.castShadow=!0,p.add(S);let A=new St(new me(.25,.25,70),h);A.position.set(x*(a/2),E+.05,0),p.add(A);let v=new St(new me(68,.7,l),new Pe({color:3817286,roughness:.9}));v.position.set(x*(a/2+70/2+1),y-.4,0),v.receiveShadow=!0,p.add(v)}}return{kind:"showroom",scene:t,S:a,W:l,exposure:.95,get D(){return m},get bridge(){return _},cam:{pos:new D(103,56,127),target:new D(0,12,0)},setBridge(y,x){return _&&(g.remove(_.group),_.dispose()),m=av[y],d(m),_=Zl(y,{S:a,D:m,W:l,spans:lv[y]||1,groundAt:()=>0,waterY:.4,bankY:m-.8,color:x,showroom:!0}),g.add(_.group),this.applySpan(),_},applySpan(){_&&(re.uSpanA.value=_.spanA,re.uSpanB.value=_.spanB,re.uSpans.value=_.spans)},update(){}}}var pt=(i,t=document)=>t.querySelector(i),bo=(i,t=document)=>[...t.querySelectorAll(i)],So=(i,t,e)=>i+(t-i)*e,xr=(i,t,e)=>Math.min(e,Math.max(t,i)),tf="mostostroy-progress-v1",cv=new ft(1,.03,.02),ef=new ft(.1,1,.45),hv=new ft(1,.62,.05),nf=new ft(.25,.85,1),Ql=["I","II","III","IV","V","VI","VII","VIII"],zh=i=>`${String(i+1).padStart(2,"0")}.`,sf=(i,t=3)=>`<span class="stars">${Array.from({length:t},(e,n)=>Be("star",n<i?"on":"off")).join("")}</span>`,uv=i=>`<span class="diff">${[1,2,3,4].map(t=>`<i class="${t<=i?"on":""}"></i>`).join("")}</span>`,rf=i=>`${Math.round(i*100)}%`,dv=i=>i>1?"var(--red)":i>.8?"var(--orange)":"var(--teal)",ze=(i,t,e="",{cls:n="",bar:s=null}={})=>`<div class="prop ${n}"><span class="pl">${i}</span><span class="pv">${t}${s===null?"":`<i style="width:${Math.round(xr(s,.04,1)*100)}%"></i>`}</span><span class="pu">${e}</span></div>`,tc={pos:new D(-70,84,300),target:new D(0,118,0)},of=["\u0421\u0431\u043E\u0440 \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u043A","\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0441\u0447\u0451\u0442","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u041F\u0440\u043E\u0433\u0438\u0431 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C","\u0412\u0435\u0442\u0435\u0440 \u0438 \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0430","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B"],fv=["\u041B\u043E\u043A\u0430\u0446\u0438\u044F","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430","\u0420\u0430\u0441\u0447\u0451\u0442"],kh=[{id:"control",name:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",icon:"set-control",desc:"\u041A\u0430\u043C\u0435\u0440\u0430, \u043C\u044B\u0448\u044C \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",rows:[{k:"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:["\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430"],v:0},{k:"\u0421\u0434\u0432\u0438\u0433 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:["\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u043A\u043D\u043E\u043F\u043A\u0430"],v:0},{k:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431",type:"text",v:"\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438"},{k:"\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",type:"range",v:.6},{k:"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",type:"check",v:!1}],info:["\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u0443\u0440\u0441\u043E\u0440, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044C \u0438 \u043C\u043E\u0441\u0442 \u0441\u043E \u0432\u0441\u0435\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.","\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u043A\u0430\u043C\u0435\u0440\u0443 \u043A \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438."]},{id:"graphics",name:"\u0413\u0440\u0430\u0444\u0438\u043A\u0430",icon:"set-graphics",desc:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E, \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0442\u0435\u043D\u0438",rows:[{k:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438",type:"select",opts:["\u0421\u0440\u0435\u0434\u043D\u0435\u0435","\u0412\u044B\u0441\u043E\u043A\u043E\u0435","\u0423\u043B\u044C\u0442\u0440\u0430"],v:1},{k:"\u0421\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435",type:"select",opts:["\u0412\u044B\u043A\u043B","FXAA","SMAA"],v:2},{k:"\u0422\u0435\u043D\u0438",type:"select",opts:["\u041D\u0438\u0437\u043A\u0438\u0435","\u0421\u0440\u0435\u0434\u043D\u0438\u0435","\u0412\u044B\u0441\u043E\u043A\u0438\u0435"],v:2},{k:"\u0410\u0432\u0442\u043E\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"check",v:!0},{k:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438 \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435",type:"check",v:!0}],info:["\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438","\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u2014 \u0434\u043B\u044F \u043D\u043E\u0443\u0442\u0431\u0443\u043A\u043E\u0432 \u0438 \u0441\u043B\u0430\u0431\u044B\u0445 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442.","\u0412\u044B\u0441\u043E\u043A\u043E\u0435 \u2014 \u043C\u044F\u0433\u043A\u0438\u0435 \u0442\u0435\u043D\u0438 \u0438 \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435.","\u0423\u043B\u044C\u0442\u0440\u0430 \u2014 \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432."]},{id:"audio",name:"\u0417\u0432\u0443\u043A",icon:"set-sound",desc:"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438 \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432",rows:[{k:"\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C",type:"range",v:.7},{k:"\u041C\u0443\u0437\u044B\u043A\u0430",type:"range",v:.5},{k:"\u0417\u0432\u0443\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",type:"check",v:!0},{k:"\u0417\u0432\u0443\u043A \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430",type:"check",v:!0}],info:["\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","\u0420\u0435\u0433\u0443\u043B\u0438\u0440\u0443\u0435\u0442 \u0432\u0441\u0435 \u0437\u0432\u0443\u043A\u0438 \u0438\u0433\u0440\u044B: \u043C\u0443\u0437\u044B\u043A\u0443, \u0449\u0435\u043B\u0447\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 \u0438 \u0448\u0443\u043C \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u043D\u0430 \u043C\u043E\u0441\u0442\u0443."]},{id:"about",name:"\u041E\u0431 \u0438\u0433\u0440\u0435",icon:"set-about",desc:"\u0420\u0435\u0436\u0438\u043C, \u044F\u0437\u044B\u043A \u0438 \u0432\u0435\u0440\u0441\u0438\u044F",rows:[{k:"\u0420\u0435\u0436\u0438\u043C",type:"select",opts:["\u0423\u0447\u0435\u043D\u0438\u043A","\u0423\u0447\u0438\u0442\u0435\u043B\u044C"],v:0},{k:"\u042F\u0437\u044B\u043A",type:"text",v:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},{k:"\u0412\u0435\u0440\u0441\u0438\u044F",type:"text",v:"\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F 2.0"}],info:["\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439","\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \u0434\u043B\u044F \u0443\u0447\u0430\u0449\u0438\u0445\u0441\u044F 7\u201311 \u043A\u043B\u0430\u0441\u0441\u043E\u0432 \u0438 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0435\u0439.","\u0420\u0430\u0441\u0447\u0451\u0442 \u2014 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u0430\u044F \u0443\u0447\u0435\u0431\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C."]}],pv=[["\u041F\u0440\u043E\u043B\u0451\u0442","\u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438 \u043C\u043E\u0441\u0442\u0430."],["\u0420\u0430\u0441\u043F\u043E\u0440","\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0438\u043B\u0430, \u0441 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0430\u0440\u043A\u0430 \u0434\u0430\u0432\u0438\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430."],["\u041F\u0438\u043B\u043E\u043D","\u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u043F\u043E\u0440\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043A\u0440\u0435\u043F\u044F\u0442\u0441\u044F \u0432\u0430\u043D\u0442\u044B \u0438\u043B\u0438 \u043A\u0430\u0431\u0435\u043B\u0438."],["\u041F\u0440\u043E\u0433\u0438\u0431","\u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439."],["\u0417\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u0432\u043E \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438."]];function af(i,{demo:t=!1}={}){Nd();try{for(let C of["400 1em Tektur","500 1em Tektur","700 1em Tektur","400 1em Jost","500 1em Jost","600 1em Jost"])document.fonts.load(C,"A\u0411").catch(()=>{})}catch{}let e=pt("#ui"),n=pt("#fade"),s=null,r={screen:null,locId:"gorge",bridgeId:null,loadId:"trucks",intensity:"mid",libBridge:"suspension",libForces:!1,theoryId:"forces",phase:"setup",result:null,stressMap:!1,quiz:t?{history:$l("history").quiz.answer}:{},read:new Set(t?["history"]:[]),progress:t?{canal:3,river:2}:f(),backTo:"menu",setCat:"graphics"},o=new Map,a=null,l=C=>(o.has(C)||o.set(C,jd(hi(C),i.renderer)),o.get(C)),c=()=>a||(a=Qd(i.renderer)),h={mode:"none",t0:0},u=!1;function f(){try{return JSON.parse(localStorage.getItem(tf))||{}}catch{return{}}}function p(){if(!t)try{localStorage.setItem(tf,JSON.stringify(r.progress))}catch{}}let g=()=>Object.values(r.progress).reduce((C,O)=>C+O,0),_=()=>g()<6?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440-\u0441\u0442\u0430\u0436\u0451\u0440":g()<12?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440 II \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0438\u043D\u0436\u0435\u043D\u0435\u0440",m=(C='go" data-to="menu')=>`<button class="txt-btn" data-act="${C}">\u041D\u0430\u0437\u0430\u0434</button>`,d=`<div class="view-hint">${Be("orbit")}\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</div>`;e.innerHTML=`
    <div class="screen" id="scr-menu">
      <div class="scrim"></div>
      <div class="corner-logo">${Wl}</div>
      <div class="menu-center">
        <div class="menu-kicker">\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441</div>
        <div class="wordmark menu-word">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>
        <nav class="menu-list">
          <button class="menu-item primary" data-act="go" data-to="locations">\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E</button>
          <button class="menu-item" data-act="go" data-to="library">\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043C\u043E\u0441\u0442\u043E\u0432</button>
          <button class="menu-item" data-act="go" data-to="theory">\u0422\u0435\u043E\u0440\u0438\u044F</button>
          <button class="menu-item" data-act="settings">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438</button>
        </nav>
      </div>
      <div class="corner bl" id="menu-stats"></div>
      <div class="corner br">\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F <b>2.0</b></div>
    </div>

    <div class="screen" id="scr-locations">
      <div class="side-l rows scroll" id="loc-list"></div>
      <div class="side-r props" id="loc-details"></div>
      ${d}
      <div class="foot">${m()}<button class="txt-btn primary" data-act="build">\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E</button></div>
    </div>

    <div class="screen" id="scr-library">
      <div class="side-l rows scroll" id="lib-list"></div>
      <div class="side-r props" id="lib-details"></div>
      ${d}
      <div class="foot">${m()}<button class="txt-btn primary" data-act="lib-theory">\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u0432 \u0442\u0435\u043E\u0440\u0438\u0438</button></div>
    </div>

    <div class="screen" id="scr-theory">
      <div class="veil"></div>
      <div class="ch-col scroll" id="th-list"></div>
      <div class="article scroll" id="th-article"></div>
      <div class="side-r props" id="th-side"></div>
      <div class="foot">${m("back")}<button class="txt-btn primary" data-act="chapter" data-id="" id="th-next">\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0433\u043B\u0430\u0432\u0430</button></div>
    </div>

    <div class="screen" id="scr-build">
      <div class="vignette" id="vignette"></div>
      <svg class="hud-frame" id="hud-frame" aria-hidden="true"></svg>
      <button class="menu-tab" data-act="go" data-to="menu">\u041C\u0435\u043D\u044E</button>
      <div class="hud-top" id="hud-top"></div>
      <div class="tools" id="build-left">
        <div class="kicker">\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430</div>
        <div class="tool-grid" id="bridge-grid"></div>
        <div class="tool-name" id="tool-name"></div>
      </div>
      <div class="stage-panel" id="stepper"></div>
      <div class="props hud-props" id="build-right"></div>
      <div class="props hud-props hidden" id="result"></div>
      <div class="risk hidden" id="risk"></div>
      <div class="place-hint" id="place-hint"><div class="xh"></div><div class="t">\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430</div><div class="s">\u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043D\u0430\u0434 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435\u043C</div></div>
      <div class="hud-chips" id="hud-chips"></div>
      <div class="legend hidden" id="stress-legend"><span>\u041D\u0438\u0437\u043A\u0438\u0435</span><i class="ramp"></i><span>\u041F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u044F</span></div>
      <div class="ctrl" id="ctrl"></div>
    </div>

    <header class="head hidden" id="head">
      <button class="logo-btn" data-act="go" data-to="menu" title="\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E">${Wl}</button>
      <div class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>
      <div class="crumbs" id="crumbs"></div>
    </header>

    <div class="toast" id="toast"></div>
    <div class="modal-wrap" id="settings">
      <header class="head">
        <div class="corner-logo">${Wl}</div>
        <div class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>
        <div class="crumbs">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438<i>/</i><b id="set-crumb"></b></div>
      </header>
      <div class="set-cats" id="set-cats"></div>
      <div class="set-body"><div class="set-rows" id="set-rows"></div><div class="set-info" id="set-info"></div></div>
      <div class="foot"><button class="txt-btn" data-act="settings-close">\u041D\u0430\u0437\u0430\u0434</button><button class="txt-btn primary" data-act="settings-apply">\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C</button></div>
    </div>`,s=pt("#vignette"),e.addEventListener("click",C=>{let O=C.target.closest("[data-act]");if(!O||u||k)return;let H=O.dataset;switch(H.act){case"go":$(H.to);break;case"back":$(r.backTo||"menu");break;case"loc":Kt(H.id);break;case"build":$("build");break;case"lib":bt(H.id);break;case"lib-forces":Nt();break;case"lib-theory":$("theory",{chapter:Pn(r.libBridge).theory});break;case"chapter":Re(H.id);break;case"quiz":U(+H.i);break;case"bridge":G(H.id);break;case"load":Q(H.id);break;case"intensity":st(H.id);break;case"calc":j();break;case"edit":Pt();break;case"retry":j();break;case"stress":Ct();break;case"res-theory":$("theory",{chapter:H.id});break;case"next-loc":at();break;case"settings":oe(),pt("#settings").classList.add("show");break;case"settings-close":pt("#settings").classList.remove("show");break;case"settings-apply":pt("#settings").classList.remove("show"),b("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u044B","check");break;case"set-cat":r.setCat=H.id,oe();break;case"set-cycle":case"set-check":{let F=kh.find(P=>P.id===r.setCat).rows[+H.i];F.type==="check"?F.v=!F.v:F.v=(F.v+1)%F.opts.length,oe();break}}});function b(C,O="info",H=2.6){let F=pt("#toast");F.innerHTML=`${Be(O)}${C}`,F.classList.add("show"),Ke(H,()=>{}).then(()=>F.classList.remove("show"))}async function y(C,O=.35){let H=+n.style.opacity||0;await Ke(O,F=>n.style.opacity=String(So(H,C,F)))}let x=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)||16,T=C=>C.offsetLeft+C.offsetWidth;function E(){return{L:T(pt("#build-left")),R:pt("#build-right").offsetLeft}}function S(){let C=window.innerWidth,O=C/2,H=0,F=r.screen;if(F==="locations"||F==="library"){let P=F==="locations"?"loc":"lib";O=(T(pt(`#${P}-list`))+pt(`#${P}-details`).offsetLeft)/2}else if(F==="build"){let{L:P,R:q}=E();O=(P+q)/2,H=window.innerHeight*.05,pt("#scr-build").style.setProperty("--cx",`${O}px`),document.body.style.setProperty("--hud-cx",`${O}px`),M()}i.setShift(O-C/2,H)}let A=new ke;function v(C=1,O=i.world){let H=O.cam,F=O.bridge;if(!F||r.screen!=="build")return{pos:H.pos.clone(),target:H.target.clone()};let P=window.innerWidth,q=window.innerHeight,K=x(),{L:rt,R:tt}=E(),ct=((tt-rt)/2-9.3*K)*.9/(P/2),Mt=q*.05,jt=(q/2-Mt-10.5*K)/(q/2),kt=new An().setFromObject(F.group),Qe=[];for(let Fe of[kt.min.x,kt.max.x])for(let Dn of[kt.min.y,kt.max.y])for(let pn of[kt.min.z,kt.max.z])Qe.push(new D(Fe,Dn,pn));let ae=A;ae.fov=i.camera.fov,ae.aspect=P/q,ae.near=i.camera.near,ae.far=i.camera.far,ae.updateProjectionMatrix();let ni=H.pos.clone().sub(H.target),Te=H.target.clone(),Qt=Fe=>{ae.position.copy(Te).addScaledVector(ni,Fe),ae.lookAt(Te),ae.updateMatrixWorld()},Le=Fe=>{Qt(Fe);for(let Dn of Qe){let pn=Dn.clone().project(ae);if(pn.z>1||Math.abs(pn.x)>ct||pn.y>jt)return!1}return!0},de=()=>{let Fe=.75,Dn=2.4;if(Le(Fe))return Fe;for(let pn=0;pn<14;pn++){let pi=(Fe+Dn)/2;Le(pi)?Dn=pi:Fe=pi}return Dn},tn=new D(0,O.D??(kt.min.y+kt.max.y)/2,0),fi=(q/2-Mt-.38*q)/(q/2),qe=ni.length(),Vn=1;for(let Fe=0;Fe<3;Fe++){Vn=de();let Dn=Te.y,pn=-qe,pi=qe;for(let To=0;To<18;To++){let yr=(pn+pi)/2;Te.y=Dn+yr,Qt(Vn),tn.clone().project(ae).y>fi?pn=yr:pi=yr}Te.y=Dn+(pn+pi)/2}Vn=de();let Ln=Te.clone().addScaledVector(ni,Vn*C);return O.heightAt&&(Ln.y=Math.max(Ln.y,O.heightAt(Ln.x,Ln.z)+6)),{pos:Ln,target:Te.clone()}}function M(){let C=pt("#hud-frame"),O=window.innerWidth,H=window.innerHeight,F=x(),{L:P,R:q}=E(),K=(P+q)/2,rt=P+9.3*F,tt=q-9.3*F,Y=5.85*F,ct=H-6.9*F;if(tt-rt<10*F){C.innerHTML="";return}let Mt=Math.min(8*F,(ct-Y)*.18,(tt-rt)*.15),jt=Math.max(12.5*F,pt("#hud-top").offsetWidth/2+1.6*F),kt=Math.max(17.5*F,pt("#hud-chips").offsetWidth/2+2*F,pt("#stress-legend").offsetWidth/2+2*F),Qe=qe=>{let Vn=qe.offsetTop-.9*F,Ln=qe.offsetTop+qe.offsetHeight+.9*F;return[xr(Vn,Y+Mt+4,ct-Mt-4),xr(Ln,Y+Mt+4,ct-Mt-4)]},ae=Qe(pt("#stepper")),Te=r.phase==="result"&&!pt("#risk").classList.contains("hidden")?Qe(pt("#risk")):null,Qt=qe=>qe.toFixed(1),Le=(qe,Vn,Ln,Fe=6)=>`<rect class="fm ${Ln}" x="${Qt(qe-Fe/2)}" y="${Qt(Vn-Fe/2)}" width="${Fe}" height="${Fe}"/>`,de=`M${Qt(K-jt)} ${Qt(Y)}H${Qt(rt+Mt)}L${Qt(rt)} ${Qt(Y+Mt)}V${Qt(ae[0])}M${Qt(rt)} ${Qt(ae[1])}V${Qt(ct-Mt)}L${Qt(rt+Mt)} ${Qt(ct)}H${Qt(K-kt)}`,tn=`M${Qt(K+jt)} ${Qt(Y)}H${Qt(tt-Mt)}L${Qt(tt)} ${Qt(Y+Mt)}`+(Te?`V${Qt(Te[0])}M${Qt(tt)} ${Qt(Te[1])}`:"")+`V${Qt(ct-Mt)}L${Qt(tt-Mt)} ${Qt(ct)}H${Qt(K+kt)}`,fi=[Le(K-jt,Y,""),Le(K+jt,Y,"st"),Le(K-kt,ct,""),Le(K+kt,ct,"st"),Le(rt,ae[0],""),Le(rt,ae[1],""),Le(rt+Mt,Y,"",4),Le(rt,ct-Mt,"",4),Le(tt-Mt,Y,"st",4),Le(tt,ct-Mt,"st",4),...Te?[Le(tt,Te[0],"st"),Le(tt,Te[1],"st")]:[Le(tt,(ae[0]+ae[1])/2,"st",4)]];C.setAttribute("viewBox",`0 0 ${O} ${H}`),C.innerHTML=`<path class="fl" d="${de}"/><path class="fl st" d="${tn}"/>${fi.join("")}`,C.setAttribute("class",`hud-frame ${r.phase==="result"&&r.result?r.result.status:""}`)}let L=0,N=0,k=!1;function V(){L++,h.mode="none";let C=re;C.uGlow.value=0,C.uDefAmp.value=0,C.uShake.value=0,C.uScanX.value=-1e5,C.uReveal.value=1e5,C.uScanColor.value.copy(nf),s.className="vignette",s.style.opacity=""}function W(C){let O=new An().setFromObject(C.group);return{min:O.min.x,max:O.max.x}}async function X(C,O=1.5){let H=L,F=W(C);re.uReveal.value=F.min,await Ke(O,P=>H===L&&(re.uReveal.value=So(F.min-2,F.max+4,P)),Mn.inOut),H===L&&(re.uReveal.value=1e5)}function it(...C){pt("#crumbs").innerHTML=C.map((O,H)=>H===C.length-1&&H>0?`<b>${O}</b>`:O).join("<i>/</i>")}async function $(C,O={}){if(C===r.screen&&!O.force){C==="theory"&&O.chapter&&Re(O.chapter);return}let H=++N,F=r.screen;if(C==="theory"&&F==="build"&&r.phase==="result"?r.returnResult=!0:C!=="build"&&(r.returnResult=!1),r.screen=C,C==="theory"&&F!=="theory"&&(r.backTo=["library","build","locations"].includes(F)?F:"menu"),bo(".screen").forEach(P=>P.classList.toggle("active",P.id===`scr-${C}`)),pt("#head").classList.toggle("hidden",!["locations","library","theory"].includes(C)),pt("#settings").classList.remove("show"),Tt(),C!=="build"&&(r.phase="setup",V(),re.uViz.value=0),C==="menu")$t(),await _t("menu",F,H);else if(C==="locations")he(),await _t("locations",F,H);else if(C==="library")et(),await _t("library",F,H);else if(C==="theory")r.theoryId=O.chapter||r.theoryId,At(),i.setInteractive(!1),i.setOrbit(.03);else if(C==="build"){let P=r.returnResult&&F==="theory"&&r.result&&r.bridgeId;r.returnResult=!1,zt(),await _t("build",F,H),P&&H===N&&ut()}S()}function ut(){let C=r.result,O=cr(r.loadId);r.phase="result",pt("#build-left").classList.add("locked"),pt("#build-right").classList.add("away"),I(),ht(C,hi(r.locId),Pn(r.bridgeId),O),pt("#result").classList.remove("hidden"),pt("#risk").classList.remove("hidden"),h.mode=C.status,h.t0=Ue.now-5,re.uDefAmp.value=r.resultAmp||0,i.world.startTraffic(O.id),C.status==="fail"&&(i.world.traffic.speedK=0),S()}async function _t(C,O,H=N){let F,P;if(C==="menu")F=l("strait"),F.setBridge("suspension",1,Pn("suspension").color),F.setSurface("road"),F.startTraffic("cars"),P=tc;else if(C==="locations")F=l(r.locId),F.clearBridge(),P=F.view||{pos:F.cam.pos.clone().sub(F.cam.target).multiplyScalar(1.12).add(F.cam.target),target:F.cam.target};else if(C==="library"){F=c();let K=Pn(r.libBridge);F.setBridge(K.id,K.color),re.uViz.value=r.libForces?2:0,P={pos:F.cam.pos,target:new D(0,F.D*.75,0)}}else{if(F=l(r.locId),r.bridgeId){let K=Pn(r.bridgeId);F.setBridge(K.id,Zi(F.loc,K).spans,K.color)}else F.clearBridge();F.setSurface(r.loadId==="rail"?"rail":"road"),P=v(1,F)}if(i.world===F)F.applySpan?.(),i.flyTo(P.pos,P.target,1.6),+n.style.opacity>0&&y(0,.4);else if(k=!0,O!==null&&await y(1,.3),H!==N||(i.setWorld(F,P),S(),i.snapShift(),await y(0,.6),k=!1,H!==N))return;i.setOrbit(C==="library"?.07:C==="locations"?.025:0),i.setSway(C==="menu"?.14:0,46),i.setInteractive(C!=="menu"&&!t)}function Tt(){$t()}function $t(){let C=Object.keys(r.progress).length,O='<span class="sep">/</span>';pt("#menu-stats").innerHTML=`${_()}${O}\u0417\u0432\u0451\u0437\u0434\u044B <b>${g()}/${qi.length*3}</b>${O}\u041B\u043E\u043A\u0430\u0446\u0438\u0438 <b>${C}/${qi.length}</b>${O}\u0422\u0435\u043E\u0440\u0438\u044F <b>${r.read.size}/${xs.length}</b>`}function he(){it("\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E","\u0412\u044B\u0431\u043E\u0440 \u043B\u043E\u043A\u0430\u0446\u0438\u0438"),pt("#loc-list").innerHTML=qi.map((C,O)=>`
      <div class="row ${C.id===r.locId?"active":""}" data-act="loc" data-id="${C.id}">
        <span class="row-ic">${Be(C.icon)}</span>
        <div class="row-main">
          <div class="row-num">${zh(O)}</div>
          <div class="row-title">${C.name}</div>
          <div class="row-desc"><div><p class="caps">${C.brief}</p></div></div>
        </div>
        <div class="row-meta"><span>${Ot(C.span)} <span class="nc">\u043C</span></span>${sf(r.progress[C.id]||0)}</div>
      </div>`).join(""),ue()}function ue(){let C=hi(r.locId),O=C.maxPiers===0?"\u043D\u0435\u043B\u044C\u0437\u044F":`\u0434\u043E ${C.maxPiers}`;pt("#loc-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</div>
        <h2 class="props-title">${C.name}</h2>
        <div class="props-sub props-split"><span>${C.region}</span><span class="nw">\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C${uv(C.difficulty)}</span></div>
      </div>
      <div class="props-body">
        <div class="sec">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438</div>
        ${ze("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",Ot(C.span),"\u043C")}
        ${ze("\u0412\u044B\u0441\u043E\u0442\u0430 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439",Ot(C.height,C.height<10?1:0),"\u043C")}
        ${ze("\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0442\u0435\u0447\u0435\u043D\u0438\u044F",vs(C.flow),"\u043C/\u0441")}
        ${ze("\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440",Ot(C.wind),"\u043C/\u0441")}
        ${ze("\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?Ot(C.seismic):"\u043D\u0435\u0442",C.seismic?ei(C.seismic,Ji):"")}
        ${ze("\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F",Xi[C.ground].short)}
        ${ze("\u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",O,"",{cls:C.maxPiers===0?"bad":""})}
        ${ze("\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",C.fairway?Ot(C.fairway):"\u043D\u0435\u0442",C.fairway?"\u043C":"")}
        <div class="sec">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div>
        <p class="txt">${C.task}</p>
      </div>`}async function Kt(C){C===r.locId&&i.world?.id===C||(r.locId=C,r.bridgeId=null,bo("#loc-list .row").forEach(O=>O.classList.toggle("active",O.dataset.id===C)),ue(),await _t("locations",r.screen))}function et(){pt("#lib-list").innerHTML=lr.map((C,O)=>`
      <div class="row ${C.id===r.libBridge?"active":""}" data-act="lib" data-id="${C.id}">
        <span class="row-ic">${Be(C.icon)}</span>
        <div class="row-main">
          <div class="row-num">${zh(O)}</div>
          <div class="row-title">${C.name}</div>
          <div class="row-desc"><div><p class="caps">${C.summary}</p></div></div>
        </div>
        <div class="row-meta"><span>${C.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${Ot(C.maxSpan)} <span class="nc">\u043C</span>`}</span></div>
      </div>`).join(""),nt()}function nt(){let C=Pn(r.libBridge),O=lr.indexOf(C);it("\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043C\u043E\u0441\u0442\u043E\u0432",C.name);let H=C.floating?1:Math.log10(C.maxSpan/30)/Math.log10(2e3/30);pt("#lib-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041C\u043E\u0434\u0435\u043B\u044C ${zh(O).slice(0,2)} / ${String(lr.length).padStart(2,"0")}</div>
        <h2 class="props-title sm">${C.full}</h2>
        <div class="props-sub">${C.material}</div>
        <div class="check-row ${r.libForces?"on":""}" data-act="lib-forces"><span class="box">${Be("check")}</span>\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439</div>
        <div class="legend-in ${r.libForces?"":"hidden"}" id="lib-legend">
          <span><i class="sw" style="background:var(--compress)"></i>\u0421\u0436\u0430\u0442\u0438\u0435</span>
          <span><i class="sw" style="background:var(--tension)"></i>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>
          <span><i class="sw" style="background:linear-gradient(90deg,var(--tension),#8c99a8,var(--compress))"></i>\u0418\u0437\u0433\u0438\u0431</span>
          <span><i class="sw" style="background:#8c99a8"></i>\u0411\u0435\u0437 \u0443\u0441\u0438\u043B\u0438\u0439</span>
        </div>
      </div>
      <div class="props-body">
        <div class="sec">\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438</div>
        ${ze("\u041C\u0430\u043A\u0441. \u043F\u0440\u043E\u043B\u0451\u0442",C.floating?"\u043B\u044E\u0431\u043E\u0439":Ot(C.maxSpan),C.floating?"":"\u043C",{bar:H})}
        ${ze("\u041D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C",Ot(C.capacity),"\u043A\u041D/\u043C",{bar:C.capacity/90})}
        ${ze("\u0412\u0435\u0442\u0440\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",Ot(C.windLimit),"\u043C/\u0441",{bar:C.windLimit/50})}
        ${ze("\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",Ot(C.seismicLimit,Number.isInteger(C.seismicLimit)?0:1),ei(C.seismicLimit,Ji),{bar:C.seismicLimit/9})}
        ${ze("\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C 1 \u043C",Ot(C.costPerM,1),"\u043C\u043B\u043D \u20BD",{bar:C.costPerM/4.5})}
        <div class="sec">\u0414\u043E\u0441\u0442\u043E\u0438\u043D\u0441\u0442\u0432\u0430</div>
        <ul class="plist">${C.pros.map(F=>`<li>${F}</li>`).join("")}</ul>
        <div class="sec">\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F</div>
        <ul class="plist minus">${C.cons.map(F=>`<li>${F}</li>`).join("")}</ul>
        <div class="sec">\u041F\u0440\u0438\u043C\u0435\u0440\u044B</div>
        <p class="txt">${C.examples.join(" \xB7 ")}</p>
      </div>`}async function bt(C){r.libBridge=C,bo("#lib-list .row").forEach(P=>P.classList.toggle("active",P.dataset.id===C)),nt();let O=c(),H=Pn(C),F=O.setBridge(C,H.color);i.flyTo(O.cam.pos.clone().applyAxisAngle(new D(0,1,0),0),new D(0,O.D*.75,0),1.2),await X(F,1.3)}function Nt(){r.libForces=!r.libForces,re.uViz.value=r.libForces?2:0,pt("#lib-details .check-row")?.classList.toggle("on",r.libForces),pt("#lib-legend")?.classList.toggle("hidden",!r.libForces)}function At(){pt("#th-list").innerHTML=xs.map((C,O)=>`
      <div class="ch-tile ${C.id===r.theoryId?"active":""}" data-act="chapter" data-id="${C.id}">
        ${r.read.has(C.id)?`<span class="ch-done">${Be("check")}</span>`:""}
        ${Be(C.icon)}
        <div class="ch-num">\u0413\u043B\u0430\u0432\u0430 ${Ql[O]}</div>
        <div class="ch-name">${C.title}</div>
      </div>`).join(""),Gt()}function Gt(){let C=$l(r.theoryId),O=xs.indexOf(C);it("\u0422\u0435\u043E\u0440\u0438\u044F",`\u0413\u043B\u0430\u0432\u0430 ${Ql[O]}`),pt("#th-article").innerHTML=`
      <div class="article-head"><div class="ch">\u0413\u043B\u0430\u0432\u0430 ${Ql[O]}</div><h1>${C.title}</h1></div>
      <div class="article-body">
        <div class="meta"><span>${C.minutes} \u043C\u0438\u043D \u0447\u0442\u0435\u043D\u0438\u044F</span><span>${r.read.has(C.id)?"\u0413\u043B\u0430\u0432\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u0432\u0435\u0442\u044C\u0442\u0435 \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441 \u0441\u043F\u0440\u0430\u0432\u0430"}</span></div>
        <p class="lead">${C.lead}</p>${C.body}
      </div>`,pt("#th-article").scrollTop=0;let H=xs[(O+1)%xs.length];pt("#th-next").dataset.id=H.id;let F=C.quiz,P=r.quiz[C.id];pt("#th-side").innerHTML=`
      <div class="props-head"><div class="kicker">\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0431\u044F</div><h2 class="props-title">\u0422\u0435\u0441\u0442</h2><div class="props-sub">\u0413\u043B\u0430\u0432\u0430 ${Ql[O]} \xB7 \u043E\u0434\u0438\u043D \u0432\u043E\u043F\u0440\u043E\u0441</div></div>
      <div class="props-body">
        <div class="quiz-q">${F.q}</div>
        <div class="quiz-opts ${P===F.answer?"done":""}">${F.options.map((q,K)=>{let rt="";return P!==void 0&&(rt=K===P?P===F.answer?"right":"wrong":""),`<div class="opt ${rt}" data-act="quiz" data-i="${K}"><span class="dot"></span>${q}</div>`}).join("")}</div>
        <div class="quiz-res">${P===void 0?"":P===F.answer?'<span class="ok">\u0412\u0435\u0440\u043D\u043E \u2014 \u0433\u043B\u0430\u0432\u0430 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u0430</span>':'<span class="no">\u041D\u0435\u0432\u0435\u0440\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0447\u0438\u0442\u0430\u0439\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043E\u0442\u0432\u0435\u0442</span>'}</div>
        <div class="sec">\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u043D\u044F\u0442\u0438\u044F</div>
        <div class="gloss">${pv.map(([q,K])=>`<div><b>${q}</b>${K}</div>`).join("")}</div>
      </div>`}function Re(C){r.theoryId=C,At()}function U(C){let O=$l(r.theoryId);r.quiz[O.id]!==O.quiz.answer&&(r.quiz[O.id]=C,C===O.quiz.answer&&r.read.add(O.id),At())}function oe(){let C=kh.find(F=>F.id===r.setCat);pt("#set-crumb").textContent=C.name,pt("#set-cats").innerHTML=kh.map(F=>`<div class="set-cat ${F.id===C.id?"active":""}" data-act="set-cat" data-id="${F.id}"><div class="cat-ic">${Be(F.icon)}</div><div class="cat-t">${F.name}</div><p class="caps">${F.desc}</p></div>`).join(""),pt("#set-rows").innerHTML=C.rows.map((F,P)=>{let q,K="";return F.type==="select"?(q=`<span>${F.opts[F.v]}</span><span class="caret"></span>`,K="set-cycle"):F.type==="range"?q=`<span class="range"><i style="width:${F.v*100}%"></i><b style="left:${F.v*100}%"></b></span><span>${Math.round(F.v*100)}%</span>`:F.type==="check"?(q=`<span>${F.v?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"}</span><span class="box ${F.v?"on":""}">${Be("check")}</span>`,K="set-check"):q=`<span>${F.v}</span>`,`<div class="set-row" ${K?`data-act="${K}" data-i="${P}"`:""}><div class="sl">${F.k}</div><div class="sv">${q}</div></div>`}).join("");let[O,...H]=C.info;pt("#set-info").innerHTML=`<div class="kicker">\u041F\u0440\u043E \u044D\u0442\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443</div><h3>${O}</h3>${H.map(F=>`<p class="caps">${F}</p>`).join("")}`}function zt(){let C=hi(r.locId);(!r.loadId||r.lastLoc!==C.id)&&(r.loadId=C.recommendedLoad),r.lastLoc=C.id,r.phase="setup",r.stressMap=!1,V(),re.uViz.value=0,pt("#result").classList.add("hidden"),pt("#risk").classList.add("hidden"),pt("#stress-legend").classList.add("hidden"),pt("#build-left").classList.remove("locked"),pt("#build-right").classList.remove("away"),I()}let Ut=()=>r.bridgeId?r.phase==="setup"?3:4:2;function wt(){let C=Ut();pt("#hud-top").innerHTML=`<div class="hud-loc">${hi(r.locId).name}</div><div class="stages">${fv.map((O,H)=>{let F=H+1;return`<div class="stage-seg ${F<C||F===4&&r.phase==="result"?"done":F===C?"cur":""}"><i></i><span>${O}</span></div>`}).join("")}</div>`}function te(){wt();let C=hi(r.locId),O=`<span class="cb">${Be("check")}</span>`,H,F;if(r.phase==="setup"){let P=r.bridgeId&&Pn(r.bridgeId),q=cr(r.loadId),K=Yi.find(tt=>tt.id===r.intensity);H=`\u042D\u0442\u0430\u043F ${Ut()}`,F=`<ul class="tasks">${[["done",`\u041B\u043E\u043A\u0430\u0446\u0438\u044F: <b>${C.name}</b>`,'data-act="go" data-to="locations"'],[P?"done":"cur",P?`\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430: <b>${P.name}</b>`:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430"],[P?"cur":"",`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430: <b>${q.short} \xB7 ${K.name}</b>`],["","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0440\u0430\u0441\u0447\u0451\u0442"]].map(([tt,Y,ct=""])=>`<li class="${tt}" ${ct}>${O}<span>${Y}</span></li>`).join("")}</ul>
        <div class="stage-task"><div class="kicker">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div><p class="txt">${C.task}</p></div>`}else{H=r.phase==="calc"?"\u042D\u0442\u0430\u043F 4 \xB7 \u0420\u0430\u0441\u0447\u0451\u0442":"\u042D\u0442\u0430\u043F 4 \xB7 \u0418\u0442\u043E\u0433";let P=r.phase==="result";F=`<ul class="tasks">${of.map(q=>`<li class="cs ${P?"done":""}">${O}<span>${q}</span></li>`).join("")}</ul>`,P&&r.result&&(F+=`<div class="stage-res">\u0418\u0442\u043E\u0433<b class="st-${r.result.status}">${r.result.short||hr[r.result.status].short}</b></div>`)}pt("#stepper").innerHTML=`<div class="tab">${H}</div><div class="cf">${F}</div>`,r.screen==="build"&&M()}function mt(){pt("#bridge-grid").innerHTML=lr.map(C=>`<div class="tool ${C.id===r.bridgeId?"active":""}" data-act="bridge" data-id="${C.id}" data-name="${C.name}">${Be(C.icon)}</div>`).join(""),Vt()}function Vt(){let C=r.bridgeId&&Pn(r.bridgeId),O=pt("#tool-name");O.className=`tool-name ${C?"":"none"}`,O.innerHTML=C?`<div class="tn">${C.name}</div><div class="kicker ts">${C.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${Ot(C.maxSpan)} <span class="nc">\u043C</span>`}</div>`:'<div class="tn">\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D</div>'}function Ee(){let C=hi(r.locId),O=(H,F,P)=>`<div class="hud-chip">${Be(H)}<div>${F}<b>${P}</b></div></div>`;pt("#hud-chips").innerHTML=O("span","\u0428\u0438\u0440\u0438\u043D\u0430",`${Ot(C.span)} <span class="nc">\u043C</span>`)+O("wind","\u0412\u0435\u0442\u0435\u0440",`${Ot(C.wind)} <span class="nc">\u043C/\u0441</span>`)+O("quake","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?`${C.seismic} <span class="nc">${ei(C.seismic,Ji)}</span>`:"\u043D\u0435\u0442")+O("ground","\u0413\u0440\u0443\u043D\u0442",Xi[C.ground].short),pt("#hud-chips").classList.toggle("hidden",r.phase!=="setup")}function Rt(){let C=r.bridgeId&&Pn(r.bridgeId),O=cr(r.loadId),H=Yi.find(q=>q.id===r.intensity),F=(q,K)=>`<div class="ctrl-side ${q}">${K}</div>`,P;if(r.phase==="setup")P=F("l",C?`\u041C\u043E\u0441\u0442 <b>${C.name}</b>`:"\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D")+`<div class="ctrl-main"><button class="hud-btn primary big" id="btn-calc" data-act="calc" ${C?"":"disabled"}>${Be("calc")}\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C</button></div>`+F("r",`<span class="nc">q</span> = <b>${Ot(O.q*O.dyn*H.k,1)}</b> <span class="nc">\u043A\u041D/\u043C</span>`);else if(r.phase==="calc")P=F("l",`${C.name} \xB7 ${O.short}`)+'<div class="ctrl-main"><div class="prog"><div class="prog-top"><span id="calc-title">\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438</span><b id="calc-pct">0%</b></div><div class="bar"><i id="calc-bar" style="width:0"></i></div></div></div>'+F("r",'<span class="nc">u</span> = <span class="u-val" id="g-val">0%</span>');else{let q=r.result,K=q.status==="fail",rt=(tt,Y,ct,Mt="")=>`<button class="hud-btn" data-act="${tt}" ${Mt}>${Be(Y)}${ct}</button>`;P=`<div class="ctrl-main">${K?"":rt("edit","back","\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442")}${rt("stress","stress","\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439",'id="btn-stress"')}${rt("retry","reset","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C")}${rt("res-theory","book","\u0422\u0435\u043E\u0440\u0438\u044F",`data-id="${q.worst.theory}"`)}${K?`<button class="hud-btn primary" data-act="edit">${Be("back")}\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442</button>`:`<button class="hud-btn primary" data-act="next-loc">\u0414\u0430\u043B\u0435\u0435${Be("next")}</button>`}</div>`}pt("#ctrl").innerHTML=P}function I(){te(),mt(),w(),Ee(),Rt(),pt("#place-hint").classList.toggle("hidden",!!r.bridgeId)}function w(){let C=hi(r.locId),O=cr(r.loadId),H=Yi.find(P=>P.id===r.intensity),F=O.q*O.dyn*H.k;pt("#build-right").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</h2>
        <div class="props-sub">${O.name}</div>
      </div>
      <div class="props-body">
        <div class="sec">\u0422\u0438\u043F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</div>
        <div class="loads">${Th.map(P=>`<div class="load-opt ${P.id===r.loadId?"active":""}" data-act="load" data-id="${P.id}">${Be(P.icon)}<span>${P.short}</span><small>${P.q} <span class="nc">\u043A\u041D/\u043C</span></small></div>`).join("")}</div>
        <div class="sec">\u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F</div>
        <div class="seg">${Yi.map(P=>`<button class="seg-opt ${P.id===r.intensity?"active":""}" data-act="intensity" data-id="${P.id}">${P.name}</button>`).join("")}</div>
        <div class="sec">\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        ${ze('\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 <span class="nc">q</span>',Ot(F,1),"\u043A\u041D/\u043C",{cls:"hi"})}
        <p class="q-note">${O.note}</p>
        <div class="sec">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u043B\u043E\u043A\u0430\u0446\u0438\u0438</div>
        ${ze("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",Ot(C.span),"\u043C")}
        ${ze("\u0412\u0435\u0442\u0435\u0440",Ot(C.wind),"\u043C/\u0441")}
        ${ze("\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?Ot(C.seismic):"\u043D\u0435\u0442",C.seismic?ei(C.seismic,Ji):"")}
        ${ze("\u0413\u0440\u0443\u043D\u0442",Xi[C.ground].short)}
        ${ze("\u0422\u0435\u0447\u0435\u043D\u0438\u0435",vs(C.flow),"\u043C/\u0441")}
        ${ze("\u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",C.maxPiers?`\u0434\u043E ${C.maxPiers}`:"\u043D\u0435\u043B\u044C\u0437\u044F","",{cls:C.maxPiers?"":"bad"})}
      </div>`}async function G(C){if(r.phase!=="setup")return;r.bridgeId=C,bo("#bridge-grid .tool").forEach(q=>q.classList.toggle("active",q.dataset.id===C)),Vt(),te(),Rt(),pt("#place-hint").classList.add("hidden"),w();let O=i.world,H=Pn(C),F=O.setBridge(C,Zi(O.loc,H).spans,H.color);O.setSurface(r.loadId==="rail"?"rail":"road");let P=v();i.flyTo(P.pos,P.target,1.4),await X(F,1.6)}function Q(C){r.phase==="setup"&&(r.loadId=C,i.world.setSurface?.(C==="rail"?"rail":"road"),w(),te(),Rt())}function st(C){r.phase==="setup"&&(r.intensity=C,w(),te(),Rt())}async function j(){if(!r.bridgeId||u)return;u=!0;let C=hi(r.locId),O=Pn(r.bridgeId),H=cr(r.loadId),F=Fd(C,O,H,r.intensity),P=i.world,q=P.bridge;r.phase="calc",r.result=F,r.stressMap=!1,V(),re.uViz.value=0,P.traffic.clear(),pt("#result").classList.add("hidden"),pt("#risk").classList.add("hidden"),pt("#stress-legend").classList.add("hidden"),pt("#build-left").classList.add("locked"),pt("#build-right").classList.add("away"),te(),Ee(),Rt(),S();let K=bo("#stepper .cs"),rt=pt("#calc-bar"),tt=pt("#calc-pct"),Y=pt("#calc-title"),ct=pt("#g-val"),Mt=de=>{rt.style.width=`${(de*100).toFixed(1)}%`,tt.textContent=`${Math.round(de*100)}%`;let tn=de*of.length;K.forEach((fi,qe)=>{fi.classList.toggle("done",qe<Math.floor(tn)||de>=1),fi.classList.toggle("run",qe===Math.floor(tn)&&de<1)})},jt=de=>{ct.textContent=rf(de),ct.style.color=dv(de)},kt=v(.95),Qe=kt.pos;i.setOrbit(0),i.flyTo(Qe,kt.target,2.4);let ae=W(q);for(let de=0;de<2;de++)await Ke(1.35,tn=>{re.uScanX.value=So(ae.min-6,ae.max+6,tn),Mt((de+tn)/2*.45),jt(F.maxU*.25*((de+tn)/2))},Mn.linear);re.uScanX.value=-1e5,Y.textContent="\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439",P.startTraffic(H.id);let ni=(q.spanB-q.spanA)/q.spans,Te=F.checks.find(de=>de.id==="stiffness").u,Qt=Math.min(Te,1)*ni*.006,Le=xr(F.maxU-.5,.7,2.6)*ni*.028;if(await Ke(3.2,de=>{re.uDefAmp.value=Qt*Math.min(1,de*1.4),Mt(.45+.55*de),jt(F.maxU*(.25+.75*Mn.inOut(de)))},Mn.linear),Mt(1),jt(F.maxU),Y.textContent="\u0420\u0430\u0441\u0447\u0451\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",r.phase="result",te(),F.status==="fail"){h.mode="fail",h.t0=Ue.now,pt("#vignette").className="vignette fail";let de=L;Ke(1.8,tn=>de===L&&(re.uDefAmp.value=So(Qt,Le,tn)),Mn.outBack),r.resultAmp=Le}else r.resultAmp=Qt,h.mode=F.status,h.t0=Ue.now,pt("#vignette").className=`vignette ${F.status==="ok"?"ok":""}`;F.stars>(r.progress[C.id]||0)&&(r.progress[C.id]=F.stars,p(),Tt()),await Ke(.5,()=>{}),ht(F,C,O,H),Rt(),pt("#result").classList.remove("hidden"),pt("#risk").classList.remove("hidden"),S(),u=!1}function Lt(C,O,H,F){let P=[];for(let q of[...C.checks].filter(K=>K.u>1).sort((K,rt)=>rt.u-K.u)){let K="";q.id==="span"?K=O.maxPiers===0?"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C: \u0430\u0440\u043E\u0447\u043D\u044B\u0439, \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u0438\u043B\u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442.":"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\xF3\u043B\u044C\u0448\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":q.id==="strength"?K=F.id==="rail"?"\u0414\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432 \u043D\u0443\u0436\u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u2014 \u0444\u0435\u0440\u043C\u0430 \u0438\u043B\u0438 \u0431\u0430\u043B\u043A\u0430.":"\u0421\u043D\u0438\u0437\u0438\u0442\u044C \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E.":q.id==="stiffness"?K="\u041D\u0443\u0436\u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u0444\u0435\u0440\u043C\u0430 \u0438\u043B\u0438 \u0430\u0440\u043A\u0430.":q.id==="wind"?K="\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u0443\u044E \u0441\u0445\u0435\u043C\u0443 \u2014 \u0444\u0435\u0440\u043C\u0443 \u0438\u043B\u0438 \u0430\u0440\u043A\u0443.":q.id==="seismic"?K="\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u0441\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C\u044E.":q.id==="ground"?K=H.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u0433\u043E\u0434\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u044B \u043D\u0430 \u043C\u0430\u043B\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u0435.":H.needsRock?"\u0410\u0440\u043A\u0435 \u043D\u0443\u0436\u043D\u044B \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0431\u0435\u0437\u0440\u0430\u0441\u043F\u043E\u0440\u043D\u0443\u044E \u0441\u0445\u0435\u043C\u0443.":"\u0423\u0431\u0440\u0430\u0442\u044C \u043E\u043F\u043E\u0440\u044B \u0438\u0437 \u0440\u0443\u0441\u043B\u0430 \u2014 \u043D\u0443\u0436\u0435\u043D \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442.":q.id==="fairway"&&(K=H.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0440\u0443\u0441\u043B\u043E \u2014 \u043D\u0443\u0436\u0435\u043D \u043C\u043E\u0441\u0442 \u0441 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0430\u0434 \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440\u043E\u043C.":"\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442\u044C \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u2014 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435."),K&&!P.includes(K)&&P.push(K)}return P.slice(0,2)}function ht(C,O,H,F){let P={label:C.title||hr[C.status].label,short:C.short||hr[C.status].short},q=[...C.checks].sort((Y,ct)=>ct.u-Y.u),K=C.checks.filter(Y=>Y.u<=1).length,rt=C.checks.length;pt("#result").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title st-${C.status}">${P.short}</h2>
        <div class="props-sub">${H.full}<br><b>${O.name}</b></div>
      </div>
      <div class="sum"><div class="sum-row"><span>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ${K} \u0438\u0437 ${rt}</span><span>[${Math.round(K/rt*100)}%]</span></div><div class="bar"><i style="width:${K/rt*100}%;background:${K===rt?"var(--teal)":"var(--blue)"}"></i></div></div>
      <div class="props-body">${q.map(Y=>{let ct=Y.u>1?"fail":Y.u>.8?"warn":"ok";return`<div class="chk ${ct}"><div class="chk-row">${Be(ct==="fail"?"close":ct==="warn"?"warning":"check")}${Y.name}<span class="pct">${rf(Y.u)}</span></div><div class="bar"><i style="width:${Math.min(100,Y.u/1.25*100)}%"></i></div><div class="chk-txt">${ct==="fail"?Y.fail:Y.text}</div></div>`}).join("")}</div>`;let tt=pt("#risk");tt.className=`risk ${C.status}`,C.status==="fail"?tt.innerHTML=`<div class="tab r">\u0420\u0438\u0441\u043A\u0438</div><div class="cf cf-l">
        <div class="r-title">${P.label}</div>
        <h4>\u0427\u0442\u043E \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442</h4><p>${C.verdict}</p>
        <h4>\u0427\u0442\u043E \u043C\u043E\u0436\u043D\u043E \u0441\u0434\u0435\u043B\u0430\u0442\u044C</h4><ul>${Lt(C,O,H,F).map(Y=>`<li>${Y}</li>`).join("")}</ul></div>`:tt.innerHTML=`<div class="tab r">\u0418\u0442\u043E\u0433</div><div class="cf cf-l">
        <div class="r-title">${P.label}</div>
        ${sf(C.stars)}
        <p>${C.verdict}</p>
        <div class="kpi3">
          <div><div class="v">${Ot(C.safety,2)}</div><div class="k">\u0417\u0430\u043F\u0430\u0441 K</div></div>
          <div><div class="v">${Ot(C.q,1)}</div><div class="k"><span class="nc">q, \u043A\u041D/\u043C</span></div></div>
          <div><div class="v">${Od(C.cost).replace(" \u20BD","")}</div><div class="k">\u0421\u043C\u0435\u0442\u0430, \u20BD</div></div>
        </div></div>`}function Ct(){r.stressMap=!r.stressMap,re.uViz.value=r.stressMap?1:0,re.uStressScale.value=xr(r.result?.maxU??.6,.35,1.4),pt("#stress-legend").classList.toggle("hidden",!r.stressMap),pt("#btn-stress")?.classList.toggle("on",r.stressMap)}function Pt(){r.phase="setup",r.stressMap=!1,V(),re.uViz.value=0,i.world.traffic.clear(),pt("#result").classList.add("hidden"),pt("#risk").classList.add("hidden"),pt("#stress-legend").classList.add("hidden"),pt("#build-left").classList.remove("locked"),pt("#build-right").classList.remove("away"),I();let C=v();i.flyTo(C.pos,C.target,1.6),S()}function at(){let C=qi.findIndex(O=>O.id===r.locId);r.locId=qi[(C+1)%qi.length].id,r.bridgeId=null,$("locations")}function xt(C,O){let H=re,F=i.world?.bridge;if(F?.halo&&(F.halo.visible=H.uGlow.value>.05,H.uInflate.value=xr(i.world.S*.0045,.22,.9)),h.mode==="fail"){s.style.opacity=(.775+.225*Math.sin(O*5.24)).toFixed(3),H.uGlowColor.value.copy(cv),H.uGlow.value=1.5+.8*Math.sin(O*6),H.uShake.value=.3+.2*Math.max(0,1-(O-h.t0)/2);let P=i.world?.traffic;P&&(P.speedK=Math.max(0,P.speedK-C*.7))}else if(h.mode==="warn")H.uGlowColor.value.copy(hv),H.uGlow.value=.45+.25*Math.sin(O*3.5);else if(h.mode==="ok"){let P=O-h.t0;if(H.uGlowColor.value.copy(ef),H.uGlow.value=.18+1.3*Math.exp(-P*1.1),P<1.6&&i.world?.bridge){let q=W(i.world.bridge);H.uScanColor.value.copy(ef),H.uScanX.value=So(q.min-6,q.max+6,P/1.6)}else H.uScanX.value>-1e4&&(H.uScanX.value=-1e5,H.uScanColor.value.copy(nf))}r.stressMap&&h.mode!=="none"&&(H.uGlow.value*=h.mode==="fail"?.2:0)}return window.addEventListener("resize",()=>S()),oe(),{state:r,go:$,update:xt,getWorld:l,getRoom:c,selectLocation:Kt,chooseBridge:G,chooseLoad:Q,setIntensity:st,runCalc:j,toggleStress:Ct,toggleForces:Nt,selectLibBridge:bt,openChapter:Re,answerQuiz:U,backToSetup:Pt,toast:b,fadeTo:y,resetFx:V,isBusy:()=>u}}var lf={pos:new D(-150,52,196),target:new D(-10,112,0)},cf={pos:new D(70,92,330),target:new D(0,128,0)},Ri=i=>document.querySelector(i),mv='<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="M6 3.5 25.5 17l-8.6 1.4 4.9 9.3-3.6 1.9-4.9-9.4L6.6 26z" fill="#fff" stroke="#0b1626" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="ripple"></span>',gv="[data-act]",_v=`<svg class="tc-frame" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
  <path d="M880 0 L908 32 H1920"/><path d="M700 0 L1060 360"/><path d="M1920 300 H1600 L1550 350 V560 L1600 610 H1920"/><path d="M1814 1080 V1040 L1856 998 H1920"/>
</svg><div class="tc-corner tl">\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F 2.0</div><div class="tc-corner bl">2026</div><div class="tc-corner br" id="tc-num">00</div>`;function hf(i,t,{capture:e=!1}={}){let n={done:!1,events:[]},s=A=>n.events.push({t:+Ue.now.toFixed(3),type:A});document.body.insertAdjacentHTML("beforeend",`<div id="cursor">${mv}</div><div id="caption"><div class="cap"><span class="num"></span><span class="txt"></span></div></div><div id="titlecard"><div class="shade"></div>${_v}<div class="tc"></div></div>`),document.body.classList.add("demo");let r=Ri("#cursor"),o=r.querySelector(".ripple"),a={x:window.innerWidth*.62,y:window.innerHeight*.7},l=null,c=()=>{r.style.transform=`translate(${a.x-6}px, ${a.y-4}px)`;let A=document.elementFromPoint(a.x,a.y)?.closest(gv)||null;A!==l&&(l?.classList.remove("is-hover"),A?.classList.add("is-hover"),l=A)},h=A=>{let v=typeof A=="string"?Ri(A):A;if(!v)throw new Error(`demo: \u043D\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 ${A}`);let M=v.getBoundingClientRect();return{el:v,x:M.left+M.width*.5,y:M.top+M.height*.55}};async function u(){r.style.display="block",r.style.opacity="0",c(),await Ke(.4,A=>r.style.opacity=String(A))}async function f(){await Ke(.3,A=>r.style.opacity=String(1-A)),r.style.display="none",l?.classList.remove("is-hover"),l=null}async function p(A,v=.9){let M=typeof A=="object"&&"x"in A?A:h(A),L=a.x,N=a.y,k=M.x-L,V=M.y-N,W=Math.min(80,Math.hypot(k,V)*.15);await Ke(v,X=>{let it=Math.sin(Math.PI*X)*W;a.x=L+k*X+-V/(Math.hypot(k,V)||1)*it,a.y=N+V*X+k/(Math.hypot(k,V)||1)*it,c()},Mn.inOut)}async function g(A,{move:v=.85,pause:M=.25}={}){A&&await p(A,v),await Wt(M);let L=document.elementFromPoint(a.x,a.y)?.closest("[data-act]");if(A){let N=typeof A=="string"?Ri(A):A;if(N&&L!==N&&!N.contains(L)&&!L?.contains(N))throw new Error(`demo: \u043A\u043B\u0438\u043A \u043C\u0438\u043C\u043E ${typeof A=="string"?A:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}`)}l?.classList.add("is-press"),Ke(.45,N=>{o.style.opacity=String(1-N),o.style.transform=`scale(${.4+N*1.1})`},Mn.out),await Wt(.12),l?.classList.remove("is-press"),s("click"),L?.click(),await Wt(.1)}async function _(A,v){let M=Ri("#caption");M.classList.contains("show")&&(M.classList.remove("show"),await Wt(.35)),M.querySelector(".num").textContent=v??"",M.querySelector(".num").style.display=v?"":"none",M.querySelector(".txt").textContent=A,M.classList.add("show")}let m=()=>Ri("#caption").classList.remove("show");async function d(A,v,M="00"){let L=Ri("#titlecard");L.querySelector(".tc").innerHTML=A,Ri("#tc-num").textContent=M,L.classList.add("show"),s("title"),v&&(await Wt(v),L.classList.remove("show"))}async function b(A,v=.1,M=30){let L=Ue.now;for(;!A()&&Ue.now-L<M;)await Wt(v)}async function y(A,v,M){let L=Ri(A),N=L.scrollTop;await Ke(M,k=>L.scrollTop=N+(v-N)*k,Mn.inOut)}let x=Ri("#ui"),T=A=>x.style.opacity=String(A),E=(A,v,M="")=>`<div class="tc-kicker">${A}</div><h1 class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</h1><div class="tc-sub">${v}</div>${M}`;async function S(){T(0),i.go("menu"),await Wt(.2),t.jumpTo(lf.pos,lf.target),t.setOrbit(.03),await d(E("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441","3D-\u0441\u0438\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0430-\u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044F"),4.6),t.flyTo(tc.pos,tc.target,2.2),t.setSway(.14,46),await Wt(.5),await Ke(.8,A=>T(A)),await Wt(.6),await u(),await p('#scr-menu .menu-item[data-to="locations"]',1),await Wt(.6),await p('#scr-menu .menu-item[data-to="theory"]',.6),await Wt(.4),await g('#scr-menu .menu-item[data-to="library"]',{move:.5}),await Wt(.9),_("\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u2014 7 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432","01"),await Wt(1.2),await g('#lib-list .row[data-id="arch"]'),await Wt(2),await g('#lib-list .row[data-id="cable"]'),await Wt(1.6),await g("#lib-details .check-row"),_("\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439: \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435","01"),await Wt(2.2),await g('#lib-list .row[data-id="truss"]'),await Wt(2.4),await g('#lib-list .row[data-id="suspension"]'),await Wt(2),await g("#scr-library .txt-btn.primary"),_("\u0422\u0435\u043E\u0440\u0438\u044F \u0441 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u044F\u043C\u0438 \u0438 \u0442\u0435\u0441\u0442\u0430\u043C\u0438","02"),await Wt(1),await g('#th-list .ch-tile[data-id="forces"]'),await Wt(.8),await p("#th-article",.6),await y("#th-article",380,2.6),await Wt(.4),await g('#th-side .opt[data-i="1"]'),await Wt(1.4),m(),await g("#head .logo-btn",{move:.8}),await Wt(1),await g('#scr-menu .menu-item[data-to="locations"]',{move:.7}),_("6 \u043B\u043E\u043A\u0430\u0446\u0438\u0439 \u0441 \u0440\u0430\u0437\u043D\u043E\u0439 \u0433\u0435\u043E\u0433\u0440\u0430\u0444\u0438\u0435\u0439","03"),await Wt(1.4),await g('#loc-list .row[data-id="strait"]'),await Wt(2.4),await g('#loc-list .row[data-id="river"]'),await Wt(2.4),await g('#loc-list .row[data-id="gorge"]'),await Wt(2.6),await p("#loc-details .prop.bad",.8),await Wt(1),await g("#scr-locations .txt-btn.primary"),await Wt(1),_("\u0412\u044B\u0431\u043E\u0440 \u0442\u0438\u043F\u0430 \u043C\u043E\u0441\u0442\u0430 \u0438 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438","04"),await Wt(.6),await g('#bridge-grid .tool[data-id="beam"]'),await Wt(1.8),await g('#build-right .load-opt[data-id="trucks"]'),await Wt(.6),await g('#build-right .seg-opt[data-id="high"]',{move:.6}),await Wt(.7),await g("#btn-calc"),_("\u0420\u0430\u0441\u0447\u0451\u0442 \u0438 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439","05"),await p({x:window.innerWidth*.5,y:window.innerHeight*.62},1),await b(()=>i.state.phase==="result"&&!i.isBusy()),s("fail"),_("\u041C\u043E\u0441\u0442 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u2014 \u043E\u0442\u043A\u0430\u0437 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D \u043A\u0440\u0430\u0441\u043D\u044B\u043C","05"),await Wt(2.6),await p("#risk .cf",1),await Wt(1.4),await p("#result .chk.fail",.9),await Wt(1.6),await g("#ctrl .hud-btn.primary"),_("\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043D\u0430 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u0430\u0445","06"),await Wt(1.2),await g('#bridge-grid .tool[data-id="arch"]'),await Wt(2.2),await g("#btn-calc"),await p({x:window.innerWidth*.48,y:window.innerHeight*.66},1),await b(()=>i.state.phase==="result"&&!i.isBusy()),s("success"),_("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430 \u2014 \u043E\u0446\u0435\u043D\u043A\u0430 \u0440\u0435\u0448\u0435\u043D\u0438\u044F","06"),await Wt(3),await g("#btn-stress"),_("\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439 \u0432 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u0445 \u043C\u043E\u0441\u0442\u0430","07"),t.setOrbit(-.035),await Wt(3.6),await f(),m(),await Ke(.8,A=>T(1-A)),i.go("menu"),await Wt(1),t.setOrbit(.025),t.flyTo(cf.pos,cf.target,6,Mn.out),await d(E("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441","\u041E\u0442 \u0442\u0435\u043E\u0440\u0438\u0438 \u0434\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u0430",`<div class="feats">
           <span class="feat"><b>6</b>\u043B\u043E\u043A\u0430\u0446\u0438\u0439</span>
           <span class="feat"><b>7</b>\u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432</span>
           <span class="feat"><b>6</b>\u0433\u043B\u0430\u0432 \u0442\u0435\u043E\u0440\u0438\u0438</span>
           <span class="feat"><b>4</b>\u0442\u0438\u043F\u0430 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</span>
         </div>`),0,"08"),await Wt(5),await i.fadeTo(1,1.2),s("end"),n.done=!0}return S().catch(A=>{console.error(A),n.done=!0,n.error=String(A)}),n}var wo=new URLSearchParams(location.search),df=wo.has("demo"),uf=wo.has("capture"),Eo=new Gl(document.getElementById("scene")),vr=af(Eo,{demo:df||wo.has("preset")}),ec=null;function xv(i){wh(i),vr.update(i,Ue.now),Eo.step(i,Ue.now)}function vv(i){for(let t of document.getAnimations()){if(!t.__cap){t.__cap=!0,t.pause(),t.currentTime=0;continue}let e=t.effect?.getComputedTiming().endTime??1/0,n=(t.currentTime||0)+i;Number.isFinite(e)&&n>=e?t.finish():t.currentTime=n}}async function yv(i,t=!0){return wh(i),await new Promise(e=>setTimeout(e,0)),await new Promise(e=>setTimeout(e,0)),vv(i*1e3),vr.update(i,Ue.now),Eo.step(i,Ue.now,t),{t:Ue.now,done:ec?ec.done:!0}}window.MOSTOSTROY={app:vr,engine:Eo,clock:Ue,step:yv,get director(){return ec}};async function Mv(){try{await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1500))])}catch{}if(df)ec=hf(vr,Eo,{capture:uf});else{let i=wo.get("screen"),t=wo.get("loc");t&&(vr.state.locId=t),vr.go(i||"menu")}if(window.MOSTOSTROY.ready=!0,!uf){let i=performance.now(),t=e=>{let n=Math.min(.05,(e-i)/1e3);i=e,xv(n),requestAnimationFrame(t)};requestAnimationFrame(t)}}Mv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
