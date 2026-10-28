(()=>{var li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,$c=1,wu=2;var Xc=1,Ua=2,ci=3,Jn=0,Ye=1,Gn=2,Qn=0,wi=1,uo=2,qc=3,Yc=4,Eu=5,Hi=100,Tu=101,Au=102,Ru=103,Cu=104,Iu=200,Pu=201,Lu=202,Du=203,ea=204,na=205,Uu=206,Nu=207,Fu=208,Ou=209,Bu=210,zu=211,ku=212,Hu=213,Vu=214,Na=0,Fa=1,Oa=2,ls=3,Ba=4,za=5,ka=6,Ha=7,Va=0,Gu=1,Wu=2,Ri=0,Ga=1,Wa=2,$a=3,er=4,Xa=5,qa=6,Ya=7;var Zc=300,ms=301,gs=302,Za=303,Ja=304,fo=306,Gs=1e3,ki=1001,ia=1002,Mn=1003,$u=1004;var po=1005;var Kn=1006,Ka=1007;var $i=1008;var ti=1009,Jc=1010,Kc=1011,nr=1012,ja=1013,Xi=1014,ei=1015,En=1016,Qa=1017,tl=1018,ir=1020,jc=35902,Qc=35899,th=1021,eh=1022,Wn=1023,Ws=1026,sr=1027,el=1028,nl=1029,nh=1030,il=1031;var sl=1033,mo=33776,go=33777,_o=33778,xo=33779,rl=35840,ol=35841,al=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,_l=37813,xl=37814,vl=37815,yl=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,El=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Il=36284,Pl=36285,Ll=36286;var Br=2300,sa=2301,ta=2302,Oc=2400,Bc=2401,zc=2402;var Xu=3200,Dl=3201;var Ul=0,qu=1,Ci="",rn="srgb",cs="srgb-linear",zr="linear",de="srgb";var as=7680;var kc=519,Yu=512,Zu=513,Ju=514,ih=515,Ku=516,ju=517,Qu=518,td=519,Hc=35044;var sh="300 es",Zn=2e3,kr=2001;var ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,Ur=Math.PI/180,$s=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function Rf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cf(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function If(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function Pf(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function Lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nf(i,t){return i+Math.random()*(t-i)}function Ff(i){return i*(.5-Math.random())}function Of(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bf(i){return i*Ur}function zf(i){return i*$s}function kf(i){return(i&i-1)===0&&i!==0}function Hf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var or={DEG2RAD:Ur,RAD2DEG:$s,generateUUID:rr,clamp:Qt,euclideanModulo:rh,mapLinear:Rf,inverseLerp:Cf,lerp:Nr,damp:If,pingpong:Pf,smoothstep:Lf,smootherstep:Df,randInt:Uf,randFloat:Nf,randFloatSpread:Ff,seededRandom:Of,degToRad:Bf,radToDeg:zf,isPowerOfTwo:kf,ceilPowerOfTwo:Hf,floorPowerOfTwo:Vf,setQuaternionFromProperEuler:Gf,normalize:pn,denormalize:Hs},ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*_,b=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let E=Math.sqrt(y),w=Math.atan2(E,d*b);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let v=a*b;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new L,Jh=new hn,Jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],b=s[1],y=s[4],v=s[7],E=s[2],w=s[5],R=s[8];return r[0]=o*_+a*b+l*E,r[3]=o*m+a*y+l*w,r[6]=o*d+a*v+l*R,r[1]=c*_+h*b+u*E,r[4]=c*m+h*y+u*w,r[7]=c*d+h*v+u*R,r[2]=f*_+p*b+g*E,r[5]=f*m+p*y+g*w,r[8]=f*d+p*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uc.makeScale(t,e)),this}rotate(t){return this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uc=new Jt;function oh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ed(){let i=Hr("canvas");return i.style.display="block",i}var Kh={};function Xs(i){i in Kh||(Kh[i]=!0,console.warn(i))}function nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:zr,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ae=Wf();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Hr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dc(s[o].image)):r.push(dc(s[o]))}else r=dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xf=0,fc=new L,gn=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=Kn,o=$i,a=Wn,l=ti,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=rr(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Zc;gn.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,E=(d+1)/2,w=(h+f)/4,R=(u+_)/4,S=(g+m)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=R/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new gn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),Do.subVectors(this.max,Tr),Cs.subVectors(t.a,Tr),Is.subVectors(t.b,Tr),Ps.subVectors(t.c,Tr),Di.subVectors(Is,Cs),Ui.subVectors(Ps,Is),is.subVectors(Cs,Ps);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-is.z,is.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,is.z,0,-is.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-is.y,is.x,0];return!pc(e,Cs,Is,Ps,Do)||(e=[1,0,0,0,1,0,0,0,1],!pc(e,Cs,Is,Ps,Do))?!1:(Uo.crossVectors(Di,Ui),e=[Uo.x,Uo.y,Uo.z],pc(e,Cs,Is,Ps,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new L,new L,new L,new L,new L,new L,new L,new L],Xn=new L,Lo=new bn,Cs=new L,Is=new L,Ps=new L,Di=new L,Ui=new L,is=new L,Tr=new L,Do=new L,Uo=new L,ss=new L;function pc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qf=new bn,Ar=new L,mc=new L,Ei=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(mc)),this.expandByPoint(Ar.copy(t.center).sub(mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vi=new L,gc=new L,No=new L,Ni=new L,_c=new L,Fo=new L,xc=new L,hs=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gc.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Ni.dot(this.direction),l=-Ni.dot(No),c=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gc).addScaledVector(No,f),p}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){_c.subVectors(e,t),Fo.subVectors(n,t),xc.crossVectors(_c,Fo);let o=this.direction.dot(xc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let l=a*this.direction.dot(Fo.crossVectors(Ni,Fo));if(l<0)return null;let c=a*this.direction.dot(_c.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(xc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yf,t,Zf)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(n,Ln),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(n,Ln)),Fi.normalize(),Oo.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=Oo.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=Oo.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=Oo.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],b=n[3],y=n[7],v=n[11],E=n[15],w=s[0],R=s[4],S=s[8],x=s[12],M=s[1],P=s[5],N=s[9],H=s[13],G=s[2],Y=s[6],q=s[10],Q=s[14],Z=s[3],ct=s[7],vt=s[11],At=s[15];return r[0]=o*w+a*M+l*G+c*Z,r[4]=o*R+a*P+l*Y+c*ct,r[8]=o*S+a*N+l*q+c*vt,r[12]=o*x+a*H+l*Q+c*At,r[1]=h*w+u*M+f*G+p*Z,r[5]=h*R+u*P+f*Y+p*ct,r[9]=h*S+u*N+f*q+p*vt,r[13]=h*x+u*H+f*Q+p*At,r[2]=g*w+_*M+m*G+d*Z,r[6]=g*R+_*P+m*Y+d*ct,r[10]=g*S+_*N+m*q+d*vt,r[14]=g*x+_*H+m*Q+d*At,r[3]=b*w+y*M+v*G+E*Z,r[7]=b*R+y*P+v*Y+E*ct,r[11]=b*S+y*N+v*q+E*vt,r[15]=b*x+y*H+v*Q+E*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+_*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],b=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,y=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,v=h*_*c-g*u*c+g*a*p-o*_*p-h*a*d+o*u*d,E=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,w=e*b+n*y+s*v+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=b*R,t[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*d+n*l*d)*R,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*R,t[4]=y*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*R,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*d-e*u*d)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*d+e*a*d)*R,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*R,t[12]=E*R,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,b=l*c,y=l*h,v=l*u,E=n.x,w=n.y,R=n.z;return s[0]=(1-(_+d))*E,s[1]=(p+v)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(f+d))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+y)*R,s[9]=(m-b)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let c=1/r,h=1/o,u=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===kr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Zn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===kr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ls=new L,qn=new fe,Yf=new L(0,0,0),Zf=new L(1,1,1),Fi=new L,Oo=new L,Ln=new L,tu=new fe,eu=new hn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jf=0,nu=new L,Ds=new hn,yi=new fe,Bo=new L,Rr=new L,Kf=new L,jf=new hn,iu=new L(1,0,0),su=new L(0,1,0),ru=new L(0,0,1),ou={type:"added"},Qf={type:"removed"},Us={type:"childadded",child:null},vc={type:"childremoved",child:null},qe=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Sn,n=new hn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bo.copy(t):Bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Rr,Bo,this.up):yi.lookAt(Bo,Rr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(yi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new L(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new L,Mi=new L,yc=new L,bi=new L,Ns=new L,Fs=new L,au=new L,Mc=new L,bc=new L,Sc=new L,wc=new ge,Ec=new ge,Tc=new ge,zi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),Mi.subVectors(n,e),yc.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(Mi),l=Yn.dot(yc),c=Mi.dot(Mi),h=Mi.dot(yc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),wc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),Mi.subVectors(t,e),Yn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Yn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Fs.subVectors(r,n),Mc.subVectors(t,n);let l=Ns.dot(Mc),c=Fs.dot(Mc);if(l<=0&&c<=0)return e.copy(n);bc.subVectors(t,s);let h=Ns.dot(bc),u=Fs.dot(bc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ns,o);Sc.subVectors(t,r);let p=Ns.dot(Sc),g=Fs.dot(Sc);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Fs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return au.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(au,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=rh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ac(o,r,t+1/3),this.g=Ac(o,r,t),this.b=Ac(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ae.workingToColorSpace(cn.copy(this),t),Math.round(Qt(cn.r*255,0,255))*65536+Math.round(Qt(cn.g*255,0,255))*256+Math.round(Qt(cn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=rn){ae.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(zo);let n=Nr(Oi.h,zo.h,e),s=Nr(Oi.s,zo.s,e),r=Nr(Oi.l,zo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new dt;dt.NAMES=id;var tp=0,oi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=wi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Un=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new L,ko=new ut,ep=0,tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hc&&(t.usage=this.usage),t}};var Wr=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},np=0,kn=new fe,Rc=new qe,Os=new L,Dn=new bn,Cr=new bn,Qe=new L,De=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oh(t)?$r:Wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Dn.min,Cr.min),Dn.expandByPoint(Qe),Qe.addVectors(Dn.max,Cr.max),Dn.expandByPoint(Qe)):(Dn.expandByPoint(Cr.min),Dn.expandByPoint(Cr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(t,c),Qe.add(Os)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new L,l[S]=new L;let c=new L,h=new L,u=new L,f=new ut,p=new ut,g=new ut,_=new L,m=new L;function d(S,x,M){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,x),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[S].add(_),a[x].add(_),a[M].add(_),l[S].add(m),l[x].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let S=0,x=b.length;S<x;++S){let M=b[S],P=M.start,N=M.count;for(let H=P,G=P+N;H<G;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let y=new L,v=new L,E=new L,w=new L;function R(S){E.fromBufferAttribute(s,S),w.copy(E);let x=a[S];y.copy(x),y.sub(E.multiplyScalar(E.dot(x))).normalize(),v.crossVectors(w,x);let P=v.dot(l[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,P)}for(let S=0,x=b.length;S<x;++S){let M=b[S],P=M.start,N=M.count;for(let H=P,G=P+N;H<G;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lu=new fe,rs=new hs,Ho=new Ei,cu=new L,Vo=new L,Go=new L,Wo=new L,Cc=new L,$o=new L,hu=new L,Xo=new L,bt=class extends qe{constructor(t=new De,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Cc.fromBufferAttribute(u,t),o?$o.addScaledVector(Cc,h):$o.addScaledVector(Cc.sub(e),h))}e.add($o)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Ho.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ho,cu)===null||rs.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),rs.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,E=y;v<E;v+=3){let w=a.getX(v),R=a.getX(v+1),S=a.getX(v+2);s=qo(this,d,t,n,c,h,u,w,R,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=qo(this,o,t,n,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=b,E=y;v<E;v+=3){let w=v,R=v+1,S=v+2;s=qo(this,d,t,n,c,h,u,w,R,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let b=m,y=m+1,v=m+2;s=qo(this,o,t,n,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ip(i,t,e,n,s,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Jn,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xo);return c<e.near||c>e.far?null:{distance:c,point:Xo.clone(),object:i}}function qo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Vo),i.getVertexPosition(l,Go),i.getVertexPosition(c,Wo);let h=ip(i,t,e,n,Vo,Go,Wo,hu);if(h){let u=new L;zi.getBarycoord(hu,Vo,Go,Wo,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,l,c,u,new ut)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,u,new ut)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};zi.getNormal(Vo,Go,Wo,f.normal),h.face=f,h.barycoord=u}return h}var xe=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,m,d,b,y,v,E,w,R,S,x){let M=v/R,P=E/S,N=v/2,H=E/2,G=w/2,Y=R+1,q=S+1,Q=0,Z=0,ct=new L;for(let vt=0;vt<q;vt++){let At=vt*P-H;for(let Yt=0;Yt<Y;Yt++){let se=Yt*M-N;ct[_]=se*b,ct[m]=At*y,ct[d]=G,c.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[d]=w>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Yt/R),u.push(1-vt/S),Q+=1}}for(let vt=0;vt<S;vt++)for(let At=0;At<R;At++){let Yt=f+At+Y*vt,se=f+At+Y*(vt+1),Me=f+(At+1)+Y*(vt+1),jt=f+(At+1)+Y*vt;l.push(Yt,se,jt),l.push(se,Me,jt),Z+=6}a.addGroup(p,Z,x),p+=Z,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var ni={clone:_s,merge:un},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xr=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new L,uu=new ut,du=new ut,Xe=class extends Xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,uu,du),e.subVectors(du,uu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,zs=1,la=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Bs,zs,t,e);r.layers=this.layers,this.add(r);let o=new Xe(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Bs,zs,t,e);a.layers=this.layers,this.add(a);let l=new Xe(Bs,zs,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Bs,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qr=class extends gn{constructor(t=[],e=ms,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ca=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Qn});r.uniforms.tEquirect.value=e;let o=new bt(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=Kn),new la(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_e=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ap={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ap)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var us=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new dt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jn=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ha=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Mn,h=Mn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new fe,fu=new fe,Yo=[],pu=new bn,lp=new fe,Ir=new bt,Pr=new Ei,Ti=class extends bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),pu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Pr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),fu.multiplyMatrices(n,ks),Ir.matrixWorld=fu,Ir.raycast(t,Yo);for(let o=0,a=Yo.length;o<a;o++){let l=Yo[o];l.instanceId=r,l.object=this,e.push(l)}Yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,el,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ic=new L,cp=new L,hp=new Jt,mn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ic.subVectors(n,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hp.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new Ei,up=new ut(.5,.5),Zo=new L,Js=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],b=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,p-h,d-g,E-b).normalize(),s[1].setComponents(c+o,p+h,d+g,E+b).normalize(),s[2].setComponents(c+a,p+u,d+_,E+y).normalize(),s[3].setComponents(c-a,p-u,d-_,E-y).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,p-f,d-m,E-v).normalize();else if(s[4].setComponents(c-l,p-f,d-m,E-v).normalize(),e===Zn)s[5].setComponents(c+l,p+f,d+m,E+v).normalize();else if(e===kr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=up.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zo.x=s.normal.x>0?t.max.x:t.min.x,Zo.y=s.normal.y>0?t.max.y:t.min.y,Zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ua=new L,da=new L,mu=new fe,Lr=new hs,Jo=new Ei,Pc=new L,gu=new L,fa=class extends qe{constructor(t=new De,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ua.fromBufferAttribute(e,s-1),da.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ua.distanceTo(da);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;mu.copy(s).invert(),Lr.copy(t.ray).applyMatrix4(mu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=h.getX(_),b=h.getX(_+1),y=Ko(this,t,Lr,l,d,b,_);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=Ko(this,t,Lr,l,_,m,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=Ko(this,t,Lr,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=Ko(this,t,Lr,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ko(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ua.fromBufferAttribute(a,s),da.fromBufferAttribute(a,r),e.distanceSqToSegment(ua,da,Pc,gu)>n)return;Pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:gu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _u=new L,xu=new L,Yr=class extends fa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_u.fromBufferAttribute(e,s),xu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_u.distanceTo(xu);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zr=class extends gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jr=class extends gn{constructor(t,e,n=Xi,s,r,o,a=Mn,l=Mn,c,h=Ws,u=1){if(h!==Ws&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kr=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jr=class i extends De{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,g=n*2+r,_=s+1,m=new L,d=new L;for(let b=0;b<=g;b++){let y=0,v=0,E=0,w=0;if(b<=n){let x=b/n,M=x*Math.PI/2;v=-h-t*Math.cos(M),E=t*Math.sin(M),w=-t*Math.cos(M),y=x*u}else if(b<=n+r){let x=(b-n)/r;v=-h+x*e,E=t,w=0,y=u+x*f}else{let x=(b-n-r)/n,M=x*Math.PI/2;v=h+t*Math.sin(M),E=t*Math.cos(M),w=t*Math.sin(M),y=u+f+x*u}let R=Math.max(0,Math.min(1,y/p)),S=0;b===0?S=.5/s:b===g&&(S=-.5/s);for(let x=0;x<=s;x++){let M=x/s,P=M*Math.PI*2,N=Math.sin(P),H=Math.cos(P);d.x=-E*H,d.y=v,d.z=E*N,a.push(d.x,d.y,d.z),m.set(-E*H,w,E*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+S,R)}if(b>0){let x=(b-1)*_;for(let M=0;M<s;M++){let P=x+M,N=x+M+1,H=b*_+M,G=b*_+M+1;o.push(P,N,H),o.push(N,G,H)}}}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Hn=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function b(){let v=new L,E=new L,w=0,R=(e-t)/n;for(let S=0;S<=r;S++){let x=[],M=S/r,P=M*(e-t)+t;for(let N=0;N<=s;N++){let H=N/s,G=H*l+a,Y=Math.sin(G),q=Math.cos(G);E.x=P*Y,E.y=-M*n+m,E.z=P*q,u.push(E.x,E.y,E.z),v.set(Y,R,q).normalize(),f.push(v.x,v.y,v.z),p.push(H,1-M),x.push(g++)}_.push(x)}for(let S=0;S<s;S++)for(let x=0;x<r;x++){let M=_[x][S],P=_[x+1][S],N=_[x+1][S+1],H=_[x][S+1];(t>0||x!==0)&&(h.push(M,P,H),w+=3),(e>0||x!==r-1)&&(h.push(P,N,H),w+=3)}c.addGroup(d,w,0),d+=w}function y(v){let E=g,w=new ut,R=new L,S=0,x=v===!0?t:e,M=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let G=N/s*l+a,Y=Math.cos(G),q=Math.sin(G);R.x=x*q,R.y=m*M,R.z=x*Y,u.push(R.x,R.y,R.z),f.push(0,M,0),w.x=Y*.5+.5,w.y=q*.5*M+.5,p.push(w.x,w.y),g++}for(let N=0;N<s;N++){let H=E+N,G=P+N;v===!0?h.push(G,G+1,H):h.push(G+1,G,H),S+=3}c.addGroup(d,S,v===!0?1:2),d+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends Hn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new L,v=new L,E=new L;for(let w=0;w<e.length;w+=3)p(e[w+0],y),p(e[w+1],v),p(e[w+2],E),l(y,v,E,b)}function l(b,y,v,E){let w=E+1,R=[];for(let S=0;S<=w;S++){R[S]=[];let x=b.clone().lerp(v,S/w),M=y.clone().lerp(v,S/w),P=w-S;for(let N=0;N<=P;N++)N===0&&S===w?R[S][N]=x:R[S][N]=x.clone().lerp(M,N/P)}for(let S=0;S<w;S++)for(let x=0;x<2*(w-S)-1;x++){let M=Math.floor(x/2);x%2===0?(f(R[S][M+1]),f(R[S+1][M]),f(R[S][M])):(f(R[S][M+1]),f(R[S+1][M+1]),f(R[S+1][M]))}}function c(b){let y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(b),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let b=new L;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let v=m(b)/2/Math.PI+.5,E=d(b)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],v=o[b+2],E=o[b+4],w=Math.max(y,v,E),R=Math.min(y,v,E);w>.9&&R<.1&&(y<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,y){let v=b*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let b=new L,y=new L,v=new L,E=new L,w=new ut,R=new ut,S=new ut;for(let x=0,M=0;x<r.length;x+=9,M+=6){b.set(r[x+0],r[x+1],r[x+2]),y.set(r[x+3],r[x+4],r[x+5]),v.set(r[x+6],r[x+7],r[x+8]),w.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),E.copy(b).add(y).add(v).divideScalar(3);let P=m(E);_(w,M+0,b,P),_(R,M+2,y,P),_(S,M+4,v,P)}}function _(b,y,v,E){E<0&&b.x===1&&(o[y]=b.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},to=class i extends pa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new fe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},eo=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ma=class extends eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jo=new L,Lc=new lh,Dc=new lh,Uc=new lh,js=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jo.subVectors(s[0],s[1]).add(s[0]),c=jo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Lc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Dc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Uc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Dc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Uc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Lc.calc(l),Dc.calc(l),Uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function dp(i,t){let e=1-i;return e*e*t}function fp(i,t){return 2*(1-i)*i*t}function pp(i,t){return i*i*t}function Fr(i,t,e,n){return dp(i,t)+fp(i,e)+pp(i,n)}function mp(i,t){let e=1-i;return e*e*e*t}function gp(i,t){let e=1-i;return 3*e*e*i*t}function _p(i,t){return 3*(1-i)*i*i*t}function xp(i,t){return i*i*i*t}function Or(i,t,e,n,s){return mp(i,t)+gp(i,e)+_p(i,n)+xp(i,s)}var ga=class extends Vn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(t,s.x,r.x,o.x,a.x),Or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends Vn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(t,s.x,r.x,o.x,a.x),Or(t,s.y,r.y,o.y,a.y),Or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Vn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Vn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vu(a,l.x,c.x,h.x,u.x),vu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},vp=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:js,CubicBezierCurve:ga,CubicBezierCurve3:_a,EllipseCurve:eo,LineCurve:xa,LineCurve3:va,QuadraticBezierCurve:ya,QuadraticBezierCurve3:no,SplineCurve:Ma});var wn=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let b=d*f-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-b,0),_.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<a;b++){let y=b+c*d,v=b+c*(d+1),E=b+1+c*(d+1),w=b+1+c*d;p.push(y,v,w),p.push(v,E,w)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var io=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let b=[],y=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+v,1-y),b.push(c++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let y=h[d][b+1],v=h[d][b],E=h[d+1][b],w=h[d+1][b+1];(d!==0||o>0)&&p.push(y,v,w),(d!==n-1||l<Math.PI)&&p.push(v,E,w)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var so=class i extends De{constructor(t=new no(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new ut,h=new L,u=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),d()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],E=o.binormals[y];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,S=Math.sin(R),x=-Math.cos(R);l.x=x*v.x+S*E.x,l.y=x*v.y+S*E.y,l.z=x*v.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let E=(s+1)*(y-1)+(v-1),w=(s+1)*y+(v-1),R=(s+1)*y+v,S=(s+1)*(y-1)+v;g.push(E,w,S),g.push(w,R,S)}}function b(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new vp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ro=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oo=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qs=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ba=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sa=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,a=2*e-n;break;case zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=t,l=2*n-e;break;case zc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let E=0;E!==a;++E)r[E]=d*o[h+E]+b*o[c+E]+y*o[l+E]+v*o[u+E];return r}},wa=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ea=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qo(e,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qo(t.times,Array),values:Qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=sa;var Vi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Br;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="color";var Aa=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="number";var Ra=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Nn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Br;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="vector";var Ia=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sd=new Ia,Pa=class{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fs=class extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nc=new fe,yu=new L,Mu=new L,La=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),Mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mu),e.updateMatrixWorld(),Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bu=new fe,Dr=new L,Fc=new L,Vc=class extends La{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Dr),Fc.copy(n.position),Fc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fc),n.updateMatrixWorld(),s.makeTranslation(-Dr.x,-Dr.y,-Dr.z),bu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bu,n.coordinateSystem,n.reversedDepth)}},lo=class extends tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ps=class extends Xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends La{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Da=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},co=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var ch="\\[\\]\\.:\\/",Mp=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",bp="[^"+ch.replace("\\.","")+"]",Sp=/((?:WC+[\/:])*)/.source.replace("WC",hh),wp=/(WCOD+)?/.source.replace("WCOD",bp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Ap=new RegExp("^"+Sp+wp+Ep+Tp+"$"),Rp=["material","materials","bones","map"],Wc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let e=Ap.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Wc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var ai=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ho=class extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function uh(i,t,e,n){let s=Cp(n);switch(e){case th:return i*t;case el:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case ll:return Math.max(i,16)*Math.max(t,8)/4;case rl:case al:return Math.max(i,8)*Math.max(t,8)/2;case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(i){switch(i){case ti:case Jc:return{byteLength:1,components:1};case nr:case Kc:case En:return{byteLength:2,components:1};case Qa:case tl:return{byteLength:2,components:4};case Xi:case ja:case ei:return{byteLength:4,components:1};case jc:case Qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Fp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lm=`vec3 transformedNormal = objectNormal;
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
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rm=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Nm=`struct PhysicalMaterial {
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
}`,Fm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$m=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,b0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,W0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,ag=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Op,alphahash_pars_fragment:Bp,alphamap_fragment:zp,alphamap_pars_fragment:kp,alphatest_fragment:Hp,alphatest_pars_fragment:Vp,aomap_fragment:Gp,aomap_pars_fragment:Wp,batching_pars_vertex:$p,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:tm,clipping_planes_vertex:em,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:om,cube_uv_reflection_fragment:am,defaultnormal_vertex:lm,displacementmap_pars_vertex:cm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:dm,colorspace_fragment:fm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:_m,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:vm,fog_vertex:ym,fog_pars_vertex:Mm,fog_fragment:bm,fog_pars_fragment:Sm,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Em,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Am,lights_pars_begin:Rm,lights_toon_fragment:Im,lights_toon_pars_fragment:Pm,lights_phong_fragment:Lm,lights_phong_pars_fragment:Dm,lights_physical_fragment:Um,lights_physical_pars_fragment:Nm,lights_fragment_begin:Fm,lights_fragment_maps:Om,lights_fragment_end:Bm,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Vm,map_fragment:Gm,map_pars_fragment:Wm,map_particle_fragment:$m,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:Km,morphtarget_pars_vertex:jm,morphtarget_vertex:Qm,normal_fragment_begin:t0,normal_fragment_maps:e0,normal_pars_fragment:n0,normal_pars_vertex:i0,normal_vertex:s0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:a0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:c0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:d0,project_vertex:f0,dithering_fragment:p0,dithering_pars_fragment:m0,roughnessmap_fragment:g0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:M0,skinbase_vertex:b0,skinning_pars_vertex:S0,skinning_vertex:w0,skinnormal_vertex:E0,specularmap_fragment:T0,specularmap_pars_fragment:A0,tonemapping_fragment:R0,tonemapping_pars_fragment:C0,transmission_fragment:I0,transmission_pars_fragment:P0,uv_pars_fragment:L0,uv_pars_vertex:D0,uv_vertex:U0,worldpos_vertex:N0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:z0,cube_vert:k0,cube_frag:H0,depth_vert:V0,depth_frag:G0,distanceRGBA_vert:W0,distanceRGBA_frag:$0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:K0,meshlambert_vert:j0,meshlambert_frag:Q0,meshmatcap_vert:tg,meshmatcap_frag:eg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:og,meshphysical_frag:ag,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},mt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},hi={basic:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new dt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:un([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:un([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:un([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new dt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:un([mt.points,mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:un([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:un([mt.common,mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:un([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:un([mt.sprite,mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:un([mt.common,mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:un([mt.lights,mt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};hi.physical={uniforms:un([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Nl={r:0,b:0,g:0},xs=new Sn,gg=new fe;function _g(i,t,e,n,s,r,o){let a=new dt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,E=g(y);E===null?d(a,l):E&&E.isColor&&(d(E,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===fo)?(h===void 0&&(h=new bt(new xe(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:_s(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xs.copy(v.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(xs)),h.material.toneMapped=ae.getTransfer(E.colorSpace)!==de,(u!==E||f!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new bt(new wn(2,2),new Ce({name:"BackgroundMaterial",uniforms:_s(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ae.getTransfer(E.colorSpace)!==de,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(Nl,ah(i)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:_,addToRenderList:m,dispose:b}}function xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,N,H,G){let Y=!1,q=u(H,N,P);r!==q&&(r=q,c(r.object)),Y=p(M,H,N,G),Y&&g(M,H,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(M,P,N,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,N){let H=N.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let Y=G[P.id];Y===void 0&&(Y={},G[P.id]=Y);let q=Y[H];return q===void 0&&(q=f(l()),Y[H]=q),q}function f(M){let P=[],N=[],H=[];for(let G=0;G<e;G++)P[G]=0,N[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:H,object:M,attributes:{},index:null}}function p(M,P,N,H){let G=r.attributes,Y=P.attributes,q=0,Q=N.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let vt=G[Z],At=Y[Z];if(At===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),vt===void 0||vt.attribute!==At||At&&vt.data!==At.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function g(M,P,N,H){let G={},Y=P.attributes,q=0,Q=N.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let vt=Y[Z];vt===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor));let At={};At.attribute=vt,vt&&vt.data&&(At.data=vt.data),G[Z]=At,q++}r.attributes=G,r.attributesNum=q,r.index=H}function _(){let M=r.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function m(M){d(M,0)}function d(M,P){let N=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;N[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),G[M]!==P&&(i.vertexAttribDivisor(M,P),G[M]=P)}function b(){let M=r.newAttributes,P=r.enabledAttributes;for(let N=0,H=P.length;N<H;N++)P[N]!==M[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function y(M,P,N,H,G,Y,q){q===!0?i.vertexAttribIPointer(M,P,N,G,Y):i.vertexAttribPointer(M,P,N,H,G,Y)}function v(M,P,N,H){_();let G=H.attributes,Y=N.getAttributes(),q=P.defaultAttributeValues;for(let Q in Y){let Z=Y[Q];if(Z.location>=0){let ct=G[Q];if(ct===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let vt=ct.normalized,At=ct.itemSize,Yt=t.get(ct);if(Yt===void 0)continue;let se=Yt.buffer,Me=Yt.type,jt=Yt.bytesPerElement,j=Me===i.INT||Me===i.UNSIGNED_INT||ct.gpuType===ja;if(ct.isInterleavedBufferAttribute){let tt=ct.data,Mt=tt.stride,kt=ct.offset;if(tt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Z.locationSize;Rt++)d(Z.location+Rt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Rt=0;Rt<Z.locationSize;Rt++)m(Z.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Rt=0;Rt<Z.locationSize;Rt++)y(Z.location+Rt,At/Z.locationSize,Me,vt,Mt*jt,(kt+At/Z.locationSize*Rt)*jt,j)}else{if(ct.isInstancedBufferAttribute){for(let tt=0;tt<Z.locationSize;tt++)d(Z.location+tt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let tt=0;tt<Z.locationSize;tt++)m(Z.location+tt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let tt=0;tt<Z.locationSize;tt++)y(Z.location+tt,At/Z.locationSize,Me,vt,At*jt,At/Z.locationSize*tt*jt,j)}}else if(q!==void 0){let vt=q[Q];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(Z.location,vt);break;case 3:i.vertexAttrib3fv(Z.location,vt);break;case 4:i.vertexAttrib4fv(Z.location,vt);break;default:i.vertexAttrib1fv(Z.location,vt)}}}}b()}function E(){S();for(let M in n){let P=n[M];for(let N in P){let H=P[N];for(let G in H)h(H[G].object),delete H[G];delete P[N]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let N in P){let H=P[N];for(let G in H)h(H[G].object),delete H[G];delete P[N]}delete n[M.id]}function R(M){for(let P in n){let N=n[P];if(N[M.id]===void 0)continue;let H=N[M.id];for(let G in H)h(H[G].object),delete H[G];delete N[M.id]}}function S(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:x,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function vg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let S=R===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ti&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ei&&!S)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:w}}function Mg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,y=b*4,v=d.clippingState||null;l.value=v,v=h(g,f,y,p);for(let E=0;E!==y;++E)v[E]=e[E];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function bg(i){let t=new WeakMap;function e(o,a){return a===Za?o.mapping=ms:a===Ja&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===Ja)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ca(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lr=4,rd=[.125,.215,.35,.446,.526,.582],Ms=20,dh=new ps,od=new dt,fh=null,ph=0,mh=0,gh=!1,ys=(1+Math.sqrt(5))/2,ar=1/ys,ad=[new L(-ys,ar,0),new L(ys,ar,0),new L(-ar,0,ys),new L(ar,0,ys),new L(0,ys,-ar),new L(0,ys,ar),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Sg=new L,qi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sg}=r;fh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fh,ph,mh),this._renderer.xr.enabled=gh,t.scissorTest=!1,Fl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:En,format:Wn,colorSpace:cs,depthBuffer:!1},s=ld(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wg(r)),this._blurMaterial=Eg(r,t,e)}return s}_compileMaterial(t){let e=new bt(this._lodPlanes[0],t);this._renderer.compile(e,dh)}_sceneToCubeUV(t,e,n,s,r){let l=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(od),u.toneMapping=Ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Un({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new bt(new xe,_),d=!1,b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,d=!0):(_.color.copy(od),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let E=this._cubeSize;Fl(s,v*E,y>2?E:0,E,E),u.setRenderTarget(s),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ms||t.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Fl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,dh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ad[(s-r-1)%ad.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new bt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ms-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ms;m>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let d=[],b=0;for(let R=0;R<Ms;++R){let S=R/_,x=Math.exp(-S*S/2);d.push(x),R===0?b+=x:R<m&&(b+=2*x)}for(let R=0;R<d.length;R++)d[R]=d[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let v=this._sizeLods[s],E=3*v*(s>y-lr?s-y+lr:0),w=4*(this._cubeSize-v);Fl(e,E,w,3*v,2*v),l.setRenderTarget(e),l.render(u,dh)}};function wg(i){let t=[],e=[],n=[],s=i,r=i-lr+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-lr?l=rd[o-i+lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,b=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let w=0;w<p;w++){let R=w%3*2/3-1,S=w>2?0:-1,x=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];b.set(x,_*g*w),y.set(f,m*g*w);let M=[w,w,w,w,w,w];v.set(M,d*g*w)}let E=new De;E.setAttribute("position",new tn(b,_)),E.setAttribute("uv",new tn(y,m)),E.setAttribute("faceIndex",new tn(v,d)),t.push(E),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ld(i,t,e){let n=new en(i,t,e);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Eg(i,t,e){let n=new Float32Array(Ms),s=new L(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function cd(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function hd(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function Tg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Za||l===Ja,h=l===ms||l===gs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new qi(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new qi(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let y=0,v=b.length;y<v;y+=3){let E=b[y+0],w=b[y+1],R=b[y+2];f.push(E,w,w,R,R,E)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,v=b.length/3-1;y<v;y+=3){let E=y+0,w=y+1,R=y+2;f.push(E,w,w,R,R,E)}}else return;let m=new(oh(f)?$r:Wr)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Cg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let b=0;b<g;b++)d+=p[b]*_[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*E*4*u),R=new Vr(w,v,E,u);R.type=ei,R.needsUpdate=!0;let S=y*4;for(let M=0;M<u;M++){let P=m[M],N=d[M],H=b[M],G=v*E*4*M;for(let Y=0;Y<P.count;Y++){let q=Y*S;p===!0&&(s.fromBufferAttribute(P,Y),w[G+q+0]=s.x,w[G+q+1]=s.y,w[G+q+2]=s.z,w[G+q+3]=0),g===!0&&(s.fromBufferAttribute(N,Y),w[G+q+4]=s.x,w[G+q+5]=s.y,w[G+q+6]=s.z,w[G+q+7]=0),_===!0&&(s.fromBufferAttribute(H,Y),w[G+q+8]=s.x,w[G+q+9]=s.y,w[G+q+10]=s.z,w[G+q+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ut(v,E)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Cd=new gn,ud=new Jr(1,1),Id=new Vr,Pd=new aa,Ld=new qr,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zl(i,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;gd.set(n),i.uniformMatrix2fv(this.addr,!1,gd),Je(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),Je(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;pd.set(n),i.uniformMatrix4fv(this.addr,!1,pd),Je(e,n)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ud.compareFunction=ih,r=ud):r=Cd,e.setTexture2D(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pd,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ld,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return $g;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function t_(i,t){let e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function e_(i,t){let e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function n_(i,t){let e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function i_(i,t){let e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s_(i,t){let e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r_(i,t){let e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o_(i,t){i.uniform1iv(this.addr,t)}function a_(i,t){i.uniform2iv(this.addr,t)}function l_(i,t){i.uniform3iv(this.addr,t)}function c_(i,t){i.uniform4iv(this.addr,t)}function h_(i,t){i.uniform1uiv(this.addr,t)}function u_(i,t){i.uniform2uiv(this.addr,t)}function d_(i,t){i.uniform3uiv(this.addr,t)}function f_(i,t){i.uniform4uiv(this.addr,t)}function p_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cd,r[o])}function m_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pd,r[o])}function g_(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ld,r[o])}function __(i,t,e){let n=this.cache,s=t.length,r=zl(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Id,r[o])}function x_(i){switch(i){case 5126:return Qg;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}var xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jg(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x_(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function _d(i,t){i.seq.push(t),i.map[t.id]=t}function v_(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),o=_h.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_d(e,c===void 0?new xh(a,i,t):new vh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yh(a),_d(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);v_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y_=37297,M_=0;function b_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vd=new Jt;function S_(i){ae._getMatrix(vd,ae.workingColorSpace,i);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case zr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+b_(i.getShaderSource(t),a)}else return r}function w_(i,t){let e=S_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function E_(i,t){let e;switch(t){case Ga:e="Linear";break;case Wa:e="Reinhard";break;case $a:e="Cineon";break;case er:e="ACESFilmic";break;case qa:e="AgX";break;case Ya:e="Neutral";break;case Xa:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new L;function T_(){ae.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function R_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vo(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(I_,L_)}var P_=new Map;function L_(i,t){let e=ee[t];if(e===void 0){let n=P_.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mh(e)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(D_,U_)}function U_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function N_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ua?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function F_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function O_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function B_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Va:t="ENVMAP_BLENDING_MULTIPLY";break;case Gu:t="ENVMAP_BLENDING_MIX";break;case Wu:t="ENVMAP_BLENDING_ADD";break}return t}function z_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=N_(e),c=F_(e),h=O_(e),u=B_(e),f=z_(e),p=A_(e),g=R_(r),_=s.createProgram(),m,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vo).join(`
`),d.length>0&&(d+=`
`)):(m=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),d=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ri?E_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,w_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=Mh(o),o=Md(o,e),o=bd(o,e),a=Mh(a),a=Md(a,e),a=bd(a,e),o=Sd(o),a=Sd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=b+m+o,v=b+d+a,E=xd(s,s.VERTEX_SHADER,y),w=xd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(w)||"",Y=N.trim(),q=H.trim(),Q=G.trim(),Z=!0,ct=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,w);else{let vt=yd(s,E,"vertex"),At=yd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+vt+`
`+At)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||Q==="")&&(ct=!1);ct&&(P.diagnostics={runnable:Z,programLog:Y,vertexShader:{log:q,prefix:m},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(E),s.deleteShader(w),S=new cr(s,_),x=C_(s,_)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,y_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var H_=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=H_++,this.code=t,this.usedTimes=0}};function V_(i,t,e,n,s,r,o){let a=new Gr,l=new bh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,N,H){let G=N.fog,Y=H.geometry,q=x.isMeshStandardMaterial?N.environment:null,Q=(x.isMeshStandardMaterial?e:t).get(x.envMap||q),Z=Q&&Q.mapping===fo?Q.image.height:null,ct=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let vt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,At=vt!==void 0?vt.length:0,Yt=0;Y.morphAttributes.position!==void 0&&(Yt=1),Y.morphAttributes.normal!==void 0&&(Yt=2),Y.morphAttributes.color!==void 0&&(Yt=3);let se,Me,jt,j;if(ct){let it=hi[ct];se=it.vertexShader,Me=it.fragmentShader}else se=x.vertexShader,Me=x.fragmentShader,l.update(x),jt=l.getVertexShaderID(x),j=l.getFragmentShaderID(x);let tt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),kt=H.isInstancedMesh===!0,Rt=H.isBatchedMesh===!0,Wt=!!x.map,ke=!!x.matcap,U=!!Q,me=!!x.aoMap,Vt=!!x.lightMap,Dt=!!x.bumpMap,St=!!x.normalMap,le=!!x.displacementMap,pt=!!x.emissiveMap,$t=!!x.metalnessMap,we=!!x.roughnessMap,It=x.anisotropy>0,I=x.clearcoat>0,A=x.dispersion>0,V=x.iridescence>0,K=x.sheen>0,et=x.transmission>0,J=It&&!!x.anisotropyMap,Et=I&&!!x.clearcoatMap,ht=I&&!!x.clearcoatNormalMap,Tt=I&&!!x.clearcoatRoughnessMap,Pt=V&&!!x.iridescenceMap,at=V&&!!x.iridescenceThicknessMap,xt=K&&!!x.sheenColorMap,Nt=K&&!!x.sheenRoughnessMap,Lt=!!x.specularMap,gt=!!x.specularColorMap,Xt=!!x.specularIntensityMap,B=et&&!!x.transmissionMap,lt=et&&!!x.thicknessMap,ft=!!x.gradientMap,T=!!x.alphaMap,D=x.alphaTest>0,F=!!x.alphaHash,O=!!x.extensions,W=Ri;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(W=i.toneMapping);let nt={shaderID:ct,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:Me,defines:x.defines,customVertexShaderID:jt,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Rt,batchingColor:Rt&&H._colorsTexture!==null,instancing:kt,instancingColor:kt&&H.instanceColor!==null,instancingMorph:kt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:cs,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:ke,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:Z,aoMap:me,lightMap:Vt,bumpMap:Dt,normalMap:St,displacementMap:f&&le,emissiveMap:pt,normalMapObjectSpace:St&&x.normalMapType===qu,normalMapTangentSpace:St&&x.normalMapType===Ul,metalnessMap:$t,roughnessMap:we,anisotropy:It,anisotropyMap:J,clearcoat:I,clearcoatMap:Et,clearcoatNormalMap:ht,clearcoatRoughnessMap:Tt,dispersion:A,iridescence:V,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:K,sheenColorMap:xt,sheenRoughnessMap:Nt,specularMap:Lt,specularColorMap:gt,specularIntensityMap:Xt,transmission:et,transmissionMap:B,thicknessMap:lt,gradientMap:ft,opaque:x.transparent===!1&&x.blending===wi&&x.alphaToCoverage===!1,alphaMap:T,alphaTest:D,alphaHash:F,combine:x.combine,mapUv:Wt&&_(x.map.channel),aoMapUv:me&&_(x.aoMap.channel),lightMapUv:Vt&&_(x.lightMap.channel),bumpMapUv:Dt&&_(x.bumpMap.channel),normalMapUv:St&&_(x.normalMap.channel),displacementMapUv:le&&_(x.displacementMap.channel),emissiveMapUv:pt&&_(x.emissiveMap.channel),metalnessMapUv:$t&&_(x.metalnessMap.channel),roughnessMapUv:we&&_(x.roughnessMap.channel),anisotropyMapUv:J&&_(x.anisotropyMap.channel),clearcoatMapUv:Et&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(x.sheenRoughnessMap.channel),specularMapUv:Lt&&_(x.specularMap.channel),specularColorMapUv:gt&&_(x.specularColorMap.channel),specularIntensityMapUv:Xt&&_(x.specularIntensityMap.channel),transmissionMapUv:B&&_(x.transmissionMap.channel),thicknessMapUv:lt&&_(x.thicknessMap.channel),alphaMapUv:T&&_(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(St||It),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Wt||T),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===de,decodeVideoTextureEmissive:pt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===de,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gn,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:O&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O&&x.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function d(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(b(M,x),y(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function b(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function y(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let M=g[x.type],P;if(M){let N=hi[M];P=ni.clone(N.uniforms)}else P=x.uniforms;return P}function E(x,M){let P;for(let N=0,H=h.length;N<H;N++){let G=h[N];if(G.cacheKey===M){P=G,++P.usedTimes;break}}return P===void 0&&(P=new k_(i,M,x,r),h.push(P)),P}function w(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function R(x){l.remove(x)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:S}}function G_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||W_),n.length>1&&n.sort(f||Ed),s.length>1&&s.sort(f||Ed)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function $_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Td,i.set(n,[o])):s>=r.length?(o=new Td,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new dt};break;case"SpotLight":e={position:new L,direction:new L,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y_=0;function Z_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J_(i){let t=new X_,e=q_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new fe,o=new fe;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,b=0,y=0,v=0,E=0,w=0,R=0;c.sort(Z_);for(let x=0,M=c.length;x<M;x++){let P=c[x],N=P.color,H=P.intensity,G=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*H,u+=N.g*H,f+=N.b*H;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],H);R++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,Z=e.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=P.shadow.matrix,b++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(N).multiplyScalar(H),q.distance=G,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[_]=q;let Q=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,Q.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=Y,v++}_++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(N).multiplyScalar(H),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let Q=P.shadow,Z=e.get(P);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=q,g++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(H),q.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[d]=q,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let S=n.hash;(S.directionalLength!==p||S.pointLength!==g||S.spotLength!==_||S.rectAreaLength!==m||S.hemiLength!==d||S.numDirectionalShadows!==b||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==E||S.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,S.directionalLength=p,S.pointLength=g,S.spotLength=_,S.rectAreaLength=m,S.hemiLength=d,S.numDirectionalShadows=b,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=E,S.numLightProbes=R,n.version=Y_++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,b=c.length;d<b;d++){let y=c[d];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Ad(i){let t=new J_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function K_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ad(i),t.set(s,[a])):r>=o.length?(a=new Ad(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`;function tx(i,t,e){let n=new Js,s=new ut,r=new ut,o=new ge,a=new Qs({depthPacking:Dl}),l=new ba,c={},h=e.maxTextureSize,u={[Jn]:Ye,[Ye]:Jn,[Gn]:Gn},f=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:j_,fragmentShader:Q_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new bt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let d=this.type;this.render=function(w,R,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let x=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Qn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=d!==ci&&this.type===ci,G=d===ci&&this.type!==ci;for(let Y=0,q=w.length;Y<q;Y++){let Q=w[Y],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ct=Z.getFrameExtents();if(s.multiply(ct),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||G===!0){let At=this.type!==ci?{minFilter:Mn,magFilter:Mn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new en(s.x,s.y,At),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let vt=Z.getViewportCount();for(let At=0;At<vt;At++){let Yt=Z.getViewport(At);o.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),N.viewport(o),Z.updateMatrices(Q,At),n=Z.getFrustum(),v(R,S,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===ci&&b(Z,S),Z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,P)};function b(w,R){let S=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new en(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,S,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,S,p,_,null)}function y(w,R,S,x){let M=null,P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=S.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=M.uuid,H=R.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let Y=G[H];Y===void 0&&(Y=M.clone(),G[H]=Y,R.addEventListener("dispose",E)),M=Y}if(M.visible=R.visible,M.wireframe=R.wireframe,x===ci?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=i.properties.get(M);N.light=S}return M}function v(w,R,S,x,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===ci)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let H=t.update(w),G=w.material;if(Array.isArray(G)){let Y=H.groups;for(let q=0,Q=Y.length;q<Q;q++){let Z=Y[q],ct=G[Z.materialIndex];if(ct&&ct.visible){let vt=y(w,ct,x,M);w.onBeforeShadow(i,w,R,S,H,vt,Z),i.renderBufferDirect(S,null,H,vt,w,Z),w.onAfterShadow(i,w,R,S,H,vt,Z)}}}else if(G.visible){let Y=y(w,G,x,M);w.onBeforeShadow(i,w,R,S,H,Y,null),i.renderBufferDirect(S,null,H,Y,w,null),w.onAfterShadow(i,w,R,S,H,Y,null)}}let N=w.children;for(let H=0,G=N.length;H<G;H++)v(N[H],R,S,x,M)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let x=c[S],M=w.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var ex={[Na]:Fa,[Oa]:ka,[Ba]:Ha,[ls]:za,[Fa]:Na,[ka]:Oa,[Ha]:Ba,[za]:ls};function nx(i,t){function e(){let B=!1,lt=new ge,ft=null,T=new ge(0,0,0,0);return{setMask:function(D){ft!==D&&!B&&(i.colorMask(D,D,D,D),ft=D)},setLocked:function(D){B=D},setClear:function(D,F,O,W,nt){nt===!0&&(D*=W,F*=W,O*=W),lt.set(D,F,O,W),T.equals(lt)===!1&&(i.clearColor(D,F,O,W),T.copy(lt))},reset:function(){B=!1,ft=null,T.set(-1,0,0,0)}}}function n(){let B=!1,lt=!1,ft=null,T=null,D=null;return{setReversed:function(F){if(lt!==F){let O=t.get("EXT_clip_control");F?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT),lt=F;let W=D;D=null,this.setClear(W)}},getReversed:function(){return lt},setTest:function(F){F?tt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(F){ft!==F&&!B&&(i.depthMask(F),ft=F)},setFunc:function(F){if(lt&&(F=ex[F]),T!==F){switch(F){case Na:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}T=F}},setLocked:function(F){B=F},setClear:function(F){D!==F&&(lt&&(F=1-F),i.clearDepth(F),D=F)},reset:function(){B=!1,ft=null,T=null,D=null,lt=!1}}}function s(){let B=!1,lt=null,ft=null,T=null,D=null,F=null,O=null,W=null,nt=null;return{setTest:function(it){B||(it?tt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(it){lt!==it&&!B&&(i.stencilMask(it),lt=it)},setFunc:function(it,Ft,Zt){(ft!==it||T!==Ft||D!==Zt)&&(i.stencilFunc(it,Ft,Zt),ft=it,T=Ft,D=Zt)},setOp:function(it,Ft,Zt){(F!==it||O!==Ft||W!==Zt)&&(i.stencilOp(it,Ft,Zt),F=it,O=Ft,W=Zt)},setLocked:function(it){B=it},setClear:function(it){nt!==it&&(i.clearStencil(it),nt=it)},reset:function(){B=!1,lt=null,ft=null,T=null,D=null,F=null,O=null,W=null,nt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,y=null,v=null,E=null,w=null,R=new dt(0,0,0),S=0,x=!1,M=null,P=null,N=null,H=null,G=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=Q>=2);let ct=null,vt={},At=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),se=new ge().fromArray(At),Me=new ge().fromArray(Yt);function jt(B,lt,ft,T){let D=new Uint8Array(4),F=i.createTexture();i.bindTexture(B,F),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let O=0;O<ft;O++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,T,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(lt+O,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return F}let j={};j[i.TEXTURE_2D]=jt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(ls),Dt(!1),St($c),tt(i.CULL_FACE),me(Qn);function tt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Mt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function kt(B,lt){return u[B]!==lt?(i.bindFramebuffer(B,lt),u[B]=lt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Rt(B,lt){let ft=p,T=!1;if(B){ft=f.get(lt),ft===void 0&&(ft=[],f.set(lt,ft));let D=B.textures;if(ft.length!==D.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let F=0,O=D.length;F<O;F++)ft[F]=i.COLOR_ATTACHMENT0+F;ft.length=D.length,T=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,T=!0);T&&i.drawBuffers(ft)}function Wt(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let ke={[Hi]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};ke[Ru]=i.MIN,ke[Cu]=i.MAX;let U={[Iu]:i.ZERO,[Pu]:i.ONE,[Lu]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function me(B,lt,ft,T,D,F,O,W,nt,it){if(B===Qn){_===!0&&(Mt(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),B!==Eu){if(B!==m||it!==x){if((d!==Hi||v!==Hi)&&(i.blendEquation(i.FUNC_ADD),d=Hi,v=Hi),it)switch(B){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,y=null,E=null,w=null,R.set(0,0,0),S=0,m=B,x=it}return}D=D||lt,F=F||ft,O=O||T,(lt!==d||D!==v)&&(i.blendEquationSeparate(ke[lt],ke[D]),d=lt,v=D),(ft!==b||T!==y||F!==E||O!==w)&&(i.blendFuncSeparate(U[ft],U[T],U[F],U[O]),b=ft,y=T,E=F,w=O),(W.equals(R)===!1||nt!==S)&&(i.blendColor(W.r,W.g,W.b,nt),R.copy(W),S=nt),m=B,x=!1}function Vt(B,lt){B.side===Gn?Mt(i.CULL_FACE):tt(i.CULL_FACE);let ft=B.side===Ye;lt&&(ft=!ft),Dt(ft),B.blending===wi&&B.transparent===!1?me(Qn):me(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let T=B.stencilWrite;a.setTest(T),T&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function St(B){B!==Su?(tt(i.CULL_FACE),B!==P&&(B===$c?i.cullFace(i.BACK):B===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),P=B}function le(B){B!==N&&(q&&i.lineWidth(B),N=B)}function pt(B,lt,ft){B?(tt(i.POLYGON_OFFSET_FILL),(H!==lt||G!==ft)&&(i.polygonOffset(lt,ft),H=lt,G=ft)):Mt(i.POLYGON_OFFSET_FILL)}function $t(B){B?tt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function we(B){B===void 0&&(B=i.TEXTURE0+Y-1),ct!==B&&(i.activeTexture(B),ct=B)}function It(B,lt,ft){ft===void 0&&(ct===null?ft=i.TEXTURE0+Y-1:ft=ct);let T=vt[ft];T===void 0&&(T={type:void 0,texture:void 0},vt[ft]=T),(T.type!==B||T.texture!==lt)&&(ct!==ft&&(i.activeTexture(ft),ct=ft),i.bindTexture(B,lt||j[B]),T.type=B,T.texture=lt)}function I(){let B=vt[ct];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(B){se.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),se.copy(B))}function Nt(B){Me.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Me.copy(B))}function Lt(B,lt){let ft=c.get(lt);ft===void 0&&(ft=new WeakMap,c.set(lt,ft));let T=ft.get(B);T===void 0&&(T=i.getUniformBlockIndex(lt,B.name),ft.set(B,T))}function gt(B,lt){let T=c.get(lt).get(B);l.get(lt)!==T&&(i.uniformBlockBinding(lt,T,B.__bindingPointIndex),l.set(lt,T))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,vt={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,b=null,y=null,v=null,E=null,w=null,R=new dt(0,0,0),S=0,x=!1,M=null,P=null,N=null,H=null,G=null,se.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Mt,bindFramebuffer:kt,drawBuffers:Rt,useProgram:Wt,setBlending:me,setMaterial:Vt,setFlipSided:Dt,setCullFace:St,setLineWidth:le,setPolygonOffset:pt,setScissorTest:$t,activeTexture:we,bindTexture:It,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:Pt,texImage3D:at,updateUBOMapping:Lt,uniformBlockBinding:gt,texStorage2D:ht,texStorage3D:Tt,texSubImage2D:K,texSubImage3D:et,compressedTexSubImage2D:J,compressedTexSubImage3D:Et,scissor:xt,viewport:Nt,reset:Xt}}function ix(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return p?new OffscreenCanvas(I,A):Hr("canvas")}function _(I,A,V){let K=1,et=It(I);if((et.width>V||et.height>V)&&(K=V/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*et.width),Et=Math.floor(K*et.height);u===void 0&&(u=g(J,Et));let ht=A?g(J,Et):u;return ht.width=J,ht.height=Et,ht.getContext("2d").drawImage(I,0,0,J,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+Et+")."),ht}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,A,V,K,et=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=A;if(A===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),A===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),A===i.RGBA){let Et=et?zr:ae.getTransfer(K);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Et===de?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(I,A){let V;return I?A===null||A===Xi||A===ir?V=i.DEPTH24_STENCIL8:A===ei?V=i.DEPTH32F_STENCIL8:A===nr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xi||A===ir?V=i.DEPTH_COMPONENT24:A===ei?V=i.DEPTH_COMPONENT32F:A===nr&&(V=i.DEPTH_COMPONENT16),V}function E(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Mn&&I.minFilter!==Kn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),S(A),A.isVideoTexture&&h.delete(A)}function R(I){let A=I.target;A.removeEventListener("dispose",R),M(A)}function S(I){let A=n.get(I);if(A.__webglInit===void 0)return;let V=I.source,K=f.get(V);if(K){let et=K[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&x(I),Object.keys(K).length===0&&f.delete(V)}n.remove(I)}function x(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let V=I.source,K=f.get(V);delete K[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let et=0;et<A.__webglFramebuffer[K].length;et++)i.deleteFramebuffer(A.__webglFramebuffer[K][et]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=I.textures;for(let K=0,et=V.length;K<et;K++){let J=n.get(V[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(I)}let P=0;function N(){P=0}function H(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function G(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function Y(I,A){let V=n.get(I);if(I.isVideoTexture&&$t(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,I,A);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function q(I,A){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){j(V,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function Q(I,A){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){j(V,I,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function Z(I,A){let V=n.get(I);if(I.version>0&&V.__version!==I.version){tt(V,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let ct={[Gs]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},vt={[Mn]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},At={[Yu]:i.NEVER,[td]:i.ALWAYS,[Zu]:i.LESS,[ih]:i.LEQUAL,[Ju]:i.EQUAL,[Qu]:i.GEQUAL,[Ku]:i.GREATER,[ju]:i.NOTEQUAL};function Yt(I,A){if(A.type===ei&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Kn||A.magFilter===Ka||A.magFilter===po||A.magFilter===$i||A.minFilter===Kn||A.minFilter===Ka||A.minFilter===po||A.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ct[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ct[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ct[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,vt[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,vt[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,At[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mn||A.minFilter!==po&&A.minFilter!==$i||A.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function se(I,A){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let K=A.source,et=f.get(K);et===void 0&&(et={},f.set(K,et));let J=G(A);if(J!==I.__cacheKey){et[J]===void 0&&(et[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[J].usedTimes++;let Et=et[I.__cacheKey];Et!==void 0&&(et[I.__cacheKey].usedTimes--,Et.usedTimes===0&&x(A)),I.__cacheKey=J,I.__webglTexture=et[J].texture}return V}function Me(I,A,V){return Math.floor(Math.floor(I/V)/A)}function jt(I,A,V,K){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,K,A.data);else{J.sort((at,xt)=>at.start-xt.start);let Et=0;for(let at=1;at<J.length;at++){let xt=J[Et],Nt=J[at],Lt=xt.start+xt.count,gt=Me(Nt.start,A.width,4),Xt=Me(xt.start,A.width,4);Nt.start<=Lt+1&&gt===Xt&&Me(Nt.start+Nt.count-1,A.width,4)===gt?xt.count=Math.max(xt.count,Nt.start+Nt.count-xt.start):(++Et,J[Et]=Nt)}J.length=Et+1;let ht=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let at=0,xt=J.length;at<xt;at++){let Nt=J[at],Lt=Math.floor(Nt.start/4),gt=Math.ceil(Nt.count/4),Xt=Lt%A.width,B=Math.floor(Lt/A.width),lt=gt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,Xt,B,lt,ft,V,K,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function j(I,A,V){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let et=se(I,A),J=A.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+V);let Et=n.get(J);if(J.version!==Et.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let ht=ae.getPrimaries(ae.workingColorSpace),Tt=A.colorSpace===Ci?null:ae.getPrimaries(A.colorSpace),Pt=A.colorSpace===Ci||ht===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let at=_(A.image,!1,s.maxTextureSize);at=we(A,at);let xt=r.convert(A.format,A.colorSpace),Nt=r.convert(A.type),Lt=y(A.internalFormat,xt,Nt,A.colorSpace,A.isVideoTexture);Yt(K,A);let gt,Xt=A.mipmaps,B=A.isVideoTexture!==!0,lt=Et.__version===void 0||et===!0,ft=J.dataReady,T=E(A,at);if(A.isDepthTexture)Lt=v(A.format===sr,A.type),lt&&(B?e.texStorage2D(i.TEXTURE_2D,1,Lt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Lt,at.width,at.height,0,xt,Nt,null));else if(A.isDataTexture)if(Xt.length>0){B&&lt&&e.texStorage2D(i.TEXTURE_2D,T,Lt,Xt[0].width,Xt[0].height);for(let D=0,F=Xt.length;D<F;D++)gt=Xt[D],B?ft&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,gt.width,gt.height,xt,Nt,gt.data):e.texImage2D(i.TEXTURE_2D,D,Lt,gt.width,gt.height,0,xt,Nt,gt.data);A.generateMipmaps=!1}else B?(lt&&e.texStorage2D(i.TEXTURE_2D,T,Lt,at.width,at.height),ft&&jt(A,at,xt,Nt)):e.texImage2D(i.TEXTURE_2D,0,Lt,at.width,at.height,0,xt,Nt,at.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,T,Lt,Xt[0].width,Xt[0].height,at.depth);for(let D=0,F=Xt.length;D<F;D++)if(gt=Xt[D],A.format!==Wn)if(xt!==null)if(B){if(ft)if(A.layerUpdates.size>0){let O=uh(gt.width,gt.height,A.format,A.type);for(let W of A.layerUpdates){let nt=gt.data.subarray(W*O/gt.data.BYTES_PER_ELEMENT,(W+1)*O/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,W,gt.width,gt.height,1,xt,nt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,gt.width,gt.height,at.depth,xt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,D,Lt,gt.width,gt.height,at.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,D,0,0,0,gt.width,gt.height,at.depth,xt,Nt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,D,Lt,gt.width,gt.height,at.depth,0,xt,Nt,gt.data)}else{B&&lt&&e.texStorage2D(i.TEXTURE_2D,T,Lt,Xt[0].width,Xt[0].height);for(let D=0,F=Xt.length;D<F;D++)gt=Xt[D],A.format!==Wn?xt!==null?B?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,D,0,0,gt.width,gt.height,xt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,D,Lt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ft&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,gt.width,gt.height,xt,Nt,gt.data):e.texImage2D(i.TEXTURE_2D,D,Lt,gt.width,gt.height,0,xt,Nt,gt.data)}else if(A.isDataArrayTexture)if(B){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,T,Lt,at.width,at.height,at.depth),ft)if(A.layerUpdates.size>0){let D=uh(at.width,at.height,A.format,A.type);for(let F of A.layerUpdates){let O=at.data.subarray(F*D/at.data.BYTES_PER_ELEMENT,(F+1)*D/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,F,at.width,at.height,1,xt,Nt,O)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,xt,Nt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,at.width,at.height,at.depth,0,xt,Nt,at.data);else if(A.isData3DTexture)B?(lt&&e.texStorage3D(i.TEXTURE_3D,T,Lt,at.width,at.height,at.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,xt,Nt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,at.width,at.height,at.depth,0,xt,Nt,at.data);else if(A.isFramebufferTexture){if(lt)if(B)e.texStorage2D(i.TEXTURE_2D,T,Lt,at.width,at.height);else{let D=at.width,F=at.height;for(let O=0;O<T;O++)e.texImage2D(i.TEXTURE_2D,O,Lt,D,F,0,xt,Nt,null),D>>=1,F>>=1}}else if(Xt.length>0){if(B&&lt){let D=It(Xt[0]);e.texStorage2D(i.TEXTURE_2D,T,Lt,D.width,D.height)}for(let D=0,F=Xt.length;D<F;D++)gt=Xt[D],B?ft&&e.texSubImage2D(i.TEXTURE_2D,D,0,0,xt,Nt,gt):e.texImage2D(i.TEXTURE_2D,D,Lt,xt,Nt,gt);A.generateMipmaps=!1}else if(B){if(lt){let D=It(at);e.texStorage2D(i.TEXTURE_2D,T,Lt,D.width,D.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Nt,at)}else e.texImage2D(i.TEXTURE_2D,0,Lt,xt,Nt,at);m(A)&&d(K),Et.__version=J.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function tt(I,A,V){if(A.image.length!==6)return;let K=se(I,A),et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let J=n.get(et);if(et.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+V);let Et=ae.getPrimaries(ae.workingColorSpace),ht=A.colorSpace===Ci?null:ae.getPrimaries(A.colorSpace),Tt=A.colorSpace===Ci||Et===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,at=A.image[0]&&A.image[0].isDataTexture,xt=[];for(let F=0;F<6;F++)!Pt&&!at?xt[F]=_(A.image[F],!0,s.maxCubemapSize):xt[F]=at?A.image[F].image:A.image[F],xt[F]=we(A,xt[F]);let Nt=xt[0],Lt=r.convert(A.format,A.colorSpace),gt=r.convert(A.type),Xt=y(A.internalFormat,Lt,gt,A.colorSpace),B=A.isVideoTexture!==!0,lt=J.__version===void 0||K===!0,ft=et.dataReady,T=E(A,Nt);Yt(i.TEXTURE_CUBE_MAP,A);let D;if(Pt){B&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,T,Xt,Nt.width,Nt.height);for(let F=0;F<6;F++){D=xt[F].mipmaps;for(let O=0;O<D.length;O++){let W=D[O];A.format!==Wn?Lt!==null?B?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O,0,0,W.width,W.height,Lt,W.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O,Xt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O,0,0,W.width,W.height,Lt,gt,W.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O,Xt,W.width,W.height,0,Lt,gt,W.data)}}}else{if(D=A.mipmaps,B&&lt){D.length>0&&T++;let F=It(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,T,Xt,F.width,F.height)}for(let F=0;F<6;F++)if(at){B?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,xt[F].width,xt[F].height,Lt,gt,xt[F].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,Xt,xt[F].width,xt[F].height,0,Lt,gt,xt[F].data);for(let O=0;O<D.length;O++){let nt=D[O].image[F].image;B?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O+1,0,0,nt.width,nt.height,Lt,gt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O+1,Xt,nt.width,nt.height,0,Lt,gt,nt.data)}}else{B?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Lt,gt,xt[F]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,Xt,Lt,gt,xt[F]);for(let O=0;O<D.length;O++){let W=D[O];B?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O+1,0,0,Lt,gt,W.image[F]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,O+1,Xt,Lt,gt,W.image[F])}}}m(A)&&d(i.TEXTURE_CUBE_MAP),J.__version=et.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Mt(I,A,V,K,et,J){let Et=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),Tt=y(V.internalFormat,Et,ht,V.colorSpace),Pt=n.get(A),at=n.get(V);if(at.__renderTarget=A,!Pt.__hasExternalTextures){let xt=Math.max(1,A.width>>J),Nt=Math.max(1,A.height>>J);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,J,Tt,xt,Nt,A.depth,0,Et,ht,null):e.texImage2D(et,J,Tt,xt,Nt,0,Et,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,et,at.__webglTexture,0,le(A)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,et,at.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(I,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let K=A.depthTexture,et=K&&K.isDepthTexture?K.type:null,J=v(A.stencilBuffer,et),Et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=le(A);pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,J,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,J,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,J,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,I)}else{let K=A.textures;for(let et=0;et<K.length;et++){let J=K[et],Et=r.convert(J.format,J.colorSpace),ht=r.convert(J.type),Tt=y(J.internalFormat,Et,ht,J.colorSpace),Pt=le(A);V&&pt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Tt,A.width,A.height):pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Y(A.depthTexture,0);let et=K.__webglTexture,J=le(A);if(A.depthTexture.format===Ws)pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(A.depthTexture.format===sr)pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Wt(I){let A=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=K}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?Rt(A.__webglFramebuffer[0],I):Rt(A.__webglFramebuffer,I)}else if(V){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),kt(A.__webglDepthbuffer[K],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),kt(A.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(I,A,V){let K=n.get(I);A!==void 0&&Mt(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Wt(I)}function U(I){let A=I.texture,V=n.get(I),K=n.get(A);I.addEventListener("dispose",R);let et=I.textures,J=I.isWebGLCubeRenderTarget===!0,Et=et.length>1;if(Et||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)V.__webglFramebuffer[ht][Tt]=i.createFramebuffer()}else V.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<A.mipmaps.length;ht++)V.__webglFramebuffer[ht]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ht=0,Tt=et.length;ht<Tt;ht++){let Pt=n.get(et[ht]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&pt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let Tt=et[ht];V.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let Pt=r.convert(Tt.format,Tt.colorSpace),at=r.convert(Tt.type),xt=y(Tt.internalFormat,Pt,at,Tt.colorSpace,I.isXRRenderTarget===!0),Nt=le(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,xt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,A);for(let ht=0;ht<6;ht++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)Mt(V.__webglFramebuffer[ht][Tt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt);else Mt(V.__webglFramebuffer[ht],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(A)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ht=0,Tt=et.length;ht<Tt;ht++){let Pt=et[ht],at=n.get(Pt),xt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,at.__webglTexture),Yt(xt,Pt),Mt(V.__webglFramebuffer,I,Pt,i.COLOR_ATTACHMENT0+ht,xt,0),m(Pt)&&d(xt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),Yt(ht,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)Mt(V.__webglFramebuffer[Tt],I,A,i.COLOR_ATTACHMENT0,ht,Tt);else Mt(V.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ht,0);m(A)&&d(ht),e.unbindTexture()}I.depthBuffer&&Wt(I)}function me(I){let A=I.textures;for(let V=0,K=A.length;V<K;V++){let et=A[V];if(m(et)){let J=b(I),Et=n.get(et).__webglTexture;e.bindTexture(J,Et),d(J),e.unbindTexture()}}}let Vt=[],Dt=[];function St(I){if(I.samples>0){if(pt(I)===!1){let A=I.textures,V=I.width,K=I.height,et=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(I),ht=A.length>1;if(ht)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let Tt=I.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Pt]);let at=n.get(A[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,et,i.NEAREST),l===!0&&(Vt.length=0,Dt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Pt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Vt.push(J),Dt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Pt]);let at=n.get(A[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function le(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function $t(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function we(I,A){let V=I.colorSpace,K=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==cs&&V!==Ci&&(ae.getTransfer(V)===de?(K!==Wn||et!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function It(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=ke,this.setupRenderTarget=U,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=pt}function sx(i,t){function e(n,s=Ci){let r,o=ae.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===Wn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===nh)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===mo||n===go||n===_o||n===xo)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Il||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new bt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new wh,d={},b=e.getContextAttributes(),y=null,v=null,E=[],w=[],R=new ut,S=null,x=new Xe;x.viewport=new ge;let M=new Xe;M.viewport=new ge;let P=[x,M],N=new Da,H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let tt=E[j];return tt===void 0&&(tt=new Ys,E[j]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(j){let tt=E[j];return tt===void 0&&(tt=new Ys,E[j]=tt),tt.getGripSpace()},this.getHand=function(j){let tt=E[j];return tt===void 0&&(tt=new Ys,E[j]=tt),tt.getHandSpace()};function Y(j){let tt=w.indexOf(j.inputSource);if(tt===-1)return;let Mt=E[tt];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||o),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<E.length;j++){let tt=w[j];tt!==null&&(w[j]=null,E[j].disconnect(tt))}H=null,G=null,m.reset();for(let j in d)delete d[j];t.setRenderTarget(y),p=null,f=null,u=null,s=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,kt=null,Rt=null;b.depth&&(Rt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=b.stencil?sr:Ws,kt=b.stencil?ir:Xi);let Wt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new en(f.textureWidth,f.textureHeight,{format:Wn,type:ti,depthTexture:new Jr(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new en(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(j){for(let tt=0;tt<j.removed.length;tt++){let Mt=j.removed[tt],kt=w.indexOf(Mt);kt>=0&&(w[kt]=null,E[kt].disconnect(Mt))}for(let tt=0;tt<j.added.length;tt++){let Mt=j.added[tt],kt=w.indexOf(Mt);if(kt===-1){for(let Wt=0;Wt<E.length;Wt++)if(Wt>=w.length){w.push(Mt),kt=Wt;break}else if(w[Wt]===null){w[Wt]=Mt,kt=Wt;break}if(kt===-1)break}let Rt=E[kt];Rt&&Rt.connect(Mt)}}let Z=new L,ct=new L;function vt(j,tt,Mt){Z.setFromMatrixPosition(tt.matrixWorld),ct.setFromMatrixPosition(Mt.matrixWorld);let kt=Z.distanceTo(ct),Rt=tt.projectionMatrix.elements,Wt=Mt.projectionMatrix.elements,ke=Rt[14]/(Rt[10]-1),U=Rt[14]/(Rt[10]+1),me=(Rt[9]+1)/Rt[5],Vt=(Rt[9]-1)/Rt[5],Dt=(Rt[8]-1)/Rt[0],St=(Wt[8]+1)/Wt[0],le=ke*Dt,pt=ke*St,$t=kt/(-Dt+St),we=$t*-Dt;if(tt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(we),j.translateZ($t),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Rt[10]===-1)j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let It=ke+$t,I=U+$t,A=le-we,V=pt+(kt-we),K=me*U/I*It,et=Vt*U/I*It;j.projectionMatrix.makePerspective(A,V,K,et,It,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function At(j,tt){tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let tt=j.near,Mt=j.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),N.near=M.near=x.near=tt,N.far=M.far=x.far=Mt,(H!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,G=N.far),N.layers.mask=j.layers.mask|6,x.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let kt=j.parent,Rt=N.cameras;At(N,kt);for(let Wt=0;Wt<Rt.length;Wt++)At(Rt[Wt],kt);Rt.length===2?vt(N,x,M):N.projectionMatrix.copy(x.projectionMatrix),Yt(j,N,kt)};function Yt(j,tt,Mt){Mt===null?j.matrix.copy(tt.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(tt.projectionMatrix),j.projectionMatrixInverse.copy(tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=$s*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return d[j]};let se=null;function Me(j,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let kt=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let U=0;U<Mt.length;U++){let me=Mt[U],Vt=null;if(p!==null)Vt=p.getViewport(me);else{let St=u.getViewSubImage(f,me);Vt=St.viewport,U===0&&(t.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(v))}let Dt=P[U];Dt===void 0&&(Dt=new Xe,Dt.layers.enable(U),Dt.viewport=new ge,P[U]=Dt),Dt.matrix.fromArray(me.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(me.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),U===0&&(N.matrix.copy(Dt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(Dt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let U=u.getDepthInformation(Mt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Rt&&Rt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<Mt.length;U++){let me=Mt[U].camera;if(me){let Vt=d[me];Vt||(Vt=new Kr,d[me]=Vt);let Dt=u.getCameraImage(me);Vt.sourceTexture=Dt}}}}for(let Mt=0;Mt<E.length;Mt++){let kt=w[Mt],Rt=E[Mt];kt!==null&&Rt!==void 0&&Rt.update(kt,tt,c||o)}se&&se(j,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let jt=new Rd;jt.setAnimationLoop(Me),this.setAnimationLoop=function(j){se=j},this.dispose=function(){}}},vs=new Sn,ax=new fe;function lx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ah(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,b,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,b,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ye&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ye&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let b=t.get(d),y=b.envMap,v=b.envMapRotation;y&&(m.envMap.value=y,vs.copy(v),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(vs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,b,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*b,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,b){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let b=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let v=y.program;n.uniformBlockBinding(b,v)}function c(b,y){let v=s[b.id];v===void 0&&(g(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(b,E);let w=t.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let y=u();b.__bindingPointIndex=y;let v=i.createBuffer(),E=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],v=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,R=v.length;w<R;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let x=0,M=S.length;x<M;x++){let P=S[x];if(p(P,w,x,E)===!0){let N=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],G=0;for(let Y=0;Y<H.length;Y++){let q=H[Y],Q=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,N+G,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,v,E){let w=b.value,R=y+"_"+v;if(E[R]===void 0)return typeof w=="number"||typeof w=="boolean"?E[R]=w:E[R]=w.clone(),!0;{let S=E[R];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return E[R]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(b){let y=b.uniforms,v=0,E=16;for(let R=0,S=y.length;R<S;R++){let x=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,P=x.length;M<P;M++){let N=x[M],H=Array.isArray(N.value)?N.value:[N.value];for(let G=0,Y=H.length;G<Y;G++){let q=H[G],Q=_(q),Z=v%E,ct=Z%Q.boundary,vt=Z+ct;v+=ct,vt!==0&&E-vt<Q.storage&&(v+=E-vt),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Q.storage}}}let w=v%E;return w>0&&(v+=E-w),b.__size=v,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Bl=class{constructor(t={}){let{canvas:e=ed(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=rn;let w=0,R=0,S=null,x=-1,M=null,P=new ge,N=new ge,H=null,G=new dt(0),Y=0,q=e.width,Q=e.height,Z=1,ct=null,vt=null,At=new ge(0,0,q,Q),Yt=new ge(0,0,q,Q),se=!1,Me=new Js,jt=!1,j=!1,tt=new fe,Mt=new L,kt=new ge,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function ke(){return S===null?Z:1}let U=n;function me(C,z){return e.getContext(C,z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",T,!1),e.addEventListener("webglcontextcreationerror",D,!1),U===null){let z="webgl2";if(U=me(z,C),U===null)throw me(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Vt,Dt,St,le,pt,$t,we,It,I,A,V,K,et,J,Et,ht,Tt,Pt,at,xt,Nt,Lt,gt,Xt;function B(){Vt=new Ag(U),Vt.init(),Lt=new sx(U,Vt),Dt=new yg(U,Vt,t,Lt),St=new nx(U,Vt),Dt.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),le=new Ig(U),pt=new G_,$t=new ix(U,Vt,St,pt,Dt,Lt,le),we=new bg(v),It=new Tg(v),I=new Fp(U),gt=new xg(U,I),A=new Rg(U,I,le,gt),V=new Lg(U,A,I,le),at=new Pg(U,Dt,$t),ht=new Mg(pt),K=new V_(v,we,It,Vt,Dt,gt,ht),et=new lx(v,pt),J=new $_,Et=new K_(Vt),Pt=new _g(v,we,It,St,V,p,l),Tt=new tx(v,V,Dt),Xt=new cx(U,le,Dt,St),xt=new vg(U,Vt,le),Nt=new Cg(U,Vt,le),le.programs=K.programs,v.capabilities=Dt,v.extensions=Vt,v.properties=pt,v.renderLists=J,v.shadowMap=Tt,v.state=St,v.info=le}B();let lt=new Eh(v,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Vt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Vt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(q,Q,!1))},this.getSize=function(C){return C.set(q,Q)},this.setSize=function(C,z,$=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,Q=z,e.width=Math.floor(C*Z),e.height=Math.floor(z*Z),$===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(q*Z,Q*Z).floor()},this.setDrawingBufferSize=function(C,z,$){q=C,Q=z,Z=$,e.width=Math.floor(C*$),e.height=Math.floor(z*$),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(At)},this.setViewport=function(C,z,$,X){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,z,$,X),St.viewport(P.copy(At).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(Yt)},this.setScissor=function(C,z,$,X){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,z,$,X),St.scissor(N.copy(Yt).multiplyScalar(Z).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){St.setScissorTest(se=C)},this.setOpaqueSort=function(C){ct=C},this.setTransparentSort=function(C){vt=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,$=!0){let X=0;if(C){let k=!1;if(S!==null){let rt=S.texture.format;k=rt===sl||rt===il||rt===nl}if(k){let rt=S.texture.type,_t=rt===ti||rt===Xi||rt===nr||rt===ir||rt===Qa||rt===tl,Ct=Pt.getClearColor(),wt=Pt.getClearAlpha(),Ht=Ct.r,Gt=Ct.g,Ut=Ct.b;_t?(g[0]=Ht,g[1]=Gt,g[2]=Ut,g[3]=wt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Ht,_[1]=Gt,_[2]=Ut,_[3]=wt,U.clearBufferiv(U.COLOR,0,_))}else X|=U.COLOR_BUFFER_BIT}z&&(X|=U.DEPTH_BUFFER_BIT),$&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",T,!1),e.removeEventListener("webglcontextcreationerror",D,!1),Pt.dispose(),J.dispose(),Et.dispose(),pt.dispose(),we.dispose(),It.dispose(),V.dispose(),gt.dispose(),Xt.dispose(),K.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Zt),lt.removeEventListener("sessionend",Kt),he.stop()};function ft(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function T(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=le.autoReset,z=Tt.enabled,$=Tt.autoUpdate,X=Tt.needsUpdate,k=Tt.type;B(),le.autoReset=C,Tt.enabled=z,Tt.autoUpdate=$,Tt.needsUpdate=X,Tt.type=k}function D(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function F(C){let z=C.target;z.removeEventListener("dispose",F),O(z)}function O(C){W(C),pt.remove(C)}function W(C){let z=pt.get(C).programs;z!==void 0&&(z.forEach(function($){K.releaseProgram($)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,$,X,k,rt){z===null&&(z=Rt);let _t=k.isMesh&&k.matrixWorld.determinant()<0,Ct=vn(C,z,$,X,k);St.setMaterial(X,_t);let wt=$.index,Ht=1;if(X.wireframe===!0){if(wt=A.getWireframeAttribute($),wt===void 0)return;Ht=2}let Gt=$.drawRange,Ut=$.attributes.position,re=Gt.start*Ht,be=(Gt.start+Gt.count)*Ht;rt!==null&&(re=Math.max(re,rt.start*Ht),be=Math.min(be,(rt.start+rt.count)*Ht)),wt!==null?(re=Math.max(re,0),be=Math.min(be,wt.count)):Ut!=null&&(re=Math.max(re,0),be=Math.min(be,Ut.count));let ze=be-re;if(ze<0||ze===1/0)return;gt.setup(k,X,Ct,$,wt);let Pe,Ee=xt;if(wt!==null&&(Pe=I.get(wt),Ee=Nt,Ee.setIndex(Pe)),k.isMesh)X.wireframe===!0?(St.setLineWidth(X.wireframeLinewidth*ke()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(k.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),St.setLineWidth(Bt*ke()),k.isLineSegments?Ee.setMode(U.LINES):k.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else k.isPoints?Ee.setMode(U.POINTS):k.isSprite&&Ee.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Bt=k._multiDrawStarts,Ue=k._multiDrawCounts,ue=k._multiDrawCount,In=wt?I.get(wt).bytesPerElement:1,As=pt.get(X).currentProgram.getUniforms();for(let Pn=0;Pn<ue;Pn++)As.setValue(U,"_gl_DrawID",Pn),Ee.render(Bt[Pn]/In,Ue[Pn])}else if(k.isInstancedMesh)Ee.renderInstances(re,ze,k.count);else if($.isInstancedBufferGeometry){let Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ue=Math.min($.instanceCount,Bt);Ee.renderInstances(re,ze,Ue)}else Ee.render(re,ze)};function nt(C,z,$){C.transparent===!0&&C.side===Gn&&C.forceSinglePass===!1?(C.side=Ye,C.needsUpdate=!0,$e(C,z,$),C.side=Jn,C.needsUpdate=!0,$e(C,z,$),C.side=Gn):$e(C,z,$)}this.compile=function(C,z,$=null){$===null&&($=C),d=Et.get($),d.init(z),y.push(d),$.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),C!==$&&C.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let X=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let rt=k.material;if(rt)if(Array.isArray(rt))for(let _t=0;_t<rt.length;_t++){let Ct=rt[_t];nt(Ct,$,k),X.add(Ct)}else nt(rt,$,k),X.add(rt)}),d=y.pop(),X},this.compileAsync=function(C,z,$=null){let X=this.compile(C,z,$);return new Promise(k=>{function rt(){if(X.forEach(function(_t){pt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){k(C);return}setTimeout(rt,10)}Vt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let it=null;function Ft(C){it&&it(C)}function Zt(){he.stop()}function Kt(){he.start()}let he=new Rd;he.setAnimationLoop(Ft),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(C){it=C,lt.setAnimationLoop(C),C===null?he.stop():he.start()},lt.addEventListener("sessionstart",Zt),lt.addEventListener("sessionend",Kt),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,S),d=Et.get(C,y.length),d.init(z),y.push(d),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Me.setFromProjectionMatrix(tt,Zn,z.reversedDepth),j=this.localClippingEnabled,jt=ht.init(this.clippingPlanes,j),m=J.get(C,b.length),m.init(),b.push(m),lt.enabled===!0&&lt.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&Ae(rt,z,-1/0,v.sortObjects)}Ae(C,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,vt),Wt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Wt&&Pt.addToRenderList(m,C),this.info.render.frame++,jt===!0&&ht.beginShadows();let $=d.state.shadowsArray;Tt.render($,C,z),jt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(d.setupLights(),z.isArrayCamera){let rt=z.cameras;if(k.length>0)for(let _t=0,Ct=rt.length;_t<Ct;_t++){let wt=rt[_t];Ie(X,k,C,wt)}Wt&&Pt.render(C);for(let _t=0,Ct=rt.length;_t<Ct;_t++){let wt=rt[_t];xn(m,C,wt,wt.viewport)}}else k.length>0&&Ie(X,k,C,z),Wt&&Pt.render(C),xn(m,C,z);S!==null&&R===0&&($t.updateMultisampleRenderTarget(S),$t.updateRenderTargetMipmap(S)),C.isScene===!0&&C.onAfterRender(v,C,z),gt.resetDefaultState(),x=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],jt===!0&&ht.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ae(C,z,$,X){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Me.intersectsSprite(C)){X&&kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);let _t=V.update(C),Ct=C.material;Ct.visible&&m.push(C,_t,Ct,$,kt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Me.intersectsObject(C))){let _t=V.update(C),Ct=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),kt.copy(C.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),kt.copy(_t.boundingSphere.center)),kt.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(Ct)){let wt=_t.groups;for(let Ht=0,Gt=wt.length;Ht<Gt;Ht++){let Ut=wt[Ht],re=Ct[Ut.materialIndex];re&&re.visible&&m.push(C,_t,re,$,kt.z,Ut)}}else Ct.visible&&m.push(C,_t,Ct,$,kt.z,null)}}let rt=C.children;for(let _t=0,Ct=rt.length;_t<Ct;_t++)Ae(rt[_t],z,$,X)}function xn(C,z,$,X){let k=C.opaque,rt=C.transmissive,_t=C.transparent;d.setupLightsView($),jt===!0&&ht.setGlobalState(v.clippingPlanes,$),X&&St.viewport(P.copy(X)),k.length>0&&Ot(k,z,$),rt.length>0&&Ot(rt,z,$),_t.length>0&&Ot(_t,z,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Ie(C,z,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new en(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?En:ti,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let rt=d.state.transmissionRenderTarget[X.id],_t=X.viewport||P;rt.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);let Ct=v.getRenderTarget(),wt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(rt),v.getClearColor(G),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&Pt.render($);let Gt=v.toneMapping;v.toneMapping=Ri;let Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),jt===!0&&ht.setGlobalState(v.clippingPlanes,X),Ot(C,$,X),$t.updateMultisampleRenderTarget(rt),$t.updateRenderTargetMipmap(rt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let be=0,ze=z.length;be<ze;be++){let Pe=z[be],Ee=Pe.object,Bt=Pe.geometry,Ue=Pe.material,ue=Pe.group;if(Ue.side===Gn&&Ee.layers.test(X.layers)){let In=Ue.side;Ue.side=Ye,Ue.needsUpdate=!0,Re(Ee,$,X,Bt,Ue,ue),Ue.side=In,Ue.needsUpdate=!0,re=!0}}re===!0&&($t.updateMultisampleRenderTarget(rt),$t.updateRenderTargetMipmap(rt))}v.setRenderTarget(Ct,wt,Ht),v.setClearColor(G,Y),Ut!==void 0&&(X.viewport=Ut),v.toneMapping=Gt}function Ot(C,z,$){let X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,rt=C.length;k<rt;k++){let _t=C[k],Ct=_t.object,wt=_t.geometry,Ht=_t.group,Gt=_t.material;Gt.allowOverride===!0&&X!==null&&(Gt=X),Ct.layers.test($.layers)&&Re(Ct,z,$,wt,Gt,Ht)}}function Re(C,z,$,X,k,rt){C.onBeforeRender(v,z,$,X,k,rt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,z,$,X,C,rt),k.transparent===!0&&k.side===Gn&&k.forceSinglePass===!1?(k.side=Ye,k.needsUpdate=!0,v.renderBufferDirect($,z,X,k,C,rt),k.side=Jn,k.needsUpdate=!0,v.renderBufferDirect($,z,X,k,C,rt),k.side=Gn):v.renderBufferDirect($,z,X,k,C,rt),C.onAfterRender(v,z,$,X,k,rt)}function $e(C,z,$){z.isScene!==!0&&(z=Rt);let X=pt.get(C),k=d.state.lights,rt=d.state.shadowsArray,_t=k.state.version,Ct=K.getParameters(C,k.state,rt,z,$),wt=K.getProgramCacheKey(Ct),Ht=X.programs;X.environment=C.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(C.isMeshStandardMaterial?It:we).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",F),Ht=new Map,X.programs=Ht);let Gt=Ht.get(wt);if(Gt!==void 0){if(X.currentProgram===Gt&&X.lightsStateVersion===_t)return Be(C,Ct),Gt}else Ct.uniforms=K.getUniforms(C),C.onBeforeCompile(Ct,v),Gt=K.acquireProgram(Ct,wt),Ht.set(wt,Gt),X.uniforms=Ct.uniforms;let Ut=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ut.clippingPlanes=ht.uniform),Be(C,Ct),X.needsLights=dn(C),X.lightsStateVersion=_t,X.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Gt,X.uniformsList=null,Gt}function Oe(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=cr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Be(C,z){let $=pt.get(C);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function vn(C,z,$,X,k){z.isScene!==!0&&(z=Rt),$t.resetTextureUnits();let rt=z.fog,_t=X.isMeshStandardMaterial?z.environment:null,Ct=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:cs,wt=(X.isMeshStandardMaterial?It:we).get(X.envMap||_t),Ht=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Gt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,be=!!$.morphAttributes.color,ze=Ri;X.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ze=v.toneMapping);let Pe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ee=Pe!==void 0?Pe.length:0,Bt=pt.get(X),Ue=d.state.lights;if(jt===!0&&(j===!0||C!==M)){let fn=C===M&&X.id===x;ht.setState(X,C,fn)}let ue=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ue.state.version||Bt.outputColorSpace!==Ct||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isBatchedMesh&&Bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==wt||X.fog===!0&&Bt.fog!==rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ht.numPlanes||Bt.numIntersection!==ht.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Gt||Bt.morphTargets!==Ut||Bt.morphNormals!==re||Bt.morphColors!==be||Bt.toneMapping!==ze||Bt.morphTargetsCount!==Ee)&&(ue=!0):(ue=!0,Bt.__version=X.version);let In=Bt.currentProgram;ue===!0&&(In=$e(X,z,k));let As=!1,Pn=!1,Er=!1,Ne=In.getUniforms(),Bn=Bt.uniforms;if(St.useProgram(In.program)&&(As=!0,Pn=!0,Er=!0),X.id!==x&&(x=X.id,Pn=!0),As||M!==C){St.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ne.setValue(U,"projectionMatrix",C.projectionMatrix),Ne.setValue(U,"viewMatrix",C.matrixWorldInverse);let yn=Ne.map.cameraPosition;yn!==void 0&&yn.setValue(U,Mt.setFromMatrixPosition(C.matrixWorld)),Dt.logarithmicDepthBuffer&&Ne.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ne.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Pn=!0,Er=!0)}if(k.isSkinnedMesh){Ne.setOptional(U,k,"bindMatrix"),Ne.setOptional(U,k,"bindMatrixInverse");let fn=k.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ne.setValue(U,"boneTexture",fn.boneTexture,$t))}k.isBatchedMesh&&(Ne.setOptional(U,k,"batchingTexture"),Ne.setValue(U,"batchingTexture",k._matricesTexture,$t),Ne.setOptional(U,k,"batchingIdTexture"),Ne.setValue(U,"batchingIdTexture",k._indirectTexture,$t),Ne.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&Ne.setValue(U,"batchingColorTexture",k._colorsTexture,$t));let zn=$.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&at.update(k,$,In),(Pn||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,Ne.setValue(U,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Bn.envMap.value=wt,Bn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Bn.envMapIntensity.value=z.environmentIntensity),Pn&&(Ne.setValue(U,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&ie(Bn,Er),rt&&X.fog===!0&&et.refreshFogUniforms(Bn,rt),et.refreshMaterialUniforms(Bn,X,Z,Q,d.state.transmissionRenderTarget[C.id]),cr.upload(U,Oe(Bt),Bn,$t)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(cr.upload(U,Oe(Bt),Bn,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ne.setValue(U,"center",k.center),Ne.setValue(U,"modelViewMatrix",k.modelViewMatrix),Ne.setValue(U,"normalMatrix",k.normalMatrix),Ne.setValue(U,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let fn=X.uniformsGroups;for(let yn=0,cc=fn.length;yn<cc;yn++){let ns=fn[yn];Xt.update(ns,In),Xt.bind(ns,In)}}return In}function ie(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function dn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(C,z,$){let X=pt.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),pt.get(C.texture).__webglTexture=z,pt.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let $=pt.get(C);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0};let Li=U.createFramebuffer();this.setRenderTarget=function(C,z=0,$=0){S=C,w=z,R=$;let X=!0,k=null,rt=!1,_t=!1;if(C){let wt=pt.get(C);if(wt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)$t.setupRenderTarget(C);else if(wt.__hasExternalTextures)$t.rebindTextures(C,pt.get(C.texture).__webglTexture,pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ut=C.depthTexture;if(wt.__boundDepthTexture!==Ut){if(Ut!==null&&pt.has(Ut)&&(C.width!==Ut.image.width||C.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(C)}}let Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);let Gt=pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?k=Gt[z][$]:k=Gt[z],rt=!0):C.samples>0&&$t.useMultisampledRTT(C)===!1?k=pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[$]:k=Gt,P.copy(C.viewport),N.copy(C.scissor),H=C.scissorTest}else P.copy(At).multiplyScalar(Z).floor(),N.copy(Yt).multiplyScalar(Z).floor(),H=se;if($!==0&&(k=Li),St.bindFramebuffer(U.FRAMEBUFFER,k)&&X&&St.drawBuffers(C,k),St.viewport(P),St.scissor(N),St.setScissorTest(H),rt){let wt=pt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt.__webglTexture,$)}else if(_t){let wt=z;for(let Ht=0;Ht<C.textures.length;Ht++){let Gt=pt.get(C.textures[Ht]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ht,Gt.__webglTexture,$,wt)}}else if(C!==null&&$!==0){let wt=pt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,$)}x=-1},this.readRenderTargetPixels=function(C,z,$,X,k,rt,_t,Ct=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){St.bindFramebuffer(U.FRAMEBUFFER,wt);try{let Ht=C.textures[Ct],Gt=Ht.format,Ut=Ht.type;if(!Dt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-X&&$>=0&&$<=C.height-k&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct),U.readPixels(z,$,X,k,Lt.convert(Gt),Lt.convert(Ut),rt))}finally{let Ht=S!==null?pt.get(S).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,z,$,X,k,rt,_t,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt)if(z>=0&&z<=C.width-X&&$>=0&&$<=C.height-k){St.bindFramebuffer(U.FRAMEBUFFER,wt);let Ht=C.textures[Ct],Gt=Ht.format,Ut=Ht.type;if(!Dt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ct),U.readPixels(z,$,X,k,Lt.convert(Gt),Lt.convert(Ut),0);let be=S!==null?pt.get(S).__webglFramebuffer:null;St.bindFramebuffer(U.FRAMEBUFFER,be);let ze=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await nd(U,ze,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(re),U.deleteSync(ze),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,$=0){let X=Math.pow(2,-$),k=Math.floor(C.image.width*X),rt=Math.floor(C.image.height*X),_t=z!==null?z.x:0,Ct=z!==null?z.y:0;$t.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,_t,Ct,k,rt),St.unbindTexture()};let _i=U.createFramebuffer(),Ts=U.createFramebuffer();this.copyTextureToTexture=function(C,z,$=null,X=null,k=0,rt=null){rt===null&&(k!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=k,k=0):rt=0);let _t,Ct,wt,Ht,Gt,Ut,re,be,ze,Pe=C.isCompressedTexture?C.mipmaps[rt]:C.image;if($!==null)_t=$.max.x-$.min.x,Ct=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,Ht=$.min.x,Gt=$.min.y,Ut=$.isBox3?$.min.z:0;else{let zn=Math.pow(2,-k);_t=Math.floor(Pe.width*zn),Ct=Math.floor(Pe.height*zn),C.isDataArrayTexture?wt=Pe.depth:C.isData3DTexture?wt=Math.floor(Pe.depth*zn):wt=1,Ht=0,Gt=0,Ut=0}X!==null?(re=X.x,be=X.y,ze=X.z):(re=0,be=0,ze=0);let Ee=Lt.convert(z.format),Bt=Lt.convert(z.type),Ue;z.isData3DTexture?($t.setTexture3D(z,0),Ue=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($t.setTexture2DArray(z,0),Ue=U.TEXTURE_2D_ARRAY):($t.setTexture2D(z,0),Ue=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let ue=U.getParameter(U.UNPACK_ROW_LENGTH),In=U.getParameter(U.UNPACK_IMAGE_HEIGHT),As=U.getParameter(U.UNPACK_SKIP_PIXELS),Pn=U.getParameter(U.UNPACK_SKIP_ROWS),Er=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ut);let Ne=C.isDataArrayTexture||C.isData3DTexture,Bn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let zn=pt.get(C),fn=pt.get(z),yn=pt.get(zn.__renderTarget),cc=pt.get(fn.__renderTarget);St.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,cc.__webglFramebuffer);for(let ns=0;ns<wt;ns++)Ne&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.get(C).__webglTexture,k,Ut+ns),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pt.get(z).__webglTexture,rt,ze+ns)),U.blitFramebuffer(Ht,Gt,_t,Ct,re,be,_t,Ct,U.DEPTH_BUFFER_BIT,U.NEAREST);St.bindFramebuffer(U.READ_FRAMEBUFFER,null),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||pt.has(C)){let zn=pt.get(C),fn=pt.get(z);St.bindFramebuffer(U.READ_FRAMEBUFFER,_i),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ts);for(let yn=0;yn<wt;yn++)Ne?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zn.__webglTexture,k,Ut+yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zn.__webglTexture,k),Bn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,fn.__webglTexture,rt,ze+yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fn.__webglTexture,rt),k!==0?U.blitFramebuffer(Ht,Gt,_t,Ct,re,be,_t,Ct,U.COLOR_BUFFER_BIT,U.NEAREST):Bn?U.copyTexSubImage3D(Ue,rt,re,be,ze+yn,Ht,Gt,_t,Ct):U.copyTexSubImage2D(Ue,rt,re,be,Ht,Gt,_t,Ct);St.bindFramebuffer(U.READ_FRAMEBUFFER,null),St.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Bn?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Ue,rt,re,be,ze,_t,Ct,wt,Ee,Bt,Pe.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,rt,re,be,ze,_t,Ct,wt,Ee,Pe.data):U.texSubImage3D(Ue,rt,re,be,ze,_t,Ct,wt,Ee,Bt,Pe):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,rt,re,be,_t,Ct,Ee,Bt,Pe.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,rt,re,be,Pe.width,Pe.height,Ee,Pe.data):U.texSubImage2D(U.TEXTURE_2D,rt,re,be,_t,Ct,Ee,Bt,Pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,ue),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,In),U.pixelStorei(U.UNPACK_SKIP_PIXELS,As),U.pixelStorei(U.UNPACK_SKIP_ROWS,Pn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Er),rt===0&&z.generateMipmaps&&U.generateMipmap(Ue),St.unbindTexture()},this.initRenderTarget=function(C){pt.get(C).__webglFramebuffer===void 0&&$t.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$t.setTextureCube(C,0):C.isData3DTexture?$t.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$t.setTexture2DArray(C,0):$t.setTexture2D(C,0),St.unbindTexture()},this.resetState=function(){w=0,R=0,S=null,St.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Dd={type:"change"},Rh={type:"start"},Nd={type:"end"},kl=new hs,Ud=new mn,hx=Math.cos(70*or.DEG2RAD),Ke=new L,Tn=2*Math.PI,Se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ah=1e-6,Hl=class extends ho{constructor(t,e=null){super(t,e),this.state=Se.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:li.ROTATE,MIDDLE:li.DOLLY,RIGHT:li.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new hn,this._lastTargetPosition=new L,this._quat=new hn().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ai,this._sphericalDelta=new ai,this._scale=1,this._panOffset=new L,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new L,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dx.bind(this),this._onPointerDown=ux.bind(this),this._onPointerUp=fx.bind(this),this._onContextMenu=yx.bind(this),this._onMouseWheel=gx.bind(this),this._onKeyDown=_x.bind(this),this._onTouchStart=xx.bind(this),this._onTouchMove=vx.bind(this),this._onMouseDown=px.bind(this),this._onMouseMove=mx.bind(this),this._interceptControlDown=Mx.bind(this),this._interceptControlUp=bx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dd),this.update(),this.state=Se.NONE}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===Se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ke.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(kl.origin.copy(this.object.position),kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kl.direction))<hx?this.object.lookAt(this.target):(Ud.setFromNormalAndCoplanarPoint(this.object.up,this.target),kl.intersectPlane(Ud,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ah||this._lastTargetPosition.distanceToSquared(this.target)>Ah?(this.dispatchEvent(Dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Tn/60*this.autoRotateSpeed*t:Tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ke.copy(s).sub(this.target);let r=Ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ux(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function dx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function fx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Nd),this.state=Se.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function px(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Se.DOLLY;break;case li.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}break;case li.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Se.PAN}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Rh)}function mx(i){switch(this.state){case Se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function gx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Se.NONE||(i.preventDefault(),this.dispatchEvent(Rh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Nd))}function _x(i){this.enabled!==!1&&this._handleKeyDown(i)}function xx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Se.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Se.TOUCH_PAN;break;default:this.state=Se.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Se.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Se.TOUCH_DOLLY_ROTATE;break;default:this.state=Se.NONE}break;default:this.state=Se.NONE}this.state!==Se.NONE&&this.dispatchEvent(Rh)}function vx(i){switch(this._trackPointer(i),this.state){case Se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Se.NONE}}function yx(i){this.enabled!==!1&&i.preventDefault()}function Mx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Sx=new ps(-1,1,1,-1,0,1),Ch=class extends De{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},wx=new Ch,Yi=class{constructor(t){this._mesh=new bt(wx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Sx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Vl=class extends Fn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ni.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Yi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var yo=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gl=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Wl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Vl(ur),this.copyPass.material.blending=Qn,this.clock=new co}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yo!==void 0&&(o instanceof yo?n=!0:o instanceof Gl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $l=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Fd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var dr=class i extends Fn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,o,{type:En}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new en(r,o,{type:En});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new en(r,o,{type:En});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Fd;this.highPassUniforms=ni.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ut(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ni.clone(ur.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,blending:uo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new dt,this._oldClearAlpha=1,this._basic=new Un,this._fsQuad=new Yi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ce({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ce({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};dr.BlurDirectionX=new ut(1,0);dr.BlurDirectionY=new ut(0,1);var Mo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xl=class extends Fn{constructor(){super(),this.uniforms=ni.clone(Mo.uniforms),this.material=new ro({name:Mo.name,uniforms:this.uniforms,vertexShader:Mo.vertexShader,fragmentShader:Mo.fragmentShader}),this._fsQuad=new Yi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===de&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ga?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ya?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ce={uTime:{value:0},uDefAmp:{value:0},uSpanA:{value:-50},uSpanB:{value:50},uSpans:{value:1},uShake:{value:0},uGlowColor:{value:new dt(1,.1,.05)},uGlow:{value:0},uScanX:{value:-1e5},uScanColor:{value:new dt(.25,.85,1)},uScanWidth:{value:4},uViz:{value:0},uReveal:{value:1e5},uInflate:{value:.4},uStressScale:{value:.6}};function Od(i){let t=ce,e=t.uSpanA.value,n=t.uSpanB.value,s=(i-e)/(n-e);if(s<=0||s>=1)return 0;let r=s*t.uSpans.value;return t.uDefAmp.value*Math.sin(Math.PI*(r-Math.floor(r)))}var Bd=`
uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake;
varying vec3 vBWorld;
varying float vObjY;
float bSpanT(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`,zd=`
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
`,Ex=`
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
`,Tx=`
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
`,Ax=`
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
`,Rx={c:-1,t:1,b:2,n:0},kd=new Ce({uniforms:ce,transparent:!0,depthWrite:!1,blending:wi,vertexShader:`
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
    }`}),Hd=(()=>{let i=new Qs({depthPacking:Dl});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,ce),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Bd).replace("#include <project_vertex>",zd),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uReveal;
varying vec3 vBWorld;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`)},i.customProgramCacheKey=()=>"bridge-depth-v1",i})();function $n(i={}){let t=new Fe({color:i.color??13421772,metalness:i.metalness??.2,roughness:i.roughness??.6,map:i.map||null,side:i.side??Jn});t.userData.bridge=!0;let e={uStressBase:{value:i.sb??.3},uStressPeak:{value:i.sp??.6},uRole:{value:Rx[i.role??"n"]},uHalfH:{value:i.halfH??1}};return t.userData.local=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,ce,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Bd).replace("#include <project_vertex>",zd),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Ex).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`).replace("#include <color_fragment>",Tx).replace("#include <emissivemap_fragment>",Ax)},t.customProgramCacheKey=()=>"bridge-v1",t}var He={now:0,frame:0},ql=[],Ih=new Set;function qt(i){return new Promise(t=>ql.push({t:He.now+Math.max(0,i),resolve:t}))}var An={linear:i=>i,inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,out:i=>1-Math.pow(1-i,3),in:i=>i*i*i,outBack:i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)};function nn(i,t,e=An.inOut){return new Promise(n=>{let s={start:He.now,duration:Math.max(1e-4,i),fn:t,easing:e,resolve:n};Ih.add(s),t(e(0))})}function Ph(i){He.now+=i,He.frame++;for(let t of[...Ih]){let e=Math.min(1,(He.now-t.start)/t.duration);t.fn(t.easing(e)),e>=1&&(Ih.delete(t),t.resolve())}for(let t=ql.length-1;t>=0;t--)ql[t].t<=He.now&&ql.splice(t,1)[0].resolve()}var Yl=class{constructor(t,{quality:e="high"}={}){this.canvas=t;let n=this.renderer=new Bl({canvas:t,antialias:!1,powerPreference:"high-performance"});this.quality=e==="high"?1:0,n.setPixelRatio(this.pixelRatio()),n.shadowMap.enabled=!0,n.shadowMap.type=Ua,n.toneMapping=er,n.toneMappingExposure=.6,n.outputColorSpace=rn,this.camera=new Xe(42,16/9,.5,12e3),this.camera.position.set(80,40,80),this.target=new L,this.controls=new Hl(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.enabled=!1,this.controls.addEventListener("start",()=>{this.userControl=!0});let s=this.controls._rotateUp.bind(this.controls);this.controls._rotateUp=o=>s(this.invertY?-o:o),this.invertY=!1,this.autoRotate=!0,this.shadowSize=2048;let r=new ut;n.getDrawingBufferSize(r),this.rt=new en(r.x||1,r.y||1,{type:En,samples:4}),this.composer=new Wl(n,this.rt),this.renderPass=new $l(new jn,this.camera),this.bloom=new dr(new ut(256,256),.6,.5,2.6),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(new Xl),this.world=null,this.orbitSpeed=0,this.shift=0,this.shiftTarget=0,this.shiftY=0,this.shiftYTarget=0,this.sway=null,this.userControl=!1,this.flying=!1,this.flySeq=0,this.resize(),window.addEventListener("resize",()=>this.resize())}pixelRatio(){let t=window.devicePixelRatio||1;return[Math.min(t,1.5)*.75,Math.min(t,1.5),Math.min(t*1.5,2)][this.quality]}configure({quality:t,samples:e,shadowSize:n,autoRotate:s,rotateButton:r,panButton:o,sensitivity:a,invertY:l}){let c=li,h=this.controls;h.mouseButtons={LEFT:null,MIDDLE:c.DOLLY,RIGHT:null},h.mouseButtons[r==="right"?"RIGHT":"LEFT"]=c.ROTATE,h.mouseButtons[o==="middle"?"MIDDLE":r==="right"?"LEFT":"RIGHT"]=c.PAN,h.rotateSpeed=.4+a,h.panSpeed=.4+a,h.zoomSpeed=.4+a,this.invertY=l,this.autoRotate=s,t!==this.quality&&(this.quality=t,this.renderer.setPixelRatio(this.pixelRatio()),this.resize());for(let u of[this.composer.renderTarget1,this.composer.renderTarget2])u.samples!==e&&(u.samples=e,u.dispose());n!==this.shadowSize&&(this.shadowSize=n,this.applyShadows())}applyShadows(){this.world?.scene.traverse(t=>{!t.isLight||!t.castShadow||t.shadow.mapSize.x===this.shadowSize||(t.shadow.mapSize.set(this.shadowSize,this.shadowSize),t.shadow.map?.dispose(),t.shadow.map=null)})}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.camera.aspect=t/e,this.applyShift()}applyShift(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;Math.abs(this.shift)<.5&&Math.abs(this.shiftY)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(t,e,-this.shift,this.shiftY,t,e),this.camera.updateProjectionMatrix()}setShift(t,e=0){this.shiftTarget=t,this.shiftYTarget=e}snapShift(){this.shift=this.shiftTarget,this.shiftY=this.shiftYTarget,this.applyShift()}setWorld(t,{pos:e,target:n}={}){this.world=t,this.renderPass.scene=t.scene,this.renderer.toneMappingExposure=t.exposure??.6,t.applySpan?.(),this.applyShadows(),this.jumpTo(e||t.cam.pos,n||t.cam.target)}jumpTo(t,e){this.flySeq++,this.flying=!1,this.camera.position.copy(t),this.target.copy(e),this.controls.target.copy(e),this.camera.lookAt(e),this.userControl=!1,this.sway&&(this.sway.base=null)}flyTo(t,e,n=2,s=An.inOut){let r=this.camera.position.clone(),o=this.target.clone(),a=t.clone(),l=e.clone(),c=new ai().setFromVector3(r.clone().sub(o)),h=new ai().setFromVector3(a.clone().sub(l)),u=h.theta-c.theta;u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2);let f=++this.flySeq;return this.flying=!0,this.userControl=!1,this.sway&&(this.sway.base=null),nn(n,p=>{if(f!==this.flySeq)return;this.target.lerpVectors(o,l,p);let g=new ai(c.radius+(h.radius-c.radius)*p,c.phi+(h.phi-c.phi)*p,c.theta+u*p);this.camera.position.setFromSpherical(g).add(this.target),this.controls.target.copy(this.target),this.camera.lookAt(this.target),p>=1&&(this.flying=!1)},s)}setOrbit(t){this.orbitSpeed=t,t&&(this.sway=null)}setSway(t,e=40){this.sway=t?{amp:t,period:e,t:0,base:null}:null,t&&(this.orbitSpeed=0)}setInteractive(t){this.controls.enabled=t,t||(this.userControl=!1)}setLimits({pos:t=this.camera.position,target:e=this.target,arc:n=0,radius:s=1/0}={}){let r=this.controls,o=t.clone().sub(e),a=o.length();r.minDistance=a*.3,r.maxDistance=a*2.2;let l=Math.atan2(o.x,o.z);r.minAzimuthAngle=n?l-n:-1/0,r.maxAzimuthAngle=n?l+n:1/0,r.cursor.copy(e),r.maxTargetRadius=s}step(t,e,n=!0){if(ce.uTime.value=e,Math.abs(this.shiftTarget-this.shift)>.3||Math.abs(this.shiftYTarget-this.shiftY)>.3){let s=Math.min(1,t*6);this.shift+=(this.shiftTarget-this.shift)*s,this.shiftY+=(this.shiftYTarget-this.shiftY)*s,this.applyShift()}if(this.world&&this.world.update(t,e),this.sway&&this.autoRotate&&!this.flying&&!this.userControl){let s=this.sway;s.base||(s.base=this.camera.position.clone().sub(this.target),s.t=0),s.t+=t;let r=s.base.clone().applyAxisAngle(new L(0,1,0),s.amp*Math.sin(2*Math.PI*s.t/s.period));this.camera.position.copy(this.target).add(r),this.camera.lookAt(this.target)}if(this.orbitSpeed&&this.autoRotate&&!this.flying&&!this.userControl){let s=this.camera.position.clone().sub(this.target);s.applyAxisAngle(new L(0,1,0),this.orbitSpeed*t),this.camera.position.copy(this.target).add(s),this.camera.lookAt(this.target)}if(this.controls.enabled&&!this.flying){this.controls.update(),this.target.copy(this.controls.target);let s=this.world?.heightAt?.(this.camera.position.x,this.camera.position.z);s!==void 0&&this.camera.position.y<s+4&&(this.camera.position.y=s+4,this.camera.lookAt(this.target))}n&&this.composer.render(t)}};var di=i=>Math.round(i*100)/100,yt=(i,t,e,n)=>`M${i} ${t}h${e}v${n}h${-e}z`,fr=(i,t,e,n,s)=>`M${i+s} ${t}h${e-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${n-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${-(e-2*s)}a${s} ${s} 0 0 1 ${-s} ${-s}v${-(n-2*s)}a${s} ${s} 0 0 1 ${s} ${-s}z`,je=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0z`,Lh=(i,t=4,e=44,n=2.4,s=4)=>{let r=`M${t} ${i}`;for(let o=t,a=0;o<e-.01;o+=s,a++)r+=`q${s/2} ${a%2?n:-n} ${s} 0`;return r},oe=i=>`<path fill-rule="evenodd" d="${i}"/>`,_n=(i,t=2)=>`<path d="${i}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,ii=(i,t=4,e=44,n=3,s=2.4,r=4)=>_n(Lh(i,t,e,s,r),n),Cx={home:'<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.7h4.6v-5.6h3.8v5.6h4.6V9"/>',map:'<path d="M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"/><path d="M9 4.5v13M15 6.6v13"/>',library:'<rect x="3.5" y="4.5" width="4" height="15"/><rect x="9" y="4.5" width="4" height="15"/><path d="m14.6 5.9 3.9-1.1 3.6 13.4-3.9 1.1z"/><path d="M3.5 8.5h4M9 8.5h4"/>',book:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/>',settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10 8.3 5.6 3.7-5.6 3.7z" fill="currentColor"/>',pause:'<rect x="6.5" y="5.5" width="3.5" height="13"/><rect x="14" y="5.5" width="3.5" height="13"/>',rewind:'<path d="M11.5 6.5 4.5 12l7 5.5zM19.5 6.5 12.5 12l7 5.5z"/>',forward:'<path d="m12.5 6.5 7 5.5-7 5.5zM4.5 6.5l7 5.5-7 5.5z"/>',back:'<path d="M19 12H5.5M11 6l-6 6 6 6"/>',next:'<path d="M5 12h13.5M13 6l6 6-6 6"/>',exit:'<path d="M10.5 4.5h-6v15h6"/><path d="M9.5 12h11M16.5 8l4 4-4 4"/>',menu:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',"caret-down":'<path d="M7 9.5h10L12 15.5z" fill="currentColor"/>',checkbox:'<rect x="4.5" y="4.5" width="15" height="15"/>',"checkbox-on":'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.7 3.7h16.6v16.6H3.7zm3.6 8.6 1.6-1.6 2.3 2.3 4.9-4.9 1.6 1.6-6.5 6.5z"/>',radio:'<circle cx="12" cy="12" r="8"/>',"radio-on":'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',calc:'<rect x="5" y="2.8" width="14" height="18.4" rx="1.5"/><rect x="8" y="5.8" width="8" height="3.6"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.6h.01M12 16.6h.01M15.5 16.6h.01" stroke-width="2.6"/>',check:'<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',warning:'<path d="M12 3.6 2.8 19.6h18.4z"/><path d="M12 9.5v4.6M12 16.9h.01"/>',fail:'<path d="M8.1 3h7.8L21 8.1v7.8L15.9 21H8.1L3 15.9V8.1z"/><path d="m9 9 6 6M15 9l-6 6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 3 3 5.4-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',star:'<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',wind:'<path d="M3 9h11.5a2.8 2.8 0 1 0-2.8-2.8M3 13h15.5a2.8 2.8 0 1 1-2.8 2.8M3 17h7"/>',quake:'<path d="M2.5 12h3.5l2-5 3 11 2.6-8 1.8 4H21.5"/>',flow:'<path d="M3 9c2 0 2-1.6 4-1.6S9 9 11 9s2-1.6 4-1.6S17 9 19 9"/><path d="M3 14c2 0 2-1.6 4-1.6S9 14 11 14s2-1.6 4-1.6S17 14 19 14"/><path d="m18 16.5 3 2-3 2"/><path d="M3 18.5h18"/>',span:'<path d="M3 6v12M21 6v12M6 12h12M8.6 9.2 5.8 12l2.8 2.8M15.4 9.2l2.8 2.8-2.8 2.8"/>',height:'<path d="M6 3h12M6 21h12M12 6v12M9.2 8.6 12 5.8l2.8 2.8M9.2 15.4 12 18.2l2.8-2.8"/>',ground:'<path d="M3 7.5h18M3 12h18M3 16.5h18"/><path d="M6 7.5v4.5M11 12v4.5M16 7.5v4.5M8 16.5v4M18 16.5v4"/>',ship:'<path d="M3 15.5h18l-2.4 4.2H5.4z"/><path d="M6 15.5V11h12v4.5M9 11V7.5h5V11M11.5 7.5V4"/>',pier:'<path d="M3 7h18M7 7v11M17 7v11M4 20h6M14 20h6"/>',cost:'<circle cx="12" cy="12" r="9"/><path d="M10 17V7.5h3.2a2.6 2.6 0 0 1 0 5.2H8.5M8.5 15h5"/>',stress:'<rect x="3" y="4" width="18" height="16"/><path d="M3 15c4 0 4-6 9-6s5 6 9 6"/><path d="M7.5 4v16M12 4v16M16.5 4v16" stroke-width="1" opacity=".55"/>',forces:'<path d="M2.5 12h5M7.5 12 5 9.5M7.5 12 5 14.5M21.5 12h-5M16.5 12l2.5-2.5M16.5 12l2.5 2.5"/><rect x="9" y="9.5" width="6" height="5"/>',orbit:'<ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><path d="m17.6 5.2 2.8 3-3.8.9"/><circle cx="12" cy="12" r="2"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',hint:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.4V16h5v-.8c0-1 .3-1.8 1.1-2.4A6 6 0 0 0 12 3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',layers:'<path d="m12 3.5 9 4.6-9 4.6-9-4.6z"/><path d="m3 12.2 9 4.6 9-4.6M3 16.2l9 4.6 9-4.6"/>',graph:'<path d="M3.5 20.5h17M5.5 17l4-5 3.5 3 5.5-8"/><path d="M15 7h3.5v3.5"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',chevron:'<path d="m9 6 6 6-6 6"/>',lock:'<rect x="5" y="10.5" width="14" height="10"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',trophy:'<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>'},Vd=(i,t,e=1)=>{let n=p=>di(p*e),s=n(3.7),r=je(i,di(t+s),s),o=di(t+n(9)),a=di(t+n(22)),l=di(t+n(36)),c=n(4.6),h=n(2.6),u=n(.85),f=`M${di(i-c)} ${di(o+h)}a${h} ${h} 0 0 1 ${h} ${-h}h${di(2*c-2*h)}a${h} ${h} 0 0 1 ${h} ${h}V${a}h${n(-.4)}V${l}h${n(-3.3)}V${di(a+n(1.5))}h${di(-2*u)}V${l}h${n(-3.3)}V${a}h${n(-.4)}z`;return r+f},Gd={"br-beam":oe(yt(3,9,42,6.5)+yt(10,17.5,10,3.2)+yt(28,17.5,10,3.2)+"M12.3 20.7h5.4l-.8 15.8h-3.8zM30.3 20.7h5.4l-.8 15.8h-3.8z")+ii(41.5),"br-truss":oe(yt(2,30.5,44,4.5))+_n("M5.5 30.5 11 13H37l5.5 17.5M11 13l6.5 17.5L24 13l6.5 17.5L37 13",3.2)+ii(41),"br-arch":oe(yt(2,10,44,4.5)+"M5 36C8 23 15 17.5 24 17.5S40 23 43 36h-5.5C35.6 27 31 22.4 24 22.4S12.4 27 10.5 36zM2 36h9.4l2.6 8H2zM46 36h-9.4L34 44h12z")+oe(yt(10.8,14.5,2.7,10.5)+yt(16.9,14.5,2.7,6)+yt(28.4,14.5,2.7,6)+yt(34.5,14.5,2.7,10.5))+ii(40.5,17,31,2.6,2.4,3.5),"br-cantilever":oe(yt(2,25,44,3.6))+_n("M3.5 26.5 13 8.5l9.5 18M3.5 26.5C8 27 11.5 31 13 38c1.5-7 5-11 9.5-11.5M25.5 26.5 35 8.5l9.5 18M25.5 26.5C30 27 33.5 31 35 38c1.5-7 5-11 9.5-11.5",3)+_n("M8.2 18v9.5M17.8 18v9.5M30.2 18v9.5M39.8 18v9.5",2)+oe(yt(11.2,7,3.6,34)+yt(33.2,7,3.6,34))+ii(44),"br-cable":oe("M22.6 4h2.8l1.3 34h-5.4z")+oe(yt(2,27,44,4.5))+_n("M24 7 4.5 27M24 10.5l-13 16.5M24 14l-6.5 13M24 7l19.5 20M24 10.5l13 16.5M24 14l6.5 13",1.9)+ii(42),"br-suspension":oe(yt(11,5.5,3.6,32.5)+yt(33.4,5.5,3.6,32.5))+oe(yt(2,27,44,4.5))+_n("M2.5 22.5Q8 16 12.8 7Q24 40 35.2 7Q40 16 45.5 22.5",2.6)+_n("M17 17v10M20.5 21.5V27M24 23v4M27.5 21.5V27M31 17v10",1.6)+ii(42),"br-pontoon":oe(yt(3,12,42,5)+"M7.5 17h2v3.5h-2zM23 17h2v3.5h-2zM38.5 17h2v3.5h-2zM3 20.5h11l-1.8 6.5H4.8zM18.5 20.5h11l-1.8 6.5h-7.4zM34 20.5h11l-1.8 6.5h-7.4z")+ii(32)+ii(38.5),"loc-canal":oe(yt(3,6,11,38)+yt(5.5,9.5,2.3,3.4)+yt(9.2,9.5,2.3,3.4)+yt(5.5,15.5,2.3,3.4)+yt(9.2,15.5,2.3,3.4)+yt(5.5,21.5,2.3,3.4)+yt(9.2,21.5,2.3,3.4)+yt(34,12,11,32)+yt(36.5,15.5,2.3,3.4)+yt(40.2,15.5,2.3,3.4)+yt(36.5,21.5,2.3,3.4)+yt(40.2,21.5,2.3,3.4)+"M16 26h16v10.5h-2.2a5.8 5.8 0 0 0-11.6 0H16z")+ii(41,16.5,31.5,2.6,2.2,3.75),"loc-river":oe("M2 27 10.5 13.5 15 19l1.7-2.7 3.3-1.2 2 1.7 2-1.7 3.2 1.2L34 27zM22 8l4.1 6.5-2.1-1.2-2 1.7-2-1.7-2.1 1.2zM40 7l4.5 8H42l4 7H34l4-7h-2.5z"+yt(38.8,22,2.4,5))+_n(Lh(33,3,45,3.2,6),3)+_n(Lh(40.5,3,45,3.2,6),3),"loc-gorge":oe("M2 12h13.5v7h2.2v7h2v7h2V40h4.6v-7h2v-7h2v-7h2.2v-5H46v30H2zM8 3l3.6 7.4H4.4zM40 5l3.6 7.4h-7.2z"),"loc-strait":oe("M37 13h4l.4 5.5h-4.8zM36.45 20.7h5.1l.31 4.3h-5.72zM35.98 27.2h6.04l.38 5.3h-6.8z"+yt(36,7.8,6,3.6)+"M35.5 6.3 39 3l3.5 3.3zM31 35.5l3-3h10l3 3zM3 27h25l-3.4 6.5H6.6z"+yt(7,21,9.5,4.4)+yt(10,16.5,3.2,3)+yt(18,22,7.5,3.4))+ii(38.5,3,45)+ii(44,3,45),"loc-valley":oe(je(36,9.5,4.6)+"M2 28v-7c5-7 12-8.5 17-3.5 2 2 3.5 4.5 5 7.5 2.5-3.5 5.5-5.5 9.5-5.5 4.5 0 8.5 2 12.5 5.5V28zM22.2 31.5h3.6v1.2h-3.6zM18.3 35.5h11.4v1.7H18.3zM11.6 41.2h24.8v2.3H11.6z")+_n("M23 30 7 46M25 30l16 16",2.2),"loc-lake":oe("M14.78 19a11 11 0 0 1 18.44 0zM13.92 20.6h20.16l.5 1.4H13.42zM13.09 23.6h21.82l.09 1.4H13z"+yt(2,27,44,2.5)+fr(4.4,9,3.2,8.5,1.6)+fr(40.4,12.5,3.2,7.5,1.6)+"M8.2 27c0-6 1.6-10.5 4.6-14-1.3 4.4-2.1 9-2.1 14zM39.6 27c0-5-1.2-8.6-3.8-11.4.7 3.6 1.2 7.2 1.2 11.4z")+_n("M6 27V17M42 27v-7",1.8)+_n("M12 33.5h24M16 38.5h16M20.5 43.5h7",2.6),"load-ped":oe(Vd(16.5,5,1)+Vd(32,15,.78))+_n("M21.6 24.5 27.6 27.6",1.8),"load-car":oe("M4 31v-4.5c0-1.6 1-2.6 2.5-3l5-1 4.7-6.7c.7-1 1.8-1.6 3-1.6H30.5c1.2 0 2.2.5 3 1.3l6.2 6.6 3.3.9c1.3.4 2 1.4 2 2.7V31h-3.5a5.8 5.8 0 0 0-11.5 0H19.2a5.8 5.8 0 0 0-11.5 0zM18.3 21.6 21.2 17h4.5v4.6zM27.8 17h3.1l4.4 4.6h-7.5z"+je(13.45,31,4.3)+je(13.45,31,1.5)+je(35.95,31,4.3)+je(35.95,31,1.5)),"load-truck":oe(fr(3,9,27,22.5,1.2)+"M32 15.5h6.2c1.2 0 2.2.6 2.8 1.6l3.6 6.2c.3.6.4 1.2.4 1.8v6.4H32zM34.4 18h3.6l3 5.4h-6.6z"+je(10,35.8,3.8)+je(10,35.8,1.3)+je(19.5,35.8,3.8)+je(19.5,35.8,1.3)+je(38.5,35.8,3.8)+je(38.5,35.8,1.3)),"load-train":oe("M14 4.5h20c3 0 5 2 5 5V33c0 2.5-1.8 4-4 4H13c-2.2 0-4-1.5-4-4V9.5c0-3 2-5 5-5z"+fr(12.8,9.5,10.4,10.5,1.2)+fr(24.8,9.5,10.4,10.5,1.2)+je(15.5,29,2.3)+je(32.5,29,2.3)+yt(20,28,8,2.2)+"M14.5 38.5h4.3l-3.5 5H11zM33.5 38.5h-4.3l3.5 5H37z"+yt(5,43.5,38,2.6)),"th-history":oe("M3 7h42v14h-3.4v-4.4a3 3 0 0 0-6 0V21h-3.6v-4.4a3 3 0 0 0-6 0V21h-4.2v-4.4a3 3 0 0 0-6 0V21H12.4v-4.4a3 3 0 0 0-6 0V21H3zM3 23h42v21h-3.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34A5.2 5.2 0 0 0 6.2 34v10H3z"),"th-types":oe(yt(3,6,19,4)+yt(6.2,12,3.4,9)+yt(15.4,12,3.4,9)+yt(26,6,19,3.6)+"M26.5 21.5c1.4-7 4.4-10.6 9-10.6s7.6 3.6 9 10.6h-3.8c-1-4.2-2.6-6.6-5.2-6.6s-4.2 2.4-5.2 6.6z"+yt(3,36.5,19,3.6)+yt(26,38,19,3.6))+oe(yt(6.2,26.5,3,16)+yt(15.8,26.5,3,16))+_n("M3.5 33 7.7 27.5Q12.5 40.5 17.3 27.5l4.2 5.5",2.2)+_n("M27.5 38 31 28.5h9l3.5 9.5M31 28.5l4.5 9.5 4.5-9.5",2.8),"th-forces":oe(yt(15.5,17.5,17,14)+"M2 23h5.5v-4l6 5.5-6 5.5v-4H2zM46 23h-5.5v-4l-6 5.5 6 5.5v-4h5.5zM22.5 2.5h3v6.5h4l-5.5 6.5L18.5 9h4zM22.5 46.5h3V40h4l-5.5-6.5-5.5 6.5h4z"),"th-loads":oe("M3 30q21 4.5 42 0v4q-21 4.5-42 0zM6.5 36.5 2.5 43h8zM41.5 36.5l-4 6.5h8zM14 29.5 17 15h14l3 14.5z"+je(24,10,5)+je(24,10,2.3)),"th-materials":oe("M3 6h18v5.5h-6.5v25H21V42H3v-5.5h6.5v-25H3z"+yt(25,6,9.2,5.9)+yt(35.8,6,9.2,5.9)+yt(25,13.5,4.4,5.9)+yt(31,13.5,8,5.9)+yt(40.6,13.5,4.4,5.9)+yt(25,21,9.2,5.9)+yt(35.8,21,9.2,5.9)+yt(25,28.5,4.4,5.9)+yt(31,28.5,8,5.9)+yt(40.6,28.5,4.4,5.9)+yt(25,36,9.2,6)+yt(35.8,36,9.2,6)),"th-calc":oe("M9 4h20v11h10v29H9zM31 5.5V13h7.5z"+yt(13.5,9.5,11,2.4)+yt(13.5,15,11,2.4)+yt(13.5,20.5,21,2.4)+"M13.5 32 21 39.5 34.5 26l-3-3L21 33.5 16.5 29z"),"set-control":oe(fr(15,8,18,32,9)+yt(22.6,12.5,2.8,8)+yt(15,21.5,18,1.6))+oe("M2.5 24 9 18.5v11zM45.5 24 39 18.5v11z"),"set-graphics":oe(yt(4,7,40,27)+yt(8,11,32,19))+oe("M11 27.5l8.5-9.5 6 6.5 4-4.5 7.5 7.5z"+je(33,15.5,2.4))+oe("M20 34h8l2 5H18z"+yt(13,39,22,3)),"set-sound":oe("M4 18h7.5L22 9.5v29L11.5 30H4z")+oe(yt(26.5,20,3.2,8)+yt(31.8,15,3.2,18)+yt(37.1,10,3.2,28)+yt(42.4,17,3.2,14)),"set-about":oe(je(24,24,20)+yt(21.4,20.5,5.2,16)+je(24,13.5,3.1))},Ix={...Cx,...Gd},Wd=i=>i in Gd;function pe(i,t=""){let e=Wd(i);return`<svg class="ic ${e?"ic-game":""} ${t}"${e?"":' fill="none" stroke-width="1.6"'} aria-hidden="true"><use href="#i-${i}"/></svg>`}function $d(){let i=Object.entries(Ix).map(([e,n])=>Wd(e)?`<symbol id="i-${e}" viewBox="0 0 48 48" fill="currentColor" stroke="none">${n}</symbol>`:`<symbol id="i-${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${n}</symbol>`).join(""),t=document.createElement("div");t.style.display="none",t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${i}</svg>`,document.body.prepend(t)}var Zl=`<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <path fill="currentColor" fill-rule="evenodd" d="M13 6.5 16.25 3.5 19.5 6.5V48H13zM44.5 6.5 47.75 3.5 51 6.5V48h-6.5zM14.95 11h2.6v8h-2.6zM46.45 11h2.6v8h-2.6z"/>
  <path fill="currentColor" d="M2 36h60v7H2zM2 48h60v4.5H2zM9 56.5h46V60H9z"/>
  <path fill="none" stroke="currentColor" stroke-width="4.2" stroke-linejoin="round" d="M4 37Q10.5 25 16.25 8Q32 58 47.75 8Q53.5 25 60 37"/>
  <path fill="none" stroke="currentColor" stroke-width="2.2" d="M22.3 23.5v13M27 29.5v7M32 31.5v5M37 29.5v7M41.7 23.5v13"/>
</svg>`;var Zi={rock:{name:"\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0441\u043A\u0430\u043B\u0430",acc:"\u0441\u043A\u0430\u043B\u0443"},gravel:{name:"\u0413\u0440\u0430\u0432\u0438\u0439 \u0438 \u043F\u043B\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0441\u043E\u043A",short:"\u0433\u0440\u0430\u0432\u0438\u0439",acc:"\u0433\u0440\u0430\u0432\u0438\u0439"},clay:{name:"\u0421\u0443\u0433\u043B\u0438\u043D\u043E\u043A",short:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A",acc:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A"},silt:{name:"\u0421\u043B\u0430\u0431\u044B\u0439 \u0438\u043B\u0438\u0441\u0442\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0438\u043B",acc:"\u0438\u043B"}},fi=[{id:"canal",name:"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u043A\u0430\u043D\u0430\u043B",region:"\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0446\u0435\u043D\u0442\u0440 \u0433\u043E\u0440\u043E\u0434\u0430",icon:"loc-canal",difficulty:1,span:42,height:6,flow:.3,wind:20,seismic:0,ground:"gravel",maxPiers:1,fairway:18,waves:.2,recommendedLoad:"cars",ideal:["beam","arch"],brief:"\u0423\u0437\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B \u043C\u0435\u0436\u0434\u0443 \u0433\u0440\u0430\u043D\u0438\u0442\u043D\u044B\u043C\u0438 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438. \u041F\u043E \u043A\u0430\u043D\u0430\u043B\u0443 \u0445\u043E\u0434\u044F\u0442 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0443 \u0440\u0443\u0441\u043B\u0430 \u043D\u0443\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043C\u043E\u0441\u0442\u043E\u043C \u0434\u043B\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043E\u0432 \u0438 \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",facts:["\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 18 \u043C","\u041F\u043B\u043E\u0442\u043D\u043E\u0435 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0435 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435","\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0435 \u0442\u0435\u0447\u0435\u043D\u0438\u0435"],scene:{kind:"canal",span:46,deckY:6.2,waterY:0,bankY:4.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[20,18,68],target:[0,4.5,0]},view:{pos:[180,134,240],target:[0,0,0]}}},{id:"river",name:"\u0411\u0443\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430",region:"\u041F\u0440\u0435\u0434\u0433\u043E\u0440\u044C\u044F, \u0442\u0430\u0451\u0436\u043D\u044B\u0439 \u0440\u0430\u0439\u043E\u043D",icon:"loc-river",difficulty:2,span:120,height:16,flow:4.5,wind:22,seismic:6,ground:"rock",maxPiers:2,fairway:0,waves:1,recommendedLoad:"trucks",ideal:["truss","arch"],brief:"\u0413\u043E\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430 \u0441 \u043F\u043E\u0440\u043E\u0433\u0430\u043C\u0438 \u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C\u044E \u0442\u0435\u0447\u0435\u043D\u0438\u044F 4,5 \u043C/\u0441. \u0412\u0435\u0441\u043D\u043E\u0439 \u2014 \u043B\u0435\u0434\u043E\u0445\u043E\u0434 \u0438 \u043F\u0430\u0432\u043E\u0434\u043E\u043A. \u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0431\u044B\u0441\u0442\u0440\u043E \u043F\u043E\u0434\u043C\u044B\u0432\u0430\u0435\u0442.",task:"\u041F\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043C\u043E\u0441\u0442 \u0434\u043B\u044F \u043B\u0435\u0441\u043E\u0432\u043E\u0437\u043E\u0432 \u0438 \u0433\u0440\u0443\u0437\u043E\u0432\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u0431\u0443\u0440\u043D\u0443\u044E \u0440\u0435\u043A\u0443.",facts:["\u0422\u0435\u0447\u0435\u043D\u0438\u0435 4,5 \u043C/\u0441","\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C 6 \u0431\u0430\u043B\u043B\u043E\u0432"],scene:{kind:"river",span:72,deckY:13,waterY:0,bankY:9,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[48,34,92],target:[0,6,0]},view:{pos:[232,174,290],target:[0,2,0]}}},{id:"gorge",name:"\u0413\u043E\u0440\u043D\u043E\u0435 \u0443\u0449\u0435\u043B\u044C\u0435",region:"\u0412\u044B\u0441\u043E\u043A\u043E\u0433\u043E\u0440\u044C\u0435",icon:"loc-gorge",difficulty:3,span:260,height:170,flow:2,wind:28,seismic:7,ground:"rock",maxPiers:0,fairway:0,waves:0,recommendedLoad:"trucks",ideal:["arch"],brief:"\u041E\u0442\u0432\u0435\u0441\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u0433\u043B\u0443\u0431\u0438\u043D\u0430 170 \u043C. \u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0434\u043D\u043E \u0443\u0449\u0435\u043B\u044C\u044F \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u2014 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0443\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0446\u0435\u043B\u0438\u043A\u043E\u043C.",task:"\u041F\u0440\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u0430\u0432\u0442\u043E\u0434\u043E\u0440\u043E\u0433\u0443 \u0447\u0435\u0440\u0435\u0437 \u0443\u0449\u0435\u043B\u044C\u0435 \u0434\u043B\u044F \u0433\u0440\u0443\u0437\u043E\u0432\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430.",facts:["\u0413\u043B\u0443\u0431\u0438\u043D\u0430 170 \u043C","\u041F\u043E\u0440\u044B\u0432\u0438\u0441\u0442\u044B\u0439 \u0432\u0435\u0442\u0435\u0440 28 \u043C/\u0441","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C 7 \u0431\u0430\u043B\u043B\u043E\u0432"],scene:{kind:"gorge",span:112,deckY:70,waterY:0,bankY:66,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[48,100,162],target:[0,58,0]},view:{pos:[79,318,514],target:[0,30,-10]}}},{id:"strait",name:"\u041C\u043E\u0440\u0441\u043A\u043E\u0439 \u043F\u0440\u043E\u043B\u0438\u0432",region:"\u041F\u043E\u0431\u0435\u0440\u0435\u0436\u044C\u0435, \u0432\u044B\u0445\u043E\u0434 \u0432 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0435 \u043C\u043E\u0440\u0435",icon:"loc-strait",difficulty:4,span:1280,height:67,flow:1.8,wind:34,seismic:6,ground:"silt",maxPiers:2,fairway:900,waves:2.5,recommendedLoad:"trucks",ideal:["suspension"],brief:"\u0428\u0438\u0440\u043E\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0438\u0432 \u0441 \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u044B\u043C \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E\u043C: \u043F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C \u0434\u043E\u043B\u0436\u043D\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u043A\u0440\u0443\u043F\u043D\u044B\u0435 \u0441\u0443\u0434\u0430. \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440 \u0441 \u043C\u043E\u0440\u044F \u0438 \u0441\u043B\u0430\u0431\u043E\u0435 \u0438\u043B\u0438\u0441\u0442\u043E\u0435 \u0434\u043D\u043E.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C, \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044F \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440.",facts:["\u0428\u0438\u0440\u0438\u043D\u0430 1 280 \u043C","\u041F\u043E\u0434\u043C\u043E\u0441\u0442\u043E\u0432\u043E\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442 67 \u043C","\u0412\u0435\u0442\u0435\u0440 \u0434\u043E 34 \u043C/\u0441"],scene:{kind:"strait",span:230,deckY:30,waterY:0,bankY:14,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[150,62,230],target:[0,28,0]},view:{pos:[571,394,680],target:[0,0,0]}}},{id:"valley",name:"\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430",region:"\u0420\u0430\u0432\u043D\u0438\u043D\u0430, \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C",icon:"loc-valley",difficulty:2,span:420,height:32,flow:.5,wind:18,seismic:0,ground:"clay",maxPiers:10,fairway:0,waves:0,recommendedLoad:"rail",ideal:["truss","beam"],brief:"\u041F\u043E\u043B\u043E\u0433\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430 \u0441 \u0440\u0443\u0447\u044C\u0451\u043C \u0438 \u043F\u043E\u0439\u043C\u043E\u0439 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 420 \u043C. \u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E, \u043D\u043E \u0433\u0440\u0443\u043D\u0442 \u2014 \u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A, \u0431\u0435\u0437 \u0441\u043A\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",task:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0443\u044E \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C \u0447\u0435\u0440\u0435\u0437 \u0434\u043E\u043B\u0438\u043D\u0443 (\u0432\u0438\u0430\u0434\u0443\u043A).",facts:["\u0414\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 420 \u043C","\u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u043F\u043E\u0440\u044B","\u0422\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],scene:{kind:"valley",span:170,deckY:24,waterY:0,bankY:20,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[100,52,150],target:[0,19,0]},view:{pos:[508,340,597],target:[0,10,0]}}},{id:"lake",name:"\u041E\u0437\u0451\u0440\u043D\u0430\u044F \u043F\u0440\u043E\u0442\u043E\u043A\u0430",region:"\u0417\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439, \u0442\u0438\u0445\u0430\u044F \u0432\u043E\u0434\u0430",icon:"loc-lake",difficulty:2,span:310,height:2.5,flow:.15,wind:16,seismic:0,ground:"silt",maxPiers:6,fairway:0,waves:.4,recommendedLoad:"cars",ideal:["pontoon"],brief:"\u0422\u0438\u0445\u0430\u044F \u043F\u0440\u043E\u0442\u043E\u043A\u0430 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 310 \u043C \u0438 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439 14 \u043C. \u0414\u043D\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u043E \u0442\u043E\u043B\u0441\u0442\u044B\u043C \u0441\u043B\u043E\u0435\u043C \u0438\u043B\u0430 \u2014 \u043E\u043F\u043E\u0440\u044B \u043E\u0431\u043E\u0439\u0434\u0443\u0442\u0441\u044F \u043E\u0447\u0435\u043D\u044C \u0434\u043E\u0440\u043E\u0433\u043E. \u0422\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0447\u0442\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442.",task:"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043D\u0435\u0434\u043E\u0440\u043E\u0433\u0443\u044E \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0443 \u0434\u043B\u044F \u0442\u0443\u0440\u0438\u0441\u0442\u043E\u0432 \u0438 \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",facts:["\u0413\u043B\u0443\u0431\u0438\u043D\u0430 14 \u043C","\u0421\u043B\u0430\u0431\u044B\u0439 \u0438\u043B\u0438\u0441\u0442\u044B\u0439 \u0433\u0440\u0443\u043D\u0442","\u0422\u0435\u0447\u0435\u043D\u0438\u0435 0,15 \u043C/\u0441"],scene:{kind:"lake",span:150,deckY:2.2,waterY:0,bankY:2.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[44,52,130],target:[0,1,0]},view:{pos:[388,259,470],target:[0,0,0]}}}],si=i=>fi.find(t=>t.id===i);var Ji=[{id:"beam",name:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439",full:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-beam",material:"\u041F\u0440\u0435\u0434\u043D\u0430\u043F\u0440\u044F\u0436\u0451\u043D\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 60 \u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:60,multiSpan:!0,capacity:75,windLimit:40,seismicLimit:8.5,railFactor:1,needsRock:!1,costPerM:1.2,color:12170410,summary:"\u0421\u0430\u043C\u0430\u044F \u043F\u0440\u043E\u0441\u0442\u0430\u044F \u0438 \u0440\u0430\u0441\u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0451\u043D\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430: \u0431\u0430\u043B\u043A\u0430 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431. \u0412\u0435\u0440\u0445 \u0431\u0430\u043B\u043A\u0438 \u0441\u0436\u0430\u0442, \u043D\u0438\u0437 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442.",pros:["\u0414\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u0441\u044F","\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0432\u0438\u0430\u0434\u0443\u043A\u043E\u0432 \u0441 \u043C\u043D\u043E\u0433\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"],cons:["\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440","\u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0443\u044F\u0437\u0432\u0438\u043C\u044B \u0434\u043B\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F"],examples:["\u0411\u043E\u043B\u044C\u0448\u0438\u043D\u0441\u0442\u0432\u043E \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432","\u0412\u0438\u0430\u0434\u0443\u043A\u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u044B\u0445 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0435\u0439"],theory:"forces"},{id:"truss",name:"\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0444\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-truss",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 160 \u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:160,multiSpan:!0,capacity:90,windLimit:45,seismicLimit:8,railFactor:1.05,needsRock:!1,costPerM:1.8,color:4157274,summary:"\u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0438\u0437 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432: \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u0442\u0435\u0440\u0436\u0435\u043D\u044C \u043B\u0438\u0431\u043E \u0441\u0436\u0430\u0442, \u043B\u0438\u0431\u043E \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442. \u041B\u0451\u0433\u043A\u0430\u044F \u0438 \u043E\u0447\u0435\u043D\u044C \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0436\u0435\u043B\u0435\u0437\u043D\u044B\u0445 \u0434\u043E\u0440\u043E\u0433.",pros:["\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C \u2014 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u041C\u0430\u043B\u044B\u0439 \u0432\u0435\u0441 \u043F\u0440\u0438 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u043A\u0440\u0430\u0441\u043A\u0438 \u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F","\u041C\u043D\u043E\u0433\u043E \u0443\u0437\u043B\u043E\u0432 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439"],examples:["\u041C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0415\u043D\u0438\u0441\u0435\u0439 \u0432 \u041A\u0440\u0430\u0441\u043D\u043E\u044F\u0440\u0441\u043A\u0435 (1899)","\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u0412\u043E\u043B\u0433\u0443"],theory:"types"},{id:"arch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439",full:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443",icon:"br-arch",material:"\u0421\u0442\u0430\u043B\u044C \u0438 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 550 \u043C",maxSpan:550,multiSpan:!1,capacity:80,windLimit:45,seismicLimit:9,railFactor:.95,needsRock:!0,costPerM:2.4,color:14275268,summary:"\u0410\u0440\u043A\u0430 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u0432 \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0440\u0430\u0441\u043F\u043E\u0440. \u041D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",pros:["\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435 \u0443\u0449\u0435\u043B\u044C\u044F \u0431\u0435\u0437 \u043E\u043F\u043E\u0440","\u0414\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u0435\u043D \u0438 \u043A\u0440\u0430\u0441\u0438\u0432"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u043E\u0432","\u0421\u043B\u043E\u0436\u043D\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436 \u0430\u0440\u043A\u0438"],examples:["\u041C\u043E\u0441\u0442 \u0427\u0430\u043E\u0442\u044F\u043D\u044C\u043C\u044D\u043D\u044C, \u041A\u0438\u0442\u0430\u0439 (552 \u043C)","\u0420\u0438\u043C\u0441\u043A\u0438\u0439 \u0430\u043A\u0432\u0435\u0434\u0443\u043A \u041F\u043E\u043D-\u0434\u044E-\u0413\u0430\u0440"],theory:"forces"},{id:"cantilever",name:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-cantilever",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 550 \u043C",maxSpan:550,multiSpan:!1,capacity:85,windLimit:42,seismicLimit:7.5,railFactor:1,needsRock:!1,costPerM:2.6,color:10238762,summary:"\u0414\u0432\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 \u043D\u0430\u0432\u0441\u0442\u0440\u0435\u0447\u0443 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0443 \u043E\u0442 \u043E\u043F\u043E\u0440 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u043E\u0439 \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u0439. \u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0431\u0435\u0437 \u043B\u0435\u0441\u043E\u0432 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.",pros:["\u041C\u043E\u043D\u0442\u0430\u0436 \u0431\u0435\u0437 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u043E\u043F\u043E\u0440 \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435","\u0412\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],cons:["\u041E\u0447\u0435\u043D\u044C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u044B\u0439 \u0438 \u0434\u043E\u0440\u043E\u0433\u043E\u0439","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0435"],examples:["\u0424\u043E\u0440\u0442-\u0411\u0440\u0438\u0434\u0436, \u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0438\u044F (1890)","\u041A\u0432\u0435\u0431\u0435\u043A\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u041A\u0430\u043D\u0430\u0434\u0430 (549 \u043C)"],theory:"history"},{id:"cable",name:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439",full:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0434\u0432\u0443\u043C\u044F \u043F\u0438\u043B\u043E\u043D\u0430\u043C\u0438",icon:"br-cable",material:"\u0421\u0442\u0430\u043B\u044C, \u0432\u044B\u0441\u043E\u043A\u043E\u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u043D\u0430\u0442\u044B",spanRange:"\u0434\u043E 1 100 \u043C",maxSpan:1100,multiSpan:!1,capacity:60,windLimit:48,seismicLimit:9,railFactor:.85,needsRock:!1,costPerM:3.5,color:15659765,summary:"\u041F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u043E \u043A \u043F\u0438\u043B\u043E\u043D\u0430\u043C \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u043A\u0430\u043D\u0430\u0442\u0430\u043C\u0438 \u2014 \u0432\u0430\u043D\u0442\u0430\u043C\u0438. \u0412\u0430\u043D\u0442\u044B \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B, \u043F\u0438\u043B\u043E\u043D\u044B \u0441\u0436\u0430\u0442\u044B.",pros:["\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043F\u0440\u0438 \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438","\u0425\u043E\u0440\u043E\u0448\u0430\u044F \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C"],cons:["\u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u044B","\u0414\u043E\u0440\u043E\u0433\u0438\u0435 \u043A\u0430\u043D\u0430\u0442\u044B \u0438 \u0438\u0445 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435"],examples:["\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u0412\u043B\u0430\u0434\u0438\u0432\u043E\u0441\u0442\u043E\u043A (1 104 \u043C)","\u041C\u043E\u0441\u0442 \u0421\u0443\u0442\u0443\u043D, \u041A\u0438\u0442\u0430\u0439 (1 088 \u043C)"],theory:"types"},{id:"suspension",name:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439",full:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043D\u0435\u0441\u0443\u0449\u0438\u043C\u0438 \u043A\u0430\u0431\u0435\u043B\u044F\u043C\u0438",icon:"br-suspension",material:"\u0421\u0442\u0430\u043B\u044C, \u043A\u0430\u0431\u0435\u043B\u0438 \u0438\u0437 \u043F\u0440\u043E\u0432\u043E\u043B\u043E\u043A",spanRange:"\u0434\u043E 2 000 \u043C",maxSpan:2e3,multiSpan:!1,capacity:45,windLimit:50,seismicLimit:9,railFactor:.5,needsRock:!1,costPerM:4.5,color:12863532,summary:"\u0413\u043B\u0430\u0432\u043D\u044B\u0435 \u043A\u0430\u0431\u0435\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B \u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0432 \u0430\u043D\u043A\u0435\u0440\u0430\u0445 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430\u0445; \u0431\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438 \u0432\u0438\u0441\u0438\u0442 \u043D\u0430 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430\u0445.",pros:["\u0420\u0435\u043A\u043E\u0440\u0434\u043D\u044B\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u2014 \u0434\u043E 2 \u043A\u043C","\u041D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0443"],cons:["\u0413\u0438\u0431\u043A\u0438\u0439: \u043F\u043B\u043E\u0445\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0432\u0435\u0442\u0440\u0443 (\u0444\u043B\u0430\u0442\u0442\u0435\u0440)"],examples:["\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u0412\u043E\u0440\u043E\u0442\u0430, \u0421\u0428\u0410 (1 280 \u043C)","\u041C\u043E\u0441\u0442 \u0427\u0430\u043D\u0430\u043A\u043A\u0430\u043B\u0435-1915, \u0422\u0443\u0440\u0446\u0438\u044F (2 023 \u043C)"],theory:"calc"},{id:"pontoon",name:"\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439",full:"\u041F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-pontoon",material:"\u0421\u0442\u0430\u043B\u044C, \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0435 \u043F\u043E\u043D\u0442\u043E\u043D\u044B",spanRange:"\u043B\u044E\u0431\u043E\u0439 \u2014 \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435",maxSpan:1e5,multiSpan:!1,floating:!0,capacity:24,windLimit:22,seismicLimit:9,railFactor:.3,needsRock:!1,costPerM:.6,color:5925752,summary:"\u041D\u0430\u0441\u0442\u0438\u043B \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0445 \u043F\u043E\u043D\u0442\u043E\u043D\u0430\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u0438\u043B\u0430 \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430. \u0421\u0442\u0440\u043E\u0438\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u043E, \u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435.",pros:["\u041E\u0447\u0435\u043D\u044C \u0434\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F","\u041D\u0435 \u043D\u0443\u0436\u043D\u044B \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0441\u043B\u0430\u0431\u043E\u043C \u0434\u043D\u0435"],cons:["\u0411\u043E\u0438\u0442\u0441\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F, \u0432\u043E\u043B\u043D \u0438 \u0432\u0435\u0442\u0440\u0430","\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E"],examples:["\u041C\u043E\u0441\u0442 \u042D\u0432\u0435\u0440\u0433\u0440\u0438\u043D-\u041F\u043E\u0439\u043D\u0442, \u0421\u0428\u0410","\u0412\u043E\u0435\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u041F\u041C\u041F"],theory:"types"}],On=i=>Ji.find(t=>t.id===i);var Dh=[{id:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F",short:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u044B",icon:"load-ped",q:6,dyn:1,note:"\u0422\u043E\u043B\u043F\u0430 \u043B\u044E\u0434\u0435\u0439, 4 \u043A\u041F\u0430 \u043D\u0430 \u0442\u0440\u043E\u0442\u0443\u0430\u0440"},{id:"cars",name:"\u041B\u0435\u0433\u043A\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442",short:"\u041B\u0435\u0433\u043A\u043E\u0432\u044B\u0435",icon:"load-car",q:18,dyn:1,note:"\u041F\u043E\u0442\u043E\u043A \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439"},{id:"trucks",name:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u041014)",short:"\u0413\u0440\u0443\u0437\u043E\u0432\u044B\u0435",icon:"load-truck",q:30,dyn:1,note:"\u041D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u041014 \u043F\u043E \u0421\u041F 35.13330"},{id:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F (\u042114)",short:"\u041F\u043E\u0435\u0437\u0434",icon:"load-train",q:48,dyn:1.1,note:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0441\u043E\u0441\u0442\u0430\u0432, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1"}],Ki=[{id:"low",name:"\u041D\u0438\u0437\u043A\u0430\u044F",k:.8},{id:"mid",name:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",k:1},{id:"high",name:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",k:1.25}],pr=i=>Dh.find(t=>t.id===i);var Px=`
<svg class="diagram" viewBox="0 0 620 210" role="img" aria-label="\u0420\u0430\u0431\u043E\u0442\u0430 \u0431\u0430\u043B\u043A\u0438 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431">
  <defs>
    <marker id="arD" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="currentColor"/></marker>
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
  <text x="280" y="190" text-anchor="middle" class="d-cap">\u0421\u0432\u0435\u0440\u0445\u0443 \u0431\u0430\u043B\u043A\u0430 \u0441\u0436\u0430\u0442\u0430 (\u0441\u0438\u043D\u0438\u0439), \u0441\u043D\u0438\u0437\u0443 \u2014 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u0430 (\u043E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439)</text>
  <text x="530" y="82" class="d-lbl">\u0441\u0436\u0430\u0442\u0438\u0435</text><text x="530" y="110" class="d-lbl">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</text>
</svg>`,Lx=`
<svg class="diagram" viewBox="0 0 560 210" role="img" aria-label="\u0420\u0430\u0441\u043F\u043E\u0440 \u0430\u0440\u043A\u0438">
  <defs>
    <marker id="arA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="currentColor"/></marker>
  </defs>
  <path d="M30 170 H110 V150 Q280 10 450 150 V170 H530" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M110 150 Q280 10 450 150" fill="none" stroke="var(--c-compress)" stroke-width="12" opacity=".6"/>
  <path d="M20 170 h90 v30 h-90z M450 170 h90 v30 h-90z" fill="var(--c-panel-3)" stroke="currentColor" stroke-width="2"/>
  <g stroke="#C9C9CC" stroke-width="3" marker-end="url(#arA)">
    <line x1="110" y1="150" x2="62" y2="176"/><line x1="450" y1="150" x2="498" y2="176"/>
  </g>
  <g stroke="currentColor" stroke-width="2.4" marker-end="url(#arA)"><line x1="280" y1="0" x2="280" y2="74"/></g>
  <text x="280" y="125" text-anchor="middle" class="d-cap">\u0410\u0440\u043A\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C \u0441\u0436\u0430\u0442\u0430</text>
  <text x="62" y="140" text-anchor="middle" class="d-lbl">\u0440\u0430\u0441\u043F\u043E\u0440</text><text x="500" y="140" text-anchor="middle" class="d-lbl">\u0440\u0430\u0441\u043F\u043E\u0440</text>
</svg>`,Dx=`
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
</svg>`,Ux=`
<svg class="diagram" viewBox="0 0 560 170" role="img" aria-label="\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F">
  <rect x="30" y="49" width="500" height="8" fill="#444"/>
  <rect x="30" y="49" width="240" height="8" fill="var(--c-ok)"/>
  <rect x="30" y="109" width="500" height="8" fill="#444"/>
  <rect x="30" y="109" width="500" height="8" fill="var(--c-fail)"/>
  <line x1="430" y1="28" x2="430" y2="140" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="434" y="24" class="d-lbl">u = 1 (\u043F\u0440\u0435\u0434\u0435\u043B)</text>
  <text x="30" y="88" class="d-lbl">u = 0,6 \u2192 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K \u2248 1,7</text>
  <text x="30" y="150" class="d-lbl">u = 1,25 \u2192 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438</text>
</svg>`,Ii=[{id:"history",title:"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F",icon:"th-history",minutes:6,lead:"\u041C\u043E\u0441\u0442\u044B \u2014 \u043E\u0434\u043D\u0438 \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u0434\u0440\u0435\u0432\u043D\u0438\u0445 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0445 \u0441\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u0438\u0439. \u0418\u0445 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432: \u0434\u0435\u0440\u0435\u0432\u043E, \u043A\u0430\u043C\u0435\u043D\u044C, \u0447\u0443\u0433\u0443\u043D, \u0441\u0442\u0430\u043B\u044C, \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D.",body:`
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
      ${Px}
      <p>\u041F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439 \u0431\u0430\u043B\u043A\u0430 \u043F\u0440\u043E\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0412\u0435\u0440\u0445\u043D\u0438\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430 \u0443\u043A\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u2014 <span class="c-compress">\u0441\u0436\u0430\u0442\u0438\u0435</span>, \u043D\u0438\u0436\u043D\u0438\u0435 \u0443\u0434\u043B\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u2014 <span class="c-tension">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>. \u0411\u0435\u0442\u043E\u043D \u0445\u043E\u0440\u043E\u0448\u043E \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0436\u0430\u0442\u0438\u044E, \u043D\u043E \u043F\u043B\u043E\u0445\u043E \u2014 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u044E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u043D\u0438\u0436\u043D\u044E\u044E \u0437\u043E\u043D\u0443 \u043A\u043B\u0430\u0434\u0443\u0442 \u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443.</p>
      <h3>\u0410\u0440\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435</h3>
      ${Lx}
      <p>\u0410\u0440\u043A\u0430 \xAB\u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442\xBB \u0431\u0435\u0440\u0435\u0433\u0430 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0438\u043B\u043E\u0439 \u2014 <b>\u0440\u0430\u0441\u043F\u043E\u0440\u043E\u043C</b>. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0430\u0440\u043E\u0447\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0441\u0442\u0440\u043E\u044F\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435: \u0441\u043B\u0430\u0431\u044B\u0439 \u0433\u0440\u0443\u043D\u0442 \u0441\u0434\u0432\u0438\u043D\u0435\u0442\u0441\u044F \u0438 \u0430\u0440\u043A\u0430 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u0442\u0441\u044F.</p>
      <h3>\u041A\u0430\u0431\u0435\u043B\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0430 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</h3>
      ${Dx}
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
      ${Ux}
      <p>\u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 <b>u = \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 / \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C</b>. \u0415\u0441\u043B\u0438 u \u2264 1 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0432\u0435\u043B\u0438\u0447\u0438\u043D\u0430 K = 1/u \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 <b>\u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438</b>.</p>
      <h3>\u0414\u0432\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0439</h3>
      <ul>
        <li><b>\u041F\u0435\u0440\u0432\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043F\u043E\u0442\u0435\u0440\u044F \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438: \u0440\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435, \u043F\u043E\u0442\u0435\u0440\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438, \u043E\u043F\u0440\u043E\u043A\u0438\u0434\u044B\u0432\u0430\u043D\u0438\u0435.</li>
        <li><b>\u0412\u0442\u043E\u0440\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043D\u0435\u043F\u0440\u0438\u0433\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u043A \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0439 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438: \u0447\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0433\u0438\u0431\u044B, \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F, \u0442\u0440\u0435\u0449\u0438\u043D\u044B.</li>
      </ul>
      <h3>\u0423\u0440\u043E\u043A \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437</h3>
      <p>\u0412 1940 \u0433\u043E\u0434\u0443 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437 \u0432 \u0421\u0428\u0410 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u043B\u0441\u044F \u043F\u0440\u0438 \u0432\u0435\u0442\u0440\u0435 \u0432\u0441\u0435\u0433\u043E \u043E\u043A\u043E\u043B\u043E 19 \u043C/\u0441: \u0443\u0437\u043A\u043E\u0435 \u0438 \u0433\u0438\u0431\u043A\u043E\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u0432\u043E\u0448\u043B\u043E \u0432 \u0430\u0432\u0442\u043E\u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F (\u0444\u043B\u0430\u0442\u0442\u0435\u0440). \u0421 \u0442\u0435\u0445 \u043F\u043E\u0440 \u0432\u0441\u0435 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043C\u043E\u0441\u0442\u044B \u043F\u0440\u043E\u0434\u0443\u0432\u0430\u044E\u0442 \u0432 \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0442\u0440\u0443\u0431\u0430\u0445.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0435\u0441\u043B\u0438 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u0430\u0451\u0442 u &gt; 1, \u043C\u043E\u0441\u0442 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F <span class="c-fail">\u043A\u0440\u0430\u0441\u043D\u044B\u043C</span> \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u043E\u0442\u043A\u0430\u0437\u0430.</div>`,quiz:{q:"\u0427\u0435\u043C\u0443 \u0440\u0430\u0432\u0435\u043D \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K, \u0435\u0441\u043B\u0438 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F u = 0,5?",options:["0,5","1","2"],answer:2}}],Jl=i=>Ii.find(t=>t.id===i);var zt=(i,t=0)=>Number(i).toLocaleString("ru-RU",{minimumFractionDigits:t,maximumFractionDigits:t}),ve="\xA0",bs=i=>zt(i,i<1&&Math.round(i*100)%10!==0?2:1),Rn=(i,[t,e,n])=>{if(!Number.isInteger(i))return e;let s=Math.abs(i)%100,r=s%10;return s>10&&s<20?n:r===1?t:r>=2&&r<=4?e:n},Qi=["\u0431\u0430\u043B\u043B","\u0431\u0430\u043B\u043B\u0430","\u0431\u0430\u043B\u043B\u043E\u0432"],Nx=i=>zt(i,Number.isInteger(i)?0:1),mr={ok:{label:"\u041C\u043E\u0441\u0442 \u043F\u0440\u043E\u0448\u0451\u043B \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435",short:"\u041D\u0430\u0434\u0451\u0436\u043D\u043E"},warn:{label:"\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442, \u043D\u043E \u043D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435",short:"\u041D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435"},fail:{label:"\u041C\u043E\u0441\u0442 \u043D\u0435 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443",short:"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435"}};function ji(i,t){if(t.floating)return{spans:1,effSpan:0,piers:0};if(!t.multiSpan)return{spans:1,effSpan:i.span,piers:0};let e=Math.max(1,Math.ceil(i.span/(t.maxSpan*.85))),n=Math.min(i.maxPiers+1,e);return{spans:n,effSpan:i.span/n,piers:n-1}}function Xd(i,t,e,n="mid"){let s=Ki.find(R=>R.id===n)||Ki[1],r=ji(i,t),o=t.floating?0:r.effSpan/t.maxSpan,a=e.id==="rail"?1/t.railFactor:1,l=e.q*e.dyn*s.k,c=l*a,h=t.capacity*(1.15-.35*Math.min(o,1.2))/Math.max(1,o),u=[];{let R=t.floating?.1:o,S;t.floating?S="\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043B\u0435\u0436\u0430\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435 \u2014 \u0434\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430.":r.spans>1?S=`${r.spans} ${Rn(r.spans,["\u043F\u0440\u043E\u043B\u0451\u0442","\u043F\u0440\u043E\u043B\u0451\u0442\u0430","\u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432"])} \u043F\u043E ${zt(r.effSpan)}${ve}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${zt(t.maxSpan)}${ve}\u043C.`:S=`\u041F\u0440\u043E\u043B\u0451\u0442 ${zt(i.span)}${ve}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C ${zt(t.maxSpan)}${ve}\u043C.`;let x="";R>1&&(t.multiSpan?i.maxPiers===0?x=`${t.name} \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${zt(t.maxSpan)}${ve}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${zt(i.span)}${ve}\u043C \u2014 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E.`:x=`\u0414\u0430\u0436\u0435 \u0441 ${i.maxPiers} ${Rn(i.maxPiers,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u043E\u0439 \u043E\u043F\u043E\u0440\u043E\u0439","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"])} \u043F\u0440\u043E\u043B\u0451\u0442 ${zt(r.effSpan)}${ve}\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${zt(t.maxSpan)}${ve}\u043C.`:x=`${t.name} \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${zt(t.maxSpan)}${ve}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${zt(i.span)}${ve}\u043C.`),u.push({id:"span",name:"\u0414\u043B\u0438\u043D\u0430 \u043F\u0440\u043E\u043B\u0451\u0442\u0430",u:R,text:S,fail:x,theory:"types"})}{let R=c/h,S=`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${zt(l,1)}${ve}\u043A\u041D/\u043C \xB7 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C ${zt(h/a,1)}${ve}\u043A\u041D/\u043C.`,x="";R>1&&(x=e.id==="rail"&&t.railFactor<.9?`${t.name} \u043C\u043E\u0441\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0433\u0438\u0431\u043A\u0438\u0439 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432: \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E.`:`\u041F\u043E\u0433\u043E\u043D\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${zt(l,1)}${ve}\u043A\u041D/\u043C \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u043D\u0435\u0441\u0443\u0449\u0443\u044E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F (${zt(h/a,1)}${ve}\u043A\u041D/\u043C).`),u.push({id:"strength",name:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C",u:R,text:S,fail:x,theory:"loads"})}{let R=c/t.capacity*(.55+.6*Math.min(o,3))*(t.floating,1),S=e.id==="rail"?600:400,x=Math.round(S/Math.max(R,.05)),M=`\u041F\u0440\u043E\u0433\u0438\u0431 \u2248 L/${zt(x)} \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C L/${S}.`,P=R>1?`\u041F\u0440\u043E\u0433\u0438\u0431 \u0432 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (L/${zt(x)}) \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E L/${S} \u2014 \u043C\u043E\u0441\u0442 \xAB\u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442\xBB.`:"";u.push({id:"stiffness",name:"\u0416\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C (\u043F\u0440\u043E\u0433\u0438\u0431)",u:R,text:M,fail:P,theory:"calc"})}{let R=i.wind/t.windLimit*(1+.25*Math.min(o,1.5)),S=`\u0412\u0435\u0442\u0435\u0440 ${zt(i.wind)}${ve}\u043C/\u0441 \xB7 \u043F\u0440\u0435\u0434\u0435\u043B \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438 ${zt(t.windLimit)}${ve}\u043C/\u0441.`,x=R>1?`\u0412\u0435\u0442\u0435\u0440 ${zt(i.wind)}${ve}\u043C/\u0441 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (\u0432\u0441\u043F\u043E\u043C\u043D\u0438\u0442\u0435 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437, 1940).`:"";u.push({id:"wind",name:"\u0412\u0435\u0442\u0440\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",u:R,text:S,fail:x,theory:"calc"})}{let R=i.seismic/t.seismicLimit,S=i.seismic?`\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C ${i.seismic}${ve}${Rn(i.seismic,Qi)} \xB7 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 ${Nx(t.seismicLimit)}${ve}${Rn(t.seismicLimit,Qi)}.`:"\u0420\u0430\u0439\u043E\u043D \u043D\u0435\u0441\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u043D.",x=R>1?`\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0437\u0435\u043C\u043B\u0435\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435 \u0441\u0438\u043B\u043E\u0439 ${i.seismic}${ve}${Rn(i.seismic,Qi)}.`:"";u.push({id:"seismic",name:"\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",u:R,text:S,fail:x,theory:"loads"})}{let R=.35,S=`\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u2014 ${Zi[i.ground].short}.`,x="",M={rock:0,gravel:.1,clay:.15,silt:.25}[i.ground];if(t.floating)i.height>15?(R=2.4,x="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435, \u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435\u043C."):(R=Math.max(i.flow/1.2,i.waves/1,.2),S=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${bs(i.flow)}${ve}\u043C/\u0441 \xB7 \u0432\u043E\u043B\u043D\u0430 ${zt(i.waves,1)}${ve}\u043C.`,R>1&&(x=i.flow>1.2?`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${bs(i.flow)}${ve}\u043C/\u0441 \u0441\u043E\u0440\u0432\u0451\u0442 \u043F\u043E\u043D\u0442\u043E\u043D\u044B \u0441 \u044F\u043A\u043E\u0440\u0435\u0439.`:`\u0412\u043E\u043B\u043D\u044B \u0432\u044B\u0441\u043E\u0442\u043E\u0439 ${zt(i.waves,1)}${ve}\u043C \u0440\u0430\u0437\u0440\u0443\u0448\u0430\u0442 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043D\u0430\u0441\u0442\u0438\u043B.`));else if(t.needsRock)R={rock:.45,gravel:.8,clay:1.25,silt:1.7}[i.ground],S=`\u0420\u0430\u0441\u043F\u043E\u0440 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u043D\u0430 ${Zi[i.ground].acc}.`,R>1&&(x=`\u0410\u0440\u043A\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0440\u0430\u0441\u043F\u043E\u0440 \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u043A\u0430\u043B\u0430, \u0430 \u0437\u0434\u0435\u0441\u044C ${Zi[i.ground].name.toLowerCase()}.`);else if(t.multiSpan&&ji(i,t).piers>0){let P=ji(i,t).piers;R=.35+i.flow/3+M*1.2,S=`${P} ${Rn(P,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u0430\u044F \u043E\u043F\u043E\u0440\u0430","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440"])} \xB7 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 ${bs(i.flow)}${ve}\u043C/\u0441.`,R>1&&(x=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${bs(i.flow)}${ve}\u043C/\u0441 \u043F\u043E\u0434\u043C\u043E\u0435\u0442 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435.`)}else R=({cable:.5,suspension:.5,cantilever:.45}[t.id]||.35)+M;u.push({id:"ground",name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B",u:R,text:S,fail:x,theory:"materials"})}if(i.fairway>0){let R,S="";if(t.floating)R=2,S="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E.";else{let x=ji(i,t).effSpan;R=i.fairway/x,R>1&&(S=`\u041E\u043F\u043E\u0440\u044B \u0441\u0443\u0436\u0430\u044E\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u0434\u043E ${zt(x)}${ve}\u043C \u043F\u0440\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0445 ${zt(i.fairway)}${ve}\u043C.`)}u.push({id:"fairway",name:"\u0421\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442",u:R,text:`\u0422\u0440\u0435\u0431\u0443\u0435\u043C\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u0441\u0443\u0434\u043E\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u2014 ${zt(i.fairway)}${ve}\u043C.`,fail:S,theory:"types"})}let f=Math.max(...u.map(R=>R.u)),p=f>1?"fail":f>.8?"warn":"ok",g=1/Math.max(f,.01),_=u.reduce((R,S)=>S.u>R.u?S:R,u[0]),m={ped:.6,cars:1,trucks:1.2,rail:1.4}[e.id],d=i.span*t.costPerM*m,b=i.ideal.includes(t.id),y=0;p!=="fail"&&(y=b&&p==="ok"?3:p==="ok"?2:1);let v;p==="fail"?v=_.fail||"\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.":p==="warn"?v=`\u0412\u0441\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B, \u043D\u043E \xAB${_.name.toLowerCase()}\xBB \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0430 \u043D\u0430 ${Math.round(_.u*100)}% \u2014 \u0437\u0430\u043F\u0430\u0441\u0430 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435\u0442.`:b?v=`${t.full} \u2014 \u043E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438.`:v="\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438 \u0435\u0441\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0435 \u0438 \u0434\u0435\u0448\u0451\u0432\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435.";let E=mr[p].label,w=mr[p].short;return p==="fail"&&(_.id==="fairway"?(E="\u041C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",w="\u041D\u0435 \u0433\u043E\u0434\u0438\u0442\u0441\u044F"):(_.id==="span"||_.id==="ground")&&(E="\u0421\u0445\u0435\u043C\u0430 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438",w="\u041D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442")),{status:p,title:E,short:w,stars:y,safety:g,maxU:f,checks:u,worst:_,verdict:v,cost:d,layout:ji(i,t),q:l,capacity:h,ideal:b}}function qd(i){return i>=1e3?`${zt(i/1e3,1)} \u043C\u043B\u0440\u0434 \u20BD`:`${zt(i)} \u043C\u043B\u043D \u20BD`}var _r=class extends jn{constructor(){super();let t=new xe;t.deleteAttribute("uv");let e=new Fe({side:Ye}),n=new Fe,s=new lo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new bt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ti(t,n,6),a=new qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new bt(t,gr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new bt(t,gr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new bt(t,gr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new bt(t,gr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new bt(t,gr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new bt(t,gr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function gr(i){return new oo({color:0,emissive:16777215,emissiveIntensity:i})}function Uh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new De,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Yd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let g=Yd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Yd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new tn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ts(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Pi=new Uint8Array(512);{let i=ts(1337),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){let n=Math.floor(i()*(e+1));[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Pi[e]=t[e&255]}var xr=(i,t,e)=>{let n=i&7,s=n<4?t:e,r=n<4?e:t;return(n&1?-s:s)+(n&2?-2*r:2*r)},Zd=i=>i*i*i*(i*(i*6-15)+10);function Nh(i,t){let e=Math.floor(i)&255,n=Math.floor(t)&255;i-=Math.floor(i),t-=Math.floor(t);let s=Zd(i),r=Zd(t),o=Pi[e]+n,a=Pi[e+1]+n,l=xr(Pi[o],i,t)+s*(xr(Pi[a],i-1,t)-xr(Pi[o],i,t)),c=xr(Pi[o+1],i,t-1)+s*(xr(Pi[a+1],i-1,t-1)-xr(Pi[o+1],i,t-1));return(l+r*(c-l))*.35}function Cn(i,t,e=5,n=2,s=.5){let r=0,o=.5,a=1;for(let l=0;l<e;l++)r+=o*Nh(i*a,t*a),a*=n,o*=s;return r}var Te=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ye=(i,t,e)=>Math.min(e,Math.max(t,i)),Ss=(i,t,e)=>i+(t-i)*e;function vr(i,t,e,{repeat:n=!0,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new Zr(r);return n&&(a.wrapS=a.wrapT=Gs),s&&(a.colorSpace=rn),a.anisotropy=4,a}function Fh(i,t,e,n,s,r,o=2){let a=ts(r);for(let l=0;l<n;l++)i.fillStyle=s[Math.floor(a()*s.length)],i.globalAlpha=.05+a()*.12,i.fillRect(a()*t,a()*e,o,o);i.globalAlpha=1}var sn={};function Jd(){return sn.road||(sn.road=vr(512,256,(i,t,e)=>{i.fillStyle="#3a3d42",i.fillRect(0,0,t,e),Fh(i,t,e,9e3,["#22252a","#55585e","#2c2f33"],3),i.fillStyle="#e9e6dc",i.fillRect(0,14,t,6),i.fillRect(0,e-20,t,6),i.fillStyle="#f2c94c";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-3,80,6)}))}function Kl(){return sn.rail||(sn.rail=vr(512,256,(i,t,e)=>{i.fillStyle="#6b6258",i.fillRect(0,0,t,e),Fh(i,t,e,16e3,["#4a433b","#8d8377","#3b352f","#a39a8e"],5,3);for(let n=6;n<t;n+=32)i.fillStyle="#4a3a2c",i.fillRect(n,56,16,144),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(n+13,56,3,144);i.fillStyle="#b8bcc2",i.fillRect(0,86,t,8),i.fillRect(0,162,t,8),i.fillStyle="#e4e7eb",i.fillRect(0,87,t,3),i.fillRect(0,163,t,3)}))}function Kd(){return sn.concrete||(sn.concrete=vr(256,256,(i,t,e)=>{i.fillStyle="#cfcac0",i.fillRect(0,0,t,e),Fh(i,t,e,7e3,["#9d978c","#e6e1d6","#b3ada2"],11,2),i.strokeStyle="rgba(0,0,0,.08)";for(let n=0;n<e;n+=64)i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke()}))}function jl(){return sn.grid||(sn.grid=vr(512,512,(i,t,e)=>{i.fillStyle="#0a0d13",i.fillRect(0,0,t,e),i.strokeStyle="rgba(62,109,211,.18)",i.lineWidth=1;for(let n=0;n<=t;n+=32)i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,e),i.stroke(),i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke();i.strokeStyle="rgba(62,109,211,.42)",i.lineWidth=2,i.strokeRect(1,1,t-2,e-2)},{}))}function jd(){return sn.strata||(sn.strata=vr(8,128,(i,t,e)=>{i.fillStyle="#9c9c9c",i.fillRect(0,0,t,e),i.fillStyle="#ffffff",i.fillRect(0,0,t,2),i.fillStyle="#6e6e6e",i.fillRect(0,2,t,3),i.fillStyle="#c8c8c8",i.fillRect(0,64,t,1)}))}function Qd(){return sn.lane||(sn.lane=vr(512,256,(i,t,e)=>{i.fillStyle="#2c3038",i.fillRect(0,0,t,e),i.fillStyle="#c9ced8",i.fillRect(0,14,t,4),i.fillRect(0,e-18,t,4),i.fillStyle="#9aa1ad";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-2,72,4)}))}var Fx=new L(1,0,0),Ox=new L(0,1,0),Oh=new xe(1,1,1),Bh=new Hn(1,1,1,10,1),st=(i,t,e)=>new L(i,t,e);function yr(i,t,e,n,s){if(!i.heightAt)return i.groundAt(t);let r=1/0;for(let o=0;o<=4;o++)for(let a=0;a<=2;a++)r=Math.min(r,i.heightAt(t-e+2*e*o/4,n+(s-n)*a/2));return r}function pi(i){return i.castShadow=!0,i.receiveShadow=!0,i}function ne(i,t,e,n,s,r,o=1){let a=new L().subVectors(e,t),l=a.length(),c;return o>1?c=new bt(new xe(l,s,n,o,1,1),r):(c=new bt(Oh,r),c.scale.set(l,s,n)),c.position.addVectors(t,e).multiplyScalar(.5),c.quaternion.setFromUnitVectors(Fx,a.normalize()),i.add(pi(c)),c}function bo(i,t,e,n,s,r=1){let o=new L().subVectors(e,t),a=o.length(),l;return r>1?l=new bt(new Hn(n,n,a,8,r),s):(l=new bt(Bh,s),l.scale.set(n,a,n)),l.position.addVectors(t,e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(Ox,o.normalize()),i.add(pi(l)),l}function mi(i,t,e,n,s,r,o,a,l=1){let c=new bt(new xe(e-t,s-n,o-r,l,1,1),a);return c.position.set((t+e)/2,(n+s)/2,(r+o)/2),i.add(pi(c)),c}function tf(i,t,e,n,s=120){let r=new js(t),o=new bt(new so(r,s,e,8,!1),n);return i.add(pi(o)),o}function ws(i,t="steel"){let e=t==="steel",n=Kd(),s={color:i,metalness:e?.55:.05,roughness:e?.42:.82,map:e?null:n},r=Jd().clone(),o=Kl().clone();return r.needsUpdate=o.needsUpdate=!0,{roadMap:r,railMap:o,road:$n({color:16777215,roughness:.9,map:r,role:"b",sb:.25,sp:.75,halfH:.3}),slab:$n({color:12104617,roughness:.85,map:n,role:"b",sb:.25,sp:.75,halfH:.35}),curb:$n({color:10131086,roughness:.8,map:n,role:"n"}),rail:$n({color:14212578,metalness:.7,roughness:.35,role:"n"}),concrete:$n({color:12433582,roughness:.88,map:n,role:"c",sb:.5,sp:.5}),comp:(a=.6,l=.6)=>$n({...s,role:"c",sb:a,sp:l}),tens:(a=.6,l=.6,c=i)=>$n({...s,color:c,role:"t",sb:a,sp:l}),bend:(a,l=.25,c=1)=>$n({...s,role:"b",sb:l,sp:c,halfH:a}),neutral:()=>$n({...s,role:"n"}),cable:(a=.6,l=.9)=>$n({color:15330801,metalness:.8,roughness:.3,role:"t",sb:a,sp:l})}}function Es(i,t,e,n,s,r){let o=n-e,a=ye(Math.round(o/1.5),6,220),l=(e+n)/2,c=new bt(new xe(o,.7,r,a,1,1),t.slab);c.position.set(l,s-.45,0),i.add(pi(c));let h=new wn(o,r-2.2,a,1);h.rotateX(-Math.PI/2);let u=new bt(h,t.road);u.position.set(l,s-.08,0),u.receiveShadow=!0,i.add(u),t.roadMap.repeat.set(o/12,1),t.railMap.repeat.set(o/9,1);for(let m of[-1,1]){let d=new bt(new xe(o,.32,1.1,a,1,1),t.curb);d.position.set(l,s+.02,m*(r/2-.55)),i.add(pi(d));for(let b of[.62,1.12]){let y=new bt(new xe(o,.1,.1,a,1,1),t.rail);y.position.set(l,s+.18+b,m*(r/2-.1)),i.add(y)}}let f=Math.max(2,Math.floor(o/2.4)),p=new Ti(Oh,t.rail,f*2),g=new fe,_=0;for(let m=0;m<f;m++){let d=e+(m+.5)*o/f;for(let b of[-1,1])g.compose(st(d,s+.75,b*(r/2-.1)),new hn,st(.1,1.2,.1)),p.setMatrixAt(_++,g)}p.castShadow=!0,i.add(p)}function Ql(i,t,e,n,s,r,o=7){for(let a of[-1,1]){let l=a*(e/2-1),c=a*(e/2+o);mi(i,Math.min(l,c),Math.max(l,c),Math.min(r,n)-16,n-.8,-s/2-1.2,s/2+1.2,t.concrete)}}function tc(i,t,e,n,s,r,o,a){let c=r-1.1;for(let h of[-o*.27,o*.27]){let u=c-s;if(u<=.2)continue;let f=new bt(Bh,t);f.scale.set(a,u,a),f.position.set(n,s+u/2,h),i.add(pi(f))}if(mi(i,n-a*1.3,n+a*1.3,c,r,-o*.5,o*.5,e),r-s>22){let h=s+(c-s)*.5;mi(i,n-a*.6,n+a*.6,h-.5,h+.5,-o*.27,o*.27,e)}}function Bx(i){let{S:t,D:e,W:n,spans:s}=i,r=new _e,o=ws(i.color,"concrete"),a=t/s,l=ye(a*.06,1.1,3.4),c=e-.8,h=o.bend(l/2,.25,1);for(let f of[-n*.3,0,n*.3]){let p=new bt(new xe(t+2,l,1.1,s*24,1,1),h);p.position.set(0,c-l/2,f),r.add(pi(p))}Es(r,o,-t/2-1,t/2+1,e,n);let u=o.comp(.55,.55);for(let f=1;f<s;f++){let p=-t/2+f*a,g=ye(a*.03,.6,1.4);tc(r,u,o.concrete,p,yr(i,p,g,-n*.3,n*.3)-2,c-l,n,g)}return Ql(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function zx(i){let{S:t,D:e,W:n,spans:s}=i,r=new _e,o=ws(i.color,"steel"),a=t/s,l=ye(a*.15,4.5,16),c=Math.max(6,2*Math.round(a/(l*1.1)/2)),h=a/c,u=n/2+.45,f=e-.55,p=f+l,g=o.comp(.35,1),_=o.tens(.35,1),m=o.comp(.5,.35),d=o.tens(.95,.3),b=o.neutral(),y=o.bend(.5,.3,.6),v=ye(l*.06,.5,.9);for(let E=0;E<s;E++){let w=-t/2+E*a;for(let S of[-u,u]){ne(r,st(w,f,S),st(w+a,f,S),v,v*1.1,_,c*3),ne(r,st(w+h,p,S),st(w+a-h,p,S),v*1.1,v*1.1,g,c*3),ne(r,st(w,f,S),st(w+h,p,S),v*1.1,v*1.1,g,4),ne(r,st(w+a,f,S),st(w+a-h,p,S),v*1.1,v*1.1,g,4);for(let x=1;x<c;x++)ne(r,st(w+x*h,f,S),st(w+x*h,p,S),v*.7,v*.7,m,2);for(let x=1;x<c/2;x++)ne(r,st(w+x*h,p,S),st(w+(x+1)*h,f,S),v*.6,v*.6,d,2),ne(r,st(w+(c-x)*h,p,S),st(w+(c-x-1)*h,f,S),v*.6,v*.6,d,2)}for(let S=1;S<c;S++){let x=w+S*h;ne(r,st(x,p,-u),st(x,p,u),.35,.45,b),S<c-1&&(ne(r,st(x,p,-u),st(x+h,p,u),.18,.18,b),ne(r,st(x,p,u),st(x+h,p,-u),.18,.18,b))}for(let S=0;S<=c;S++)ne(r,st(w+S*h,f-.5,-u),st(w+S*h,f-.5,u),.5,.8,y);let R=ye(a*.025,.7,1.5);E>0&&tc(r,o.comp(.55,.55),o.concrete,w,yr(i,w,R,-(n+1.5)*.3,(n+1.5)*.3)-2,f-1,n+1.5,R)}return Es(r,o,-t/2-1,t/2+1,e,n),Ql(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function kx(i){let{S:t,D:e,W:n}=i,s=new _e,r=ws(i.color,(i.showroom,"concrete")),o=1/0;for(let h=1;h<20;h++)o=Math.min(o,i.groundAt(-t/2+t*h/20));let a=e-Math.max(o,i.waterY??-1e9),l=r.comp(.95,.45),c=36;if(a>t*.15){let h=Math.min(t*.24,a-2.5),f=e-1.7-h,p=y=>f+h*(1-Math.pow(2*y/t,2)),g=n*.32;for(let y of[-g,g])for(let v=0;v<c;v++){let E=-t/2+t*v/c,w=-t/2+t*(v+1)/c,R=Math.abs((E+w)/t),S=ye(t*.022,1.2,3.2)*(1+R*.6);ne(s,st(E,p(E),y),st(w,p(w),y),1.5,S,l)}let _=r.comp(.5,.45),m=Math.max(8,Math.round(t/6)),d=e-.8-1.3;for(let y=1;y<m;y++){let v=-t/2+t*y/m,E=p(v);if(!(d-E<.8)){for(let w of[-g,g])ne(s,st(v,E,w),st(v,d,w),.8,.8,_,3);ne(s,st(v,d-.4,-g),st(v,d-.4,g),.6,.8,r.concrete)}}for(let y=2;y<c;y+=4){let v=-t/2+t*y/c;ne(s,st(v,p(v),-g),st(v,p(v),g),.6,.9,r.neutral())}let b=r.bend(.65,.3,.5);for(let y of[-g,g]){let v=new bt(new xe(t+2,1.3,1,120,1,1),b);v.position.set(0,e-.8-.65,y),s.add(pi(v))}for(let y of[-1,1])mi(s,y*t/2-4,y*t/2+4,f-6,f+2.5,-n/2,n/2,r.concrete)}else{let h=t*.2,u=e-.6,f=m=>u+h*(1-Math.pow(2*m/t,2)),p=n/2+.5;for(let m of[-p,p]){for(let d=0;d<c;d++){let b=-t/2+t*d/c,y=-t/2+t*(d+1)/c;ne(s,st(b,f(b),m),st(y,f(y),m),.9,ye(t*.018,.8,2.2),l)}ne(s,st(-t/2,u,m),st(t/2,u,m),.7,.9,r.tens(.6,.8),120)}let g=r.tens(.55,.55),_=Math.max(10,Math.round(t/4));for(let m=1;m<_;m++){let d=-t/2+t*m/_;for(let b of[-p,p])bo(s,st(d,f(d),b),st(d,u+.4,b),.07,g)}for(let m=6;m<=c-6;m+=4){let d=-t/2+t*m/c;ne(s,st(d,f(d),-p),st(d,f(d),p),.35,.45,r.neutral())}}return Es(s,r,-t/2-1,t/2+1,e,n),Ql(s,r,t,e,n,i.bankY),{group:s,mats:r,spans:1}}function Hx(i){let{S:t,D:e,W:n}=i,s=new _e,r=ws(i.color,"steel"),o=t*.26,a=t*.3,l=ye(t*.05,3.5,9),c=ye(t*.2,10,48),h=t/2+o,u=E=>{let w=Math.abs(Math.abs(E)-t/2),R=Math.abs(E)>t/2?o:a;return w>R?l:l+(c-l)*Math.pow(1-w/R,1.4)},f=2*Math.round(t/9/2)+2*Math.round(o/(t/18)),p=[];for(let E=0;E<=f;E++)p.push(-h+2*h*E/f);let g=n/2+.6,_=e-.55,m=ye(t*.006,.55,1.2),d=r.comp(.95,.3),b=r.tens(.95,.3),y=r.comp(.6,.3),v=r.tens(.8,.3);for(let E of[-g,g]){ne(s,st(-h,_,E),st(h,_,E),m,m*1.2,d,f*3);for(let w=0;w<f;w++){let R=p[w],S=p[w+1];ne(s,st(R,_+u(R),E),st(S,_+u(S),E),m,m*1.2,b),ne(s,st(R,_,E),st(R,_+u(R),E),m*.75,m*.75,y,3),w%2===0?ne(s,st(R,_,E),st(S,_+u(S),E),m*.6,m*.6,v,3):ne(s,st(R,_+u(R),E),st(S,_,E),m*.6,m*.6,v,3)}ne(s,st(h,_,E),st(h,_+u(h),E),m*.75,m*.75,y,3)}for(let E=1;E<f;E++){let w=p[E];ne(s,st(w,_+u(w),-g),st(w,_+u(w),g),.4,.5,r.neutral()),ne(s,st(w,_-.5,-g),st(w,_-.5,g),.5,.8,r.bend(.4))}for(let E of[-1,1]){let w=E*t/2,R=yr(i,w,4,-n/2-2.5,n/2+2.5);mi(s,w-4,w+4,Math.min(R,i.bankY)-12,_-.9,-n/2-2.5,n/2+2.5,r.concrete);let S=E*h;mi(s,S-2.5,S+2.5,i.bankY-12,_-.9,-n/2-1.5,n/2+1.5,r.concrete)}return Es(s,r,-h,h,e,n),{group:s,mats:r,spans:1}}function Vx(i){let{S:t,D:e,W:n}=i,s=new _e,r=ws(i.color,"steel"),o=ye(t*.26,18,95),a=t*.34,l=t/2,c=r.comp(.7,.7),h=r.bend(.7,.3,.55),u=new bt(new xe(t+2*a,1.4,n+.6,260,1,1),h);u.position.set(0,e-.8-.7,0),s.add(pi(u));let f=r.cable(.45,.95),p=ye(Math.round(t/9),8,16),g=ye(t*.012,1.2,3.2);for(let _ of[-1,1]){let m=_*l,d=yr(i,m,g*.5,-(n/2+2.4),n/2+2.4),b=e+o*.6;for(let y of[-1,1])ne(s,st(m,Math.min(d,e-4)-3,y*(n/2+2.4)),st(m,b,y*.8),g,g,c,10);ne(s,st(m,b,0),st(m,e+o,0),g*1.2,g*1.1,c,8),ne(s,st(m,e-2.4,-(n/2+2.2)),st(m,e-2.4,n/2+2.2),g,1.4,r.concrete),ne(s,st(m,e+o*.25,-(n/2+1.5)),st(m,e+o*.25,n/2+1.5),g*.8,1.1,c);for(let y=1;y<=p;y++){let v=e+o*(.66+.31*y/p),E=m-_*(l-4)*y/p,w=m+_*(a-3)*y/p;for(let R of[-1,1])bo(s,st(m,v,R*.35),st(E,e+.1,R*(n/2+.1)),.11,f),bo(s,st(m,v,R*.35),st(w,e+.1,R*(n/2+.1)),.11,f)}for(let y of[.55,1]){let v=_*(l+a*y);tc(s,r.concrete,r.concrete,v,i.bankY-10,e-2.2,n,.9)}}return Es(s,r,-l-a,l+a,e,n),{group:s,mats:r,spans:1}}function Gx(i){let{S:t,D:e,W:n}=i,s=new _e,r=ws(i.color,"steel"),o=t/2,a=ye(t*.17,16,72),l=t*.27,c=n/2+1,h=e+a,u=e+2.2,f=E=>u+(h-u)*Math.pow(E/o,2),p=r.comp(.75,.75),g=ye(t*.012,1.4,3.6);for(let E of[-1,1]){let w=E*o,R=yr(i,w,g*.5,-c,c);for(let x of[-c,c])ne(s,st(w,Math.min(R,e-4)-3,x),st(w,h+1.6,x),g,g*1.2,p,12);for(let x of[.98,.7,.42])ne(s,st(w,e+a*x,-c),st(w,e+a*x,c),g*.8,g*.9,p);ne(s,st(w,e-2.6,-c),st(w,e-2.6,c),g*.8,1.4,p),mi(s,w-g,w+g,h+1.6,h+2.4,-c-g*.6,c+g*.6,r.neutral());let S=E*(o+l);mi(s,S-6,S+6,i.bankY-10,e+3,-c-3,c+3,r.concrete)}let _=r.tens(.95,.6),m=r.cable(.6,.6);for(let E of[-c,c]){let w=[];for(let R=0;R<=40;R++){let S=-o+t*R/40;w.push(st(S,f(S),E))}tf(s,w,ye(t*.0028,.3,.75),_,160);for(let R of[-1,1]){let S=[];for(let x=0;x<=12;x++){let M=x/12,P=R*(o+l*M),N=h+(e+3-h)*M-Math.sin(Math.PI*M)*a*.06;S.push(st(P,N,E))}tf(s,S,ye(t*.0028,.3,.75),_,40)}}let d=ye(Math.round(t/5),16,60);for(let E=1;E<d;E++){let w=-o+t*E/d;for(let R of[-c,c])bo(s,st(w,f(w),R),st(w,e+.1,R),.06,m)}let b=ye(t*.012,1.4,3.2),y=r.bend(b/2,.3,.7),v=r.tens(.6,.4);for(let E of[-c+.3,c-.3]){ne(s,st(-o-l*.9,e-.8-b,E),st(o+l*.9,e-.8-b,E),.4,.4,y,260),ne(s,st(-o-l*.9,e-.9,E),st(o+l*.9,e-.9,E),.4,.4,y,260);let w=Math.round((t+l*1.8)/(b*1.4));for(let R=0;R<w;R++){let S=-o-l*.9+(t+l*1.8)*R/w,x=-o-l*.9+(t+l*1.8)*(R+1)/w;R%2?ne(s,st(S,e-.9,E),st(x,e-.8-b,E),.22,.22,v):ne(s,st(S,e-.8-b,E),st(x,e-.9,E),.22,.22,v)}}return Es(s,r,-o-l*.9,o+l*.9,e,n),{group:s,mats:r,spans:1}}function Wx(i){let{S:t,D:e,W:n}=i,s=new _e,r=ws(i.color,"steel"),o=i.waterY??0,a=o+1.35,l=e-a,c=ye(l*2.2,7,t*.32),h=-t/2+c,u=t/2-c,p=Math.max(3,Math.round((u-h)/8)),g=$n({color:i.color,metalness:.4,roughness:.5,role:"c",sb:.5,sp:.5}),_=(u-h)/p;for(let b=0;b<p;b++){let y=h+b*_+.2,v=h+(b+1)*_-.2;if(mi(s,y,v,o-1.1,a-.6,-n/2-.8,n/2+.8,g,4),mi(s,y+.4,v-.4,a-.65,a-.55,-n/2-.6,n/2+.6,r.rail),b%2===0)for(let E of[-1,1]){let w=(y+v)/2+3,R=E*(n/2+7),S=Math.max(o-9,(i.heightAt?.(w,R)??-1e9)+.2);S<o-1.5&&bo(s,st((y+v)/2,o-.6,E*(n/2+.6)),st(w,S,R),.06,r.cable())}}Es(s,r,h,u,a,n);let m=b=>a+l*(b-(t/2-c))/(c+1);for(let b of[-1,1]){let y=st(b*(t/2+1),e-.45,0),v=st(b*(t/2-c),a-.45,0);ne(s,y,v,n,.7,r.slab,6);let E=st(b*(t/2+1),e-.07,0),w=st(b*(t/2-c),a-.07,0);ne(s,E,w,n-2.2,.02,r.road,6);for(let S of[-1,1])ne(s,st(E.x,e+1.3,S*(n/2-.1)),st(w.x,a+1.3,S*(n/2-.1)),.1,.1,r.rail);let R=Math.floor(c/12);for(let S=1;S<=R;S++){let x=t/2-c+c*S/(R+1),M=Math.max(yr(i,b*x,.5,-n*.3,n*.3),o-1)-1,P=m(x)-.8;P-M>2&&tc(s,r.concrete,r.concrete,b*x,M,P,n,.5)}}return Ql(s,r,t+2,e,n,i.bankY,6),{group:s,mats:r,spans:1,surfaceY:b=>{let y=Math.abs(b);return y>=t/2+1?e:y<=t/2-c?a:m(y)},spanA:h,spanB:u}}var $x={beam:Bx,truss:zx,arch:kx,cantilever:Hx,cable:Vx,suspension:Gx,pontoon:Wx};function ec(i,t){let e=$x[i]({spans:1,bankY:t.D-2,waterY:0,...t}),n=t.D;e.type=i,e.spanA??(e.spanA=-t.S/2),e.spanB??(e.spanB=t.S/2),e.surfaceY??(e.surfaceY=()=>n);let s=new _e;return e.group.updateMatrixWorld(!0),e.group.traverse(r=>{r.isMesh&&r.material?.userData?.bridge&&(r.customDepthMaterial=Hd)}),e.group.traverse(r=>{if(!r.isMesh||r.isInstancedMesh)return;let o=new bt(r.geometry,kd);r.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.renderOrder=5,s.add(o)}),s.visible=!1,e.group.add(s),e.halo=s,e.setSurface=r=>{let o=e.mats.road;o.map=r==="rail"?e.mats.railMap:e.mats.roadMap,o.needsUpdate=!0},e.dispose=()=>{e.group.traverse(r=>{r.geometry&&r.geometry!==Oh&&r.geometry!==Bh&&r.geometry.dispose()})},e}var Xx=`
varying vec3 vWorld;
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,qx=`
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
}`;function ef({x0:i,x1:t,z0:e,z1:n,y:s=0,color:r=927046,sheen:o=1586786,line:a=9417461,flowSpeed:l=.5,density:c=.2,lane:h=2,opacity:u=.82,lineK:f=.55,sides:p=null}){let g=new _e,_=new wn(t-i,n-e,1,1);_.rotateX(-Math.PI/2),_.translate((i+t)/2,0,(e+n)/2);let m=new Ce({vertexShader:Xx,fragmentShader:qx,fog:!0,transparent:!0,depthWrite:!1,uniforms:ni.merge([mt.fog,{uTime:{value:0},uFlowSpeed:{value:l},uDensity:{value:c},uLane:{value:h},uOpacity:{value:u},uLineK:{value:f},uColor:{value:new dt(r)},uSheen:{value:new dt(o)},uLine:{value:new dt(a)}}])}),d=new bt(_,m);if(d.position.y=s,d.renderOrder=2,g.add(d),p){let b=new Un({color:new dt(r).lerp(new dt(o),.35),transparent:!0,opacity:Math.min(1,u+.06),depthWrite:!1,side:Gn}),y=new bt(p,b);y.renderOrder=1,g.add(y)}return g.userData.update=b=>{m.uniforms.uTime.value=b},g}var Yx=new xe(1,1,1),Zx=new Hn(.42,.42,.3,12).rotateX(Math.PI/2),Jx=new jr(.28,1,3,8),Mr=[14240571,3108822,15790320,2238513,15905076,3972461,9080729,8077237],zh=new Map,an=(i,t={})=>{let e=i+JSON.stringify(t);return zh.has(e)||zh.set(e,new Fe({color:i,roughness:.45,metalness:.3,...t})),zh.get(e)},kh=()=>an(1779251,{roughness:.15,metalness:.6}),Kx=()=>an(1710618,{roughness:.9,metalness:0});function on(i,t,e,n,s,r,o,a){let l=new bt(Yx,a);return l.scale.set(t,e,n),l.position.set(s,r,o),l.castShadow=!0,i.add(l),l}function Hh(i,t,e){for(let n of t)for(let s of[-e,e]){let r=new bt(Zx,Kx());r.position.set(n,.42,s),i.add(r)}}function jx(i){let t=new _e;return on(t,4.3,.85,1.9,0,.8,0,an(i)),on(t,2.3,.7,1.7,-.25,1.55,0,kh()),on(t,2.1,.08,1.72,-.25,1.94,0,an(i)),on(t,.1,.2,.5,2.16,.9,.6,an(16774352,{emissive:16773312,emissiveIntensity:.6})),on(t,.1,.2,.5,2.16,.9,-.6,an(16774352,{emissive:16773312,emissiveIntensity:.6})),Hh(t,[-1.35,1.35],.86),t.userData.len=4.3,t}function Qx(i){let t=new _e;return on(t,2.3,2.5,2.4,3.6,1.85,0,an(i)),on(t,.15,1,2.1,4.75,2.45,0,kh()),on(t,7.2,2.9,2.5,-1.3,2.25,0,an(15263976,{roughness:.6})),on(t,7.2,.25,2.52,-1.3,3.05,0,an(i)),on(t,9.6,.4,2,.2,.75,0,an(2763306)),Hh(t,[-4,-2.8,1,3.8],1.05),t.userData.len=9.8,t}function nf(i,t){let e=new _e,n=i?15:14;if(i)on(e,n,3.4,3.1,0,2.6,0,an(t)),on(e,.2,1.1,2.6,n/2+.05,3.4,0,kh()),on(e,n,.35,3.15,0,4.1,0,an(3159098)),on(e,n*.98,.35,3.12,0,1.55,0,an(15921906));else{on(e,n,3.1,3,0,2.5,0,an(t,{roughness:.7}));for(let s=-2;s<=2;s++)on(e,.12,2.6,3.04,s*2.6,2.5,0,an(0,{roughness:.9,transparent:!0,opacity:.25}))}return on(e,n-1,.6,2.4,0,.8,0,an(2302755)),Hh(e,[-n/2+2,-n/2+3.2,n/2-3.2,n/2-2],.75),e.userData.len=n,e}function tv(i){let t=new _e,e=new bt(Jx,an(i,{metalness:0}));return e.position.y=.8,e.castShadow=!0,t.add(e),t.userData.len=.8,t}var nc=class{constructor(t){this.group=new _e,t.add(this.group),this.items=[],this.speedK=1,this.kind=null}clear(){for(let t of this.items)this.group.remove(t.mesh);this.items=[],this.kind=null}start(t,e){this.clear(),this.kind=t,this.opts=e,this.speedK=1;let n=ts(7),{from:s,to:r,W:o}=e,a=r-s,l=(c,h,u,f,p)=>{c.rotation.y=f>0?0:Math.PI,this.group.add(c),this.items.push({mesh:c,x:h,z:u,dir:f,speed:p})};if(t==="rail"){let c=[nf(!0,12991279)],h=[4020864,7041116,10249796,4020864,6255728,7041116,10249796,4020864];for(let f of h)c.push(nf(!1,f));let u=s+10;for(let f of c)l(f,u,0,1,11),u-=f.userData.len+.7;this.trainLen=s+10-u}else if(t==="ped"){let c=Math.round(a/2.2);for(let h=0;h<c;h++){let u=n()>.5?1:-1,f=(u>0?1:-1)*(o/2-.55+(n()-.5)*.5);l(tv(Mr[Math.floor(n()*Mr.length)]),s+n()*a,f,u,2.2+n()*.8)}}else{let c=t==="trucks",u=Math.floor(a/(c?20:15));for(let f of[1,-1])for(let p=0;p<u;p++){let g=c?Qx(Mr[Math.floor(n()*Mr.length)]):jx(Mr[Math.floor(n()*Mr.length)]),_=s+(p+n()*.4+(f<0?.5:0))*a/u;l(g,_,f*(o/4-.1),f,c?9:13)}}this.update(0)}update(t){if(!this.kind)return;let{from:e,to:n,surfaceAt:s}=this.opts,r=n-e;for(let o of this.items){o.x+=o.dir*o.speed*this.speedK*t,this.kind==="rail"?o.x>n+6&&(o.x-=r+this.trainLen):o.dir>0&&o.x>n?o.x-=r:o.dir<0&&o.x<e&&(o.x+=r);let a=s(o.x),l=(s(o.x+1.2)-s(o.x-1.2))/2.4;o.mesh.position.set(o.x,a+(this.kind==="ped"?.2:0),o.z),o.mesh.rotation.z=o.dir>0?Math.atan(l):-Math.atan(l),o.mesh.visible=o.x>e-1&&o.x<n+1}}};var Ve={bg:461069,bed:1712432,land:2830912,high:4278876,rock:3818066,side:4015964,road:1909291,tree:3820122,block:3489100,roof:4805478,hull:4608095,light:9213608,rim:4091347,water:927046},So=(i,t,e)=>{let n=[];for(let s=i;s<=e+1e-6;s+=t)n.push(+s.toFixed(3));return n},ev={canal:{W:9,X:124,Z:140,nx:62,nz:70,base:-10,strata:2.4,levels:[-3,4.2],flow:{speed:1.4,density:.16,lane:1.6}},river:{W:9,X:186,Z:190,nx:96,nz:98,base:-12,strata:3.4,levels:[-3.6,-1.6,.5,3.3,6.1,9,12.55,...So(16.5,4,60)],flow:{speed:9,density:.88,lane:1.3}},gorge:{W:9,X:232,Z:300,nx:96,nz:126,base:-14,strata:6.5,levels:[-2,7.5,16.5,25.5,34.5,43.5,52.5,60.5,66,69.55,...So(78,9,140)],flow:{speed:6,density:.62,lane:1.2}},strait:{W:11,X:430,Z:510,nx:96,nz:124,base:-32,strata:5,levels:[-22,-12,-4,1.2,7.5,14,21.5,29.55,...So(37,8,120)],flow:{speed:2.4,density:.16,lane:5.5}},valley:{W:9,X:350,Z:375,nx:96,nz:108,base:-10,strata:4,denseX:30,levels:[-1.2,.4,4,8,12,16,20,23.55,...So(27.5,4,90)],flow:{speed:2.2,density:.3,lane:.9}},lake:{W:9,X:330,Z:330,nx:96,nz:96,base:-20,strata:4,levels:[-14,-8,-3,.8,1.75,4.5,...So(8,4,60)],flow:{speed:.5,density:.08,lane:4.5}}};function nv(i,t,e){let n=t/2;switch(i){case"canal":return s=>Math.abs(s)<n+.2?-3:e;case"river":return(s,r)=>{let o=9*Math.sin(r*.011)*Te(40,170,Math.abs(r)),a=Math.abs(s-o),l=n*.72,c=Cn(s*.03,r*.03,3);if(a<l)return-2.6+c*1.8+Te(l-9,l,a)*2.8;if(a<n+4){let f=(a-l)/(n+4-l);return Ss(.2,e,Te(0,1,f))+c*2*(1-f)}let h=a-n-4,u=Cn(s*.008+3.1,r*.008,2);return e+h*.1+Math.max(0,u+.15)*52*Te(0,110,h)};case"gorge":return(s,r)=>{let o=Math.abs(r),a=s-Cn(r*.006,3.3,2)*30*Te(30,170,o),l=Math.abs(a),c=9+Cn(r*.02,1.1,2)*4,h=Cn(s*.03,r*.03,2),u=n+2+Cn(r*.01,9.1,2)*14*Te(40,160,o);if(l<c)return-1.5+Nh(s*.1,r*.1)*.4;if(l<u){let p=(l-c)/(u-c);return e*(.12*p+.88*Math.pow(p,2.1))+h*7*Math.sin(Math.PI*p)}let f=l-u;return e+1+Te(30,190,f)*64*ye(.35+Cn(s*.006+1.3,r*.006,2)*1.3,0,1)};case"strait":return(s,r)=>{let o=Math.abs(r),a=n+6+Te(60,330,o)*60+Cn(r*.006,7.7,2)*50*Te(40,300,o),l=Math.abs(s),c=Cn(s*.008,r*.008,2);if(l<a-40)return-22;if(l<a)return Ss(-22,1.6,Te(a-40,a,l));let h=l-a;return 1.6+Te(0,16,h)*(e-1.2)+Te(20,280,h)*Math.max(0,22+c*56)};case"valley":return(s,r)=>{let o=12*Math.sin(r*.012+1)*Te(20,120,Math.abs(r)),a=Math.abs(s-o),l=Cn(s*.012,r*.012,2);if(a<6.5)return-.9;if(a<9)return Ss(-.9,.5,Te(6.5,9,a));if(a<n+6){let h=(a-6.5)/(n+6-6.5);return .5+(e-.4)*Math.pow(Te(0,1,h),1.25)+l*3*Math.sin(Math.PI*h)}let c=a-n-6;return e+.3+Te(0,220,c)*Math.max(0,20+l*32)};case"lake":default:return(s,r)=>{let o=Math.abs(r),a=n-3+Te(50,230,o)*(70+Cn(r*.01,3.1,2)*30)+Cn(r*.008,1.7,2)*12*Te(20,120,o),l=Math.abs(s),c=Cn(s*.01,r*.01,2);if(l<a-30)return-12+c*3;if(l<a)return Ss(-12,e-.7,Te(a-30,a,l));let h=l-a;return e-.7+Te(0,30,h)*1.4+Te(40,300,h)*Math.max(0,12+c*24)}}}function sf(i,t,e){let n=[];for(let r=0;r<=t;r++)n.push(-i+2*i*r/t);for(let r of e)Math.abs(r)<i-.5&&n.push(r);n.sort((r,o)=>r-o);let s=[];for(let r of n)(!s.length||r-s[s.length-1]>.05)&&s.push(r);return s}function rf(i,t){let e=i.length-2;if(t<=i[0])return 0;if(t>=i[e+1])return e;let n=0,s=e;for(;n<s;){let r=n+s+1>>1;i[r]<=t?n=r:s=r-1}return n}var ic=(i,t)=>{let e=0;for(;e+1<i.length&&i[e+1]<=t;)e++;return e},Gh=class{constructor(t,e,n,s){this.xs=t,this.zs=e,this.nx=t.length,this.nz=e.length;let r=this.H=new Float64Array(this.nx*this.nz),o=1/0;for(let a=0;a<this.nz;a++)for(let l=0;l<this.nx;l++){let c=n(t[l],e[a]);for(let h of s)Math.abs(c-h)<.002&&(c=h+.003);r[a*this.nx+l]=c,o=Math.min(o,c)}this.levels=s.slice(),o<this.levels[0]&&(this.levels[0]=o-.01)}h(t,e){return this.H[e*this.nx+t]}lin(t,e){let{xs:n,zs:s}=this;t=ye(t,n[0],n[this.nx-1]),e=ye(e,s[0],s[this.nz-1]);let r=rf(n,t),o=rf(s,e),a=(t-n[r])/(n[r+1]-n[r]),l=(e-s[o])/(s[o+1]-s[o]),c=this.h(r,o),h=this.h(r+1,o),u=this.h(r,o+1),f=this.h(r+1,o+1);return a>=l?c+(h-c)*a+(f-h)*l:c+(f-u)*a+(u-c)*l}q(t){let e=this.levels;return t<e[0]?e[0]:e[ic(e,t)]}at(t,e){return this.q(this.lin(t,e))}};function of(i,t,e){let n=[];for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],a=e?r[2]>=t:r[2]<t,l=e?o[2]>=t:o[2]<t;if(a&&n.push(r),a!==l){let c=(t-r[2])/(o[2]-r[2]);n.push([r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,t])}}return n}function iv(i,t,e){let n=[],s=[],r=[],o=i.levels,a=(g,_,m,d)=>{n.push(g[0],g[1],g[2],_[0],_[1],_[2],m[0],m[1],m[2]),s.push(d.r,d.g,d.b,d.r,d.g,d.b,d.r,d.g,d.b)},l=(g,_,m)=>{for(let d=1;d+1<g.length;d++){let b=g[0],y=g[d],v=g[d+1],E=(y[1]-b[1])*(v[0]-b[0])-(y[0]-b[0])*(v[1]-b[1]);Math.abs(E)<1e-9||(E>0?a([b[0],_,b[1]],[y[0],_,y[1]],[v[0],_,v[1]],m):a([b[0],_,b[1]],[v[0],_,v[1]],[y[0],_,y[1]],m))}},c=(g,_,m,d)=>{let b=[];for(let P=0;P<3;P++){let N=g[P],H=g[(P+1)%3];if(N[2]<_!=H[2]<_){let G=(_-N[2])/(H[2]-N[2]);b.push([N[0]+(H[0]-N[0])*G,N[1]+(H[1]-N[1])*G])}}if(b.length!==2)return;let[y,v]=b,E=g[0];for(let P of g)P[2]<E[2]&&(E=P);let w=(y[0]+v[0])/2,R=(y[1]+v[1])/2,S=v[0]-y[0];-(v[1]-y[1])*(E[0]-w)+S*(E[1]-R)<0&&([y,v]=[v,y]);let M=t("wall",m,w,R,d);a([y[0],m,y[1]],[v[0],m,v[1]],[v[0],d,v[1]],M),a([y[0],m,y[1]],[v[0],d,v[1]],[y[0],d,y[1]],M),d>e&&r.push(y[0],d+.04,y[1],v[0],d+.04,v[1])},h=g=>{let _=Math.min(g[0][2],g[1][2],g[2][2]),m=Math.max(g[0][2],g[1][2],g[2][2]),d=ic(o,_),b=ic(o,m);for(let y=d;y<=b;y++){let v=g;if(y>d&&(v=of(v,o[y],!0)),y<b&&(v=of(v,o[y+1],!1)),v.length>=3){let E=0,w=0;for(let R of v)E+=R[0],w+=R[1];l(v,o[y],t("top",o[y],E/v.length,w/v.length))}y<b&&c(g,o[y+1],o[y],o[y+1])}},{xs:u,zs:f}=i;for(let g=0;g<i.nz-1;g++)for(let _=0;_<i.nx-1;_++){let m=[u[_],f[g],i.h(_,g)],d=[u[_+1],f[g],i.h(_+1,g)],b=[u[_],f[g+1],i.h(_,g+1)],y=[u[_+1],f[g+1],i.h(_+1,g+1)];h([m,d,y]),h([m,y,b])}let p=new De;return p.setAttribute("position",new te(n,3)),p.setAttribute("color",new te(s,3)),p.computeVertexNormals(),{geo:p,lip:r}}function sv(i,t,e){let n=i.levels,s=[];for(let r=0;r<t.length;r++){let o=e(r);if(r>0){let a=e(r-1),l=o>a,c=n.filter(h=>h>Math.min(a,o)&&h<=Math.max(a,o));l||c.reverse();for(let h of c){let u=(h-a)/(o-a),f=t[r-1]+(t[r]-t[r-1])*u,p=i.q(h-1e-4);s.push([f,l?p:h],[f,l?h:p])}}s.push([t[r],i.q(o)])}return s}function rv(i,t,e,n){let s=[];for(let[r,o]of i)Math.abs(r-t)<.001?s.push([r,o],[r,Math.max(o,n)]):Math.abs(r-e)<.001?s.push([r,Math.max(o,n)],[r,o]):r>t&&r<e?s.push([r,Math.max(o,n)]):s.push([r,o]);return s}function ov(i,{X:t,Z:e,base:n,waterY:s,rimW:r,road:o}){let a=[],l=[],c=[],h=[],u=i.xs,f=i.zs,p=[{cs:u,h:m=>i.h(m,i.nz-1),p:(m,d)=>[m,d,e],n:[0,0,1]},{cs:u,h:m=>i.h(m,0),p:(m,d)=>[m,d,-e],n:[0,0,-1]},{cs:f,h:m=>i.h(i.nx-1,m),p:(m,d)=>[t,d,m],n:[1,0,0],road:!0},{cs:f,h:m=>i.h(0,m),p:(m,d)=>[-t,d,m],n:[-1,0,0],road:!0}],g=(m,d,b,y,v,E,w)=>{let R=[b[0]-d[0],b[1]-d[1],b[2]-d[2]],S=[v[0]-d[0],v[1]-d[1],v[2]-d[2]],x=[R[1]*S[2]-R[2]*S[1],R[2]*S[0]-R[0]*S[2],R[0]*S[1]-R[1]*S[0]],P=x[0]*E[0]+x[1]*E[1]+x[2]*E[2]<0?[d,y,b,d,v,y]:[d,b,y,d,y,v];for(let N of P)m.push(N[0],N[1],N[2]);if(w)for(let N of P)w.push((N[0]+N[2])/8,N[1])};for(let m of p){let d=sv(i,m.cs,m.h);m.road&&o&&(d=rv(d,-o.half,o.half,o.y));let b=(E,w)=>[E[0]+m.n[0]*w,E[1],E[2]+m.n[2]*w];for(let E=1;E<d.length;E++){let[w,R]=d[E-1],[S,x]=d[E];S-w>1e-4&&(g(a,m.p(w,R),m.p(S,x),m.p(S,n),m.p(w,n),m.n,l),R<s-.001&&x<s-.001&&g(c,m.p(w,s),m.p(S,s),m.p(S,x),m.p(w,R),m.n))}let y=d.map(([E,w])=>[E,Math.max(w,s)]),v=r/2;for(let E=1;E<y.length;E++){let[w,R]=y[E-1],[S,x]=y[E],M=S-w,P=x-R,N=Math.hypot(M,P);if(N<1e-4)continue;let H=M/N,G=P/N,Y=[w-H*v,R-G*v],q=[S+H*v,x+G*v],Q=-G*v,Z=H*v;g(h,b(m.p(Y[0]+Q,Y[1]+Z),.08),b(m.p(q[0]+Q,q[1]+Z),.08),b(m.p(q[0]-Q,q[1]-Z),.08),b(m.p(Y[0]-Q,Y[1]-Z),.08),m.n)}}let _=(m,d)=>{let b=new De;return b.setAttribute("position",new te(m,3)),d&&b.setAttribute("uv",new te(d,2)),b.computeVertexNormals(),b};return{side:_(a,l),water:c.length?_(c):null,rim:_(h)}}var av=new Qr(1,1,6,1).translate(0,.5,0),af=new xe(1,1,1).translate(0,.5,0),lv=new to(1,0),cv=(()=>{let i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,4,1],[3,2,5],[0,1,2],[0,2,3]],e=[];for(let s of t)for(let r of s)e.push(...i[r]);let n=new De;return n.setAttribute("position",new te(e,3)),n.computeVertexNormals(),n})(),wo=(i={})=>new Fe({color:16777215,roughness:.82,metalness:.05,flatShading:!0,...i});function Eo(i,t,e,n=wo()){if(!e.length)return null;let s=new Ti(t,n,e.length),r=new fe,o=new hn,a=new Sn,l=new dt;return e.forEach((c,h)=>{a.set(c.rx||0,c.ry||0,c.rz||0),o.setFromEuler(a),r.compose(new L(c.x,c.y,c.z),o,new L(c.sx,c.sy,c.sz)),s.setMatrixAt(h,r),s.setColorAt(h,l.set(c.c))}),s.castShadow=s.receiveShadow=!0,i.add(s),s}function lf(i){let t=i.map(({w:e,h:n,d:s,x:r=0,y:o=0,z:a=0,c:l,ry:c=0,sz:h=1})=>{let u=new xe(e,n,s);c&&u.rotateY(c),h!==1&&u.scale(1,1,h),u.translate(r,o,a);let f=new dt(l),p=new Float32Array(u.attributes.position.count*3);for(let g=0;g<p.length;g+=3)f.toArray(p,g);return u.setAttribute("color",new tn(p,3)),u});return Uh(t)}var hv=(i,t,e,n)=>{let s=n.x-e.x,r=n.z-e.z,o=ye(((i-e.x)*s+(t-e.z)*r)/(s*s+r*r||1),0,1);return Math.hypot(i-e.x-s*o,t-e.z-r*o)};function sc(i,{count:t,accept:e,seed:n,size:s=[6,10],area:r}){let{F:o,X:a,Z:l,W:c}=i,h=ts(n),u=[],f=0;for(;u.length<t&&f<t*40;){f++;let p=(h()-.5)*2*(r?.[0]??a-8),g=(h()-.5)*2*(r?.[1]??l-8),_=o.at(p,g),m=1.6;if(o.at(p+m,g)!==_||o.at(p-m,g)!==_||o.at(p,g+m)!==_||o.at(p,g-m)!==_||Math.abs(g)<c/2+10||i.avoid&&hv(p,g,i.avoid[0],i.avoid[1])<16||!e(p,g,_,h))continue;let d=s[0]+h()*(s[1]-s[0]),b=.92+h()*.16;u.push({x:p,y:_-.2,z:g,sx:d*.3,sy:d,sz:d*.3,ry:h()*3,c:new dt(Ve.tree).multiplyScalar(b)})}return Eo(i.scene,av,u)}function uv(i){let{scene:t,S:e,bankY:n,W:s,X:r,Z:o,rnd:a,clip:l}=i,c=e/2,h=[],u=[{x0:c+13,d:15,h:[11,18]},{x0:c+13+15+9,d:17,h:[14,26]},{x0:c+13+15+9+17+9,d:16,h:[12,30]}];for(let m of[-1,1])for(let d of u){if(d.x0+d.d>r-3)continue;let b=-o+4,y=0;for(;b<o-8;){let v=13+a()*11,E=Math.min(b+v,o-4);if(b<s/2+8&&E>-s/2-8){b=s/2+8,y=0;continue}if(E-b>6){let w=d.h[0]+a()*(d.h[1]-d.h[0]),R=.86+a()*.26;h.push({x:m*(d.x0+d.d/2),y:n,z:(b+E)/2,sx:d.d,sy:w,sz:E-b-1.2,c:new dt(Ve.block).multiplyScalar(R)})}y++,b=E+(y%3===0?8:1.2)}}Eo(t,af,h,wo({roughness:.9}));let f=new Un({color:new dt(Ve.rim).multiplyScalar(1.5)});for(let m of[-1,1]){let d=new bt(new xe(.22,.22,2*o),f);d.position.set(m*(c+.3),n+.02,0),t.add(d)}let p=wo({vertexColors:!0,clippingPlanes:l}),g=new bt(lf([{w:4.2,h:1.1,d:15,y:.25,c:Ve.light},{w:4.2/Math.SQRT2,h:1.1,d:4.2/Math.SQRT2,ry:Math.PI/4,sz:1.6,y:.25,z:7.5,c:Ve.light},{w:3.3,h:1.3,d:9.5,y:1.4,z:-.8,c:Ve.hull}]),p);g.castShadow=!0,g.position.x=-c*.36,t.add(g);let _=2*o+40;return m=>{g.position.z=o+20-(m*3.2+60)%_,g.rotation.y=Math.PI}}function dv(i){let{scene:t,F:e,S:n,bankY:s,rnd:r}=i;sc(i,{count:46,seed:11,size:[8,13],accept:(l,c,h)=>h>=s&&Math.abs(l)>n/2+8});let o=[],a=0;for(;o.length<14&&a<600;){a++;let l=(r()-.5)*n*.8,c=(r()-.5)*260,h=e.at(l,c);if(h>-.5||Math.abs(c)<10)continue;let u=1.4+r()*2.2;o.push({x:l,y:Math.max(h,-1.4)+u*.25,z:c,sx:u,sy:u*.75,sz:u*.9,rx:r()*3,ry:r()*6,c:new dt(Ve.rock).multiplyScalar(.9+r()*.25)})}return Eo(t,lv,o),null}function fv(i){let{bankY:t}=i;return sc(i,{count:34,seed:21,size:[9,14],accept:(e,n,s)=>s>=t&&s<t+30}),null}function pv(i){let{scene:t,F:e,S:n,Z:s,clip:r}=i,o=n/2+30,a=-72,l=e.at(o,a),c=new bt(new Hn(1.8,2.8,24,12).translate(0,12,0),wo({color:6121337,flatShading:!1}));c.position.set(o,l,a),c.castShadow=!0,t.add(c);let h=new bt(new Hn(1.5,1.5,2.4,12),new Un({color:new dt(11126015).multiplyScalar(1.2)}));h.position.set(o,l+25.4,a),t.add(h);let u=wo({vertexColors:!0,clippingPlanes:r}),f=(_,m)=>{let d=_*.16,b=[{w:d,h:4,d:_,y:.6,c:Ve.hull},{w:d/Math.SQRT2,h:4,d:d/Math.SQRT2,ry:Math.PI/4,sz:1.9,y:.6,z:_/2,c:Ve.hull},{w:d*.92,h:7,d:6,y:5.6,z:-_*.4,c:Ve.light}];m&&b.push({w:d*.82,h:4.6,d:_*.62,y:4.9,z:_*.08,c:5792890});let y=new bt(lf(b),u);return y.castShadow=!0,t.add(y),y},p=[{m:f(66,!0),x:-14,speed:5,off:0},{m:f(36,!1),x:54,speed:-7,off:380}],g=2*s+220;return _=>{for(let m of p){let d=((_*m.speed+m.off)%g+g)%g-g/2;m.m.position.set(m.x,0,d),m.m.rotation.y=m.speed>0?0:Math.PI}}}function mv(i){let{scene:t,F:e,S:n,rnd:s,bankY:r}=i,o=[],a=[],l=0;for(;o.length<15&&l<900;){l++;let c=n/2+46+s()*130,h=34+s()*140,u=6+s()*3,f=9+s()*4,p=e.at(c,h),g=Math.max(u,f)*.75;if(e.at(c+g,h+g)!==p||e.at(c-g,h-g)!==p||e.at(c+g,h-g)!==p||e.at(c-g,h+g)!==p||o.some(d=>Math.hypot(d.x-c,d.z-h)<15))continue;let _=(s()-.5)*.5+(s()>.5?Math.PI/2:0),m=.9+s()*.2;o.push({x:c,y:p,z:h,sx:u,sy:4,sz:f,ry:_,c:new dt(Ve.light).multiplyScalar(.5*m)}),a.push({x:c,y:p+4,z:h,sx:u+.8,sy:3,sz:f+.6,ry:_,c:new dt(Ve.roof).multiplyScalar(m)})}return Eo(t,af,o),Eo(t,cv,a),sc(i,{count:40,seed:41,size:[7,11],accept:(c,h,u)=>u>=r-8&&Math.abs(c)>24&&!(c>n/2+30&&h>20&&h<190)}),null}function gv(i){let{bankY:t}=i;return sc(i,{count:64,seed:51,size:[8,13],accept:(e,n,s)=>s>=t-.5}),null}var _v={canal:uv,river:dv,gorge:fv,strait:pv,valley:mv,lake:gv};function xv(i,t,e,n,s,r){let o=Qd().clone(),a=Kl().clone();o.needsUpdate=a.needsUpdate=!0;let l=r-(n/2+.5);o.repeat.set(l/12,1),a.repeat.set(l/9,1);let c=new Fe({map:o,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=Math.max(8,Math.round(l/2.5)),u=[],f=[],p=[],g=s/2+.6,_=new dt(2304308),m=new dt(Ve.rock).multiplyScalar(.92),d=(R,S,x,M,P)=>{let N=[S[0]-R[0],S[1]-R[1],S[2]-R[2]],H=[x[0]-R[0],x[1]-R[1],x[2]-R[2]],G=[N[1]*H[2]-N[2]*H[1],N[2]*H[0]-N[0]*H[2],N[0]*H[1]-N[1]*H[0]],Y=G[0]*M[0]+G[1]*M[1]+G[2]*M[2]<0?[R,x,S]:[R,S,x];for(let q of Y)f.push(q[0],q[1],q[2]),p.push(P.r,P.g,P.b)},b=(R,S,x,M,P,N)=>{d(R,S,x,P,N),d(R,x,M,P,N)},y=(R,S,x)=>{let M=S-t.at(R,x*(g+1.5)),P=x*(g+ye(M*1.05,.8,10));return[R,Math.min(S-.4,t.at(R,P)-.3),P]};for(let R of[-1,1]){let S=R*(n/2+.5),x=new wn(l,s-2.2,h,1);x.rotateX(-Math.PI/2);let M=x.attributes.position;for(let G=0;G<M.count;G++){let Y=S+R*(M.getX(G)+l/2);M.setX(G,Y),M.setY(G,e(Y)-.06)}if(R<0){let G=x.index.array;for(let Y=0;Y<G.length;Y+=3)[G[Y+1],G[Y+2]]=[G[Y+2],G[Y+1]]}x.computeVertexNormals(),u.push(x);for(let G=0;G<h;G++){let Y=S+R*l*G/h,q=S+R*l*(G+1)/h,Q=e(Y)-.12,Z=e(q)-.12;b([Y,Q,g],[q,Z,g],[q,Z,-g],[Y,Q,-g],[0,1,0],_);for(let ct of[1,-1])b([Y,Q,ct*g],[q,Z,ct*g],y(q,Z,ct),y(Y,Q,ct),[0,.6,ct],m)}let P=e(S)-.12,N=y(S,P,1),H=y(S,P,-1);b([S,P,g],[S,P,-g],H,N,[-R,0,0],m)}let v=new bt(Uh(u),c);v.receiveShadow=!0,i.add(v);let E=new De;E.setAttribute("position",new te(f,3)),E.setAttribute("color",new te(p,3)),E.computeVertexNormals();let w=new bt(E,new Fe({vertexColors:!0,roughness:.92,metalness:.02,flatShading:!0}));return w.receiveShadow=w.castShadow=!0,i.add(w),{setSurface(R){c.map=R==="rail"?a:o,c.color.set(R==="rail"?10133674:16777215),c.needsUpdate=!0}}}var br={top:461069,horizon:1121587};function Wh({top:i=br.top,horizon:t=br.horizon}={}){let e=new Ce({uniforms:{cTop:{value:new dt(i)},cHor:{value:new dt(t)}},vertexShader:`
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
      }`,side:Ye,depthWrite:!1,fog:!1}),n=new bt(new io(5e3,32,16),e);return n.frustumCulled=!1,n.renderOrder=-10,n}var Vh=new WeakMap;function vv(i){if(!Vh.has(i)){let t=new qi(i);Vh.set(i,t.fromScene(new _r,.04).texture),t.dispose()}return Vh.get(i)}function cf(i,t){let e=i.scene,n=ev[e.kind],s=e.span,r=e.deckY,o=n.W,a=e.bankY,l=e.waterY,{X:c,Z:h}=n,u=s/2,f=new jn;t.localClippingEnabled=!0;let p=Math.hypot(c,h);f.background=new dt(Ve.bg),f.add(Wh()),f.fog=new us(br.horizon,p*(e.fogNear??1.5),p*(e.fogFar??4.2)),f.environment=vv(t),f.environmentIntensity=.25;let g=jl().clone();g.needsUpdate=!0;let _=Math.max(40,Math.round(p/6/10)*10),m=p*14;g.repeat.set(m/_,m/_);let d=new bt(new wn(m,m),new Fe({map:g,roughness:.9,metalness:0,color:12110046}));d.rotation.x=-Math.PI/2,d.position.y=n.base-.05,d.receiveShadow=!0,f.add(d);let b=or.degToRad(e.sun.azimuth),y=or.degToRad(e.sun.elevation),v=new L(Math.cos(y)*Math.sin(b),Math.sin(y),Math.cos(y)*Math.cos(b)),E=new Ai(16774114,e.sun.intensity??2.5),w=p*.9+20;E.position.copy(v).multiplyScalar(w*2),E.target.position.set(0,0,0),E.castShadow=!0,E.shadow.mapSize.set(2048,2048),Object.assign(E.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:1,far:w*4}),E.shadow.bias=-5e-4,E.shadow.normalBias=Math.max(.4,w/400),E.shadow.intensity=.55,f.add(E,E.target);let R=new Ai(7321343,1.1);R.position.set(-Math.sin(b)*140,70,-Math.cos(b)*140),f.add(R),f.add(new fs(11456767,1712688,.42));let S=nv(e.kind,s,a),x=o/2+3.5,M=It=>Ss(r-.45,Math.max(1.2,S(It,0))-.3,Te(u+28,u+140,Math.abs(It))),P=(It,I)=>{let A=S(It,I),V=Math.abs(It);if(V>u){let K=(1-Te(x,x+18,Math.abs(I)))*Te(u+.5,u+7,V);K>0&&(A=Ss(A,M(It),K))}return A},N=It=>M(It)+.42,H=[u,-u,u+.2,-u-.2,u+.5,-u-.5,u+7,-u-7];if(n.denseX)for(let It=-n.denseX;It<=n.denseX;It+=1.5)H.push(It);let G=[o/2+.6,-o/2-.6,x,-x,x+9,-x-9,x+18,-x-18],Y=new Gh(sf(c,n.nx,H),sf(h,n.nz,G),P,n.levels),q=new dt(Ve.bed),Q=new dt(Ve.land),Z=new dt(Ve.high),ct=new dt(Ve.rock),vt=Math.max(12,n.levels[n.levels.length-1]-a)*.6,At=new dt,Yt=(It,I,A,V,K)=>{if(It==="top")return I<l?At.copy(q).lerp(Q,.25*Te(-8,0,I)).clone():At.copy(Q).lerp(Z,Te(a,a+vt,I)).clone();if(K<=l)return At.copy(q).multiplyScalar(1.2).clone();let et=ic(n.levels,I)%2?.94:1.04;return At.copy(ct).multiplyScalar(et).clone()},{geo:se,lip:Me}=iv(Y,Yt,l+.1),jt=new bt(se,new Fe({vertexColors:!0,roughness:.92,metalness:.02}));jt.castShadow=jt.receiveShadow=!0,f.add(jt);let j=new De;j.setAttribute("position",new te(Me,3)),f.add(new Yr(j,new Ks({color:6254736,transparent:!0,opacity:.5})));let tt=ov(Y,{X:c,Z:h,base:n.base,waterY:l,rimW:ye(p/420,.3,1.1),road:{half:o/2+.6,y:N(c)-.12}}),Mt=jd().clone();Mt.needsUpdate=!0;{let It=tt.side.attributes.uv;for(let I=0;I<It.count;I++)It.setY(I,It.getY(I)/n.strata)}let kt=new bt(tt.side,new Fe({color:Ve.side,map:Mt,roughness:.95}));kt.receiveShadow=!1,f.add(kt),f.add(new bt(tt.rim,new Un({color:new dt(Ve.rim).multiplyScalar(1.6)})));let Rt=ef({x0:-c+.02,x1:c-.02,z0:-h+.02,z1:h-.02,y:l,color:Ve.water,flowSpeed:n.flow.speed,density:n.flow.density,lane:n.flow.lane,sides:tt.water});f.add(Rt);let Wt=new L(...e.cam.pos),ke=new L(...e.cam.target);Math.abs(Wt.x)<c&&Math.abs(Wt.z)<h&&(Wt.y=Math.max(Wt.y,Y.at(Wt.x,Wt.z)+10));let U=[new mn(new L(0,0,1),h-.3),new mn(new L(0,0,-1),h-.3)],me=ts(s*7+3),Vt=_v[e.kind]({scene:f,F:Y,S:s,D:r,W:o,X:c,Z:h,bankY:a,rnd:me,clip:U,avoid:[Wt,ke]}),Dt=xv(f,Y,N,s,o,c),St=new _e;f.add(St);let le=new nc(f),pt=null,$t=It=>Y.at(It,0),we={kind:"location",id:i.id,loc:i,scene:f,S:s,D:r,W:o,X:c,Z:h,waterY:l,bankY:a,exposure:e.exposure,traffic:le,get bridge(){return pt},cam:{pos:Wt,target:ke},view:e.view?{pos:new L(...e.view.pos),target:new L(...e.view.target)}:null,heightAt:(It,I)=>Y.at(It,I),groundAt:$t,setBridge(It,I=1,A){return this.clearBridge(),pt=ec(It,{S:s,D:r,W:o,spans:I,groundAt:$t,heightAt:we.heightAt,waterY:l,bankY:a,color:A}),St.add(pt.group),this.applySpan(),pt},applySpan(){pt&&(ce.uSpanA.value=pt.spanA,ce.uSpanB.value=pt.spanB,ce.uSpans.value=pt.spans)},clearBridge(){le.clear(),pt&&(St.remove(pt.group),pt.dispose(),pt=null)},setSurface(It){Dt.setSurface(It),pt?.setSurface(It)},surfaceAt(It){return Math.abs(It)<=s/2+1?pt?pt.surfaceY(It)-Od(It):r:N(It)-.08},startTraffic(It){let I=Math.min(s*.7+60,220);le.start(It,{from:-s/2-I*.5,to:s/2+I*.5,W:o,surfaceAt:A=>we.surfaceAt(A)})},update(It,I){Rt.userData.update(I),Vt&&Vt(I),le.update(It)}};return we}var yv={beam:12,truss:10,arch:24,cantilever:12,cable:14,suspension:14,pontoon:2.4},Mv={beam:2};function hf(i){let t=new jn;t.background=new dt(br.top),t.add(Wh()),t.fog=new us(br.horizon,260,620);let e=new qi(i);t.environment=e.fromScene(new _r,.04).texture,t.environmentIntensity=.35,e.dispose();let n=new Ai(16774114,2.6);n.position.set(120,160,90),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:10,far:600}),n.shadow.bias=-4e-4,n.shadow.normalBias=.4,t.add(n);let s=new Ai(7321343,1.4);s.position.set(-140,60,-120),t.add(s),t.add(new fs(11456767,1712688,.7));let r=jl().clone();r.needsUpdate=!0,r.repeat.set(40,40);let o=new bt(new wn(1600,1600),new Fe({map:r,roughness:.9,metalness:0,color:12110046}));o.rotation.x=-Math.PI/2,o.position.y=-.6,o.receiveShadow=!0,t.add(o);let a=90,l=9,c=new Fe({color:1780544,roughness:.6,metalness:.25}),h=new Fe({color:2793983,emissive:2793983,emissiveIntensity:.7}),u=new Fe({color:399920,roughness:.8,metalness:0}),f=new bt(new xe(a+2,.6,70),u);f.position.set(0,.1,0),t.add(f);let p=new _e;t.add(p);let g=new _e;t.add(g);let _=null,m=12;function d(y){p.clear();for(let v of[-1,1]){let w=y-.8,R=new bt(new xe(70,w+.6,70),c);R.position.set(v*(a/2+70/2),(w-.6)/2,0),R.receiveShadow=R.castShadow=!0,p.add(R);let S=new bt(new xe(.25,.25,70),h);S.position.set(v*(a/2),w+.05,0),p.add(S);let x=new bt(new xe(68,.7,l),new Fe({color:3817286,roughness:.9}));x.position.set(v*(a/2+70/2+1),y-.4,0),x.receiveShadow=!0,p.add(x)}}return{kind:"showroom",scene:t,S:a,W:l,exposure:.95,get D(){return m},get bridge(){return _},cam:{pos:new L(103,56,127),target:new L(0,12,0)},setBridge(y,v){return _&&(g.remove(_.group),_.dispose()),m=yv[y],d(m),_=ec(y,{S:a,D:m,W:l,spans:Mv[y]||1,groundAt:()=>0,waterY:.4,bankY:m-.8,color:v,showroom:!0}),g.add(_.group),this.applySpan(),_},applySpan(){_&&(ce.uSpanA.value=_.spanA,ce.uSpanB.value=_.spanB,ce.uSpans.value=_.spans)},update(){}}}var To=null,Ao={volume:.7,ui:!0,calc:!0};function uf(i){Object.assign(Ao,i)}function bv(){if(!To){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;To=new i}return To.state==="suspended"&&To.resume().catch(()=>{}),To}function rc(i,t,e,n,s,r="sine"){let o=i.createOscillator(),a=i.createGain(),l=i.currentTime+e;o.type=r,o.frequency.setValueAtTime(t,l),a.gain.setValueAtTime(0,l),a.gain.linearRampToValueAtTime(s*Ao.volume,l+.008),a.gain.exponentialRampToValueAtTime(1e-4,l+n),o.connect(a).connect(i.destination),o.start(l),o.stop(l+n+.02)}function $h(i){if(Ao.volume<=0||!(i==="click"?Ao.ui:Ao.calc))return;let t=bv();t&&(i==="click"?rc(t,1320,0,.05,.08,"triangle"):i==="ok"?[660,880,1320].forEach((e,n)=>rc(t,e,n*.11,.35,.12)):i==="warn"?[740,740].forEach((e,n)=>rc(t,e,n*.18,.16,.1,"triangle")):i==="fail"&&[220,165].forEach((e,n)=>rc(t,e,n*.22,.4,.14,"sawtooth")))}var ot=(i,t=document)=>t.querySelector(i),Sr=(i,t=document)=>[...t.querySelectorAll(i)],Ro=(i,t,e)=>i+(t-i)*e,Co=(i,t,e)=>Math.min(e,Math.max(t,i)),df="mostostroy-progress-v1",Sv=new dt(1,.03,.02),ff=new dt(.1,1,.45),wv=new dt(1,.62,.05),pf=new dt(.25,.85,1),oc=["I","II","III","IV","V","VI","VII","VIII"],Xh=i=>`${String(i+1).padStart(2,"0")}.`,mf=(i,t=3)=>`<span class="stars">${Array.from({length:t},(e,n)=>pe("star",n<i?"on":"off")).join("")}</span>`,Ev=i=>`<span class="diff">${[1,2,3,4].map(t=>`<i class="${t<=i?"on":""}"></i>`).join("")}</span>`,gf=i=>`${Math.round(i*100)}%`,Tv=i=>i>1?"var(--fail)":i>.8?"var(--warn)":"var(--ok)",We=(i,t,e="",{cls:n="",bar:s=null}={})=>`<div class="prop ${n} ${String(t).replace(/<[^>]*>/g,"").length>7?"long":""}"><span class="pl">${i}</span><span class="pv">${t}${s===null?"":`<i style="width:${Math.round(Co(s,.04,1)*100)}%"></i>`}</span><span class="pu">${e}</span></div>`,_f=(...i)=>`<div class="rows-head">${i.map(t=>`<span>${t}</span>`).join("")}</div>`,Av=i=>`<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${i}</span></div>`,ac={pos:new L(-70,84,300),target:new L(0,118,0)},es={x:2.5,top:6.2,bottom:11,a:3,dim:1.5},xf={menu:"01",locations:"02",library:"03",theory:"04",build:"05"},vf=["\u0421\u0431\u043E\u0440 \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u043A","\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0441\u0447\u0451\u0442","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u041F\u0440\u043E\u0433\u0438\u0431 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C","\u0412\u0435\u0442\u0435\u0440 \u0438 \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0430","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B"],Rv=["\u041B\u043E\u043A\u0430\u0446\u0438\u044F","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430","\u0420\u0430\u0441\u0447\u0451\u0442"],qh=[{id:"control",name:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",icon:"set-control",desc:"\u041A\u0430\u043C\u0435\u0440\u0430, \u043C\u044B\u0448\u044C \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",rows:[{id:"rotBtn",k:"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:["\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430"]},{id:"panBtn",k:"\u0421\u0434\u0432\u0438\u0433 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:i=>[i.rotBtn?"\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u043A\u043D\u043E\u043F\u043A\u0430"]},{k:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431",type:"text",v:"\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438"},{id:"sens",k:"\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",type:"range"},{id:"invertY",k:"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",type:"check"}],info:["\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u0443\u0440\u0441\u043E\u0440, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044C \u0438 \u043C\u043E\u0441\u0442 \u0441\u043E \u0432\u0441\u0435\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.","\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u043A\u0430\u043C\u0435\u0440\u0443 \u043A \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438."]},{id:"graphics",name:"\u0413\u0440\u0430\u0444\u0438\u043A\u0430",icon:"set-graphics",desc:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E, \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0442\u0435\u043D\u0438",rows:[{id:"quality",k:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438",type:"select",opts:["\u0421\u0440\u0435\u0434\u043D\u0435\u0435","\u0412\u044B\u0441\u043E\u043A\u043E\u0435","\u0423\u043B\u044C\u0442\u0440\u0430"]},{id:"aa",k:"\u0421\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435",type:"select",opts:["\u0412\u044B\u043A\u043B","MSAA 2\xD7","MSAA 4\xD7"]},{id:"shadows",k:"\u0422\u0435\u043D\u0438",type:"select",opts:["\u041D\u0438\u0437\u043A\u0438\u0435","\u0421\u0440\u0435\u0434\u043D\u0438\u0435","\u0412\u044B\u0441\u043E\u043A\u0438\u0435"]},{id:"autoRotate",k:"\u0410\u0432\u0442\u043E\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"check"},{id:"hints",k:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438 \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435",type:"check"}],info:["\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438","\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u2014 \u0434\u043B\u044F \u043D\u043E\u0443\u0442\u0431\u0443\u043A\u043E\u0432 \u0438 \u0441\u043B\u0430\u0431\u044B\u0445 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442.","\u0412\u044B\u0441\u043E\u043A\u043E\u0435 \u2014 \u0447\u0451\u0442\u043A\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0431\u0435\u0437 \u043B\u0438\u0448\u043D\u0435\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438.","\u0423\u043B\u044C\u0442\u0440\u0430 \u2014 \u0440\u0435\u043D\u0434\u0435\u0440 \u0432 \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0438, \u0441\u0430\u043C\u044B\u0435 \u0433\u043B\u0430\u0434\u043A\u0438\u0435 \u043A\u0440\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439."]},{id:"audio",name:"\u0417\u0432\u0443\u043A",icon:"set-sound",desc:"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0438 \u0441\u0438\u0433\u043D\u0430\u043B\u044B",rows:[{id:"volume",k:"\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C",type:"range"},{id:"uiSound",k:"\u0417\u0432\u0443\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",type:"check"},{id:"calcSound",k:"\u0421\u0438\u0433\u043D\u0430\u043B\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430",type:"check"}],info:["\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","\u0420\u0435\u0433\u0443\u043B\u0438\u0440\u0443\u0435\u0442 \u0432\u0441\u0435 \u0437\u0432\u0443\u043A\u0438 \u0438\u0433\u0440\u044B: \u0449\u0435\u043B\u0447\u043A\u0438 \u043A\u043D\u043E\u043F\u043E\u043A \u0438 \u0441\u0438\u0433\u043D\u0430\u043B\u044B \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430 \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u2014 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u043A\u043A\u043E\u0440\u0434 \u043F\u0440\u0438 \u0443\u0441\u043F\u0435\u0445\u0435 \u0438 \u043D\u0438\u0437\u043A\u0438\u0439 \u0433\u0443\u0434\u043E\u043A \u043F\u0440\u0438 \u043E\u0442\u043A\u0430\u0437\u0435 \u043C\u043E\u0441\u0442\u0430."]},{id:"about",name:"\u041E\u0431 \u0438\u0433\u0440\u0435",icon:"set-about",desc:"\u0410\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F, \u044F\u0437\u044B\u043A \u0438 \u0432\u0435\u0440\u0441\u0438\u044F",rows:[{k:"\u0410\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F",type:"text",v:"7\u201311 \u043A\u043B\u0430\u0441\u0441\u044B, \u0432\u0443\u0437\u044B"},{k:"\u042F\u0437\u044B\u043A",type:"text",v:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},{k:"\u0412\u0435\u0440\u0441\u0438\u044F",type:"text",v:"3.0"}],info:["\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439","\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \u0434\u043B\u044F \u0443\u0447\u0430\u0449\u0438\u0445\u0441\u044F 7\u201311 \u043A\u043B\u0430\u0441\u0441\u043E\u0432 \u0438 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0435\u0439.","\u0420\u0430\u0441\u0447\u0451\u0442 \u2014 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u0430\u044F \u0443\u0447\u0435\u0431\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C."]}],yf="mostostroy-settings-v2",Yh={rotBtn:0,panBtn:0,sens:.6,invertY:!1,quality:1,aa:2,shadows:2,autoRotate:!0,hints:!0,volume:.7,uiSound:!0,calcSound:!0},Mf=(i,t)=>typeof i.opts=="function"?i.opts(t):i.opts,Cv=[["\u041F\u0440\u043E\u043B\u0451\u0442","\u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438 \u043C\u043E\u0441\u0442\u0430."],["\u0420\u0430\u0441\u043F\u043E\u0440","\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0438\u043B\u0430, \u0441 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0430\u0440\u043A\u0430 \u0434\u0430\u0432\u0438\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430."],["\u041F\u0438\u043B\u043E\u043D","\u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u043F\u043E\u0440\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043A\u0440\u0435\u043F\u044F\u0442\u0441\u044F \u0432\u0430\u043D\u0442\u044B \u0438\u043B\u0438 \u043A\u0430\u0431\u0435\u043B\u0438."],["\u041F\u0440\u043E\u0433\u0438\u0431","\u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439."],["\u0417\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u0432\u043E \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438."]];function bf(i,{demo:t=!1}={}){$d();try{for(let T of['500 1em "Fira Sans Condensed"','600 1em "Fira Sans Condensed"','700 1em "Fira Sans Condensed"','800 1em "Fira Sans Condensed"','italic 500 1em "Fira Sans Condensed"','400 1em "Fira Sans"','500 1em "Fira Sans"','600 1em "Fira Sans"','400 1em "Fira Mono"','500 1em "Fira Mono"'])document.fonts.load(T,"A\u0411").catch(()=>{})}catch{}let e=ot("#ui"),n=ot("#fade"),s=null,r={screen:null,locId:"gorge",bridgeId:null,loadId:"trucks",intensity:"mid",libBridge:"suspension",libForces:!1,theoryId:"forces",phase:"setup",result:null,stressMap:!1,quiz:t?{history:Jl("history").quiz.answer}:{},read:new Set(t?["history"]:[]),progress:t?{canal:3,river:2}:f(),backTo:"menu",setCat:"graphics",prefs:t?{...Yh}:p(),draft:null},o=new Map,a=null,l=T=>(o.has(T)||o.set(T,cf(si(T),i.renderer)),o.get(T)),c=()=>a||(a=hf(i.renderer)),h={mode:"none",t0:0},u=!1;function f(){try{return JSON.parse(localStorage.getItem(df))||{}}catch{return{}}}function p(){try{return{...Yh,...JSON.parse(localStorage.getItem(yf))}}catch{return{...Yh}}}function g(){let T=r.prefs;i.configure({quality:T.quality,samples:[0,2,4][T.aa],shadowSize:[512,1024,2048][T.shadows],autoRotate:T.autoRotate,rotateButton:T.rotBtn?"right":"left",panButton:T.panBtn?"middle":"other",sensitivity:T.sens,invertY:T.invertY}),uf({volume:t?0:T.volume,ui:T.uiSound,calc:T.calcSound}),document.body.classList.toggle("no-hints",!T.hints)}function _(){if(!t)try{localStorage.setItem(df,JSON.stringify(r.progress))}catch{}}let m=()=>Object.values(r.progress).reduce((T,D)=>T+D,0),d=()=>m()<6?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440-\u0441\u0442\u0430\u0436\u0451\u0440":m()<12?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440 II \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0438\u043D\u0436\u0435\u043D\u0435\u0440",b=(T='go" data-to="menu')=>`<button class="txt-btn" data-act="${T}">${pe("back")}\u041D\u0430\u0437\u0430\u0434<kbd>Esc</kbd></button>`,y=(T,D)=>`<button class="txt-btn primary" ${T}>${D}${pe("next")}</button>`,v=`<div class="view-hint"><b>\u0412\u0438\u0434 \u0410</b>${pe("orbit")}\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</div>`;e.innerHTML=`
    <div id="sheet" aria-hidden="true"></div>
    <div class="screen" id="scr-menu">
      <div class="scrim"></div>
      <div class="menu-center">
        <div class="menu-kicker">\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441</div>
        <div class="menu-head"><div class="wordmark menu-word">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>${Av("3D-\u0441\u0438\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0430-\u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044F")}</div>
        <nav class="menu-list">
          <button class="menu-item" data-act="go" data-to="locations">\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E<span class="mi-note">${fi.length} ${Rn(fi.length,["\u043B\u043E\u043A\u0430\u0446\u0438\u044F","\u043B\u043E\u043A\u0430\u0446\u0438\u0438","\u043B\u043E\u043A\u0430\u0446\u0438\u0439"])}</span></button>
          <button class="menu-item" data-act="go" data-to="library">\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043C\u043E\u0441\u0442\u043E\u0432<span class="mi-note">${Ji.length} ${Rn(Ji.length,["\u043C\u043E\u0434\u0435\u043B\u044C","\u043C\u043E\u0434\u0435\u043B\u0438","\u043C\u043E\u0434\u0435\u043B\u0435\u0439"])}</span></button>
          <button class="menu-item" data-act="go" data-to="theory">\u0422\u0435\u043E\u0440\u0438\u044F<span class="mi-note">${Ii.length} ${Rn(Ii.length,["\u0433\u043B\u0430\u0432\u0430","\u0433\u043B\u0430\u0432\u044B","\u0433\u043B\u0430\u0432"])}</span></button>
          <button class="menu-item" data-act="settings">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438<span class="mi-note">\u2014</span></button>
        </nav>
      </div>
      <div class="tblock tb-menu"><div class="corner-logo">${Zl}</div><div class="corner bl" id="menu-stats"></div></div>
    </div>

    <div class="screen" id="scr-locations">
      <div class="side-l rows scroll" id="loc-list"></div>
      <div class="side-r props" id="loc-details"></div>
      ${v}
      <div class="foot">${b()}${y('data-act="build"',"\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E")}</div>
    </div>

    <div class="screen" id="scr-library">
      <div class="side-l rows scroll" id="lib-list"></div>
      <div class="side-r props" id="lib-details"></div>
      ${v}
      <div class="foot">${b()}${y('data-act="lib-theory"',"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u0432 \u0442\u0435\u043E\u0440\u0438\u0438")}</div>
    </div>

    <div class="screen" id="scr-theory">
      <div class="veil"></div>
      <div class="ch-col scroll" id="th-list"></div>
      <div class="article scroll" id="th-article"></div>
      <div class="side-r props" id="th-side"></div>
      <div class="foot">${b("back")}${y('data-act="chapter" data-id="" id="th-next"',"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0433\u043B\u0430\u0432\u0430")}</div>
    </div>

    <div class="screen" id="scr-build">
      <div class="vignette" id="vignette"></div>
      <svg class="hud-frame" id="hud-frame" aria-hidden="true"></svg>
      <button class="menu-tab" data-act="go" data-to="menu">${pe("back")}\u041C\u0435\u043D\u044E<kbd>Esc</kbd></button>
      <div class="hud-top" id="hud-top"></div>
      <div class="tools" id="build-left">
        <div class="kicker"><i>1.</i>\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430</div>
        <div class="tool-grid" id="bridge-grid"></div>
        <div class="tool-name" id="tool-name"></div>
      </div>
      <div class="stage-panel" id="stepper"></div>
      <div class="props hud-props" id="build-right"></div>
      <div class="hud-r"><div class="props hud-props hidden" id="result"></div><div class="risk hidden" id="risk"></div></div>
      <div class="place-hint" id="place-hint"><div class="xh"></div><div class="t">\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430</div><div class="s">\u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043D\u0430\u0434 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435\u043C</div></div>
      <div class="hud-chips" id="hud-chips"></div>
      <div class="legend hidden" id="stress-legend"><span>\u041D\u0438\u0437\u043A\u0438\u0435</span><i class="ramp"></i><span>\u041F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u044F</span></div>
      <div class="ctrl" id="ctrl"></div>
    </div>

    <nav class="tabs hidden" id="tabs" aria-label="\u0420\u0430\u0437\u0434\u0435\u043B\u044B">${[["locations","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E"],["library","\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043C\u043E\u0441\u0442\u043E\u0432"],["theory","\u0422\u0435\u043E\u0440\u0438\u044F"]].map(([T,D])=>`<button class="sheet-tab" data-act="go" data-to="${T}"><i>${xf[T]}</i><span>${D}</span></button>`).join("")}</nav>

    <header class="head hidden" id="head">
      <button class="logo-btn" data-act="go" data-to="menu" title="\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E">${Zl}</button>
      <div class="crumbs" id="crumbs"></div>
      <div class="tb-sheet">\u041B\u0438\u0441\u0442<b id="tb-sheet"></b></div>
    </header>

    <div class="toast" id="toast"></div>
    <div class="modal-wrap" id="settings">
      <header class="head">
        <div class="corner-logo">${Zl}</div>
        <div class="crumbs"><span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438</span><b id="set-crumb"></b></div>
        <div class="tb-sheet">\u041B\u0438\u0441\u0442<b>06 / 06</b></div>
      </header>
      <div class="set-cats" id="set-cats"></div>
      <div class="set-body"><div class="set-rows" id="set-rows"></div><div class="set-info" id="set-info"></div></div>
      <div class="foot">${b("settings-close")}${y('data-act="settings-apply"',"\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C")}</div>
    </div>`,s=ot("#vignette"),e.addEventListener("click",T=>{let D=T.target.closest("[data-act]");if(!D||u||Z)return;let F=D.dataset;switch($h("click"),F.act){case"go":se(F.to);break;case"back":se(r.backTo||"menu");break;case"loc":Wt(F.id);break;case"build":se("build");break;case"lib":me(F.id);break;case"lib-forces":Vt();break;case"lib-theory":se("theory",{chapter:On(r.libBridge).theory});break;case"chapter":le(F.id);break;case"quiz":pt(+F.i);break;case"bridge":Pt(F.id);break;case"load":at(F.id);break;case"intensity":xt(F.id);break;case"calc":Nt();break;case"edit":B();break;case"retry":Nt();break;case"stress":Xt();break;case"res-theory":se("theory",{chapter:F.id});break;case"next-loc":lt();break;case"settings":$t();break;case"settings-close":r.draft=null,ot("#settings").classList.remove("show");break;case"settings-apply":if(r.prefs={...r.draft},r.draft=null,g(),!t)try{localStorage.setItem(yf,JSON.stringify(r.prefs))}catch{}ot("#settings").classList.remove("show"),E("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u044B","check");break;case"set-cat":r.setCat=F.id,we();break;case"set-cycle":case"set-check":{let O=qh.find(nt=>nt.id===r.setCat).rows[+F.i],W=r.draft;O.type==="check"?W[O.id]=!W[O.id]:W[O.id]=(W[O.id]+1)%Mf(O,W).length,we();break}}}),window.addEventListener("keydown",T=>{t||T.key!=="Escape"||T.repeat||u||Z||(ot('#settings.show [data-act="settings-close"]')||ot(".screen.active .foot .txt-btn:not(.primary)")||ot(".screen.active .menu-tab"))?.click()}),ot("#set-rows").addEventListener("pointerdown",T=>{let D=T.target.closest(".set-row[data-range]");if(!D)return;let F=ot(".range",D),O=it=>{let Ft=F.getBoundingClientRect(),Zt=Math.round(Co((it-Ft.left)/Ft.width,0,1)*20)/20;r.draft[D.dataset.range]=Zt,ot("i",F).style.width=ot("b",F).style.left=`${Zt*100}%`,ot(".rv",D).textContent=`${Math.round(Zt*100)}%`};O(T.clientX),D.setPointerCapture(T.pointerId);let W=it=>O(it.clientX),nt=()=>{D.removeEventListener("pointermove",W),D.removeEventListener("pointerup",nt),D.removeEventListener("pointercancel",nt)};D.addEventListener("pointermove",W),D.addEventListener("pointerup",nt),D.addEventListener("pointercancel",nt)});function E(T,D="info",F=2.6){let O=ot("#toast");O.innerHTML=`${pe(D)}${T}`,O.classList.add("show"),nn(F,()=>{}).then(()=>O.classList.remove("show"))}async function w(T,D=.35){let F=+n.style.opacity||0;await nn(D,O=>n.style.opacity=String(Ro(F,T,O)))}let R=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)||16,S=T=>T.offsetLeft+T.offsetWidth,x=T=>{let D=T&&ot(".props-body",T);D&&(D.classList.remove("clip"),D.classList.toggle("clip",D.scrollHeight>D.clientHeight+1))};function M(){return{L:S(ot("#build-left")),R:ot("#build-right").offsetLeft}}function P(){let T=window.innerWidth,D=T/2,F=0,O=r.screen;if(O==="locations"||O==="library"){let W=O==="locations"?"loc":"lib";D=(S(ot(`#${W}-list`))+ot(`#${W}-details`).offsetLeft)/2}else if(O==="build"){let{L:W,R:nt}=M();D=(W+nt)/2,F=window.innerHeight*.05,ot("#scr-build").style.setProperty("--cx",`${D}px`),document.body.style.setProperty("--hud-cx",`${D}px`),Y()}i.setShift(D-T/2,F)}let N=new Xe;function H(T=1,D=i.world){let F=D.cam,O=D.bridge;if(!O||r.screen!=="build")return{pos:F.pos.clone(),target:F.target.clone()};let W=window.innerWidth,nt=window.innerHeight,it=R(),{L:Ft,R:Zt}=M(),he=((Zt-Ft)/2-es.x*it)*.9/(W/2),Ae=nt*.05,xn=(nt/2-Ae-(es.top+.8)*it)/(nt/2),Ie=new bn().setFromObject(O.group),Ot=[];for(let z of[Ie.min.x,Ie.max.x])for(let $ of[Ie.min.y,Ie.max.y])for(let X of[Ie.min.z,Ie.max.z])Ot.push(new L(z,$,X));let Re=N;Re.fov=i.camera.fov,Re.aspect=W/nt,Re.near=i.camera.near,Re.far=i.camera.far,Re.updateProjectionMatrix();let $e=F.pos.clone().sub(F.target),Oe=F.target.clone(),Be=z=>{Re.position.copy(Oe).addScaledVector($e,z),Re.lookAt(Oe),Re.updateMatrixWorld()},vn=z=>{Be(z);for(let $ of Ot){let X=$.clone().project(Re);if(X.z>1||Math.abs(X.x)>he||X.y>xn)return!1}return!0},ie=()=>{let z=.75,$=2.4;if(vn(z))return z;for(let X=0;X<14;X++){let k=(z+$)/2;vn(k)?$=k:z=k}return $},dn=new L(0,D.D??(Ie.min.y+Ie.max.y)/2,0),Li=(nt/2-Ae-.38*nt)/(nt/2),_i=$e.length(),Ts=1;for(let z=0;z<3;z++){Ts=ie();let $=Oe.y,X=-_i,k=_i;for(let rt=0;rt<18;rt++){let _t=(X+k)/2;Oe.y=$+_t,Be(Ts),dn.clone().project(Re).y>Li?X=_t:k=_t}Oe.y=$+(X+k)/2}Ts=ie();let C=Oe.clone().addScaledVector($e,Ts*T);return D.heightAt&&(C.y=Math.max(C.y,D.heightAt(C.x,C.z)+6)),{pos:C,target:Oe.clone()}}function G(T){let D=new L(0,T.D*.75,0),F=T.bridge;if(!F)return{pos:T.cam.pos.clone(),target:D};let O=window.innerWidth,W=window.innerHeight,nt=R(),Ft=((ot("#lib-details").offsetLeft-S(ot("#lib-list")))/2-1.5*nt)/(O/2),Zt=(W/2-13*nt)/(W/2),Kt=new bn().setFromObject(F.group),he=[];for(let Oe of[Kt.min.x,Kt.max.x])for(let Be of[Kt.min.y,Kt.max.y])for(let vn of[Kt.min.z,Kt.max.z])he.push(new L(Oe,Be,vn));let Ae=N;Ae.fov=i.camera.fov,Ae.aspect=O/W,Ae.near=i.camera.near,Ae.far=i.camera.far,Ae.updateProjectionMatrix();let xn=T.cam.pos.clone().sub(D),Ie=new L(0,1,0),Ot=Oe=>{for(let Be=0;Be<16;Be++){Ae.position.copy(D).addScaledVector(xn.clone().applyAxisAngle(Ie,Be/16*Math.PI*2),Oe),Ae.lookAt(D),Ae.updateMatrixWorld();for(let vn of he){let ie=vn.clone().project(Ae);if(ie.z>1||Math.abs(ie.x)>Ft||ie.y>Zt)return!1}}return!0},Re=1,$e=3;if(Ot(Re))$e=Re;else for(let Oe=0;Oe<14;Oe++){let Be=(Re+$e)/2;Ot(Be)?$e=Be:Re=Be}return{pos:D.clone().addScaledVector(xn,$e),target:D}}function Y(){let T=ot("#hud-frame"),D=window.innerWidth,F=window.innerHeight,O=R(),{L:W,R:nt}=M(),it=W+es.x*O,Ft=nt-es.x*O,Zt=es.top*O,Kt=F-es.bottom*O;if(Ft-it<10*O){T.innerHTML="";return}let he=(it+Ft)/2,Ae=(Zt+Kt)/2,xn=es.a*O,Ie=Kt+es.dim*O,Ot=ie=>ie.toFixed(1),Re=(ie,dn,Li,_i)=>`M${Ot(ie+Li*xn)} ${Ot(dn)}H${Ot(ie)}V${Ot(dn+_i*xn)}`,$e=ie=>`M${Ot(ie-5)} ${Ot(Ie+5)}L${Ot(ie+5)} ${Ot(Ie-5)}`,Oe=`L = ${zt(si(r.locId).span)} \u043C`,Be=(Oe.length*.55+1.6)*O,vn=r.phase==="result"&&r.result?r.result.status:"";T.setAttribute("viewBox",`0 0 ${D} ${F}`),T.innerHTML=(vn?`<rect class="fr st" x="${Ot(it)}" y="${Ot(Zt)}" width="${Ot(Ft-it)}" height="${Ot(Kt-Zt)}"/>`:"")+`<path class="fl st" d="${Re(it,Zt,1,1)}${Re(Ft,Zt,-1,1)}${Re(it,Kt,1,-1)}${Re(Ft,Kt,-1,-1)}"/><path class="ax" d="M${Ot(he)} ${Ot(Zt-.6*O)}V${Ot(Zt+2.6*O)}M${Ot(he)} ${Ot(Kt-2.6*O)}V${Ot(Kt+.6*O)}M${Ot(it-.6*O)} ${Ot(Ae)}H${Ot(it+2.6*O)}M${Ot(Ft-2.6*O)} ${Ot(Ae)}H${Ot(Ft+.6*O)}"/><path class="dl st" d="M${Ot(it)} ${Ot(Kt+.5*O)}V${Ot(Ie+.6*O)}M${Ot(Ft)} ${Ot(Kt+.5*O)}V${Ot(Ie+.6*O)}M${Ot(it)} ${Ot(Ie)}H${Ot(he-Be/2)}M${Ot(he+Be/2)} ${Ot(Ie)}H${Ot(Ft)}${$e(it)}${$e(Ft)}"/><text class="dt st" x="${Ot(he)}" y="${Ot(Ie+.32*O)}" text-anchor="middle">${Oe}</text>`,T.setAttribute("class",`hud-frame ${vn}`)}let q=0,Q=0,Z=!1;function ct(){q++,h.mode="none";let T=ce;T.uGlow.value=0,T.uDefAmp.value=0,T.uShake.value=0,T.uScanX.value=-1e5,T.uReveal.value=1e5,T.uScanColor.value.copy(pf),s.className="vignette",s.style.opacity=""}function vt(T){let D=new bn().setFromObject(T.group);return{min:D.min.x,max:D.max.x}}async function At(T,D=1.5){let F=q,O=vt(T);ce.uReveal.value=O.min,await nn(D,W=>F===q&&(ce.uReveal.value=Ro(O.min-2,O.max+4,W)),An.inOut),F===q&&(ce.uReveal.value=1e5)}function Yt(...T){let D=T.pop();ot("#crumbs").innerHTML=`<span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 ${T.join(" \xB7 ")}</span><b>${D}</b>`}async function se(T,D={}){if(T===r.screen&&!D.force){T==="theory"&&D.chapter&&le(D.chapter);return}let F=++Q,O=r.screen;T==="theory"&&O==="build"&&r.phase==="result"?r.returnResult=!0:T!=="build"&&(r.returnResult=!1),r.screen=T,T==="theory"&&O!=="theory"&&(r.backTo=["library","build","locations"].includes(O)?O:"menu"),ot("#settings").classList.remove("show");let W={menu:o.get("strait"),locations:o.get(r.locId),build:o.get(r.locId),library:a}[T];if(!(O!==null&&T!=="theory"&&(!W||W!==i.world)&&(Z=!0,await w(1,.3),F!==Q))){if(Sr(".screen").forEach(nt=>nt.classList.toggle("active",nt.id===`scr-${T}`)),ot("#head").classList.toggle("hidden",!["locations","library","theory"].includes(T)),ot("#tabs").classList.toggle("hidden",!["locations","library","theory"].includes(T)),Sr("#tabs .sheet-tab").forEach(nt=>nt.classList.toggle("active",nt.dataset.to===T)),ot("#tb-sheet").textContent=`${xf[T]??"\u2014"} / 06`,tt(),T!=="build"&&(r.phase="setup",ct(),ce.uViz.value=0),T==="menu")Mt(),await jt("menu",O,F);else if(T==="locations")kt(),await jt("locations",O,F);else if(T==="library")ke(),await jt("library",O,F);else if(T==="theory"){r.theoryId=D.chapter||r.theoryId,Dt(),Z=!1;let nt=+getComputedStyle(n).opacity;nt>0&&(n.style.opacity=String(nt),w(0,.4)),i.setInteractive(!1),i.setOrbit(.03)}else if(T==="build"){let nt=r.returnResult&&O==="theory"&&r.result&&r.bridgeId;r.returnResult=!1,It(),await jt("build",O,F),nt&&F===Q&&Me()}P()}}function Me(){let T=r.result,D=pr(r.loadId);r.phase="result",ot("#build-left").classList.add("locked"),ot("#build-right").classList.add("away"),ht(),gt(T,si(r.locId),On(r.bridgeId),D),ot("#result").classList.remove("hidden"),ot("#risk").classList.remove("hidden"),h.mode=T.status,h.t0=He.now-5,ce.uDefAmp.value=r.resultAmp||0,i.world.startTraffic(D.id),T.status==="fail"&&(i.world.traffic.speedK=0),P()}async function jt(T,D,F=Q){let O,W;if(T==="menu")O=l("strait"),O.setBridge("suspension",1,On("suspension").color),O.setSurface("road"),O.startTraffic("cars"),W=ac;else if(T==="locations")O=l(r.locId),O.clearBridge(),W=O.view||{pos:O.cam.pos.clone().sub(O.cam.target).multiplyScalar(1.12).add(O.cam.target),target:O.cam.target};else if(T==="library"){O=c();let it=On(r.libBridge);O.setBridge(it.id,it.color),ce.uViz.value=r.libForces?2:0,W=G(O)}else{if(O=l(r.locId),r.bridgeId){let it=On(r.bridgeId);O.setBridge(it.id,ji(O.loc,it).spans,it.color)}else O.clearBridge();O.setSurface(r.loadId==="rail"?"rail":"road"),W=H(1,O)}if(i.world===O)O.applySpan?.(),i.flyTo(W.pos,W.target,1.6),+n.style.opacity>0&&w(0,.4);else if(Z=!0,D!==null&&+n.style.opacity<1&&await w(1,.3),F!==Q||(i.setWorld(O,W),P(),i.snapShift(),await w(0,.6),Z=!1,F!==Q))return;i.setOrbit(T==="library"?.07:T==="locations"?.025:0),i.setSway(T==="menu"?.14:0,46),i.setInteractive(T!=="menu"&&!t),j(O,W,T==="build")}function j(T,D,F=!0){let O=T.X?Math.min(T.X,T.Z)*.45:40;i.setLimits({pos:D.pos,target:D.target,arc:F?1.22:0,radius:O})}function tt(){Mt()}function Mt(){let T=Object.keys(r.progress).length,D='<span class="sep">/</span>';ot("#menu-stats").innerHTML=`${d()}${D}\u0417\u0432\u0451\u0437\u0434\u044B <b>${m()}/${fi.length*3}</b>${D}\u041B\u043E\u043A\u0430\u0446\u0438\u0438 <b>${T}/${fi.length}</b>${D}\u0422\u0435\u043E\u0440\u0438\u044F <b>${r.read.size}/${Ii.length}</b>`}function kt(){Yt("\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E","\u0412\u044B\u0431\u043E\u0440 \u043B\u043E\u043A\u0430\u0446\u0438\u0438"),ot("#loc-list").innerHTML=_f("\u041F\u043E\u0437.","\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435","L, \u043C \xB7 \u043E\u0446\u0435\u043D\u043A\u0430")+fi.map((T,D)=>`
      <div class="row ${T.id===r.locId?"active":""}" data-act="loc" data-id="${T.id}">
        <span class="row-ic">${pe(T.icon)}</span>
        <div class="row-main">
          <div class="row-num">${Xh(D)}</div>
          <div class="row-title">${T.name}</div>
          <div class="row-desc"><div><p class="caps">${T.brief}</p></div></div>
        </div>
        <div class="row-meta"><span>${zt(T.span)} <span class="nc">\u043C</span></span>${mf(r.progress[T.id]||0)}</div>
      </div>`).join(""),Rt()}function Rt(){let T=si(r.locId),D=T.maxPiers===0?`${pe("warning")}\u043D\u0435\u043B\u044C\u0437\u044F`:`\u0434\u043E ${T.maxPiers}`;ot("#loc-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</div>
        <h2 class="props-title">${T.name}</h2>
        <div class="props-sub props-split"><span>${T.region}</span><span class="nw">\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C${Ev(T.difficulty)}</span></div>
      </div>
      <div class="props-body">
        <div class="sec">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438</div>
        ${We("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",zt(T.span),"\u043C")}
        ${We("\u0412\u044B\u0441\u043E\u0442\u0430 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439",zt(T.height,T.height<10?1:0),"\u043C")}
        ${We("\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0442\u0435\u0447\u0435\u043D\u0438\u044F",bs(T.flow),"\u043C/\u0441")}
        ${We("\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440",zt(T.wind),"\u043C/\u0441")}
        ${We("\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",T.seismic?zt(T.seismic):"\u043D\u0435\u0442",T.seismic?Rn(T.seismic,Qi):"")}
        ${We("\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F",Zi[T.ground].short)}
        ${We("\u041F\u0440\u043E\u043C\u0435\u0436\u0443&shy;\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",D,"",{cls:T.maxPiers===0?"bad":""})}
        ${We("\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",T.fairway?zt(T.fairway):"\u043D\u0435\u0442",T.fairway?"\u043C":"")}
        <div class="sec">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div>
        <p class="txt">${T.task}</p>
      </div>`,x(ot("#loc-details"))}async function Wt(T){T===r.locId&&i.world?.id===T||(r.locId=T,r.bridgeId=null,Sr("#loc-list .row").forEach(D=>D.classList.toggle("active",D.dataset.id===T)),Rt(),await jt("locations",r.screen))}function ke(){ot("#lib-list").innerHTML=_f("\u041F\u043E\u0437.","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041C\u0430\u043A\u0441. \u043F\u0440\u043E\u043B\u0451\u0442")+Ji.map((T,D)=>`
      <div class="row ${T.id===r.libBridge?"active":""}" data-act="lib" data-id="${T.id}">
        <span class="row-ic">${pe(T.icon)}</span>
        <div class="row-main">
          <div class="row-num">${Xh(D)}</div>
          <div class="row-title">${T.name}</div>
          <div class="row-desc"><div><p class="caps">${T.summary}</p></div></div>
        </div>
        <div class="row-meta"><span>${T.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${zt(T.maxSpan)} <span class="nc">\u043C</span>`}</span></div>
      </div>`).join(""),U()}function U(){let T=On(r.libBridge),D=Ji.indexOf(T);Yt("\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043C\u043E\u0441\u0442\u043E\u0432",T.name);let F=T.floating?1:Math.log10(T.maxSpan/30)/Math.log10(2e3/30);ot("#lib-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041C\u043E\u0434\u0435\u043B\u044C ${Xh(D).slice(0,2)} / ${String(Ji.length).padStart(2,"0")}</div>
        <h2 class="props-title sm">${T.full}</h2>
        <div class="props-sub">${T.material}</div>
        <div class="check-row ${r.libForces?"on":""}" data-act="lib-forces"><span class="box">${pe("check")}</span>\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439<span class="cr-note">\u0441\u043B\u043E\u0439</span></div>
        <div class="legend-in ${r.libForces?"":"hidden"}" id="lib-legend">
          <span><i class="sw c"></i>\u0421\u0436\u0430\u0442\u0438\u0435</span>
          <span><i class="sw t"></i>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>
          <span><i class="sw b"></i>\u0418\u0437\u0433\u0438\u0431</span>
          <span><i class="sw n"></i>\u0411\u0435\u0437 \u0443\u0441\u0438\u043B\u0438\u0439</span>
        </div>
      </div>
      <div class="props-body">
        <div class="sec">\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438</div>
        ${We("\u041C\u0430\u043A\u0441. \u043F\u0440\u043E\u043B\u0451\u0442",T.floating?"\u043B\u044E\u0431\u043E\u0439":zt(T.maxSpan),T.floating?"":"\u043C",{bar:F})}
        ${We("\u041D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C",zt(T.capacity),"\u043A\u041D/\u043C",{bar:T.capacity/90})}
        ${We("\u0412\u0435\u0442\u0440\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",zt(T.windLimit),"\u043C/\u0441",{bar:T.windLimit/50})}
        ${We("\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",zt(T.seismicLimit,Number.isInteger(T.seismicLimit)?0:1),Rn(T.seismicLimit,Qi),{bar:T.seismicLimit/9})}
        ${We("\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C 1 \u043C",zt(T.costPerM,1),"\u043C\u043B\u043D \u20BD",{bar:T.costPerM/4.5})}
        <div class="sec">\u0414\u043E\u0441\u0442\u043E\u0438\u043D\u0441\u0442\u0432\u0430</div>
        <ul class="plist">${T.pros.map(O=>`<li>${O}</li>`).join("")}</ul>
        <div class="sec">\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F</div>
        <ul class="plist minus">${T.cons.map(O=>`<li>${O}</li>`).join("")}</ul>
        <div class="sec">\u041F\u0440\u0438\u043C\u0435\u0440\u044B</div>
        <p class="txt">${T.examples.join(" \xB7 ")}</p>
      </div>`,x(ot("#lib-details"))}async function me(T){r.libBridge=T,Sr("#lib-list .row").forEach(nt=>nt.classList.toggle("active",nt.dataset.id===T)),U();let D=c(),F=On(T),O=D.setBridge(T,F.color),W=G(D);i.flyTo(W.pos,W.target,1.2),j(D,W,!1),await At(O,1.3)}function Vt(){r.libForces=!r.libForces,ce.uViz.value=r.libForces?2:0,ot("#lib-details .check-row")?.classList.toggle("on",r.libForces),ot("#lib-legend")?.classList.toggle("hidden",!r.libForces),x(ot("#lib-details"))}function Dt(){ot("#th-list").innerHTML=Ii.map((T,D)=>`
      <div class="ch-tile ${T.id===r.theoryId?"active":""}" data-act="chapter" data-id="${T.id}">
        ${r.read.has(T.id)?`<span class="ch-done">${pe("check")}</span>`:""}
        ${pe(T.icon)}
        <div class="ch-num">\u0413\u043B\u0430\u0432\u0430 ${oc[D]}</div>
        <div class="ch-name">${T.title}</div>
      </div>`).join(""),St()}function St(){let T=Jl(r.theoryId),D=Ii.indexOf(T);Yt("\u0422\u0435\u043E\u0440\u0438\u044F",`\u0413\u043B\u0430\u0432\u0430 ${oc[D]}`),ot("#th-article").innerHTML=`
      <div class="article-head"><div class="ch">\u0413\u043B\u0430\u0432\u0430 ${oc[D]}</div><h1>${T.title}</h1></div>
      <div class="article-body" style="counter-reset: chn ${D+1} h3">
        <div class="meta"><span>${T.minutes} \u043C\u0438\u043D \u0447\u0442\u0435\u043D\u0438\u044F</span><span>${r.read.has(T.id)?"\u0413\u043B\u0430\u0432\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u0432\u0435\u0442\u044C\u0442\u0435 \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441 \u0441\u043F\u0440\u0430\u0432\u0430"}</span></div>
        <p class="lead">${T.lead}</p>${T.body}
      </div>`,ot("#th-article").scrollTop=0;let F=Ii[(D+1)%Ii.length];ot("#th-next").dataset.id=F.id;let O=T.quiz,W=r.quiz[T.id];ot("#th-side").innerHTML=`
      <div class="props-head"><div class="kicker">\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0431\u044F</div><h2 class="props-title">\u0422\u0435\u0441\u0442</h2><div class="props-sub">\u0413\u043B\u0430\u0432\u0430 ${oc[D]} \xB7 \u043E\u0434\u0438\u043D \u0432\u043E\u043F\u0440\u043E\u0441</div></div>
      <div class="props-body">
        <div class="quiz-q">${O.q}</div>
        <div class="quiz-opts ${W===O.answer?"done":""}">${O.options.map((nt,it)=>{let Ft="";return W!==void 0&&(Ft=it===W?W===O.answer?"right":"wrong":""),`<div class="opt ${Ft}" data-act="quiz" data-i="${it}"><span class="dot"></span>${nt}</div>`}).join("")}</div>
        <div class="quiz-res">${W===void 0?"":W===O.answer?`<span class="ok">${pe("check")}\u0412\u0435\u0440\u043D\u043E \u2014 \u0433\u043B\u0430\u0432\u0430 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u0430</span>`:`<span class="no">${pe("close")}\u041D\u0435\u0432\u0435\u0440\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0447\u0438\u0442\u0430\u0439\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043E\u0442\u0432\u0435\u0442</span>`}</div>
        <div class="sec">\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u043D\u044F\u0442\u0438\u044F</div>
        <div class="gloss">${Cv.map(([nt,it])=>`<div><b>${nt}</b>${it}</div>`).join("")}</div>
      </div>`}function le(T){r.theoryId=T,Dt()}function pt(T){let D=Jl(r.theoryId);if(r.quiz[D.id]===D.quiz.answer)return;r.quiz[D.id]=T,T===D.quiz.answer&&r.read.add(D.id);let F=ot("#th-article"),O=F.scrollTop;Dt(),F.scrollTop=O}function $t(){r.draft={...r.prefs},we(),ot("#settings").classList.add("show")}function we(){let T=qh.find(W=>W.id===r.setCat),D=r.draft||r.prefs;ot("#set-crumb").textContent=T.name,ot("#set-cats").innerHTML=qh.map(W=>`<div class="set-cat ${W.id===T.id?"active":""}" data-act="set-cat" data-id="${W.id}"><div class="cat-ic">${pe(W.icon)}</div><div class="cat-t">${W.name}</div><p class="caps">${W.desc}</p></div>`).join(""),ot("#set-rows").innerHTML=T.rows.map((W,nt)=>{let it=W.id?D[W.id]:W.v,Ft,Zt="";return W.type==="select"?(Ft=`<span>${Mf(W,D)[it]}</span><span class="caret"></span>`,Zt=`data-act="set-cycle" data-i="${nt}"`):W.type==="range"?(Ft=`<span class="range"><i style="width:${it*100}%"></i><b style="left:${it*100}%"></b></span><span class="rv">${Math.round(it*100)}%</span>`,Zt=`data-range="${W.id}"`):W.type==="check"?(Ft=`<span>${it?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"}</span><span class="box ${it?"on":""}">${pe("check")}</span>`,Zt=`data-act="set-check" data-i="${nt}"`):Ft=`<span>${it}</span>`,`<div class="set-row" ${Zt}><div class="sl">${W.k}</div><div class="sv">${Ft}</div></div>`}).join("");let[F,...O]=T.info;ot("#set-info").innerHTML=`<div class="kicker">\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435 \xB7 \u043F\u0440\u043E \u044D\u0442\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443</div><h3>${F}</h3>${O.map(W=>`<p class="caps">${W}</p>`).join("")}`}function It(){let T=si(r.locId);(!r.loadId||r.lastLoc!==T.id)&&(r.loadId=T.recommendedLoad),r.lastLoc=T.id,r.phase="setup",r.stressMap=!1,ct(),ce.uViz.value=0,ot("#result").classList.add("hidden"),ot("#risk").classList.add("hidden"),ot("#stress-legend").classList.add("hidden"),ot("#build-left").classList.remove("locked"),ot("#build-right").classList.remove("away"),ht()}let I=()=>r.bridgeId?r.phase==="setup"?3:4:2;function A(){let T=I();ot("#hud-top").innerHTML=`<div class="hud-loc">${si(r.locId).name}</div><div class="stages">${Rv.map((D,F)=>{let O=F+1;return`<div class="stage-seg ${O<T||O===4&&r.phase==="result"?"done":O===T?"cur":""}"><i></i><span>${D}</span></div>`}).join("")}</div>`}function V(){A();let T=si(r.locId),D=`<span class="cb">${pe("check")}</span>`,F,O;if(r.phase==="setup"){let W=r.bridgeId&&On(r.bridgeId),nt=pr(r.loadId),it=Ki.find(Zt=>Zt.id===r.intensity);F=`\u042D\u0442\u0430\u043F ${I()}`,O=`<ul class="tasks">${[["done",`\u041B\u043E\u043A\u0430\u0446\u0438\u044F: <b>${T.name}</b>`,'data-act="go" data-to="locations"'],[W?"done":"cur",W?`\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430: <b>${W.name}</b>`:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430"],[W?"cur":"",`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430: <b>${nt.short} \xB7 ${it.name}</b>`],["","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0440\u0430\u0441\u0447\u0451\u0442"]].map(([Zt,Kt,he=""])=>`<li class="${Zt}" ${he}>${D}<span>${Kt}</span></li>`).join("")}</ul>
        <div class="stage-task"><div class="kicker">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div><p class="txt">${T.task}</p></div>`}else{F=r.phase==="calc"?"\u042D\u0442\u0430\u043F 4 \xB7 \u0420\u0430\u0441\u0447\u0451\u0442":"\u042D\u0442\u0430\u043F 4 \xB7 \u0418\u0442\u043E\u0433";let W=r.phase==="result";O=`<ul class="tasks">${vf.map(nt=>`<li class="cs ${W?"done":""}">${D}<span>${nt}</span></li>`).join("")}</ul>`,W&&r.result&&(O+=`<div class="stage-res">\u0418\u0442\u043E\u0433<b class="st-${r.result.status}">${r.result.short||mr[r.result.status].short}</b></div>`)}ot("#stepper").innerHTML=`<div class="tab"><i>2.</i>${F}</div><div class="cf">${O}</div>`,r.screen==="build"&&Y()}function K(){ot("#bridge-grid").innerHTML=Ji.map(T=>`<div class="tool ${T.id===r.bridgeId?"active":""}" data-act="bridge" data-id="${T.id}" data-name="${T.name}">${pe(T.icon)}</div>`).join(""),et()}function et(){let T=r.bridgeId&&On(r.bridgeId),D=ot("#tool-name");D.className=`tool-name ${T?"":"none"}`,D.innerHTML=T?`<div class="tn">${T.name}</div><div class="kicker ts">${T.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${zt(T.maxSpan)} <span class="nc">\u043C</span>`}</div>`:'<div class="tn">\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D</div>'}function J(){let T=si(r.locId),D=(F,O,W)=>`<div class="hud-chip">${pe(F)}<div>${O}<b>${W}</b></div></div>`;ot("#hud-chips").innerHTML=D("wind","\u0412\u0435\u0442\u0435\u0440",`${zt(T.wind)} <span class="nc">\u043C/\u0441</span>`)+D("quake","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",T.seismic?`${T.seismic} <span class="nc">${Rn(T.seismic,Qi)}</span>`:"\u043D\u0435\u0442")+D("ground","\u0413\u0440\u0443\u043D\u0442",Zi[T.ground].short),ot("#hud-chips").classList.toggle("hidden",r.phase!=="setup")}function Et(){let T=r.bridgeId&&On(r.bridgeId),D=pr(r.loadId),F=Ki.find(nt=>nt.id===r.intensity),O=(nt,it)=>`<div class="ctrl-side ${nt}">${it}</div>`,W;if(r.phase==="setup")W=O("l",T?`\u041C\u043E\u0441\u0442 <b>${T.name}</b>`:"\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D")+`<div class="ctrl-main"><button class="hud-btn primary big" id="btn-calc" data-act="calc" ${T?"":"disabled"}>${pe("calc")}\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C</button></div>`+O("r",`<span class="nc">q</span> = <b>${zt(D.q*D.dyn*F.k,1)}</b> <span class="nc">\u043A\u041D/\u043C</span>`);else if(r.phase==="calc")W=O("l",`${T.name} \xB7 ${D.short}`)+'<div class="ctrl-main"><div class="prog"><div class="prog-top"><span id="calc-title">\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438</span><b id="calc-pct">0%</b></div><div class="bar"><i id="calc-bar" style="width:0"></i></div></div></div>'+O("r",'<span class="nc">u</span> = <span class="u-val" id="g-val">0%</span>');else{let nt=r.result,it=nt.status==="fail",Ft=(Zt,Kt,he,Ae="")=>`<button class="hud-btn" data-act="${Zt}" ${Ae}>${pe(Kt)}${he}</button>`;W=`<div class="ctrl-main">${it?"":Ft("edit","back","\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442")}${Ft("stress","stress","\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439",'id="btn-stress"')}${Ft("retry","reset","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C")}${Ft("res-theory","book","\u0422\u0435\u043E\u0440\u0438\u044F",`data-id="${nt.worst.theory}"`)}${it?`<button class="hud-btn primary" data-act="edit">${pe("back")}\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442</button>`:`<button class="hud-btn primary" data-act="next-loc">\u0414\u0430\u043B\u0435\u0435${pe("next")}</button>`}</div>`}ot("#ctrl").innerHTML=W}function ht(){V(),K(),Tt(),J(),Et(),ot("#place-hint").classList.toggle("hidden",!!r.bridgeId)}function Tt(){let T=si(r.locId),D=pr(r.loadId),F=Ki.find(W=>W.id===r.intensity),O=D.q*D.dyn*F.k;ot("#build-right").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</h2>
        <div class="props-sub">${D.name}</div>
      </div>
      <div class="props-body">
        <div class="sec">\u0422\u0438\u043F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</div>
        <div class="loads">${Dh.map(W=>`<div class="load-opt ${W.id===r.loadId?"active":""}" data-act="load" data-id="${W.id}">${pe(W.icon)}<span>${W.short}</span><small>${W.q} <span class="nc">\u043A\u041D/\u043C</span></small></div>`).join("")}</div>
        <div class="sec">\u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F</div>
        <div class="seg">${Ki.map(W=>`<button class="seg-opt ${W.id===r.intensity?"active":""}" data-act="intensity" data-id="${W.id}">${W.name}</button>`).join("")}</div>
        <div class="sec">\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        ${We('\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 <span class="nc">q</span>',zt(O,1),"\u043A\u041D/\u043C",{cls:"hi"})}
        <p class="q-note">${D.note}</p>
        <div class="sec">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u043B\u043E\u043A\u0430\u0446\u0438\u0438</div>
        ${We("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",zt(T.span),"\u043C")}
        ${We("\u0412\u0435\u0442\u0435\u0440",zt(T.wind),"\u043C/\u0441")}
        ${We("\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",T.seismic?zt(T.seismic):"\u043D\u0435\u0442",T.seismic?Rn(T.seismic,Qi):"")}
        ${We("\u0413\u0440\u0443\u043D\u0442",Zi[T.ground].short)}
        ${We("\u0422\u0435\u0447\u0435\u043D\u0438\u0435",bs(T.flow),"\u043C/\u0441")}
        ${We("\u041F\u0440\u043E\u043C\u0435\u0436\u0443&shy;\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",T.maxPiers?`\u0434\u043E ${T.maxPiers}`:`${pe("warning")}\u043D\u0435\u043B\u044C\u0437\u044F`,"",{cls:T.maxPiers?"":"bad"})}
      </div>`}async function Pt(T){if(r.phase!=="setup")return;r.bridgeId=T,Sr("#bridge-grid .tool").forEach(nt=>nt.classList.toggle("active",nt.dataset.id===T)),et(),V(),Et(),ot("#place-hint").classList.add("hidden"),Tt();let D=i.world,F=On(T),O=D.setBridge(T,ji(D.loc,F).spans,F.color);D.setSurface(r.loadId==="rail"?"rail":"road");let W=H();i.flyTo(W.pos,W.target,1.4),j(D,W),await At(O,1.6)}function at(T){r.phase==="setup"&&(r.loadId=T,i.world.setSurface?.(T==="rail"?"rail":"road"),Tt(),V(),Et())}function xt(T){r.phase==="setup"&&(r.intensity=T,Tt(),V(),Et())}async function Nt(){if(!r.bridgeId||u)return;u=!0,e.classList.add("is-busy");let T=si(r.locId),D=On(r.bridgeId),F=pr(r.loadId),O=Xd(T,D,F,r.intensity),W=i.world,nt=W.bridge;r.phase="calc",r.result=O,r.stressMap=!1,ct(),ce.uViz.value=0,W.traffic.clear(),ot("#result").classList.add("hidden"),ot("#risk").classList.add("hidden"),ot("#stress-legend").classList.add("hidden"),ot("#build-left").classList.add("locked"),ot("#build-right").classList.add("away"),V(),J(),Et(),P();let it=Sr("#stepper .cs"),Ft=ot("#calc-bar"),Zt=ot("#calc-pct"),Kt=ot("#calc-title"),he=ot("#g-val"),Ae=ie=>{Ft.style.width=`${(ie*100).toFixed(1)}%`,Zt.textContent=`${Math.round(ie*100)}%`;let dn=ie*vf.length;it.forEach((Li,_i)=>{Li.classList.toggle("done",_i<Math.floor(dn)||ie>=1),Li.classList.toggle("run",_i===Math.floor(dn)&&ie<1)})},xn=ie=>{he.textContent=gf(ie),he.style.color=Tv(ie)},Ie=H(.95),Ot=Ie.pos;i.setOrbit(0),i.flyTo(Ot,Ie.target,2.4),j(i.world,Ie);let Re=vt(nt);for(let ie=0;ie<2;ie++)await nn(1.35,dn=>{ce.uScanX.value=Ro(Re.min-6,Re.max+6,dn),Ae((ie+dn)/2*.45),xn(O.maxU*.25*((ie+dn)/2))},An.linear);ce.uScanX.value=-1e5,Kt.textContent="\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439",W.startTraffic(F.id);let $e=(nt.spanB-nt.spanA)/nt.spans,Oe=O.checks.find(ie=>ie.id==="stiffness").u,Be=Math.min(Oe,1)*$e*.006,vn=Co(O.maxU-.5,.7,2.6)*$e*.028;if(await nn(3.2,ie=>{ce.uDefAmp.value=Be*Math.min(1,ie*1.4),Ae(.45+.55*ie),xn(O.maxU*(.25+.75*An.inOut(ie)))},An.linear),Ae(1),xn(O.maxU),Kt.textContent="\u0420\u0430\u0441\u0447\u0451\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",r.phase="result",V(),$h(O.status),O.status==="fail"){h.mode="fail",h.t0=He.now,ot("#vignette").className="vignette fail";let ie=q;nn(1.8,dn=>ie===q&&(ce.uDefAmp.value=Ro(Be,vn,dn)),An.outBack),r.resultAmp=vn}else r.resultAmp=Be,h.mode=O.status,h.t0=He.now,ot("#vignette").className=`vignette ${O.status==="ok"?"ok":""}`;O.stars>(r.progress[T.id]||0)&&(r.progress[T.id]=O.stars,_(),tt()),await nn(.5,()=>{}),gt(O,T,D,F),Et(),ot("#result").classList.remove("hidden"),ot("#risk").classList.remove("hidden"),P(),u=!1,e.classList.remove("is-busy")}function Lt(T,D,F,O){let W=[];for(let nt of[...T.checks].filter(it=>it.u>1).sort((it,Ft)=>Ft.u-it.u)){let it="";nt.id==="span"?it=D.maxPiers===0?"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C: \u0430\u0440\u043E\u0447\u043D\u044B\u0439, \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u0438\u043B\u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442.":"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\xF3\u043B\u044C\u0448\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":nt.id==="strength"?it=O.id==="rail"?"\u0414\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432 \u043D\u0443\u0436\u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u2014 \u0444\u0435\u0440\u043C\u0430 \u0438\u043B\u0438 \u0431\u0430\u043B\u043A\u0430.":"\u0421\u043D\u0438\u0437\u0438\u0442\u044C \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E.":nt.id==="stiffness"?it="\u041D\u0443\u0436\u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u0444\u0435\u0440\u043C\u0430 \u0438\u043B\u0438 \u0430\u0440\u043A\u0430.":nt.id==="wind"?it="\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u0443\u044E \u0441\u0445\u0435\u043C\u0443 \u2014 \u0444\u0435\u0440\u043C\u0443 \u0438\u043B\u0438 \u0430\u0440\u043A\u0443.":nt.id==="seismic"?it="\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u0441\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C\u044E.":nt.id==="ground"?it=F.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u0433\u043E\u0434\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u044B \u043D\u0430 \u043C\u0430\u043B\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u0435.":F.needsRock?"\u0410\u0440\u043A\u0435 \u043D\u0443\u0436\u043D\u044B \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0431\u0435\u0437\u0440\u0430\u0441\u043F\u043E\u0440\u043D\u0443\u044E \u0441\u0445\u0435\u043C\u0443.":"\u0423\u0431\u0440\u0430\u0442\u044C \u043E\u043F\u043E\u0440\u044B \u0438\u0437 \u0440\u0443\u0441\u043B\u0430 \u2014 \u043D\u0443\u0436\u0435\u043D \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442.":nt.id==="fairway"&&(it=F.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0440\u0443\u0441\u043B\u043E \u2014 \u043D\u0443\u0436\u0435\u043D \u043C\u043E\u0441\u0442 \u0441 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0430\u0434 \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440\u043E\u043C.":"\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442\u044C \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u2014 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435."),it&&!W.includes(it)&&W.push(it)}return W.slice(0,2)}function gt(T,D,F,O){let W={label:T.title||mr[T.status].label,short:T.short||mr[T.status].short},nt=[...T.checks].sort((Kt,he)=>he.u-Kt.u),it=T.checks.filter(Kt=>Kt.u<=1).length,Ft=T.checks.length;ot("#result").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title st-${T.status}"><span class="st-tag">${pe(T.status==="fail"?"close":T.status==="warn"?"warning":"check")}</span>${W.short}</h2>
        <div class="props-sub">${F.full}<br><b>${D.name}</b></div>
      </div>
      <div class="sum"><div class="sum-row"><span>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ${it} \u0438\u0437 ${Ft}</span><span>[${Math.round(it/Ft*100)}%]</span></div><div class="bar"><i style="width:${it/Ft*100}%;background:${it===Ft?"var(--ok)":"var(--text-2)"}"></i></div></div>
      <div class="props-body">${nt.map(Kt=>{let he=Kt.u>1?"fail":Kt.u>.8?"warn":"ok";return`<div class="chk ${he}"><div class="chk-row">${pe(he==="fail"?"close":he==="warn"?"warning":"check")}${Kt.name}<span class="pct">${gf(Kt.u)}</span></div><div class="bar"><i style="width:${Math.min(100,Kt.u/1.25*100)}%"></i></div><div class="chk-txt">${he==="fail"?Kt.fail:Kt.text}</div></div>`}).join("")}</div>`;let Zt=ot("#risk");Zt.className=`risk ${T.status}`,T.status==="fail"?Zt.innerHTML=`<div class="cf"><div class="r-tag">${pe("close")}\u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F</div>
        <div class="r-title">${W.label}</div>
        <h4>\u0427\u0442\u043E \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442</h4><p>${T.verdict}</p>
        <h4>\u0427\u0442\u043E \u043C\u043E\u0436\u043D\u043E \u0441\u0434\u0435\u043B\u0430\u0442\u044C</h4><ul>${Lt(T,D,F,O).map(Kt=>`<li>${Kt}</li>`).join("")}</ul></div>`:Zt.innerHTML=`<div class="cf"><div class="r-tag">${pe(T.status==="ok"?"check":"warning")}\u0417\u0430\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435</div>${T.status==="ok"?'<div class="stamp">\u041F\u0440\u0438\u043D\u044F\u0442\u043E</div>':""}
        <div class="r-title">${W.label}</div>
        ${mf(T.stars)}
        <p>${T.verdict}</p>
        <div class="kpi3">
          <div><div class="v">${zt(T.safety,2)}</div><div class="k">\u0417\u0430\u043F\u0430\u0441 K</div></div>
          <div><div class="v">${zt(T.q,1)}</div><div class="k"><span class="nc">q, \u043A\u041D/\u043C</span></div></div>
          <div><div class="v">${qd(T.cost).replace(" \u20BD","")}</div><div class="k">\u0421\u043C\u0435\u0442\u0430, \u20BD</div></div>
        </div></div>`,x(ot("#result"))}function Xt(){r.stressMap=!r.stressMap,ce.uViz.value=r.stressMap?1:0,ce.uStressScale.value=Co(r.result?.maxU??.6,.35,1.4),ot("#stress-legend").classList.toggle("hidden",!r.stressMap),ot("#btn-stress")?.classList.toggle("on",r.stressMap)}function B(){r.phase="setup",r.stressMap=!1,ct(),ce.uViz.value=0,i.world.traffic.clear(),ot("#result").classList.add("hidden"),ot("#risk").classList.add("hidden"),ot("#stress-legend").classList.add("hidden"),ot("#build-left").classList.remove("locked"),ot("#build-right").classList.remove("away"),ht();let T=H();i.flyTo(T.pos,T.target,1.6),j(i.world,T),P()}function lt(){let T=fi.findIndex(D=>D.id===r.locId);r.locId=fi[(T+1)%fi.length].id,r.bridgeId=null,se("locations")}function ft(T,D){let F=ce,O=i.world?.bridge;if(O?.halo&&(O.halo.visible=F.uGlow.value>.05,F.uInflate.value=Co(i.world.S*.0045,.22,.9)),h.mode==="fail"){s.style.opacity=(.775+.225*Math.sin(D*5.24)).toFixed(3),F.uGlowColor.value.copy(Sv),F.uGlow.value=1.5+.8*Math.sin(D*6),F.uShake.value=.3+.2*Math.max(0,1-(D-h.t0)/2);let W=i.world?.traffic;W&&(W.speedK=Math.max(0,W.speedK-T*.7))}else if(h.mode==="warn")F.uGlowColor.value.copy(wv),F.uGlow.value=.45+.25*Math.sin(D*3.5);else if(h.mode==="ok"){let W=D-h.t0;if(F.uGlowColor.value.copy(ff),F.uGlow.value=.18+1.3*Math.exp(-W*1.1),W<1.6&&i.world?.bridge){let nt=vt(i.world.bridge);F.uScanColor.value.copy(ff),F.uScanX.value=Ro(nt.min-6,nt.max+6,W/1.6)}else F.uScanX.value>-1e4&&(F.uScanX.value=-1e5,F.uScanColor.value.copy(pf))}r.stressMap&&h.mode!=="none"&&(F.uGlow.value*=h.mode==="fail"?.2:0)}return window.addEventListener("resize",()=>{P(),x(ot("#loc-details")),x(ot("#lib-details"))}),g(),we(),{state:r,go:se,update:ft,getWorld:l,getRoom:c,selectLocation:Wt,chooseBridge:Pt,chooseLoad:at,setIntensity:xt,runCalc:Nt,toggleStress:Xt,toggleForces:Vt,selectLibBridge:me,openChapter:le,answerQuiz:pt,backToSetup:B,toast:E,fadeTo:w,resetFx:ct,isBusy:()=>u,openSettings:$t}}var Sf={pos:new L(-150,52,196),target:new L(-10,112,0)},wf={pos:new L(70,92,330),target:new L(0,128,0)},gi=i=>document.querySelector(i),Iv='<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="M6 3.5 25.5 17l-8.6 1.4 4.9 9.3-3.6 1.9-4.9-9.4L6.6 26z" fill="#fff" stroke="#0b1626" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="ripple"></span>',Pv="[data-act]",Lv=[1,2,3,4,5,6,7].map(i=>`M${20+i*235} 20v10M${20+i*235} 1060v-10`).join(""),Dv=`<svg class="tc-frame" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true"><rect x="20" y="20" width="1880" height="1040"/><path class="tk" d="${Lv}"/><path class="ax" d="M20 900H1900M1500 20V1060"/></svg><div class="tc-corner tl"><small>\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441</small>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div><div class="tc-corner bl"><small>\u0413\u043E\u0434</small>2026</div><div class="tc-corner br"><small>\u041B\u0438\u0441\u0442</small><b id="tc-num">00</b></div>`,Uv=i=>`<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${i}</span></div>`;function Ef(i,t,{capture:e=!1}={}){let n={done:!1,events:[]},s=S=>n.events.push({t:+He.now.toFixed(3),type:S});document.body.insertAdjacentHTML("beforeend",`<div id="cursor">${Iv}</div><div id="caption"><div class="cap"><span class="num"><small>\u0412\u0438\u0434</small><b></b></span><span class="txt"></span></div></div><div id="titlecard"><div class="shade"></div>${Dv}<div class="tc"></div></div>`),document.body.classList.add("demo");let r=gi("#cursor"),o=r.querySelector(".ripple"),a={x:window.innerWidth*.62,y:window.innerHeight*.7},l=null,c=()=>{r.style.transform=`translate(${a.x-6}px, ${a.y-4}px)`;let S=document.elementFromPoint(a.x,a.y)?.closest(Pv)||null;S!==l&&(l?.classList.remove("is-hover"),S?.classList.add("is-hover"),l=S)},h=S=>{let x=typeof S=="string"?gi(S):S;if(!x)throw new Error(`demo: \u043D\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 ${S}`);let M=x.getBoundingClientRect();return{el:x,x:M.left+M.width*.5,y:M.top+M.height*.55}};async function u(){r.style.display="block",r.style.opacity="0",c(),await nn(.4,S=>r.style.opacity=String(S))}async function f(){await nn(.3,S=>r.style.opacity=String(1-S)),r.style.display="none",l?.classList.remove("is-hover"),l=null}async function p(S,x=.9){let M=typeof S=="object"&&"x"in S?S:h(S),P=a.x,N=a.y,H=M.x-P,G=M.y-N,Y=Math.min(80,Math.hypot(H,G)*.15);await nn(x,q=>{let Q=Math.sin(Math.PI*q)*Y;a.x=P+H*q+-G/(Math.hypot(H,G)||1)*Q,a.y=N+G*q+H/(Math.hypot(H,G)||1)*Q,c()},An.inOut)}async function g(S,{move:x=.85,pause:M=.25}={}){S&&await p(S,x),await qt(M);let P=document.elementFromPoint(a.x,a.y)?.closest("[data-act]");if(S){let N=typeof S=="string"?gi(S):S;if(N&&P!==N&&!N.contains(P)&&!P?.contains(N))throw new Error(`demo: \u043A\u043B\u0438\u043A \u043C\u0438\u043C\u043E ${typeof S=="string"?S:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}`)}l?.classList.add("is-press"),nn(.45,N=>{o.style.opacity=String(1-N),o.style.transform=`scale(${.4+N*1.1})`},An.out),await qt(.12),l?.classList.remove("is-press"),s("click"),P?.click(),await qt(.1)}async function _(S,x){let M=gi("#caption");M.classList.contains("show")&&(M.classList.remove("show"),await qt(.35)),M.querySelector(".num b").textContent=x??"",M.querySelector(".num").style.display=x?"":"none",M.querySelector(".txt").textContent=S,M.classList.add("show")}let m=()=>gi("#caption").classList.remove("show");async function d(S,x,M="00"){let P=gi("#titlecard");P.querySelector(".tc").innerHTML=S,gi("#tc-num").textContent=M,P.classList.add("show"),s("title"),x&&(await qt(x),P.classList.remove("show"))}async function b(S,x=.1,M=30){let P=He.now;for(;!S()&&He.now-P<M;)await qt(x)}async function y(S,x,M){let P=gi(S),N=P.scrollTop;await nn(M,H=>P.scrollTop=N+(x-N)*H,An.inOut)}let v=gi("#ui"),E=S=>v.style.opacity=String(S),w=(S,x,M="")=>`<div class="tc-kicker">${S}</div><div class="tc-head"><h1 class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</h1>${Uv(x)}</div>${M}`;async function R(){E(0),i.go("menu"),await qt(.2),t.jumpTo(Sf.pos,Sf.target),t.setOrbit(.03),await d(w("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441","3D-\u0441\u0438\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0430-\u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044F"),4.6),t.flyTo(ac.pos,ac.target,2.2),t.setSway(.14,46),await qt(.5),await nn(.8,S=>E(S)),await qt(.6),await u(),await p('#scr-menu .menu-item[data-to="locations"]',1),await qt(.6),await p('#scr-menu .menu-item[data-to="theory"]',.6),await qt(.4),await g('#scr-menu .menu-item[data-to="library"]',{move:.5}),await qt(.9),_("\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u2014 7 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432","01"),await qt(1.2),await g('#lib-list .row[data-id="arch"]'),await qt(2),await g('#lib-list .row[data-id="cable"]'),await qt(1.6),await g("#lib-details .check-row"),_("\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439: \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435","01"),await qt(2.2),await g('#lib-list .row[data-id="truss"]'),await qt(2.4),await g('#lib-list .row[data-id="suspension"]'),await qt(2),await g("#scr-library .txt-btn.primary"),_("\u0422\u0435\u043E\u0440\u0438\u044F \u0441 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u044F\u043C\u0438 \u0438 \u0442\u0435\u0441\u0442\u0430\u043C\u0438","02"),await qt(1),await g('#th-list .ch-tile[data-id="forces"]'),await qt(.8),await p("#th-article",.6),await y("#th-article",380,2.6),await qt(.4),await g('#th-side .opt[data-i="1"]'),await qt(1.4),m(),await g("#head .logo-btn",{move:.8}),await qt(1),await g('#scr-menu .menu-item[data-to="locations"]',{move:.7}),_("6 \u043B\u043E\u043A\u0430\u0446\u0438\u0439 \u0441 \u0440\u0430\u0437\u043D\u043E\u0439 \u0433\u0435\u043E\u0433\u0440\u0430\u0444\u0438\u0435\u0439","03"),await qt(1.4),await g('#loc-list .row[data-id="strait"]'),await qt(2.4),await g('#loc-list .row[data-id="river"]'),await qt(2.4),await g('#loc-list .row[data-id="gorge"]'),await qt(2.6),await p("#loc-details .prop.bad",.8),await qt(1),m(),await g("#scr-locations .txt-btn.primary"),await qt(1),_("\u0412\u044B\u0431\u043E\u0440 \u0442\u0438\u043F\u0430 \u043C\u043E\u0441\u0442\u0430 \u0438 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438","04"),await qt(.6),await g('#bridge-grid .tool[data-id="beam"]'),await qt(1.8),await g('#build-right .load-opt[data-id="trucks"]'),await qt(.6),await g('#build-right .seg-opt[data-id="high"]',{move:.6}),await qt(.7),await g("#btn-calc"),_("\u0420\u0430\u0441\u0447\u0451\u0442 \u0438 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439","05"),await p({x:window.innerWidth*.5,y:window.innerHeight*.62},1),await b(()=>i.state.phase==="result"&&!i.isBusy()),s("fail"),_("\u041C\u043E\u0441\u0442 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u2014 \u043E\u0442\u043A\u0430\u0437 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D \u043A\u0440\u0430\u0441\u043D\u044B\u043C","05"),await qt(2.6),await p("#risk .cf",1),await qt(1.4),await p("#result .chk.fail",.9),await qt(1.6),await g("#ctrl .hud-btn.primary"),_("\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043D\u0430 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u0430\u0445","06"),await qt(1.2),await g('#bridge-grid .tool[data-id="arch"]'),await qt(2.2),await g("#btn-calc"),await p({x:window.innerWidth*.48,y:window.innerHeight*.66},1),await b(()=>i.state.phase==="result"&&!i.isBusy()),s("success"),_("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430 \u2014 \u043E\u0446\u0435\u043D\u043A\u0430 \u0440\u0435\u0448\u0435\u043D\u0438\u044F","06"),await qt(3),await g("#btn-stress"),_("\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439 \u0432 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u0445 \u043C\u043E\u0441\u0442\u0430","07"),t.setOrbit(-.035),await qt(3.6),await f(),m(),await nn(.8,S=>E(1-S)),i.go("menu"),await qt(1),t.setOrbit(.025),t.flyTo(wf.pos,wf.target,6,An.out),await d(w("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441","\u041E\u0442 \u0442\u0435\u043E\u0440\u0438\u0438 \u0434\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u0430",`<div class="feats">
           <span class="feat"><b>6</b>\u043B\u043E\u043A\u0430\u0446\u0438\u0439</span>
           <span class="feat"><b>7</b>\u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432</span>
           <span class="feat"><b>6</b>\u0433\u043B\u0430\u0432 \u0442\u0435\u043E\u0440\u0438\u0438</span>
           <span class="feat"><b>4</b>\u0442\u0438\u043F\u0430 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</span>
         </div>`),0,"08"),await qt(5),gi("#titlecard").classList.remove("show"),await i.fadeTo(1,1.2),await qt(.5),s("end"),n.done=!0}return R().catch(S=>{console.error(S),n.done=!0,n.error=String(S)}),n}var Io=new URLSearchParams(location.search),Af=Io.has("demo"),Tf=Io.has("capture"),Po=new Yl(document.getElementById("scene")),wr=bf(Po,{demo:Af||Io.has("preset")}),lc=null;function Nv(i){Ph(i),wr.update(i,He.now),Po.step(i,He.now)}function Fv(i){for(let t of document.getAnimations()){if(!t.__cap){t.__cap=!0,t.pause(),t.currentTime=0;continue}let e=t.effect?.getComputedTiming().endTime??1/0,n=(t.currentTime||0)+i;Number.isFinite(e)&&n>=e?t.finish():t.currentTime=n}}async function Ov(i,t=!0){return Ph(i),await new Promise(e=>setTimeout(e,0)),await new Promise(e=>setTimeout(e,0)),Fv(i*1e3),wr.update(i,He.now),Po.step(i,He.now,t),{t:He.now,done:lc?lc.done:!0}}window.MOSTOSTROY={app:wr,engine:Po,clock:He,step:Ov,get director(){return lc}};async function Bv(){try{await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1500))])}catch{}if(Af)lc=Ef(wr,Po,{capture:Tf});else{let i=Io.get("screen"),t=Io.get("loc");t&&(wr.state.locId=t),wr.go(i||"menu")}if(window.MOSTOSTROY.ready=!0,!Tf){let i=performance.now(),t=e=>{let n=Math.min(.05,(e-i)/1e3);i=e,Nv(n),requestAnimationFrame(t)};requestAnimationFrame(t)}}Bv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
