(()=>{var Di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},au=0,Rc=1,lu=2;var Cc=1,Ma=2,ni=3,Gn=0,ze=1,Un=2,$n=0,pi=1,Kr=2,Ic=3,Pc=4,cu=5,Ii=100,hu=101,uu=102,du=103,fu=104,pu=200,mu=201,gu=202,_u=203,Ho=204,Vo=205,xu=206,vu=207,yu=208,Mu=209,bu=210,Su=211,wu=212,Eu=213,Tu=214,ba=0,Sa=1,wa=2,Ki=3,Ea=4,Ta=5,Aa=6,Ra=7,Ca=0,Au=1,Ru=2,xi=0,Ia=1,Pa=2,La=3,Hs=4,Da=5,Ua=6,Na=7;var Lc=300,ss=301,rs=302,Fa=303,Oa=304,jr=306,Is=1e3,Ci=1001,Go=1002,pn=1003,Cu=1004;var Qr=1005;var Wn=1006,Ba=1007;var Ni=1008;var qn=1009,Dc=1010,Uc=1011,Vs=1012,za=1013,Fi=1014,Yn=1015,_n=1016,ka=1017,Ha=1018,Gs=1020,Nc=35902,Fc=35899,Oc=1021,Bc=1022,Nn=1023,Ps=1026,Ws=1027,Va=1028,Ga=1029,zc=1030,Wa=1031;var Xa=1033,to=33776,eo=33777,no=33778,io=33779,$a=35840,qa=35841,Ya=35842,Za=35843,Ja=36196,Ka=37492,ja=37496,Qa=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,fl=36492,pl=36494,ml=36495,gl=36283,_l=36284,xl=36285,vl=36286;var wr=2300,Wo=2301,ko=2302,yc=2400,Mc=2401,bc=2402;var Iu=3200,Pu=3201;var yl=0,Lu=1,vi="",Je="srgb",ji="srgb-linear",Er="linear",ae="srgb";var Ji=7680;var Sc=519,Du=512,Uu=513,Nu=514,kc=515,Fu=516,Ou=517,Bu=518,zu=519,wc=35044;var Hc="300 es",Vn=2e3,Tr=2001;var Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,yr=Math.PI/180,Ls=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Vc(i,t){return(i%t+t)%t}function cf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function hf(i,t,e){return i!==t?(e-i)/(t-i):0}function Mr(i,t,e){return(1-e)*i+e*t}function uf(i,t,e,n){return Mr(i,t,1-Math.exp(-e*n))}function df(i,t=1){return t-Math.abs(Vc(i,t*2)-t)}function ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gf(i,t){return i+Math.random()*(t-i)}function _f(i){return i*(.5-Math.random())}function xf(i){i!==void 0&&(Dh=i);let t=Dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vf(i){return i*yr}function yf(i){return i*Ls}function Mf(i){return(i&i-1)===0&&i!==0}function bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $s={DEG2RAD:yr,RAD2DEG:Ls,generateUUID:Xs,clamp:Yt,euclideanModulo:Vc,mapLinear:cf,inverseLerp:hf,lerp:Mr,damp:uf,pingpong:df,smoothstep:ff,smootherstep:pf,randInt:mf,randFloat:gf,randFloatSpread:_f,seededRandom:xf,degToRad:vf,radToDeg:yf,isPowerOfTwo:Mf,ceilPowerOfTwo:bf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:wf,normalize:ln,denormalize:Rs},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*_,w=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let M=Math.sqrt(v),b=Math.atan2(M,d*w);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let x=a*w;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new P,Uh=new nn,$t=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],w=s[1],v=s[4],x=s[7],M=s[2],b=s[5],T=s[8];return r[0]=o*_+a*w+l*M,r[3]=o*m+a*v+l*b,r[6]=o*d+a*x+l*T,r[1]=c*_+h*w+u*M,r[4]=c*m+h*v+u*b,r[7]=c*d+h*x+u*T,r[2]=f*_+p*w+g*M,r[5]=f*m+p*v+g*b,r[8]=f*d+p*x+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new $t;function Gc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=Ar("canvas");return i.style.display="block",i}var Nh={};function Ds(i){i in Nh||(Nh[i]=!0,console.warn(i))}function Hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Fh,fromXYZ:Oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var ne=Ef();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,Xo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Ar("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tf=0,Us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zl(s[o].image)):r.push(Zl(s[o]))}else r=Zl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Af=0,Jl=new P,hn=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Wn,o=Ni,a=Nn,l=qn,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Xs(),this.name="",this.source=new Us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Lc;hn.DEFAULT_ANISOTROPY=1;var fe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(p+1)/2,M=(d+1)/2,b=(h+f)/4,T=(u+_)/4,A=(g+m)/4;return v>x&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=T/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=A/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new hn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Us(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),vo.subVectors(this.max,dr),gs.subVectors(t.a,dr),_s.subVectors(t.b,dr),xs.subVectors(t.c,dr),bi.subVectors(_s,gs),Si.subVectors(xs,_s),$i.subVectors(gs,xs);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-$i.z,$i.y,bi.z,0,-bi.x,Si.z,0,-Si.x,$i.z,0,-$i.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-$i.y,$i.x,0];return!Kl(e,gs,_s,xs,vo)||(e=[1,0,0,0,1,0,0,0,1],!Kl(e,gs,_s,xs,vo))?!1:(yo.crossVectors(bi,Si),e=[yo.x,yo.y,yo.z],Kl(e,gs,_s,xs,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new P,new P,new P,new P,new P,new P,new P,new P],zn=new P,xo=new En,gs=new P,_s=new P,xs=new P,bi=new P,Si=new P,$i=new P,dr=new P,vo=new P,yo=new P,qi=new P;function Kl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rf=new En,fr=new P,jl=new P,mi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(jl)),this.expandByPoint(fr.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new P,Ql=new P,Mo=new P,wi=new P,tc=new P,bo=new P,ec=new P,Qi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=wi.dot(this.direction),l=-wi.dot(Mo),c=wi.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ql).addScaledVector(Mo,f),p}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){tc.subVectors(e,t),bo.subVectors(n,t),ec.crossVectors(tc,bo);let o=this.direction.dot(ec),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,t);let l=a*this.direction.dot(bo.crossVectors(wi,bo));if(l<0)return null;let c=a*this.direction.dot(tc.cross(wi));if(c<0||l+c>o)return null;let h=-a*wi.dot(ec);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cf,t,If)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ei.crossVectors(n,Sn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ei.crossVectors(n,Sn)),Ei.normalize(),So.crossVectors(Sn,Ei),s[0]=Ei.x,s[4]=So.x,s[8]=Sn.x,s[1]=Ei.y,s[5]=So.y,s[9]=Sn.y,s[2]=Ei.z,s[6]=So.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],w=n[3],v=n[7],x=n[11],M=n[15],b=s[0],T=s[4],A=s[8],y=s[12],S=s[1],L=s[5],N=s[9],H=s[13],V=s[2],W=s[6],X=s[10],rt=s[14],$=s[3],ut=s[7],yt=s[11],Ct=s[15];return r[0]=o*b+a*S+l*V+c*$,r[4]=o*T+a*L+l*W+c*ut,r[8]=o*A+a*N+l*X+c*yt,r[12]=o*y+a*H+l*rt+c*Ct,r[1]=h*b+u*S+f*V+p*$,r[5]=h*T+u*L+f*W+p*ut,r[9]=h*A+u*N+f*X+p*yt,r[13]=h*y+u*H+f*rt+p*Ct,r[2]=g*b+_*S+m*V+d*$,r[6]=g*T+_*L+m*W+d*ut,r[10]=g*A+_*N+m*X+d*yt,r[14]=g*y+_*H+m*rt+d*Ct,r[3]=w*b+v*S+x*V+M*$,r[7]=w*T+v*L+x*W+M*ut,r[11]=w*A+v*N+x*X+M*yt,r[15]=w*y+v*H+x*rt+M*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+_*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],w=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,v=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,x=h*_*c-g*u*c+g*a*p-o*_*p-h*a*d+o*u*d,M=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,b=e*w+n*v+s*x+r*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=w*T,t[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*T,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*d+n*l*d)*T,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*T,t[4]=v*T,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*T,t[8]=x*T,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*d-e*u*d)*T,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*T,t[12]=M*T,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*T,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,w=l*c,v=l*h,x=l*u,M=n.x,b=n.y,T=n.z;return s[0]=(1-(_+d))*M,s[1]=(p+x)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(p-x)*b,s[5]=(1-(f+d))*b,s[6]=(m+w)*b,s[7]=0,s[8]=(g+v)*T,s[9]=(m-w)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let c=1/r,h=1/o,u=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Tr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Vn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Tr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new P,kn=new le,Cf=new P(0,0,0),If=new P(1,1,1),Ei=new P,So=new P,Sn=new P,Bh=new le,zh=new nn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zh.setFromEuler(this),this.setFromQuaternion(zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pf=0,kh=new P,ys=new nn,hi=new le,wo=new P,pr=new P,Lf=new P,Df=new nn,Hh=new P(1,0,0),Vh=new P(0,1,0),Gh=new P(0,0,1),Wh={type:"added"},Uf={type:"removed"},Ms={type:"childadded",child:null},nc={type:"childremoved",child:null},Be=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new mn,n=new nn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new $t}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(pr,wo,this.up):hi.lookAt(wo,pr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(hi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uf),nc.child=t,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Be.DEFAULT_UP=new P(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new P,ui=new P,ic=new P,di=new P,bs=new P,Ss=new P,Xh=new P,sc=new P,rc=new P,oc=new P,ac=new fe,lc=new fe,cc=new fe,Ri=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),ui.subVectors(n,e),ic.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(ui),l=Hn.dot(ic),c=ui.dot(ui),h=ui.dot(ic),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ac,r.x),o.addScaledVector(lc,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),ui.subVectors(t,e),Hn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Hn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ss.subVectors(r,n),sc.subVectors(t,n);let l=bs.dot(sc),c=Ss.dot(sc);if(l<=0&&c<=0)return e.copy(n);rc.subVectors(t,s);let h=bs.dot(rc),u=Ss.dot(rc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(bs,o);oc.subVectors(t,r);let p=bs.dot(oc),g=Ss.dot(oc);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ss,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Xh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Xh,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(n).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Vc(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hc(o,r,t+1/3),this.g=hc(o,r,t),this.b=hc(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ne.workingToColorSpace(en.copy(this),t),Math.round(Yt(en.r*255,0,255))*65536+Math.round(Yt(en.g*255,0,255))*256+Math.round(Yt(en.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Je){ne.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Eo);let n=Mr(Ti.h,Eo.h,e),s=Mr(Ti.s,Eo.s,e),r=Mr(Ti.l,Eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new pt;pt.NAMES=Vu;var Nf=0,ti=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=pi,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Vo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Vo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tn=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new P,To=new ft,Ff=0,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wc,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ln(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),n=ln(n,this.array),s=ln(s,this.array),r=ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wc&&(t.usage=this.usage),t}};var Ir=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Of=0,Pn=new le,uc=new Be,ws=new P,wn=new En,mr=new En,Xe=new P,Ee=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gc(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(wn.min,mr.min),wn.expandByPoint(Xe),Xe.addVectors(wn.max,mr.max),wn.expandByPoint(Xe)):(wn.expandByPoint(mr.min),wn.expandByPoint(mr.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),Xe.add(ws)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;let c=new P,h=new P,u=new P,f=new ft,p=new ft,g=new ft,_=new P,m=new P;function d(A,y,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[A].add(_),a[y].add(_),a[S].add(_),l[A].add(m),l[y].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,y=w.length;A<y;++A){let S=w[A],L=S.start,N=S.count;for(let H=L,V=L+N;H<V;H+=3)d(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new P,x=new P,M=new P,b=new P;function T(A){M.fromBufferAttribute(s,A),b.copy(M);let y=a[A];v.copy(y),v.sub(M.multiplyScalar(M.dot(y))).normalize(),x.crossVectors(b,y);let L=x.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,L)}for(let A=0,y=w.length;A<y;++A){let S=w[A],L=S.start,N=S.count;for(let H=L,V=L+N;H<V;H+=3)T(t.getX(H+0)),T(t.getX(H+1)),T(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new $e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new le,Yi=new Qi,Ao=new mi,qh=new P,Ro=new P,Co=new P,Io=new P,dc=new P,Po=new P,Yh=new P,Lo=new P,Et=class extends Be{constructor(t=new Ee,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(dc.fromBufferAttribute(u,t),o?Po.addScaledVector(dc,h):Po.addScaledVector(dc.sub(e),h))}e.add(Po)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Ao.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Ao,qh)===null||Yi.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&($h.copy(r).invert(),Yi.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,M=v;x<M;x+=3){let b=a.getX(x),T=a.getX(x+1),A=a.getX(x+2);s=Do(this,d,t,n,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Do(this,o,t,n,c,h,u,w,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,M=v;x<M;x+=3){let b=x,T=x+1,A=x+2;s=Do(this,d,t,n,c,h,u,b,T,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=m,v=m+1,x=m+2;s=Do(this,o,t,n,c,h,u,w,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bf(i,t,e,n,s,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Gn,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:i}}function Do(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ro),i.getVertexPosition(l,Co),i.getVertexPosition(c,Io);let h=Bf(i,t,e,n,Ro,Co,Io,Yh);if(h){let u=new P;Ri.getBarycoord(Yh,Ro,Co,Io,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,l,c,u,new ft)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,l,c,u,new ft)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Ri.getNormal(Ro,Co,Io,f.normal),h.face=f,h.barycoord=u}return h}var me=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(_,m,d,w,v,x,M,b,T,A,y){let S=x/T,L=M/A,N=x/2,H=M/2,V=b/2,W=T+1,X=A+1,rt=0,$=0,ut=new P;for(let yt=0;yt<X;yt++){let Ct=yt*L-H;for(let qt=0;qt<W;qt++){let oe=qt*S-N;ut[_]=oe*w,ut[m]=Ct*v,ut[d]=V,c.push(ut.x,ut.y,ut.z),ut[_]=0,ut[m]=0,ut[d]=b>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(qt/T),u.push(1-yt/A),rt+=1}}for(let yt=0;yt<A;yt++)for(let Ct=0;Ct<T;Ct++){let qt=f+Ct+W*yt,oe=f+Ct+W*(yt+1),he=f+(Ct+1)+W*(yt+1),jt=f+(Ct+1)+W*yt;l.push(qt,oe,jt),l.push(oe,he,jt),$+=6}a.addGroup(p,$,y),p+=$,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Zn={clone:os,merge:sn},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ye=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Lr=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new P,Zh=new ft,Jh=new ft,Oe=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,Ts=1,Yo=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Es,Ts,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Es,Ts,t,e);r.layers=this.layers,this.add(r);let o=new Oe(Es,Ts,t,e);o.layers=this.layers,this.add(o);let a=new Oe(Es,Ts,t,e);a.layers=this.layers,this.add(a);let l=new Oe(Es,Ts,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Es,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dr=class extends hn{constructor(t=[],e=ss,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zo=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new ye({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:$n});r.uniforms.tEquirect.value=e;let o=new Et(s,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=Wn),new Yo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pe=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vf={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ts=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xn=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jo=class extends hn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new le,Kh=new le,Uo=[],jh=new En,Gf=new le,gr=new Et,_r=new mi,gi=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),jh.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),_r.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Kh.multiplyMatrices(n,As),gr.matrixWorld=Kh,gr.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){let l=Uo[o];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jo(new Float32Array(s*this.count),s,this.count,Va,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fc=new P,Wf=new P,Xf=new $t,cn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new mi,$f=new ft(.5,.5),No=new P,Os=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],w=r[12],v=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,d-g,M-w).normalize(),s[1].setComponents(c+o,p+h,d+g,M+w).normalize(),s[2].setComponents(c+a,p+u,d+_,M+v).normalize(),s[3].setComponents(c-a,p-u,d-_,M-v).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,d-m,M-x).normalize();else if(s[4].setComponents(c-l,p-f,d-m,M-x).normalize(),e===Vn)s[5].setComponents(c+l,p+f,d+m,M+x).normalize();else if(e===Tr)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=$f.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bs=class extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ko=new P,jo=new P,Qh=new le,xr=new Qi,Fo=new mi,pc=new P,tu=new P,Qo=class extends Be{constructor(t=new Ee,e=new Bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ko.fromBufferAttribute(e,s-1),jo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ko.distanceTo(jo);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;Qh.copy(s).invert(),xr.copy(t.ray).applyMatrix4(Qh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=h.getX(_),w=h.getX(_+1),v=Oo(this,t,xr,l,d,w,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=Oo(this,t,xr,l,_,m,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=Oo(this,t,xr,l,_,_+1,_);d&&e.push(d)}if(this.isLineLoop){let _=Oo(this,t,xr,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ko.fromBufferAttribute(a,s),jo.fromBufferAttribute(a,r),e.distanceSqToSegment(Ko,jo,pc,tu)>n)return;pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pc);if(!(c<t.near||c>t.far))return{distance:c,point:tu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var eu=new P,nu=new P,Ur=class extends Qo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)eu.fromBufferAttribute(e,s),nu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eu.distanceTo(nu);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nr=class extends hn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fr=class extends hn{constructor(t,e,n=Fi,s,r,o,a=pn,l=pn,c,h=Ps,u=1){if(h!==Ps&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Or=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Br=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,g=n*2+r,_=s+1,m=new P,d=new P;for(let w=0;w<=g;w++){let v=0,x=0,M=0,b=0;if(w<=n){let y=w/n,S=y*Math.PI/2;x=-h-t*Math.cos(S),M=t*Math.sin(S),b=-t*Math.cos(S),v=y*u}else if(w<=n+r){let y=(w-n)/r;x=-h+y*e,M=t,b=0,v=u+y*f}else{let y=(w-n-r)/n,S=y*Math.PI/2;x=h+t*Math.sin(S),M=t*Math.cos(S),b=t*Math.sin(S),v=u+f+y*u}let T=Math.max(0,Math.min(1,v/p)),A=0;w===0?A=.5/s:w===g&&(A=-.5/s);for(let y=0;y<=s;y++){let S=y/s,L=S*Math.PI*2,N=Math.sin(L),H=Math.cos(L);d.x=-M*H,d.y=x,d.z=M*N,a.push(d.x,d.y,d.z),m.set(-M*H,b,M*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+A,T)}if(w>0){let y=(w-1)*_;for(let S=0;S<s;S++){let L=y+S,N=y+S+1,H=w*_+S,V=w*_+S+1;o.push(L,N,H),o.push(N,V,H)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Ln=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=n/2,d=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(p,2));function w(){let x=new P,M=new P,b=0,T=(e-t)/n;for(let A=0;A<=r;A++){let y=[],S=A/r,L=S*(e-t)+t;for(let N=0;N<=s;N++){let H=N/s,V=H*l+a,W=Math.sin(V),X=Math.cos(V);M.x=L*W,M.y=-S*n+m,M.z=L*X,u.push(M.x,M.y,M.z),x.set(W,T,X).normalize(),f.push(x.x,x.y,x.z),p.push(H,1-S),y.push(g++)}_.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let S=_[y][A],L=_[y+1][A],N=_[y+1][A+1],H=_[y][A+1];(t>0||y!==0)&&(h.push(S,L,H),b+=3),(e>0||y!==r-1)&&(h.push(L,N,H),b+=3)}c.addGroup(d,b,0),d+=b}function v(x){let M=g,b=new ft,T=new P,A=0,y=x===!0?t:e,S=x===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;let L=g;for(let N=0;N<=s;N++){let V=N/s*l+a,W=Math.cos(V),X=Math.sin(V);T.x=y*X,T.y=m*S,T.z=y*W,u.push(T.x,T.y,T.z),f.push(0,S,0),b.x=W*.5+.5,b.y=X*.5*S+.5,p.push(b.x,b.y),g++}for(let N=0;N<s;N++){let H=M+N,V=L+N;x===!0?h.push(V,V+1,H):h.push(V+1,V,H),A+=3}c.addGroup(d,A,x===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class i extends Ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ta=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let v=new P,x=new P,M=new P;for(let b=0;b<e.length;b+=3)p(e[b+0],v),p(e[b+1],x),p(e[b+2],M),l(v,x,M,w)}function l(w,v,x,M){let b=M+1,T=[];for(let A=0;A<=b;A++){T[A]=[];let y=w.clone().lerp(x,A/b),S=v.clone().lerp(x,A/b),L=b-A;for(let N=0;N<=L;N++)N===0&&A===b?T[A][N]=y:T[A][N]=y.clone().lerp(S,N/L)}for(let A=0;A<b;A++)for(let y=0;y<2*(b-A)-1;y++){let S=Math.floor(y/2);y%2===0?(f(T[A][S+1]),f(T[A+1][S]),f(T[A][S])):(f(T[A][S+1]),f(T[A+1][S+1]),f(T[A+1][S]))}}function c(w){let v=new P;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(w),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let w=new P;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let x=m(w)/2/Math.PI+.5,M=d(w)/Math.PI+.5;o.push(x,1-M)}g(),u()}function u(){for(let w=0;w<o.length;w+=6){let v=o[w+0],x=o[w+2],M=o[w+4],b=Math.max(v,x,M),T=Math.min(v,x,M);b>.9&&T<.1&&(v<.2&&(o[w+0]+=1),x<.2&&(o[w+2]+=1),M<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function p(w,v){let x=w*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let w=new P,v=new P,x=new P,M=new P,b=new ft,T=new ft,A=new ft;for(let y=0,S=0;y<r.length;y+=9,S+=6){w.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),M.copy(w).add(v).add(x).divideScalar(3);let L=m(M);_(b,S+0,w,L),_(T,S+2,v,L),_(A,S+4,x,L)}}function _(w,v,x,M){M<0&&w.x===1&&(o[v]=w.x-1),x.x===0&&x.z===0&&(o[v]=M/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},kr=class i extends ta{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ft:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new le;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Yt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Yt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ea=class extends Hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bo=new P,mc=new Xc,gc=new Xc,_c=new Xc,zs=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),mc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),gc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),_c.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),gc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),_c.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(mc.calc(l),gc.calc(l),_c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function iu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function qf(i,t){let e=1-i;return e*e*t}function Yf(i,t){return 2*(1-i)*i*t}function Zf(i,t){return i*i*t}function br(i,t,e,n){return qf(i,t)+Yf(i,e)+Zf(i,n)}function Jf(i,t){let e=1-i;return e*e*e*t}function Kf(i,t){let e=1-i;return 3*e*e*i*t}function jf(i,t){return 3*(1-i)*i*i*t}function Qf(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return Jf(i,t)+Kf(i,e)+jf(i,n)+Qf(i,s)}var na=class extends Dn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ia=class extends Dn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Dn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Dn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Dn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Dn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(iu(a,l.x,c.x,h.x,u.x),iu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},tp=Object.freeze({__proto__:null,ArcCurve:ea,CatmullRomCurve3:zs,CubicBezierCurve:na,CubicBezierCurve3:ia,EllipseCurve:Hr,LineCurve:sa,LineCurve3:ra,QuadraticBezierCurve:oa,QuadraticBezierCurve3:Vr,SplineCurve:aa});var gn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let w=d*f-o;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-w,0),_.push(0,0,1),m.push(v/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let v=w+c*d,x=w+c*(d+1),M=w+1+c*(d+1),b=w+1+c*d;p.push(v,x,b),p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gr=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){let w=[],v=d/n,x=0;d===0&&o===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let b=M/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(b+x,1-v),w.push(c++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){let v=h[d][w+1],x=h[d][w],M=h[d+1][w],b=h[d+1][w+1];(d!==0||o>0)&&p.push(v,x,b),(d!==n-1||l<Math.PI)&&p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class i extends Ee{constructor(t=new Vr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ft,h=new P,u=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(p,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),w(),d()}function m(v){h=t.getPointAt(v/e,h);let x=o.normals[v],M=o.binormals[v];for(let b=0;b<=s;b++){let T=b/s*Math.PI*2,A=Math.sin(T),y=-Math.cos(T);l.x=y*x.x+A*M.x,l.y=y*x.y+A*M.y,l.z=y*x.z+A*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let M=(s+1)*(v-1)+(x-1),b=(s+1)*v+(x-1),T=(s+1)*v+x,A=(s+1)*(v-1)+x;g.push(M,b,A),g.push(b,T,A)}}function w(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xr=class extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $r=class extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},la=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ca=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ha=class extends es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,a=2*e-n;break;case bc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:o=t,l=2*n-e;break;case bc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+w*o[c+M]+v*o[l+M]+x*o[u+M];return r}},ua=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},da=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zo(e,this.TimeBufferType),this.values=zo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zo(t.times,Array),values:zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case Wo:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Wo;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ep(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Wo;var Pi=class extends An{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=wr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends An{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=wr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="vector";var _a=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gu=new _a,xa=class{constructor(t){this.manager=t!==void 0?t:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ns=class extends ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xc=new le,su=new P,ru=new P,va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ou=new le,vr=new P,vc=new P,Ec=class extends va{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(vr),vc.copy(n.position),vc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vc),n.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou,n.coordinateSystem,n.reversedDepth)}},Yr=class extends ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ec}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},is=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends va{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ya=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Zr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var $c="\\[\\]\\.:\\/",np=new RegExp("["+$c+"]","g"),qc="[^"+$c+"]",ip="[^"+$c.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",qc),rp=/(WCOD+)?/.source.replace("WCOD",ip),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),lp=new RegExp("^"+sp+rp+op+ap+"$"),cp=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Ac;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _v=new Float32Array(1);var ei=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Jr=class extends Qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Yc(i,t,e,n){let s=hp(n);switch(e){case Oc:return i*t;case Va:return i*t/s.components*s.byteLength;case Ga:return i*t/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case Wa:return i*t*2/s.components*s.byteLength;case Bc:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Xa:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(t,8)/4;case $a:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(i){switch(i){case qn:case Dc:return{byteLength:1,components:1};case Vs:case Uc:case _n:return{byteLength:2,components:1};case ka:case Ha:return{byteLength:2,components:4};case Fi:case za:case Yn:return{byteLength:4,components:1};case Nc:case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _p(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,X0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:xp,alphahash_pars_fragment:vp,alphamap_fragment:yp,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Ip,iridescence_fragment:Pp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:kp,common:Hp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:$p,emissivemap_pars_fragment:qp,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:_m,lights_fragment_maps:xm,lights_fragment_end:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Um,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:$m,premultiplied_alpha_fragment:qm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:o0,specularmap_fragment:a0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:d0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:_0,background_frag:x0,backgroundCube_vert:v0,backgroundCube_frag:y0,cube_vert:M0,cube_frag:b0,depth_vert:S0,depth_frag:w0,distanceRGBA_vert:E0,distanceRGBA_frag:T0,equirect_vert:A0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:I0,meshbasic_vert:P0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:U0,meshmatcap_vert:N0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:B0,meshphong_vert:z0,meshphong_frag:k0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:X0,points_frag:$0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:J0},gt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ii={basic:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:sn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:sn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:sn([gt.points,gt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:sn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:sn([gt.common,gt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:sn([gt.sprite,gt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:sn([gt.common,gt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:sn([gt.lights,gt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ii.physical={uniforms:sn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Ml={r:0,b:0,g:0},as=new mn,K0=new le;function j0(i,t,e,n,s,r,o){let a=new pt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1,M=g(v);M===null?d(a,l):M&&M.isColor&&(d(M,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===jr)?(h===void 0&&(h=new Et(new me(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:os(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(x.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(as)),h.material.toneMapped=ne.getTransfer(M.colorSpace)!==ae,(u!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Et(new gn(2,2),new ye({name:"BackgroundMaterial",uniforms:os(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ne.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,x){v.getRGB(Ml,Wc(i)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,x,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,d(a,l)},render:_,addToRenderList:m,dispose:w}}function Q0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,L,N,H,V){let W=!1,X=u(H,N,L);r!==X&&(r=X,c(r.object)),W=p(S,H,N,V),W&&g(S,H,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(S,L,N,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,N){let H=N.wireframe===!0,V=n[S.id];V===void 0&&(V={},n[S.id]=V);let W=V[L.id];W===void 0&&(W={},V[L.id]=W);let X=W[H];return X===void 0&&(X=f(l()),W[H]=X),X}function f(S){let L=[],N=[],H=[];for(let V=0;V<e;V++)L[V]=0,N[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,L,N,H){let V=r.attributes,W=L.attributes,X=0,rt=N.getAttributes();for(let $ in rt)if(rt[$].location>=0){let yt=V[$],Ct=W[$];if(Ct===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(Ct=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(Ct=S.instanceColor)),yt===void 0||yt.attribute!==Ct||Ct&&yt.data!==Ct.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(S,L,N,H){let V={},W=L.attributes,X=0,rt=N.getAttributes();for(let $ in rt)if(rt[$].location>=0){let yt=W[$];yt===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));let Ct={};Ct.attribute=yt,yt&&yt.data&&(Ct.data=yt.data),V[$]=Ct,X++}r.attributes=V,r.attributesNum=X,r.index=H}function _(){let S=r.newAttributes;for(let L=0,N=S.length;L<N;L++)S[L]=0}function m(S){d(S,0)}function d(S,L){let N=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;N[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),V[S]!==L&&(i.vertexAttribDivisor(S,L),V[S]=L)}function w(){let S=r.newAttributes,L=r.enabledAttributes;for(let N=0,H=L.length;N<H;N++)L[N]!==S[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function v(S,L,N,H,V,W,X){X===!0?i.vertexAttribIPointer(S,L,N,V,W):i.vertexAttribPointer(S,L,N,H,V,W)}function x(S,L,N,H){_();let V=H.attributes,W=N.getAttributes(),X=L.defaultAttributeValues;for(let rt in W){let $=W[rt];if($.location>=0){let ut=V[rt];if(ut===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ut!==void 0){let yt=ut.normalized,Ct=ut.itemSize,qt=t.get(ut);if(qt===void 0)continue;let oe=qt.buffer,he=qt.type,jt=qt.bytesPerElement,nt=he===i.INT||he===i.UNSIGNED_INT||ut.gpuType===za;if(ut.isInterleavedBufferAttribute){let st=ut.data,bt=st.stride,Ft=ut.offset;if(st.isInstancedInterleavedBuffer){for(let Rt=0;Rt<$.locationSize;Rt++)d($.location+Rt,st.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<$.locationSize;Rt++)m($.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Rt=0;Rt<$.locationSize;Rt++)v($.location+Rt,Ct/$.locationSize,he,yt,bt*jt,(Ft+Ct/$.locationSize*Rt)*jt,nt)}else{if(ut.isInstancedBufferAttribute){for(let st=0;st<$.locationSize;st++)d($.location+st,ut.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let st=0;st<$.locationSize;st++)m($.location+st);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let st=0;st<$.locationSize;st++)v($.location+st,Ct/$.locationSize,he,yt,Ct*jt,Ct/$.locationSize*st*jt,nt)}}else if(X!==void 0){let yt=X[rt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv($.location,yt);break;case 3:i.vertexAttrib3fv($.location,yt);break;case 4:i.vertexAttrib4fv($.location,yt);break;default:i.vertexAttrib1fv($.location,yt)}}}}w()}function M(){A();for(let S in n){let L=n[S];for(let N in L){let H=L[N];for(let V in H)h(H[V].object),delete H[V];delete L[N]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let N in L){let H=L[N];for(let V in H)h(H[V].object),delete H[V];delete L[N]}delete n[S.id]}function T(S){for(let L in n){let N=n[L];if(N[S.id]===void 0)continue;let H=N[S.id];for(let V in H)h(H[V].object),delete H[V];delete N[S.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function tg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===_n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Yn&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:M,maxSamples:b}}function ng(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,v=w*4,x=d.clippingState||null;l.value=x,x=h(g,f,v,p);for(let M=0;M!==v;++M)x[M]=e[M];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function ig(i){let t=new WeakMap;function e(o,a){return a===Fa?o.mapping=ss:a===Oa&&(o.mapping=rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fa||a===Oa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ys=4,Wu=[.125,.215,.35,.446,.526,.582],hs=20,Zc=new is,Xu=new pt,Jc=null,Kc=0,jc=0,Qc=!1,cs=(1+Math.sqrt(5))/2,qs=1/cs,$u=[new P(-cs,qs,0),new P(cs,qs,0),new P(-qs,0,cs),new P(qs,0,cs),new P(0,cs,-qs),new P(0,cs,qs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],sg=new P,Oi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=sg}=r;Jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jc,Kc,jc),this._renderer.xr.enabled=Qc,t.scissorTest=!1,bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:_n,format:Nn,colorSpace:ji,depthBuffer:!1},s=qu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,t,e)}return s}_compileMaterial(t){let e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,Zc)}_sceneToCubeUV(t,e,n,s,r){let l=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Xu),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Tn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),m=new Et(new me,_),d=!1,w=t.background;w?w.isColor&&(_.color.copy(w),t.background=null,d=!0):(_.color.copy(Xu),d=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;bl(s,x*M,v>2?M:0,M,M),u.setRenderTarget(s),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Zc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$u[(s-r-1)%$u.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*hs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let d=[],w=0;for(let T=0;T<hs;++T){let A=T/_,y=Math.exp(-A*A/2);d.push(y),T===0?w+=y:T<m&&(w+=2*y)}for(let T=0;T<d.length;T++)d[T]=d[T]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[s],M=3*x*(s>v-Ys?s-v+Ys:0),b=4*(this._cubeSize-x);bl(e,M,b,3*x,2*x),l.setRenderTarget(e),l.render(u,Zc)}};function rg(i){let t=[],e=[],n=[],s=i,r=i-Ys+1+Wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ys?l=Wu[o-i+Ys-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,w=new Float32Array(_*g*p),v=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let b=0;b<p;b++){let T=b%3*2/3-1,A=b>2?0:-1,y=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];w.set(y,_*g*b),v.set(f,m*g*b);let S=[b,b,b,b,b,b];x.set(S,d*g*b)}let M=new Ee;M.setAttribute("position",new $e(w,_)),M.setAttribute("uv",new $e(v,m)),M.setAttribute("faceIndex",new $e(x,d)),t.push(M),s>Ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qu(i,t,e){let n=new qe(i,t,e);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function og(i,t,e){let n=new Float32Array(hs),s=new P(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Yu(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Zu(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function ag(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fa||l===Oa,h=l===ss||l===rs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Oi(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Oi(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let v=0,x=w.length;v<x;v+=3){let M=w[v+0],b=w[v+1],T=w[v+2];f.push(M,b,b,T,T,M)}}else if(g!==void 0){let w=g.array;_=g.version;for(let v=0,x=w.length/3-1;v<x;v+=3){let M=v+0,b=v+1,T=v+2;f.push(M,b,b,T,T,M)}}else return;let m=new(Gc(f)?Pr:Ir)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*_[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ug(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*M*4*u),T=new Rr(b,x,M,u);T.type=Yn,T.needsUpdate=!0;let A=v*4;for(let S=0;S<u;S++){let L=m[S],N=d[S],H=w[S],V=x*M*4*S;for(let W=0;W<L.count;W++){let X=W*A;p===!0&&(s.fromBufferAttribute(L,W),b[V+X+0]=s.x,b[V+X+1]=s.y,b[V+X+2]=s.z,b[V+X+3]=0),g===!0&&(s.fromBufferAttribute(N,W),b[V+X+4]=s.x,b[V+X+5]=s.y,b[V+X+6]=s.z,b[V+X+7]=0),_===!0&&(s.fromBufferAttribute(H,W),b[V+X+8]=s.x,b[V+X+9]=s.y,b[V+X+10]=s.z,b[V+X+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new ft(x,M)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var pd=new hn,Ju=new Fr(1,1),md=new Rr,gd=new qo,_d=new Dr,Ku=[],ju=[],Qu=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function Js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),He(e,n)}}function vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),He(e,n)}}function yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),He(e,n)}}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ju.compareFunction=kc,r=Ju):r=pd,e.setTexture2D(t||r,s)}function Ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function Pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_d,s)}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return bg;case 35668:case 35672:return Sg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ug(i,t){i.uniform1fv(this.addr,t)}function Ng(i,t){let e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function Fg(i,t){let e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function Og(i,t){let e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function Bg(i,t){let e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zg(i,t){let e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kg(i,t){let e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hg(i,t){i.uniform1iv(this.addr,t)}function Vg(i,t){i.uniform2iv(this.addr,t)}function Gg(i,t){i.uniform3iv(this.addr,t)}function Wg(i,t){i.uniform4iv(this.addr,t)}function Xg(i,t){i.uniform1uiv(this.addr,t)}function $g(i,t){i.uniform2uiv(this.addr,t)}function qg(i,t){i.uniform3uiv(this.addr,t)}function Yg(i,t){i.uniform4uiv(this.addr,t)}function Zg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pd,r[o])}function Jg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gd,r[o])}function Kg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_d,r[o])}function jg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||md,r[o])}function Qg(i){switch(i){case 5126:return Ug;case 35664:return Ng;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return $g;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}var eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dg(e.type)}},nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function nd(i,t){i.seq.push(t),i.map[t.id]=t}function t_(i,t,e){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),o=th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nd(e,c===void 0?new eh(a,i,t):new nh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ih(a),nd(e,u)),e=u}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function id(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var e_=37297,n_=0;function i_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sd=new $t;function s_(i){ne._getMatrix(sd,ne.workingColorSpace,i);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i_(i.getShaderSource(t),a)}else return r}function r_(i,t){let e=s_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o_(i,t){let e;switch(t){case Ia:e="Linear";break;case Pa:e="Reinhard";break;case La:e="Cineon";break;case Hs:e="ACESFilmic";break;case Ua:e="AgX";break;case Na:e="Neutral";break;case Da:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new P;function a_(){ne.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function c_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function so(i){return i!==""}function od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(u_,f_)}var d_=new Map;function f_(i,t){let e=Jt[t];if(e===void 0){let n=d_.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sh(e)}var p_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(i){return i.replace(p_,m_)}function m_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function g_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ma?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function __(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function v_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ca:t="ENVMAP_BLENDING_MULTIPLY";break;case Au:t="ENVMAP_BLENDING_MIX";break;case Ru:t="ENVMAP_BLENDING_ADD";break}return t}function y_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function M_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g_(e),c=__(e),h=x_(e),u=v_(e),f=y_(e),p=l_(e),g=c_(r),_=s.createProgram(),m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(so).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(so).join(`
`),d.length>0&&(d+=`
`)):(m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),d=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==xi?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,r_("linearToOutputTexel",e.outputColorSpace),a_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),o=sh(o),o=od(o,e),o=ad(o,e),a=sh(a),a=od(a,e),a=ad(a,e),o=ld(o),a=ld(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=w+m+o,x=w+d+a,M=id(s,s.VERTEX_SHADER,v),b=id(s,s.FRAGMENT_SHADER,x);s.attachShader(_,M),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(b)||"",W=N.trim(),X=H.trim(),rt=V.trim(),$=!0,ut=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,b);else{let yt=rd(s,M,"vertex"),Ct=rd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+yt+`
`+Ct)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||rt==="")&&(ut=!1);ut&&(L.diagnostics={runnable:$,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:rt,prefix:d}})}s.deleteShader(M),s.deleteShader(b),A=new Zs(s,_),y=h_(s,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,e_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=b,this}var b_=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oh(t),e.set(t,n)),n}},oh=class{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}};function S_(i,t,e,n,s,r,o){let a=new Cr,l=new rh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,L,N,H){let V=N.fog,W=H.geometry,X=y.isMeshStandardMaterial?N.environment:null,rt=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),$=rt&&rt.mapping===jr?rt.image.height:null,ut=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=yt!==void 0?yt.length:0,qt=0;W.morphAttributes.position!==void 0&&(qt=1),W.morphAttributes.normal!==void 0&&(qt=2),W.morphAttributes.color!==void 0&&(qt=3);let oe,he,jt,nt;if(ut){let Ht=ii[ut];oe=Ht.vertexShader,he=Ht.fragmentShader}else oe=y.vertexShader,he=y.fragmentShader,l.update(y),jt=l.getVertexShaderID(y),nt=l.getFragmentShaderID(y);let st=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Ft=H.isInstancedMesh===!0,Rt=H.isBatchedMesh===!0,Gt=!!y.map,Ce=!!y.matcap,D=!!rt,se=!!y.aoMap,kt=!!y.lightMap,Nt=!!y.bumpMap,wt=!!y.normalMap,Qt=!!y.displacementMap,mt=!!y.emissiveMap,zt=!!y.metalnessMap,we=!!y.roughnessMap,Lt=y.anisotropy>0,I=y.clearcoat>0,E=y.dispersion>0,G=y.iridescence>0,J=y.sheen>0,ot=y.transmission>0,Z=Lt&&!!y.anisotropyMap,Pt=I&&!!y.clearcoatMap,dt=I&&!!y.clearcoatNormalMap,C=I&&!!y.clearcoatRoughnessMap,z=G&&!!y.iridescenceMap,F=G&&!!y.iridescenceThicknessMap,O=J&&!!y.sheenColorMap,Q=J&&!!y.sheenRoughnessMap,et=!!y.specularMap,K=!!y.specularColorMap,xt=!!y.specularIntensityMap,U=ot&&!!y.transmissionMap,tt=ot&&!!y.thicknessMap,it=!!y.gradientMap,ct=!!y.alphaMap,at=y.alphaTest>0,j=!!y.alphaHash,St=!!y.extensions,At=xi;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(At=i.toneMapping);let ie={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:he,defines:y.defines,customVertexShaderID:jt,customFragmentShaderID:nt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Rt,batchingColor:Rt&&H._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&H.instanceColor!==null,instancingMorph:Ft&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ji,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:Ce,envMap:D,envMapMode:D&&rt.mapping,envMapCubeUVHeight:$,aoMap:se,lightMap:kt,bumpMap:Nt,normalMap:wt,displacementMap:f&&Qt,emissiveMap:mt,normalMapObjectSpace:wt&&y.normalMapType===Lu,normalMapTangentSpace:wt&&y.normalMapType===yl,metalnessMap:zt,roughnessMap:we,anisotropy:Lt,anisotropyMap:Z,clearcoat:I,clearcoatMap:Pt,clearcoatNormalMap:dt,clearcoatRoughnessMap:C,dispersion:E,iridescence:G,iridescenceMap:z,iridescenceThicknessMap:F,sheen:J,sheenColorMap:O,sheenRoughnessMap:Q,specularMap:et,specularColorMap:K,specularIntensityMap:xt,transmission:ot,transmissionMap:U,thicknessMap:tt,gradientMap:it,opaque:y.transparent===!1&&y.blending===pi&&y.alphaToCoverage===!1,alphaMap:ct,alphaTest:at,alphaHash:j,combine:y.combine,mapUv:Gt&&_(y.map.channel),aoMapUv:se&&_(y.aoMap.channel),lightMapUv:kt&&_(y.lightMap.channel),bumpMapUv:Nt&&_(y.bumpMap.channel),normalMapUv:wt&&_(y.normalMap.channel),displacementMapUv:Qt&&_(y.displacementMap.channel),emissiveMapUv:mt&&_(y.emissiveMap.channel),metalnessMapUv:zt&&_(y.metalnessMap.channel),roughnessMapUv:we&&_(y.roughnessMap.channel),anisotropyMapUv:Z&&_(y.anisotropyMap.channel),clearcoatMapUv:Pt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:F&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:O&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&_(y.sheenRoughnessMap.channel),specularMapUv:et&&_(y.specularMap.channel),specularColorMapUv:K&&_(y.specularColorMap.channel),specularIntensityMapUv:xt&&_(y.specularIntensityMap.channel),transmissionMapUv:U&&_(y.transmissionMap.channel),thicknessMapUv:tt&&_(y.thicknessMap.channel),alphaMapUv:ct&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(wt||Lt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(Gt||ct),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:H.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:qt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===ae,decodeVideoTextureEmissive:mt&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Un,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:St&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&y.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function d(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(w(S,y),v(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function w(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let S=g[y.type],L;if(S){let N=ii[S];L=Zn.clone(N.uniforms)}else L=y.uniforms;return L}function M(y,S){let L;for(let N=0,H=h.length;N<H;N++){let V=h[N];if(V.cacheKey===S){L=V,++L.usedTimes;break}}return L===void 0&&(L=new M_(i,S,y,r),h.push(L)),L}function b(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:A}}function w_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function E_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ud(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||E_),n.length>1&&n.sort(f||hd),s.length>1&&s.sort(f||hd)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function T_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ud,i.set(n,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new pt};break;case"SpotLight":e={position:new P,direction:new P,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function R_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C_=0;function I_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P_(i){let t=new A_,e=R_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new le,o=new le;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,w=0,v=0,x=0,M=0,b=0,T=0;c.sort(I_);for(let y=0,S=c.length;y<S;y++){let L=c[y],N=L.color,H=L.intensity,V=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=N.r*H,u+=N.g*H,f+=N.b*H;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],H);T++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let rt=L.shadow,$=e.get(L);$.shadowIntensity=rt.intensity,$.shadowBias=rt.bias,$.shadowNormalBias=rt.normalBias,$.shadowRadius=rt.radius,$.shadowMapSize=rt.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=X,p++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(N).multiplyScalar(H),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;let rt=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,rt.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[_]=rt.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=rt.intensity,$.shadowBias=rt.bias,$.shadowNormalBias=rt.normalBias,$.shadowRadius=rt.radius,$.shadowMapSize=rt.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=W,x++}_++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(N).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let rt=L.shadow,$=e.get(L);$.shadowIntensity=rt.intensity,$.shadowBias=rt.bias,$.shadowNormalBias=rt.normalBias,$.shadowRadius=rt.radius,$.shadowMapSize=rt.mapSize,$.shadowCameraNear=rt.camera.near,$.shadowCameraFar=rt.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=X,g++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==w||A.numPointShadows!==v||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=w,A.numPointShadows=v,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=T,n.version=C_++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let v=c[d];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function dd(i){let t=new P_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function L_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(i),t.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`;function N_(i,t,e){let n=new Os,s=new ft,r=new ft,o=new fe,a=new la({depthPacking:Pu}),l=new ca,c={},h=e.maxTextureSize,u={[Gn]:ze,[ze]:Gn,[Un]:Un},f=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:D_,fragmentShader:U_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let d=this.type;this.render=function(b,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let y=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending($n),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=d!==ni&&this.type===ni,V=d===ni&&this.type!==ni;for(let W=0,X=b.length;W<X;W++){let rt=b[W],$=rt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ut=$.getFrameExtents();if(s.multiply(ut),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,$.mapSize.y=r.y)),$.map===null||H===!0||V===!0){let Ct=this.type!==ni?{minFilter:pn,magFilter:pn}:{};$.map!==null&&$.map.dispose(),$.map=new qe(s.x,s.y,Ct),$.map.texture.name=rt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let yt=$.getViewportCount();for(let Ct=0;Ct<yt;Ct++){let qt=$.getViewport(Ct);o.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),N.viewport(o),$.updateMatrices(rt,Ct),n=$.getFrustum(),x(T,A,$.camera,rt,this.type)}$.isPointLightShadow!==!0&&this.type===ni&&w($,A),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,L)};function w(b,T){let A=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qe(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,A,p,_,null)}function v(b,T,A,y){let S=null,L=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=A.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let N=S.uuid,H=T.uuid,V=c[N];V===void 0&&(V={},c[N]=V);let W=V[H];W===void 0&&(W=S.clone(),V[H]=W,T.addEventListener("dispose",M)),S=W}if(S.visible=T.visible,S.wireframe=T.wireframe,y===ni?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=A}return S}function x(b,T,A,y,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===ni)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let H=t.update(b),V=b.material;if(Array.isArray(V)){let W=H.groups;for(let X=0,rt=W.length;X<rt;X++){let $=W[X],ut=V[$.materialIndex];if(ut&&ut.visible){let yt=v(b,ut,y,S);b.onBeforeShadow(i,b,T,A,H,yt,$),i.renderBufferDirect(A,null,H,yt,b,$),b.onAfterShadow(i,b,T,A,H,yt,$)}}}else if(V.visible){let W=v(b,V,y,S);b.onBeforeShadow(i,b,T,A,H,W,null),i.renderBufferDirect(A,null,H,W,b,null),b.onAfterShadow(i,b,T,A,H,W,null)}}let N=b.children;for(let H=0,V=N.length;H<V;H++)x(N[H],T,A,y,S)}function M(b){b.target.removeEventListener("dispose",M);for(let A in c){let y=c[A],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var F_={[ba]:Sa,[wa]:Aa,[Ea]:Ra,[Ki]:Ta,[Sa]:ba,[Aa]:wa,[Ra]:Ea,[Ta]:Ki};function O_(i,t){function e(){let U=!1,tt=new fe,it=null,ct=new fe(0,0,0,0);return{setMask:function(at){it!==at&&!U&&(i.colorMask(at,at,at,at),it=at)},setLocked:function(at){U=at},setClear:function(at,j,St,At,ie){ie===!0&&(at*=At,j*=At,St*=At),tt.set(at,j,St,At),ct.equals(tt)===!1&&(i.clearColor(at,j,St,At),ct.copy(tt))},reset:function(){U=!1,it=null,ct.set(-1,0,0,0)}}}function n(){let U=!1,tt=!1,it=null,ct=null,at=null;return{setReversed:function(j){if(tt!==j){let St=t.get("EXT_clip_control");j?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),tt=j;let At=at;at=null,this.setClear(At)}},getReversed:function(){return tt},setTest:function(j){j?st(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(j){it!==j&&!U&&(i.depthMask(j),it=j)},setFunc:function(j){if(tt&&(j=F_[j]),ct!==j){switch(j){case ba:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=j}},setLocked:function(j){U=j},setClear:function(j){at!==j&&(tt&&(j=1-j),i.clearDepth(j),at=j)},reset:function(){U=!1,it=null,ct=null,at=null,tt=!1}}}function s(){let U=!1,tt=null,it=null,ct=null,at=null,j=null,St=null,At=null,ie=null;return{setTest:function(Ht){U||(Ht?st(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Ht){tt!==Ht&&!U&&(i.stencilMask(Ht),tt=Ht)},setFunc:function(Ht,Xt,ue){(it!==Ht||ct!==Xt||at!==ue)&&(i.stencilFunc(Ht,Xt,ue),it=Ht,ct=Xt,at=ue)},setOp:function(Ht,Xt,ue){(j!==Ht||St!==Xt||At!==ue)&&(i.stencilOp(Ht,Xt,ue),j=Ht,St=Xt,At=ue)},setLocked:function(Ht){U=Ht},setClear:function(Ht){ie!==Ht&&(i.clearStencil(Ht),ie=Ht)},reset:function(){U=!1,tt=null,it=null,ct=null,at=null,j=null,St=null,At=null,ie=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,v=null,x=null,M=null,b=null,T=new pt(0,0,0),A=0,y=!1,S=null,L=null,N=null,H=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,rt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec($)[1]),X=rt>=1):$.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=rt>=2);let ut=null,yt={},Ct=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),oe=new fe().fromArray(Ct),he=new fe().fromArray(qt);function jt(U,tt,it,ct){let at=new Uint8Array(4),j=i.createTexture();i.bindTexture(U,j),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<it;St++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(tt+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return j}let nt={};nt[i.TEXTURE_2D]=jt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Ki),Nt(!1),wt(Rc),st(i.CULL_FACE),se($n);function st(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ft(U,tt){return u[U]!==tt?(i.bindFramebuffer(U,tt),u[U]=tt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=tt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function Rt(U,tt){let it=p,ct=!1;if(U){it=f.get(tt),it===void 0&&(it=[],f.set(tt,it));let at=U.textures;if(it.length!==at.length||it[0]!==i.COLOR_ATTACHMENT0){for(let j=0,St=at.length;j<St;j++)it[j]=i.COLOR_ATTACHMENT0+j;it.length=at.length,ct=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ct=!0);ct&&i.drawBuffers(it)}function Gt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Ce={[Ii]:i.FUNC_ADD,[hu]:i.FUNC_SUBTRACT,[uu]:i.FUNC_REVERSE_SUBTRACT};Ce[du]=i.MIN,Ce[fu]=i.MAX;let D={[pu]:i.ZERO,[mu]:i.ONE,[gu]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[yu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[_u]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Su]:i.CONSTANT_COLOR,[wu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function se(U,tt,it,ct,at,j,St,At,ie,Ht){if(U===$n){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),U!==cu){if(U!==m||Ht!==y){if((d!==Ii||x!==Ii)&&(i.blendEquation(i.FUNC_ADD),d=Ii,x=Ii),Ht)switch(U){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,v=null,M=null,b=null,T.set(0,0,0),A=0,m=U,y=Ht}return}at=at||tt,j=j||it,St=St||ct,(tt!==d||at!==x)&&(i.blendEquationSeparate(Ce[tt],Ce[at]),d=tt,x=at),(it!==w||ct!==v||j!==M||St!==b)&&(i.blendFuncSeparate(D[it],D[ct],D[j],D[St]),w=it,v=ct,M=j,b=St),(At.equals(T)===!1||ie!==A)&&(i.blendColor(At.r,At.g,At.b,ie),T.copy(At),A=ie),m=U,y=!1}function kt(U,tt){U.side===Un?bt(i.CULL_FACE):st(i.CULL_FACE);let it=U.side===ze;tt&&(it=!it),Nt(it),U.blending===pi&&U.transparent===!1?se($n):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ct=U.stencilWrite;a.setTest(ct),ct&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function wt(U){U!==au?(st(i.CULL_FACE),U!==L&&(U===Rc?i.cullFace(i.BACK):U===lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),L=U}function Qt(U){U!==N&&(X&&i.lineWidth(U),N=U)}function mt(U,tt,it){U?(st(i.POLYGON_OFFSET_FILL),(H!==tt||V!==it)&&(i.polygonOffset(tt,it),H=tt,V=it)):bt(i.POLYGON_OFFSET_FILL)}function zt(U){U?st(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function we(U){U===void 0&&(U=i.TEXTURE0+W-1),ut!==U&&(i.activeTexture(U),ut=U)}function Lt(U,tt,it){it===void 0&&(ut===null?it=i.TEXTURE0+W-1:it=ut);let ct=yt[it];ct===void 0&&(ct={type:void 0,texture:void 0},yt[it]=ct),(ct.type!==U||ct.texture!==tt)&&(ut!==it&&(i.activeTexture(it),ut=it),i.bindTexture(U,tt||nt[U]),ct.type=U,ct.texture=tt)}function I(){let U=yt[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(U){oe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Q(U){he.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function et(U,tt){let it=c.get(tt);it===void 0&&(it=new WeakMap,c.set(tt,it));let ct=it.get(U);ct===void 0&&(ct=i.getUniformBlockIndex(tt,U.name),it.set(U,ct))}function K(U,tt){let ct=c.get(tt).get(U);l.get(tt)!==ct&&(i.uniformBlockBinding(tt,ct,U.__bindingPointIndex),l.set(tt,ct))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,yt={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,v=null,x=null,M=null,b=null,T=new pt(0,0,0),A=0,y=!1,S=null,L=null,N=null,H=null,V=null,oe.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:bt,bindFramebuffer:Ft,drawBuffers:Rt,useProgram:Gt,setBlending:se,setMaterial:kt,setFlipSided:Nt,setCullFace:wt,setLineWidth:Qt,setPolygonOffset:mt,setScissorTest:zt,activeTexture:we,bindTexture:Lt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:z,texImage3D:F,updateUBOMapping:et,uniformBlockBinding:K,texStorage2D:dt,texStorage3D:C,texSubImage2D:J,texSubImage3D:ot,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pt,scissor:O,viewport:Q,reset:xt}}function B_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return p?new OffscreenCanvas(I,E):Ar("canvas")}function _(I,E,G){let J=1,ot=Lt(I);if((ot.width>G||ot.height>G)&&(J=G/Math.max(ot.width,ot.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(J*ot.width),Pt=Math.floor(J*ot.height);u===void 0&&(u=g(Z,Pt));let dt=E?g(Z,Pt):u;return dt.width=Z,dt.height=Pt,dt.getContext("2d").drawImage(I,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Z+"x"+Pt+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,E,G,J,ot=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=E;if(E===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let Pt=ot?Er:ne.getTransfer(J);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Pt===ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(I,E){let G;return I?E===null||E===Fi||E===Gs?G=i.DEPTH24_STENCIL8:E===Yn?G=i.DEPTH32F_STENCIL8:E===Vs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Fi||E===Gs?G=i.DEPTH_COMPONENT24:E===Yn?G=i.DEPTH_COMPONENT32F:E===Vs&&(G=i.DEPTH_COMPONENT16),G}function M(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==pn&&I.minFilter!==Wn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function b(I){let E=I.target;E.removeEventListener("dispose",b),A(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),S(E)}function A(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,J=f.get(G);if(J){let ot=J[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&y(I),Object.keys(J).length===0&&f.delete(G)}n.remove(I)}function y(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,J=f.get(G);delete J[E.__cacheKey],o.memory.textures--}function S(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let ot=0;ot<E.__webglFramebuffer[J].length;ot++)i.deleteFramebuffer(E.__webglFramebuffer[J][ot]);else i.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)i.deleteFramebuffer(E.__webglFramebuffer[J]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let J=0,ot=G.length;J<ot;J++){let Z=n.get(G[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(I)}let L=0;function N(){L=0}function H(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function V(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function W(I,E){let G=n.get(I);if(I.isVideoTexture&&zt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function X(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){nt(G,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function rt(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){nt(G,I,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function $(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){st(G,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let ut={[Is]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},yt={[pn]:i.NEAREST,[Cu]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},Ct={[Du]:i.NEVER,[zu]:i.ALWAYS,[Uu]:i.LESS,[kc]:i.LEQUAL,[Nu]:i.EQUAL,[Bu]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function qt(I,E){if(E.type===Yn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Wn||E.magFilter===Ba||E.magFilter===Qr||E.magFilter===Ni||E.minFilter===Wn||E.minFilter===Ba||E.minFilter===Qr||E.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ut[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ut[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ut[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,yt[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,yt[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pn||E.minFilter!==Qr&&E.minFilter!==Ni||E.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function oe(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",b));let J=E.source,ot=f.get(J);ot===void 0&&(ot={},f.set(J,ot));let Z=V(E);if(Z!==I.__cacheKey){ot[Z]===void 0&&(ot[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ot[Z].usedTimes++;let Pt=ot[I.__cacheKey];Pt!==void 0&&(ot[I.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(E)),I.__cacheKey=Z,I.__webglTexture=ot[Z].texture}return G}function he(I,E,G){return Math.floor(Math.floor(I/G)/E)}function jt(I,E,G,J){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,J,E.data);else{Z.sort((F,O)=>F.start-O.start);let Pt=0;for(let F=1;F<Z.length;F++){let O=Z[Pt],Q=Z[F],et=O.start+O.count,K=he(Q.start,E.width,4),xt=he(O.start,E.width,4);Q.start<=et+1&&K===xt&&he(Q.start+Q.count-1,E.width,4)===K?O.count=Math.max(O.count,Q.start+Q.count-O.start):(++Pt,Z[Pt]=Q)}Z.length=Pt+1;let dt=i.getParameter(i.UNPACK_ROW_LENGTH),C=i.getParameter(i.UNPACK_SKIP_PIXELS),z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let F=0,O=Z.length;F<O;F++){let Q=Z[F],et=Math.floor(Q.start/4),K=Math.ceil(Q.count/4),xt=et%E.width,U=Math.floor(et/E.width),tt=K,it=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,xt,U,tt,it,G,J,E.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,C),i.pixelStorei(i.UNPACK_SKIP_ROWS,z)}}function nt(I,E,G){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);let ot=oe(I,E),Z=E.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+G);let Pt=n.get(Z);if(Z.version!==Pt.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let dt=ne.getPrimaries(ne.workingColorSpace),C=E.colorSpace===vi?null:ne.getPrimaries(E.colorSpace),z=E.colorSpace===vi||dt===C?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let F=_(E.image,!1,s.maxTextureSize);F=we(E,F);let O=r.convert(E.format,E.colorSpace),Q=r.convert(E.type),et=v(E.internalFormat,O,Q,E.colorSpace,E.isVideoTexture);qt(J,E);let K,xt=E.mipmaps,U=E.isVideoTexture!==!0,tt=Pt.__version===void 0||ot===!0,it=Z.dataReady,ct=M(E,F);if(E.isDepthTexture)et=x(E.format===Ws,E.type),tt&&(U?e.texStorage2D(i.TEXTURE_2D,1,et,F.width,F.height):e.texImage2D(i.TEXTURE_2D,0,et,F.width,F.height,0,O,Q,null));else if(E.isDataTexture)if(xt.length>0){U&&tt&&e.texStorage2D(i.TEXTURE_2D,ct,et,xt[0].width,xt[0].height);for(let at=0,j=xt.length;at<j;at++)K=xt[at],U?it&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,O,Q,K.data):e.texImage2D(i.TEXTURE_2D,at,et,K.width,K.height,0,O,Q,K.data);E.generateMipmaps=!1}else U?(tt&&e.texStorage2D(i.TEXTURE_2D,ct,et,F.width,F.height),it&&jt(E,F,O,Q)):e.texImage2D(i.TEXTURE_2D,0,et,F.width,F.height,0,O,Q,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,et,xt[0].width,xt[0].height,F.depth);for(let at=0,j=xt.length;at<j;at++)if(K=xt[at],E.format!==Nn)if(O!==null)if(U){if(it)if(E.layerUpdates.size>0){let St=Yc(K.width,K.height,E.format,E.type);for(let At of E.layerUpdates){let ie=K.data.subarray(At*St/K.data.BYTES_PER_ELEMENT,(At+1)*St/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,At,K.width,K.height,1,O,ie)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,F.depth,O,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,et,K.width,K.height,F.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?it&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,F.depth,O,Q,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,et,K.width,K.height,F.depth,0,O,Q,K.data)}else{U&&tt&&e.texStorage2D(i.TEXTURE_2D,ct,et,xt[0].width,xt[0].height);for(let at=0,j=xt.length;at<j;at++)K=xt[at],E.format!==Nn?O!==null?U?it&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,O,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,et,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?it&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,O,Q,K.data):e.texImage2D(i.TEXTURE_2D,at,et,K.width,K.height,0,O,Q,K.data)}else if(E.isDataArrayTexture)if(U){if(tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,et,F.width,F.height,F.depth),it)if(E.layerUpdates.size>0){let at=Yc(F.width,F.height,E.format,E.type);for(let j of E.layerUpdates){let St=F.data.subarray(j*at/F.data.BYTES_PER_ELEMENT,(j+1)*at/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,F.width,F.height,1,O,Q,St)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,O,Q,F.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,F.width,F.height,F.depth,0,O,Q,F.data);else if(E.isData3DTexture)U?(tt&&e.texStorage3D(i.TEXTURE_3D,ct,et,F.width,F.height,F.depth),it&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,O,Q,F.data)):e.texImage3D(i.TEXTURE_3D,0,et,F.width,F.height,F.depth,0,O,Q,F.data);else if(E.isFramebufferTexture){if(tt)if(U)e.texStorage2D(i.TEXTURE_2D,ct,et,F.width,F.height);else{let at=F.width,j=F.height;for(let St=0;St<ct;St++)e.texImage2D(i.TEXTURE_2D,St,et,at,j,0,O,Q,null),at>>=1,j>>=1}}else if(xt.length>0){if(U&&tt){let at=Lt(xt[0]);e.texStorage2D(i.TEXTURE_2D,ct,et,at.width,at.height)}for(let at=0,j=xt.length;at<j;at++)K=xt[at],U?it&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,O,Q,K):e.texImage2D(i.TEXTURE_2D,at,et,O,Q,K);E.generateMipmaps=!1}else if(U){if(tt){let at=Lt(F);e.texStorage2D(i.TEXTURE_2D,ct,et,at.width,at.height)}it&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,O,Q,F)}else e.texImage2D(i.TEXTURE_2D,0,et,O,Q,F);m(E)&&d(J),Pt.__version=Z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function st(I,E,G){if(E.image.length!==6)return;let J=oe(I,E),ot=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let Z=n.get(ot);if(ot.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let Pt=ne.getPrimaries(ne.workingColorSpace),dt=E.colorSpace===vi?null:ne.getPrimaries(E.colorSpace),C=E.colorSpace===vi||Pt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let z=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,O=[];for(let j=0;j<6;j++)!z&&!F?O[j]=_(E.image[j],!0,s.maxCubemapSize):O[j]=F?E.image[j].image:E.image[j],O[j]=we(E,O[j]);let Q=O[0],et=r.convert(E.format,E.colorSpace),K=r.convert(E.type),xt=v(E.internalFormat,et,K,E.colorSpace),U=E.isVideoTexture!==!0,tt=Z.__version===void 0||J===!0,it=ot.dataReady,ct=M(E,Q);qt(i.TEXTURE_CUBE_MAP,E);let at;if(z){U&&tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,xt,Q.width,Q.height);for(let j=0;j<6;j++){at=O[j].mipmaps;for(let St=0;St<at.length;St++){let At=at[St];E.format!==Nn?et!==null?U?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,At.width,At.height,et,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,xt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,0,0,At.width,At.height,et,K,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St,xt,At.width,At.height,0,et,K,At.data)}}}else{if(at=E.mipmaps,U&&tt){at.length>0&&ct++;let j=Lt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,xt,j.width,j.height)}for(let j=0;j<6;j++)if(F){U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,O[j].width,O[j].height,et,K,O[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,xt,O[j].width,O[j].height,0,et,K,O[j].data);for(let St=0;St<at.length;St++){let ie=at[St].image[j].image;U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,ie.width,ie.height,et,K,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,xt,ie.width,ie.height,0,et,K,ie.data)}}else{U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,et,K,O[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,xt,et,K,O[j]);for(let St=0;St<at.length;St++){let At=at[St];U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,0,0,et,K,At.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,St+1,xt,et,K,At.image[j])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),Z.__version=ot.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function bt(I,E,G,J,ot,Z){let Pt=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),C=v(G.internalFormat,Pt,dt,G.colorSpace),z=n.get(E),F=n.get(G);if(F.__renderTarget=E,!z.__hasExternalTextures){let O=Math.max(1,E.width>>Z),Q=Math.max(1,E.height>>Z);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,Z,C,O,Q,E.depth,0,Pt,dt,null):e.texImage2D(ot,Z,C,O,Q,0,Pt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ot,F.__webglTexture,0,Qt(E)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ot,F.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let J=E.depthTexture,ot=J&&J.isDepthTexture?J.type:null,Z=x(E.stencilBuffer,ot),Pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Qt(E);mt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,I)}else{let J=E.textures;for(let ot=0;ot<J.length;ot++){let Z=J[ot],Pt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),C=v(Z.internalFormat,Pt,dt,Z.colorSpace),z=Qt(E);G&&mt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,C,E.width,E.height):mt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,C,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,C,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);let ot=J.__webglTexture,Z=Qt(E);if(E.depthTexture.format===Ps)mt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(E.depthTexture.format===Ws)mt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Gt(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",ot)};J.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=J}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?Rt(E.__webglFramebuffer[0],I):Rt(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=i.createRenderbuffer(),Ft(E.__webglDepthbuffer[J],I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Z)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ft(E.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(I,E,G){let J=n.get(I);E!==void 0&&bt(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Gt(I)}function D(I){let E=I.texture,G=n.get(I),J=n.get(E);I.addEventListener("dispose",T);let ot=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Pt=ot.length>1;if(Pt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let C=0;C<E.mipmaps.length;C++)G.__webglFramebuffer[dt][C]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let dt=0,C=ot.length;dt<C;dt++){let z=n.get(ot[dt]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&mt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){let C=ot[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);let z=r.convert(C.format,C.colorSpace),F=r.convert(C.type),O=v(C.internalFormat,z,F,C.colorSpace,I.isXRRenderTarget===!0),Q=Qt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),qt(i.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let C=0;C<E.mipmaps.length;C++)bt(G.__webglFramebuffer[dt][C],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,C);else bt(G.__webglFramebuffer[dt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let dt=0,C=ot.length;dt<C;dt++){let z=ot[dt],F=n.get(z),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,F.__webglTexture),qt(O,z),bt(G.__webglFramebuffer,I,z,i.COLOR_ATTACHMENT0+dt,O,0),m(z)&&d(O)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),qt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let C=0;C<E.mipmaps.length;C++)bt(G.__webglFramebuffer[C],I,E,i.COLOR_ATTACHMENT0,dt,C);else bt(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,dt,0);m(E)&&d(dt),e.unbindTexture()}I.depthBuffer&&Gt(I)}function se(I){let E=I.textures;for(let G=0,J=E.length;G<J;G++){let ot=E[G];if(m(ot)){let Z=w(I),Pt=n.get(ot).__webglTexture;e.bindTexture(Z,Pt),d(Z),e.unbindTexture()}}}let kt=[],Nt=[];function wt(I){if(I.samples>0){if(mt(I)===!1){let E=I.textures,G=I.width,J=I.height,ot=i.COLOR_BUFFER_BIT,Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(I),dt=E.length>1;if(dt)for(let z=0;z<E.length;z++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let C=I.texture.mipmaps;C&&C.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let z=0;z<E.length;z++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[z]);let F=n.get(E[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,ot,i.NEAREST),l===!0&&(kt.length=0,Nt.length=0,kt.push(i.COLOR_ATTACHMENT0+z),I.depthBuffer&&I.resolveDepthBuffer===!1&&(kt.push(Z),Nt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let z=0;z<E.length;z++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[z]);let F=n.get(E[z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Qt(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function zt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function we(I,E){let G=I.colorSpace,J=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ji&&G!==vi&&(ne.getTransfer(G)===ae?(J!==Nn||ot!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Lt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=$,this.rebindTextures=Ce,this.setupRenderTarget=D,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=mt}function z_(i,t){function e(n,s=vi){let r,o=ne.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===Nn)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===Va)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===zc)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Ka)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ul)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===_l||n===xl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ye({vertexShader:k_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new ah,d={},w=e.getContextAttributes(),v=null,x=null,M=[],b=[],T=new ft,A=null,y=new Oe;y.viewport=new fe;let S=new Oe;S.viewport=new fe;let L=[y,S],N=new ya,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let st=M[nt];return st===void 0&&(st=new Ns,M[nt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(nt){let st=M[nt];return st===void 0&&(st=new Ns,M[nt]=st),st.getGripSpace()},this.getHand=function(nt){let st=M[nt];return st===void 0&&(st=new Ns,M[nt]=st),st.getHandSpace()};function W(nt){let st=b.indexOf(nt.inputSource);if(st===-1)return;let bt=M[st];bt!==void 0&&(bt.update(nt.inputSource,nt.frame,c||o),bt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",rt);for(let nt=0;nt<M.length;nt++){let st=b[nt];st!==null&&(b[nt]=null,M[nt].disconnect(st))}H=null,V=null,m.reset();for(let nt in d)delete d[nt];t.setRenderTarget(v),p=null,f=null,u=null,s=null,x=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",rt),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ft=null,Rt=null;w.depth&&(Rt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=w.stencil?Ws:Ps,Ft=w.stencil?Gs:Fi);let Gt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new qe(f.textureWidth,f.textureHeight,{format:Nn,type:qn,depthTexture:new Fr(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new qe(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(nt){for(let st=0;st<nt.removed.length;st++){let bt=nt.removed[st],Ft=b.indexOf(bt);Ft>=0&&(b[Ft]=null,M[Ft].disconnect(bt))}for(let st=0;st<nt.added.length;st++){let bt=nt.added[st],Ft=b.indexOf(bt);if(Ft===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=b.length){b.push(bt),Ft=Gt;break}else if(b[Gt]===null){b[Gt]=bt,Ft=Gt;break}if(Ft===-1)break}let Rt=M[Ft];Rt&&Rt.connect(bt)}}let $=new P,ut=new P;function yt(nt,st,bt){$.setFromMatrixPosition(st.matrixWorld),ut.setFromMatrixPosition(bt.matrixWorld);let Ft=$.distanceTo(ut),Rt=st.projectionMatrix.elements,Gt=bt.projectionMatrix.elements,Ce=Rt[14]/(Rt[10]-1),D=Rt[14]/(Rt[10]+1),se=(Rt[9]+1)/Rt[5],kt=(Rt[9]-1)/Rt[5],Nt=(Rt[8]-1)/Rt[0],wt=(Gt[8]+1)/Gt[0],Qt=Ce*Nt,mt=Ce*wt,zt=Ft/(-Nt+wt),we=zt*-Nt;if(st.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(we),nt.translateZ(zt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Rt[10]===-1)nt.projectionMatrix.copy(st.projectionMatrix),nt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Lt=Ce+zt,I=D+zt,E=Qt-we,G=mt+(Ft-we),J=se*D/I*Lt,ot=kt*D/I*Lt;nt.projectionMatrix.makePerspective(E,G,J,ot,Lt,I),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Ct(nt,st){st===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(st.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let st=nt.near,bt=nt.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),N.near=S.near=y.near=st,N.far=S.far=y.far=bt,(H!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,V=N.far),N.layers.mask=nt.layers.mask|6,y.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let Ft=nt.parent,Rt=N.cameras;Ct(N,Ft);for(let Gt=0;Gt<Rt.length;Gt++)Ct(Rt[Gt],Ft);Rt.length===2?yt(N,y,S):N.projectionMatrix.copy(y.projectionMatrix),qt(nt,N,Ft)};function qt(nt,st,bt){bt===null?nt.matrix.copy(st.matrixWorld):(nt.matrix.copy(bt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(st.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(st.projectionMatrix),nt.projectionMatrixInverse.copy(st.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Ls*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(nt){return d[nt]};let oe=null;function he(nt,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Ft=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Ft=!0);for(let D=0;D<bt.length;D++){let se=bt[D],kt=null;if(p!==null)kt=p.getViewport(se);else{let wt=u.getViewSubImage(f,se);kt=wt.viewport,D===0&&(t.setRenderTargetTextures(x,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(x))}let Nt=L[D];Nt===void 0&&(Nt=new Oe,Nt.layers.enable(D),Nt.viewport=new fe,L[D]=Nt),Nt.matrix.fromArray(se.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(se.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(kt.x,kt.y,kt.width,kt.height),D===0&&(N.matrix.copy(Nt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ft===!0&&N.cameras.push(Nt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let D=u.getDepthInformation(bt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Rt&&Rt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<bt.length;D++){let se=bt[D].camera;if(se){let kt=d[se];kt||(kt=new Or,d[se]=kt);let Nt=u.getCameraImage(se);kt.sourceTexture=Nt}}}}for(let bt=0;bt<M.length;bt++){let Ft=b[bt],Rt=M[bt];Ft!==null&&Rt!==void 0&&Rt.update(Ft,st,c||o)}oe&&oe(nt,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let jt=new fd;jt.setAnimationLoop(he),this.setAnimationLoop=function(nt){oe=nt},this.dispose=function(){}}},ls=new mn,V_=new le;function G_(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Wc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,v,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,v):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ze&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ze&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=t.get(d),v=w.envMap,x=w.envMapRotation;v&&(m.envMap.value=v,ls.copy(x),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(ls)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,v){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=v*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ze&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let x=v.program;n.uniformBlockBinding(w,x)}function c(w,v){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(w,M);let b=t.render.frame;r[w.id]!==b&&(f(w),r[w.id]=b)}function h(w){let v=u();w.__bindingPointIndex=v;let x=i.createBuffer(),M=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let v=s[w.id],x=w.uniforms,M=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,T=x.length;b<T;b++){let A=Array.isArray(x[b])?x[b]:[x[b]];for(let y=0,S=A.length;y<S;y++){let L=A[y];if(p(L,b,y,M)===!0){let N=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],V=0;for(let W=0;W<H.length;W++){let X=H[W],rt=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,N+V,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,V),V+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,v,x,M){let b=w.value,T=v+"_"+x;if(M[T]===void 0)return typeof b=="number"||typeof b=="boolean"?M[T]=b:M[T]=b.clone(),!0;{let A=M[T];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[T]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(w){let v=w.uniforms,x=0,M=16;for(let T=0,A=v.length;T<A;T++){let y=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,L=y.length;S<L;S++){let N=y[S],H=Array.isArray(N.value)?N.value:[N.value];for(let V=0,W=H.length;V<W;V++){let X=H[V],rt=_(X),$=x%M,ut=$%rt.boundary,yt=$+ut;x+=ut,yt!==0&&M-yt<rt.storage&&(x+=M-yt),N.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=rt.storage}}}let b=x%M;return b>0&&(x+=M-b),w.__size=x,w.__cache={},this}function _(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var wl=class{constructor(t={}){let{canvas:e=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Je;let b=0,T=0,A=null,y=-1,S=null,L=new fe,N=new fe,H=null,V=new pt(0),W=0,X=e.width,rt=e.height,$=1,ut=null,yt=null,Ct=new fe(0,0,X,rt),qt=new fe(0,0,X,rt),oe=!1,he=new Os,jt=!1,nt=!1,st=new le,bt=new P,Ft=new fe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Ce(){return A===null?$:1}let D=n;function se(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){let B="webgl2";if(D=se(B,R),D===null)throw se(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let kt,Nt,wt,Qt,mt,zt,we,Lt,I,E,G,J,ot,Z,Pt,dt,C,z,F,O,Q,et,K,xt;function U(){kt=new lg(D),kt.init(),et=new z_(D,kt),Nt=new eg(D,kt,t,et),wt=new O_(D,kt),Nt.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Qt=new ug(D),mt=new w_,zt=new B_(D,kt,wt,mt,Nt,et,Qt),we=new ig(x),Lt=new ag(x),I=new _p(D),K=new Q0(D,I),E=new cg(D,I,Qt,K),G=new fg(D,E,I,Qt),F=new dg(D,Nt,zt),dt=new ng(mt),J=new S_(x,we,Lt,kt,Nt,K,dt),ot=new G_(x,mt),Z=new T_,Pt=new L_(kt),z=new j0(x,we,Lt,wt,G,p,l),C=new N_(x,G,Nt),xt=new W_(D,Qt,Nt,wt),O=new tg(D,kt,Qt),Q=new hg(D,kt,Qt),Qt.programs=J.programs,x.capabilities=Nt,x.extensions=kt,x.properties=mt,x.renderLists=Z,x.shadowMap=C,x.state=wt,x.info=Qt}U();let tt=new lh(x,D);this.xr=tt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(X,rt,!1))},this.getSize=function(R){return R.set(X,rt)},this.setSize=function(R,B,q=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,rt=B,e.width=Math.floor(R*$),e.height=Math.floor(B*$),q===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(X*$,rt*$).floor()},this.setDrawingBufferSize=function(R,B,q){X=R,rt=B,$=q,e.width=Math.floor(R*q),e.height=Math.floor(B*q),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(Ct)},this.setViewport=function(R,B,q,Y){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,B,q,Y),wt.viewport(L.copy(Ct).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,B,q,Y){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,B,q,Y),wt.scissor(N.copy(qt).multiplyScalar($).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(R){wt.setScissorTest(oe=R)},this.setOpaqueSort=function(R){ut=R},this.setTransparentSort=function(R){yt=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,q=!0){let Y=0;if(R){let k=!1;if(A!==null){let ht=A.texture.format;k=ht===Xa||ht===Wa||ht===Ga}if(k){let ht=A.texture.type,vt=ht===qn||ht===Fi||ht===Vs||ht===Gs||ht===ka||ht===Ha,It=z.getClearColor(),Tt=z.getClearAlpha(),Bt=It.r,Vt=It.g,Ut=It.b;vt?(g[0]=Bt,g[1]=Vt,g[2]=Ut,g[3]=Tt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Bt,_[1]=Vt,_[2]=Ut,_[3]=Tt,D.clearBufferiv(D.COLOR,0,_))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",at,!1),z.dispose(),Z.dispose(),Pt.dispose(),mt.dispose(),we.dispose(),Lt.dispose(),G.dispose(),K.dispose(),xt.dispose(),J.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ue),tt.removeEventListener("sessionend",de),We.stop()};function it(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Qt.autoReset,B=C.enabled,q=C.autoUpdate,Y=C.needsUpdate,k=C.type;U(),Qt.autoReset=R,C.enabled=B,C.autoUpdate=q,C.needsUpdate=Y,C.type=k}function at(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function j(R){let B=R.target;B.removeEventListener("dispose",j),St(B)}function St(R){At(R),mt.remove(R)}function At(R){let B=mt.get(R).programs;B!==void 0&&(B.forEach(function(q){J.releaseProgram(q)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,q,Y,k,ht){B===null&&(B=Rt);let vt=k.isMesh&&k.matrixWorld.determinant()<0,It=_o(R,B,q,Y,k);wt.setMaterial(Y,vt);let Tt=q.index,Bt=1;if(Y.wireframe===!0){if(Tt=E.getWireframeAttribute(q),Tt===void 0)return;Bt=2}let Vt=q.drawRange,Ut=q.attributes.position,te=Vt.start*Bt,ge=(Vt.start+Vt.count)*Bt;ht!==null&&(te=Math.max(te,ht.start*Bt),ge=Math.min(ge,(ht.start+ht.count)*Bt)),Tt!==null?(te=Math.max(te,0),ge=Math.min(ge,Tt.count)):Ut!=null&&(te=Math.max(te,0),ge=Math.min(ge,Ut.count));let Ie=ge-te;if(Ie<0||Ie===1/0)return;K.setup(k,Y,It,q,Tt);let be,ve=O;if(Tt!==null&&(be=I.get(Tt),ve=Q,ve.setIndex(be)),k.isMesh)Y.wireframe===!0?(wt.setLineWidth(Y.wireframeLinewidth*Ce()),ve.setMode(D.LINES)):ve.setMode(D.TRIANGLES);else if(k.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),wt.setLineWidth(Ot*Ce()),k.isLineSegments?ve.setMode(D.LINES):k.isLineLoop?ve.setMode(D.LINE_LOOP):ve.setMode(D.LINE_STRIP)}else k.isPoints?ve.setMode(D.POINTS):k.isSprite&&ve.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ve.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ot=k._multiDrawStarts,Te=k._multiDrawCounts,re=k._multiDrawCount,Mn=Tt?I.get(Tt).bytesPerElement:1,ps=mt.get(Y).currentProgram.getUniforms();for(let bn=0;bn<re;bn++)ps.setValue(D,"_gl_DrawID",bn),ve.render(Ot[bn]/Mn,Te[bn])}else if(k.isInstancedMesh)ve.renderInstances(te,Ie,k.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,Ot);ve.renderInstances(te,Ie,Te)}else ve.render(te,Ie)};function ie(R,B,q){R.transparent===!0&&R.side===Un&&R.forceSinglePass===!1?(R.side=ze,R.needsUpdate=!0,rn(R,B,q),R.side=Gn,R.needsUpdate=!0,rn(R,B,q),R.side=Un):rn(R,B,q)}this.compile=function(R,B,q=null){q===null&&(q=R),d=Pt.get(q),d.init(B),v.push(d),q.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),R!==q&&R.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let Y=new Set;return R.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ht=k.material;if(ht)if(Array.isArray(ht))for(let vt=0;vt<ht.length;vt++){let It=ht[vt];ie(It,q,k),Y.add(It)}else ie(ht,q,k),Y.add(ht)}),d=v.pop(),Y},this.compileAsync=function(R,B,q=null){let Y=this.compile(R,B,q);return new Promise(k=>{function ht(){if(Y.forEach(function(vt){mt.get(vt).currentProgram.isReady()&&Y.delete(vt)}),Y.size===0){k(R);return}setTimeout(ht,10)}kt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ht=null;function Xt(R){Ht&&Ht(R)}function ue(){We.stop()}function de(){We.start()}let We=new fd;We.setAnimationLoop(Xt),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(R){Ht=R,tt.setAnimationLoop(R),R===null?We.stop():We.start()},tt.addEventListener("sessionstart",ue),tt.addEventListener("sessionend",de),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(B),B=tt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,A),d=Pt.get(R,v.length),d.init(B),v.push(d),st.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),he.setFromProjectionMatrix(st,Vn,B.reversedDepth),nt=this.localClippingEnabled,jt=dt.init(this.clippingPlanes,nt),m=Z.get(R,w.length),m.init(),w.push(m),tt.enabled===!0&&tt.isPresenting===!0){let ht=x.xr.getDepthSensingMesh();ht!==null&&Kn(ht,B,-1/0,x.sortObjects)}Kn(R,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ut,yt),Gt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Gt&&z.addToRenderList(m,R),this.info.render.frame++,jt===!0&&dt.beginShadows();let q=d.state.shadowsArray;C.render(q,R,B),jt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,k=m.transmissive;if(d.setupLights(),B.isArrayCamera){let ht=B.cameras;if(k.length>0)for(let vt=0,It=ht.length;vt<It;vt++){let Tt=ht[vt];Bn(Y,k,R,Tt)}Gt&&z.render(R);for(let vt=0,It=ht.length;vt<It;vt++){let Tt=ht[vt];Qe(m,R,Tt,Tt.viewport)}}else k.length>0&&Bn(Y,k,R,B),Gt&&z.render(R),Qe(m,R,B);A!==null&&T===0&&(zt.updateMultisampleRenderTarget(A),zt.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(x,R,B),K.resetDefaultState(),y=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],jt===!0&&dt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Kn(R,B,q,Y){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||he.intersectsSprite(R)){Y&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);let vt=G.update(R),It=R.material;It.visible&&m.push(R,vt,It,q,Ft.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||he.intersectsObject(R))){let vt=G.update(R),It=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(It)){let Tt=vt.groups;for(let Bt=0,Vt=Tt.length;Bt<Vt;Bt++){let Ut=Tt[Bt],te=It[Ut.materialIndex];te&&te.visible&&m.push(R,vt,te,q,Ft.z,Ut)}}else It.visible&&m.push(R,vt,It,q,Ft.z,null)}}let ht=R.children;for(let vt=0,It=ht.length;vt<It;vt++)Kn(ht[vt],B,q,Y)}function Qe(R,B,q,Y){let k=R.opaque,ht=R.transmissive,vt=R.transparent;d.setupLightsView(q),jt===!0&&dt.setGlobalState(x.clippingPlanes,q),Y&&wt.viewport(L.copy(Y)),k.length>0&&dn(k,B,q),ht.length>0&&dn(ht,B,q),vt.length>0&&dn(vt,B,q),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Bn(R,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new qe(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?_n:qn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ht=d.state.transmissionRenderTarget[Y.id],vt=Y.viewport||L;ht.setSize(vt.z*x.transmissionResolutionScale,vt.w*x.transmissionResolutionScale);let It=x.getRenderTarget(),Tt=x.getActiveCubeFace(),Bt=x.getActiveMipmapLevel();x.setRenderTarget(ht),x.getClearColor(V),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Gt&&z.render(q);let Vt=x.toneMapping;x.toneMapping=xi;let Ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),jt===!0&&dt.setGlobalState(x.clippingPlanes,Y),dn(R,q,Y),zt.updateMultisampleRenderTarget(ht),zt.updateRenderTargetMipmap(ht),kt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ge=0,Ie=B.length;ge<Ie;ge++){let be=B[ge],ve=be.object,Ot=be.geometry,Te=be.material,re=be.group;if(Te.side===Un&&ve.layers.test(Y.layers)){let Mn=Te.side;Te.side=ze,Te.needsUpdate=!0,Pe(ve,q,Y,Ot,Te,re),Te.side=Mn,Te.needsUpdate=!0,te=!0}}te===!0&&(zt.updateMultisampleRenderTarget(ht),zt.updateRenderTargetMipmap(ht))}x.setRenderTarget(It,Tt,Bt),x.setClearColor(V,W),Ut!==void 0&&(Y.viewport=Ut),x.toneMapping=Vt}function dn(R,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ht=R.length;k<ht;k++){let vt=R[k],It=vt.object,Tt=vt.geometry,Bt=vt.group,Vt=vt.material;Vt.allowOverride===!0&&Y!==null&&(Vt=Y),It.layers.test(q.layers)&&Pe(It,B,q,Tt,Vt,Bt)}}function Pe(R,B,q,Y,k,ht){R.onBeforeRender(x,B,q,Y,k,ht),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(x,B,q,Y,R,ht),k.transparent===!0&&k.side===Un&&k.forceSinglePass===!1?(k.side=ze,k.needsUpdate=!0,x.renderBufferDirect(q,B,Y,k,R,ht),k.side=Gn,k.needsUpdate=!0,x.renderBufferDirect(q,B,Y,k,R,ht),k.side=Un):x.renderBufferDirect(q,B,Y,k,R,ht),R.onAfterRender(x,B,q,Y,k,ht)}function rn(R,B,q){B.isScene!==!0&&(B=Rt);let Y=mt.get(R),k=d.state.lights,ht=d.state.shadowsArray,vt=k.state.version,It=J.getParameters(R,k.state,ht,B,q),Tt=J.getProgramCacheKey(It),Bt=Y.programs;Y.environment=R.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(R.isMeshStandardMaterial?Lt:we).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",j),Bt=new Map,Y.programs=Bt);let Vt=Bt.get(Tt);if(Vt!==void 0){if(Y.currentProgram===Vt&&Y.lightsStateVersion===vt)return jn(R,It),Vt}else It.uniforms=J.getUniforms(R),R.onBeforeCompile(It,x),Vt=J.acquireProgram(It,Tt),Bt.set(Tt,Vt),Y.uniforms=It.uniforms;let Ut=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ut.clippingPlanes=dt.uniform),jn(R,It),Y.needsLights=rf(R),Y.lightsStateVersion=vt,Y.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Vt,Y.uniformsList=null,Vt}function on(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Zs.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function jn(R,B){let q=mt.get(R);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function _o(R,B,q,Y,k){B.isScene!==!0&&(B=Rt),zt.resetTextureUnits();let ht=B.fog,vt=Y.isMeshStandardMaterial?B.environment:null,It=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ji,Tt=(Y.isMeshStandardMaterial?Lt:we).get(Y.envMap||vt),Bt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,ge=!!q.morphAttributes.color,Ie=xi;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=be!==void 0?be.length:0,Ot=mt.get(Y),Te=d.state.lights;if(jt===!0&&(nt===!0||R!==S)){let an=R===S&&Y.id===y;dt.setState(Y,R,an)}let re=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Te.state.version||Ot.outputColorSpace!==It||k.isBatchedMesh&&Ot.batching===!1||!k.isBatchedMesh&&Ot.batching===!0||k.isBatchedMesh&&Ot.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ot.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ot.instancing===!1||!k.isInstancedMesh&&Ot.instancing===!0||k.isSkinnedMesh&&Ot.skinning===!1||!k.isSkinnedMesh&&Ot.skinning===!0||k.isInstancedMesh&&Ot.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ot.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ot.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ot.instancingMorph===!1&&k.morphTexture!==null||Ot.envMap!==Tt||Y.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==dt.numPlanes||Ot.numIntersection!==dt.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Vt||Ot.morphTargets!==Ut||Ot.morphNormals!==te||Ot.morphColors!==ge||Ot.toneMapping!==Ie||Ot.morphTargetsCount!==ve)&&(re=!0):(re=!0,Ot.__version=Y.version);let Mn=Ot.currentProgram;re===!0&&(Mn=rn(Y,B,k));let ps=!1,bn=!1,ur=!1,Ae=Mn.getUniforms(),Cn=Ot.uniforms;if(wt.useProgram(Mn.program)&&(ps=!0,bn=!0,ur=!0),Y.id!==y&&(y=Y.id,bn=!0),ps||S!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ae.setValue(D,"projectionMatrix",R.projectionMatrix),Ae.setValue(D,"viewMatrix",R.matrixWorldInverse);let fn=Ae.map.cameraPosition;fn!==void 0&&fn.setValue(D,bt.setFromMatrixPosition(R.matrixWorld)),Nt.logarithmicDepthBuffer&&Ae.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ae.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,bn=!0,ur=!0)}if(k.isSkinnedMesh){Ae.setOptional(D,k,"bindMatrix"),Ae.setOptional(D,k,"bindMatrixInverse");let an=k.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ae.setValue(D,"boneTexture",an.boneTexture,zt))}k.isBatchedMesh&&(Ae.setOptional(D,k,"batchingTexture"),Ae.setValue(D,"batchingTexture",k._matricesTexture,zt),Ae.setOptional(D,k,"batchingIdTexture"),Ae.setValue(D,"batchingIdTexture",k._indirectTexture,zt),Ae.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Ae.setValue(D,"batchingColorTexture",k._colorsTexture,zt));let In=q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&F.update(k,q,Mn),(bn||Ot.receiveShadow!==k.receiveShadow)&&(Ot.receiveShadow=k.receiveShadow,Ae.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Cn.envMap.value=Tt,Cn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Cn.envMapIntensity.value=B.environmentIntensity),bn&&(Ae.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&hr(Cn,ur),ht&&Y.fog===!0&&ot.refreshFogUniforms(Cn,ht),ot.refreshMaterialUniforms(Cn,Y,$,rt,d.state.transmissionRenderTarget[R.id]),Zs.upload(D,on(Ot),Cn,zt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Zs.upload(D,on(Ot),Cn,zt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ae.setValue(D,"center",k.center),Ae.setValue(D,"modelViewMatrix",k.modelViewMatrix),Ae.setValue(D,"normalMatrix",k.normalMatrix),Ae.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let an=Y.uniformsGroups;for(let fn=0,$l=an.length;fn<$l;fn++){let Xi=an[fn];xt.update(Xi,Mn),xt.bind(Xi,Mn)}}return Mn}function hr(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function rf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,B,q){let Y=mt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),mt.get(R.texture).__webglTexture=B,mt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let q=mt.get(R);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let of=D.createFramebuffer();this.setRenderTarget=function(R,B=0,q=0){A=R,b=B,T=q;let Y=!0,k=null,ht=!1,vt=!1;if(R){let Tt=mt.get(R);if(Tt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)zt.setupRenderTarget(R);else if(Tt.__hasExternalTextures)zt.rebindTextures(R,mt.get(R.texture).__webglTexture,mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ut=R.depthTexture;if(Tt.__boundDepthTexture!==Ut){if(Ut!==null&&mt.has(Ut)&&(R.width!==Ut.image.width||R.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(R)}}let Bt=R.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(vt=!0);let Vt=mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?k=Vt[B][q]:k=Vt[B],ht=!0):R.samples>0&&zt.useMultisampledRTT(R)===!1?k=mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?k=Vt[q]:k=Vt,L.copy(R.viewport),N.copy(R.scissor),H=R.scissorTest}else L.copy(Ct).multiplyScalar($).floor(),N.copy(qt).multiplyScalar($).floor(),H=oe;if(q!==0&&(k=of),wt.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&wt.drawBuffers(R,k),wt.viewport(L),wt.scissor(N),wt.setScissorTest(H),ht){let Tt=mt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Tt.__webglTexture,q)}else if(vt){let Tt=B;for(let Bt=0;Bt<R.textures.length;Bt++){let Vt=mt.get(R.textures[Bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Bt,Vt.__webglTexture,q,Tt)}}else if(R!==null&&q!==0){let Tt=mt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(R,B,q,Y,k,ht,vt,It=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt){wt.bindFramebuffer(D.FRAMEBUFFER,Tt);try{let Bt=R.textures[It],Vt=Bt.format,Ut=Bt.type;if(!Nt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Y&&q>=0&&q<=R.height-k&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(B,q,Y,k,et.convert(Vt),et.convert(Ut),ht))}finally{let Bt=A!==null?mt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,B,q,Y,k,ht,vt,It=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt)if(B>=0&&B<=R.width-Y&&q>=0&&q<=R.height-k){wt.bindFramebuffer(D.FRAMEBUFFER,Tt);let Bt=R.textures[It],Vt=Bt.format,Ut=Bt.type;if(!Nt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(B,q,Y,k,et.convert(Vt),et.convert(Ut),0);let ge=A!==null?mt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,ge);let Ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hu(D,Ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(te),D.deleteSync(Ie),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,q=0){let Y=Math.pow(2,-q),k=Math.floor(R.image.width*Y),ht=Math.floor(R.image.height*Y),vt=B!==null?B.x:0,It=B!==null?B.y:0;zt.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,vt,It,k,ht),wt.unbindTexture()};let af=D.createFramebuffer(),lf=D.createFramebuffer();this.copyTextureToTexture=function(R,B,q=null,Y=null,k=0,ht=null){ht===null&&(k!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=k,k=0):ht=0);let vt,It,Tt,Bt,Vt,Ut,te,ge,Ie,be=R.isCompressedTexture?R.mipmaps[ht]:R.image;if(q!==null)vt=q.max.x-q.min.x,It=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,Bt=q.min.x,Vt=q.min.y,Ut=q.isBox3?q.min.z:0;else{let In=Math.pow(2,-k);vt=Math.floor(be.width*In),It=Math.floor(be.height*In),R.isDataArrayTexture?Tt=be.depth:R.isData3DTexture?Tt=Math.floor(be.depth*In):Tt=1,Bt=0,Vt=0,Ut=0}Y!==null?(te=Y.x,ge=Y.y,Ie=Y.z):(te=0,ge=0,Ie=0);let ve=et.convert(B.format),Ot=et.convert(B.type),Te;B.isData3DTexture?(zt.setTexture3D(B,0),Te=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(zt.setTexture2DArray(B,0),Te=D.TEXTURE_2D_ARRAY):(zt.setTexture2D(B,0),Te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let re=D.getParameter(D.UNPACK_ROW_LENGTH),Mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ps=D.getParameter(D.UNPACK_SKIP_PIXELS),bn=D.getParameter(D.UNPACK_SKIP_ROWS),ur=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ut);let Ae=R.isDataArrayTexture||R.isData3DTexture,Cn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let In=mt.get(R),an=mt.get(B),fn=mt.get(In.__renderTarget),$l=mt.get(an.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,fn.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,$l.__webglFramebuffer);for(let Xi=0;Xi<Tt;Xi++)Ae&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.get(R).__webglTexture,k,Ut+Xi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.get(B).__webglTexture,ht,Ie+Xi)),D.blitFramebuffer(Bt,Vt,vt,It,te,ge,vt,It,D.DEPTH_BUFFER_BIT,D.NEAREST);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||R.isRenderTargetTexture||mt.has(R)){let In=mt.get(R),an=mt.get(B);wt.bindFramebuffer(D.READ_FRAMEBUFFER,af),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,lf);for(let fn=0;fn<Tt;fn++)Ae?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,In.__webglTexture,k,Ut+fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,In.__webglTexture,k),Cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,ht,Ie+fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,ht),k!==0?D.blitFramebuffer(Bt,Vt,vt,It,te,ge,vt,It,D.COLOR_BUFFER_BIT,D.NEAREST):Cn?D.copyTexSubImage3D(Te,ht,te,ge,Ie+fn,Bt,Vt,vt,It):D.copyTexSubImage2D(Te,ht,te,ge,Bt,Vt,vt,It);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Cn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Te,ht,te,ge,Ie,vt,It,Tt,ve,Ot,be.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,ht,te,ge,Ie,vt,It,Tt,ve,be.data):D.texSubImage3D(Te,ht,te,ge,Ie,vt,It,Tt,ve,Ot,be):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,te,ge,vt,It,ve,Ot,be.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,te,ge,be.width,be.height,ve,be.data):D.texSubImage2D(D.TEXTURE_2D,ht,te,ge,vt,It,ve,Ot,be);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ps),D.pixelStorei(D.UNPACK_SKIP_ROWS,bn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ur),ht===0&&B.generateMipmaps&&D.generateMipmap(Te),wt.unbindTexture()},this.initRenderTarget=function(R){mt.get(R).__webglFramebuffer===void 0&&zt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?zt.setTextureCube(R,0):R.isData3DTexture?zt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?zt.setTexture2DArray(R,0):zt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){b=0,T=0,A=null,wt.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var xd={type:"change"},uh={type:"start"},yd={type:"end"},Tl=new Qi,vd=new cn,X_=Math.cos(70*$s.DEG2RAD),Ve=new P,xn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hh=1e-6,Al=class extends Jr{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new nn,this._lastTargetPosition=new P,this._quat=new nn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ei,this._sphericalDelta=new ei,this._scale=1,this._panOffset=new P,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new P,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q_.bind(this),this._onPointerDown=$_.bind(this),this._onPointerUp=Y_.bind(this),this._onContextMenu=ex.bind(this),this._onMouseWheel=K_.bind(this),this._onKeyDown=j_.bind(this),this._onTouchStart=Q_.bind(this),this._onTouchMove=tx.bind(this),this._onMouseDown=Z_.bind(this),this._onMouseMove=J_.bind(this),this._interceptControlDown=nx.bind(this),this._interceptControlUp=ix.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xd),this.update(),this.state=_e.NONE}update(t=null){let e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=xn:n>Math.PI&&(n-=xn),s<-Math.PI?s+=xn:s>Math.PI&&(s-=xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ve.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Tl.origin.copy(this.object.position),Tl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tl.direction))<X_?this.object.lookAt(this.target):(vd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tl.intersectPlane(vd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hh||this._lastTargetPosition.distanceToSquared(this.target)>hh?(this.dispatchEvent(xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?xn/60*this.autoRotateSpeed*t:xn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ve.copy(s).sub(this.target);let r=Ve.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/e.clientHeight),this._rotateUp(xn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function q_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Y_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yd),this.state=_e.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Z_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_e.DOLLY;break;case Di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}break;case Di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(uh)}function J_(i){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function K_(i){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(i.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yd))}function j_(i){this.enabled!==!1&&this._handleKeyDown(i)}function Q_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_e.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_e.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(uh)}function tx(i){switch(this._trackPointer(i),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_e.NONE}}function ex(i){this.enabled!==!1&&i.preventDefault()}function nx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ix(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ks={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sx=new is(-1,1,1,-1,0,1),dh=class extends Ee{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},rx=new dh,Bi=class{constructor(t){this._mesh=new Et(rx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Rl=class extends Rn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zn.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Bi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ro=class extends Rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cl=class extends Rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Il=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ft);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rl(Ks),this.copyPass.material.blending=$n,this.clock=new Zr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ro!==void 0&&(o instanceof ro?n=!0:o instanceof Cl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pl=class extends Rn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Md={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var js=class i extends Rn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,o,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qe(r,o,{type:_n});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new qe(r,o,{type:_n});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Md;this.highPassUniforms=Zn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ft(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zn.clone(Ks.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:Ks.vertexShader,fragmentShader:Ks.fragmentShader,blending:Kr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new Tn,this._fsQuad=new Bi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};js.BlurDirectionX=new ft(1,0);js.BlurDirectionY=new ft(0,1);var oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ll=class extends Rn{constructor(){super(),this.uniforms=Zn.clone(oo.uniforms),this.material=new Xr({name:oo.name,uniforms:this.uniforms,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader}),this._fsQuad=new Bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ia?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===La?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Da&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ce={uTime:{value:0},uDefAmp:{value:0},uSpanA:{value:-50},uSpanB:{value:50},uSpans:{value:1},uShake:{value:0},uGlowColor:{value:new pt(1,.1,.05)},uGlow:{value:0},uScanX:{value:-1e5},uScanColor:{value:new pt(.25,.85,1)},uScanWidth:{value:4},uViz:{value:0},uReveal:{value:1e5},uInflate:{value:.4},uStressScale:{value:.6}};function bd(i){let t=ce,e=t.uSpanA.value,n=t.uSpanB.value,s=(i-e)/(n-e);if(s<=0||s>=1)return 0;let r=s*t.uSpans.value;return t.uDefAmp.value*Math.sin(Math.PI*(r-Math.floor(r)))}var ox=`
uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake;
varying vec3 vBWorld;
varying float vObjY;
float bSpanT(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`,ax=`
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
`,lx=`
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
`,cx=`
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
`,hx=`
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
`,ux={c:-1,t:1,b:2,n:0},Sd=new ye({uniforms:ce,transparent:!0,depthWrite:!1,blending:pi,vertexShader:`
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
    }`});function Fn(i={}){let t=new Re({color:i.color??13421772,metalness:i.metalness??.2,roughness:i.roughness??.6,map:i.map||null,side:i.side??Gn});t.userData.bridge=!0;let e={uStressBase:{value:i.sb??.3},uStressPeak:{value:i.sp??.6},uRole:{value:ux[i.role??"n"]},uHalfH:{value:i.halfH??1}};return t.userData.local=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,ce,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+ox).replace("#include <project_vertex>",ax),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+lx).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`).replace("#include <color_fragment>",cx).replace("#include <emissivemap_fragment>",hx)},t.customProgramCacheKey=()=>"bridge-v1",t}var Ue={now:0,frame:0},Dl=[],fh=new Set;function Wt(i){return new Promise(t=>Dl.push({t:Ue.now+Math.max(0,i),resolve:t}))}var vn={linear:i=>i,inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,out:i=>1-Math.pow(1-i,3),in:i=>i*i*i,outBack:i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)};function Ye(i,t,e=vn.inOut){return new Promise(n=>{let s={start:Ue.now,duration:Math.max(1e-4,i),fn:t,easing:e,resolve:n};fh.add(s),t(e(0))})}function ph(i){Ue.now+=i,Ue.frame++;for(let t of[...fh]){let e=Math.min(1,(Ue.now-t.start)/t.duration);t.fn(t.easing(e)),e>=1&&(fh.delete(t),t.resolve())}for(let t=Dl.length-1;t>=0;t--)Dl[t].t<=Ue.now&&Dl.splice(t,1)[0].resolve()}var Ul=class{constructor(t,{quality:e="high"}={}){this.canvas=t;let n=this.renderer=new wl({canvas:t,antialias:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,e==="high"?1.5:1)),n.shadowMap.enabled=!0,n.shadowMap.type=Ma,n.toneMapping=Hs,n.toneMappingExposure=.6,n.outputColorSpace=Je,this.camera=new Oe(42,16/9,.5,12e3),this.camera.position.set(80,40,80),this.target=new P,this.controls=new Al(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.enabled=!1,this.controls.addEventListener("start",()=>{this.userControl=!0});let s=new ft;n.getDrawingBufferSize(s),this.rt=new qe(s.x||1,s.y||1,{type:_n,samples:4}),this.composer=new Il(n,this.rt),this.renderPass=new Pl(new Xn,this.camera),this.bloom=new js(new ft(256,256),.6,.5,2.6),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(new Ll),this.world=null,this.orbitSpeed=0,this.shift=0,this.shiftTarget=0,this.shiftY=0,this.shiftYTarget=0,this.sway=null,this.userControl=!1,this.flying=!1,this.resize(),window.addEventListener("resize",()=>this.resize())}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.camera.aspect=t/e,this.applyShift()}applyShift(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;Math.abs(this.shift)<.5&&Math.abs(this.shiftY)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(t,e,-this.shift,this.shiftY,t,e),this.camera.updateProjectionMatrix()}setShift(t,e=0){this.shiftTarget=t,this.shiftYTarget=e}snapShift(){this.shift=this.shiftTarget,this.shiftY=this.shiftYTarget,this.applyShift()}setWorld(t,{pos:e,target:n}={}){this.world=t,this.renderPass.scene=t.scene,this.renderer.toneMappingExposure=t.exposure??.6,t.applySpan?.(),this.jumpTo(e||t.cam.pos,n||t.cam.target)}jumpTo(t,e){this.camera.position.copy(t),this.target.copy(e),this.controls.target.copy(e),this.camera.lookAt(e),this.userControl=!1,this.sway&&(this.sway.base=null)}flyTo(t,e,n=2,s=vn.inOut){let r=this.camera.position.clone(),o=this.target.clone(),a=t.clone(),l=e.clone(),c=new ei().setFromVector3(r.clone().sub(o)),h=new ei().setFromVector3(a.clone().sub(l)),u=h.theta-c.theta;return u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2),this.flying=!0,this.userControl=!1,this.sway&&(this.sway.base=null),Ye(n,f=>{this.target.lerpVectors(o,l,f);let p=new ei(c.radius+(h.radius-c.radius)*f,c.phi+(h.phi-c.phi)*f,c.theta+u*f);this.camera.position.setFromSpherical(p).add(this.target),this.controls.target.copy(this.target),this.camera.lookAt(this.target),f>=1&&(this.flying=!1)},s)}setOrbit(t){this.orbitSpeed=t,t&&(this.sway=null)}setSway(t,e=40){this.sway=t?{amp:t,period:e,t:0,base:null}:null,t&&(this.orbitSpeed=0)}setInteractive(t){this.controls.enabled=t,t||(this.userControl=!1)}step(t,e,n=!0){if(ce.uTime.value=e,Math.abs(this.shiftTarget-this.shift)>.3||Math.abs(this.shiftYTarget-this.shiftY)>.3){let s=Math.min(1,t*6);this.shift+=(this.shiftTarget-this.shift)*s,this.shiftY+=(this.shiftYTarget-this.shiftY)*s,this.applyShift()}if(this.world&&this.world.update(t,e),this.sway&&!this.flying&&!this.userControl){let s=this.sway;s.base||(s.base=this.camera.position.clone().sub(this.target),s.t=0),s.t+=t;let r=s.base.clone().applyAxisAngle(new P(0,1,0),s.amp*Math.sin(2*Math.PI*s.t/s.period));this.camera.position.copy(this.target).add(r),this.camera.lookAt(this.target)}if(this.orbitSpeed&&!this.flying&&!this.userControl){let s=this.camera.position.clone().sub(this.target);s.applyAxisAngle(new P(0,1,0),this.orbitSpeed*t),this.camera.position.copy(this.target).add(s),this.camera.lookAt(this.target)}this.controls.enabled&&!this.flying&&(this.controls.update(),this.target.copy(this.controls.target)),n&&this.composer.render(t)}};var ri=i=>Math.round(i*100)/100,Mt=(i,t,e,n)=>`M${i} ${t}h${e}v${n}h${-e}z`,Qs=(i,t,e,n,s)=>`M${i+s} ${t}h${e-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${n-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${-(e-2*s)}a${s} ${s} 0 0 1 ${-s} ${-s}v${-(n-2*s)}a${s} ${s} 0 0 1 ${s} ${-s}z`,Ge=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0z`,mh=(i,t=4,e=44,n=2.4,s=4)=>{let r=`M${t} ${i}`;for(let o=t,a=0;o<e-.01;o+=s,a++)r+=`q${s/2} ${a%2?n:-n} ${s} 0`;return r},ee=i=>`<path fill-rule="evenodd" d="${i}"/>`,un=(i,t=2)=>`<path d="${i}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,Jn=(i,t=4,e=44,n=3,s=2.4,r=4)=>un(mh(i,t,e,s,r),n),dx={home:'<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.7h4.6v-5.6h3.8v5.6h4.6V9"/>',map:'<path d="M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"/><path d="M9 4.5v13M15 6.6v13"/>',library:'<rect x="3.5" y="4.5" width="4" height="15"/><rect x="9" y="4.5" width="4" height="15"/><path d="m14.6 5.9 3.9-1.1 3.6 13.4-3.9 1.1z"/><path d="M3.5 8.5h4M9 8.5h4"/>',book:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/>',settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10 8.3 5.6 3.7-5.6 3.7z" fill="currentColor"/>',pause:'<rect x="6.5" y="5.5" width="3.5" height="13"/><rect x="14" y="5.5" width="3.5" height="13"/>',rewind:'<path d="M11.5 6.5 4.5 12l7 5.5zM19.5 6.5 12.5 12l7 5.5z"/>',forward:'<path d="m12.5 6.5 7 5.5-7 5.5zM4.5 6.5l7 5.5-7 5.5z"/>',back:'<path d="M19 12H5.5M11 6l-6 6 6 6"/>',next:'<path d="M5 12h13.5M13 6l6 6-6 6"/>',exit:'<path d="M10.5 4.5h-6v15h6"/><path d="M9.5 12h11M16.5 8l4 4-4 4"/>',menu:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',"caret-down":'<path d="M7 9.5h10L12 15.5z" fill="currentColor"/>',checkbox:'<rect x="4.5" y="4.5" width="15" height="15"/>',"checkbox-on":'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.7 3.7h16.6v16.6H3.7zm3.6 8.6 1.6-1.6 2.3 2.3 4.9-4.9 1.6 1.6-6.5 6.5z"/>',radio:'<circle cx="12" cy="12" r="8"/>',"radio-on":'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',calc:'<rect x="5" y="2.8" width="14" height="18.4" rx="1.5"/><rect x="8" y="5.8" width="8" height="3.6"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.6h.01M12 16.6h.01M15.5 16.6h.01" stroke-width="2.6"/>',check:'<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',warning:'<path d="M12 3.6 2.8 19.6h18.4z"/><path d="M12 9.5v4.6M12 16.9h.01"/>',fail:'<path d="M8.1 3h7.8L21 8.1v7.8L15.9 21H8.1L3 15.9V8.1z"/><path d="m9 9 6 6M15 9l-6 6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 3 3 5.4-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',star:'<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',wind:'<path d="M3 9h11.5a2.8 2.8 0 1 0-2.8-2.8M3 13h15.5a2.8 2.8 0 1 1-2.8 2.8M3 17h7"/>',quake:'<path d="M2.5 12h3.5l2-5 3 11 2.6-8 1.8 4H21.5"/>',flow:'<path d="M3 9c2 0 2-1.6 4-1.6S9 9 11 9s2-1.6 4-1.6S17 9 19 9"/><path d="M3 14c2 0 2-1.6 4-1.6S9 14 11 14s2-1.6 4-1.6S17 14 19 14"/><path d="m18 16.5 3 2-3 2"/><path d="M3 18.5h18"/>',span:'<path d="M3 6v12M21 6v12M6 12h12M8.6 9.2 5.8 12l2.8 2.8M15.4 9.2l2.8 2.8-2.8 2.8"/>',height:'<path d="M6 3h12M6 21h12M12 6v12M9.2 8.6 12 5.8l2.8 2.8M9.2 15.4 12 18.2l2.8-2.8"/>',ground:'<path d="M3 7.5h18M3 12h18M3 16.5h18"/><path d="M6 7.5v4.5M11 12v4.5M16 7.5v4.5M8 16.5v4M18 16.5v4"/>',ship:'<path d="M3 15.5h18l-2.4 4.2H5.4z"/><path d="M6 15.5V11h12v4.5M9 11V7.5h5V11M11.5 7.5V4"/>',pier:'<path d="M3 7h18M7 7v11M17 7v11M4 20h6M14 20h6"/>',cost:'<circle cx="12" cy="12" r="9"/><path d="M10 17V7.5h3.2a2.6 2.6 0 0 1 0 5.2H8.5M8.5 15h5"/>',stress:'<rect x="3" y="4" width="18" height="16"/><path d="M3 15c4 0 4-6 9-6s5 6 9 6"/><path d="M7.5 4v16M12 4v16M16.5 4v16" stroke-width="1" opacity=".55"/>',forces:'<path d="M2.5 12h5M7.5 12 5 9.5M7.5 12 5 14.5M21.5 12h-5M16.5 12l2.5-2.5M16.5 12l2.5 2.5"/><rect x="9" y="9.5" width="6" height="5"/>',orbit:'<ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><path d="m17.6 5.2 2.8 3-3.8.9"/><circle cx="12" cy="12" r="2"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',hint:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.4V16h5v-.8c0-1 .3-1.8 1.1-2.4A6 6 0 0 0 12 3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',layers:'<path d="m12 3.5 9 4.6-9 4.6-9-4.6z"/><path d="m3 12.2 9 4.6 9-4.6M3 16.2l9 4.6 9-4.6"/>',graph:'<path d="M3.5 20.5h17M5.5 17l4-5 3.5 3 5.5-8"/><path d="M15 7h3.5v3.5"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',chevron:'<path d="m9 6 6 6-6 6"/>',lock:'<rect x="5" y="10.5" width="14" height="10"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',trophy:'<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>'},wd=(i,t,e=1)=>{let n=p=>ri(p*e),s=n(3.7),r=Ge(i,ri(t+s),s),o=ri(t+n(9)),a=ri(t+n(22)),l=ri(t+n(36)),c=n(4.6),h=n(2.6),u=n(.85),f=`M${ri(i-c)} ${ri(o+h)}a${h} ${h} 0 0 1 ${h} ${-h}h${ri(2*c-2*h)}a${h} ${h} 0 0 1 ${h} ${h}V${a}h${n(-.4)}V${l}h${n(-3.3)}V${ri(a+n(1.5))}h${ri(-2*u)}V${l}h${n(-3.3)}V${a}h${n(-.4)}z`;return r+f},Ed={"br-beam":ee(Mt(3,9,42,6.5)+Mt(10,17.5,10,3.2)+Mt(28,17.5,10,3.2)+"M12.3 20.7h5.4l-.8 15.8h-3.8zM30.3 20.7h5.4l-.8 15.8h-3.8z")+Jn(41.5),"br-truss":ee(Mt(2,30.5,44,4.5))+un("M5.5 30.5 11 13H37l5.5 17.5M11 13l6.5 17.5L24 13l6.5 17.5L37 13",3.2)+Jn(41),"br-arch":ee(Mt(2,10,44,4.5)+"M5 36C8 23 15 17.5 24 17.5S40 23 43 36h-5.5C35.6 27 31 22.4 24 22.4S12.4 27 10.5 36zM2 36h9.4l2.6 8H2zM46 36h-9.4L34 44h12z")+ee(Mt(10.8,14.5,2.7,10.5)+Mt(16.9,14.5,2.7,6)+Mt(28.4,14.5,2.7,6)+Mt(34.5,14.5,2.7,10.5))+Jn(40.5,17,31,2.6,2.4,3.5),"br-cantilever":ee(Mt(2,25,44,3.6))+un("M3.5 26.5 13 8.5l9.5 18M3.5 26.5C8 27 11.5 31 13 38c1.5-7 5-11 9.5-11.5M25.5 26.5 35 8.5l9.5 18M25.5 26.5C30 27 33.5 31 35 38c1.5-7 5-11 9.5-11.5",3)+un("M8.2 18v9.5M17.8 18v9.5M30.2 18v9.5M39.8 18v9.5",2)+ee(Mt(11.2,7,3.6,34)+Mt(33.2,7,3.6,34))+Jn(44),"br-cable":ee("M22.6 4h2.8l1.3 34h-5.4z")+ee(Mt(2,27,44,4.5))+un("M24 7 4.5 27M24 10.5l-13 16.5M24 14l-6.5 13M24 7l19.5 20M24 10.5l13 16.5M24 14l6.5 13",1.9)+Jn(42),"br-suspension":ee(Mt(11,5.5,3.6,32.5)+Mt(33.4,5.5,3.6,32.5))+ee(Mt(2,27,44,4.5))+un("M2.5 22.5Q8 16 12.8 7Q24 40 35.2 7Q40 16 45.5 22.5",2.6)+un("M17 17v10M20.5 21.5V27M24 23v4M27.5 21.5V27M31 17v10",1.6)+Jn(42),"br-pontoon":ee(Mt(3,12,42,5)+"M7.5 17h2v3.5h-2zM23 17h2v3.5h-2zM38.5 17h2v3.5h-2zM3 20.5h11l-1.8 6.5H4.8zM18.5 20.5h11l-1.8 6.5h-7.4zM34 20.5h11l-1.8 6.5h-7.4z")+Jn(32)+Jn(38.5),"loc-canal":ee(Mt(3,6,11,38)+Mt(5.5,9.5,2.3,3.4)+Mt(9.2,9.5,2.3,3.4)+Mt(5.5,15.5,2.3,3.4)+Mt(9.2,15.5,2.3,3.4)+Mt(5.5,21.5,2.3,3.4)+Mt(9.2,21.5,2.3,3.4)+Mt(34,12,11,32)+Mt(36.5,15.5,2.3,3.4)+Mt(40.2,15.5,2.3,3.4)+Mt(36.5,21.5,2.3,3.4)+Mt(40.2,21.5,2.3,3.4)+"M16 26h16v10.5h-2.2a5.8 5.8 0 0 0-11.6 0H16z")+Jn(41,16.5,31.5,2.6,2.2,3.75),"loc-river":ee("M2 27 10.5 13.5 15 19l1.7-2.7 3.3-1.2 2 1.7 2-1.7 3.2 1.2L34 27zM22 8l4.1 6.5-2.1-1.2-2 1.7-2-1.7-2.1 1.2zM40 7l4.5 8H42l4 7H34l4-7h-2.5z"+Mt(38.8,22,2.4,5))+un(mh(33,3,45,3.2,6),3)+un(mh(40.5,3,45,3.2,6),3),"loc-gorge":ee("M2 12h13.5v7h2.2v7h2v7h2V40h4.6v-7h2v-7h2v-7h2.2v-5H46v30H2zM8 3l3.6 7.4H4.4zM40 5l3.6 7.4h-7.2z"),"loc-strait":ee("M37 13h4l.4 5.5h-4.8zM36.45 20.7h5.1l.31 4.3h-5.72zM35.98 27.2h6.04l.38 5.3h-6.8z"+Mt(36,7.8,6,3.6)+"M35.5 6.3 39 3l3.5 3.3zM31 35.5l3-3h10l3 3zM3 27h25l-3.4 6.5H6.6z"+Mt(7,21,9.5,4.4)+Mt(10,16.5,3.2,3)+Mt(18,22,7.5,3.4))+Jn(38.5,3,45)+Jn(44,3,45),"loc-valley":ee(Ge(36,9.5,4.6)+"M2 28v-7c5-7 12-8.5 17-3.5 2 2 3.5 4.5 5 7.5 2.5-3.5 5.5-5.5 9.5-5.5 4.5 0 8.5 2 12.5 5.5V28zM22.2 31.5h3.6v1.2h-3.6zM18.3 35.5h11.4v1.7H18.3zM11.6 41.2h24.8v2.3H11.6z")+un("M23 30 7 46M25 30l16 16",2.2),"loc-lake":ee("M14.78 19a11 11 0 0 1 18.44 0zM13.92 20.6h20.16l.5 1.4H13.42zM13.09 23.6h21.82l.09 1.4H13z"+Mt(2,27,44,2.5)+Qs(4.4,9,3.2,8.5,1.6)+Qs(40.4,12.5,3.2,7.5,1.6)+"M8.2 27c0-6 1.6-10.5 4.6-14-1.3 4.4-2.1 9-2.1 14zM39.6 27c0-5-1.2-8.6-3.8-11.4.7 3.6 1.2 7.2 1.2 11.4z")+un("M6 27V17M42 27v-7",1.8)+un("M12 33.5h24M16 38.5h16M20.5 43.5h7",2.6),"load-ped":ee(wd(16.5,5,1)+wd(32,15,.78))+un("M21.6 24.5 27.6 27.6",1.8),"load-car":ee("M4 31v-4.5c0-1.6 1-2.6 2.5-3l5-1 4.7-6.7c.7-1 1.8-1.6 3-1.6H30.5c1.2 0 2.2.5 3 1.3l6.2 6.6 3.3.9c1.3.4 2 1.4 2 2.7V31h-3.5a5.8 5.8 0 0 0-11.5 0H19.2a5.8 5.8 0 0 0-11.5 0zM18.3 21.6 21.2 17h4.5v4.6zM27.8 17h3.1l4.4 4.6h-7.5z"+Ge(13.45,31,4.3)+Ge(13.45,31,1.5)+Ge(35.95,31,4.3)+Ge(35.95,31,1.5)),"load-truck":ee(Qs(3,9,27,22.5,1.2)+"M32 15.5h6.2c1.2 0 2.2.6 2.8 1.6l3.6 6.2c.3.6.4 1.2.4 1.8v6.4H32zM34.4 18h3.6l3 5.4h-6.6z"+Ge(10,35.8,3.8)+Ge(10,35.8,1.3)+Ge(19.5,35.8,3.8)+Ge(19.5,35.8,1.3)+Ge(38.5,35.8,3.8)+Ge(38.5,35.8,1.3)),"load-train":ee("M14 4.5h20c3 0 5 2 5 5V33c0 2.5-1.8 4-4 4H13c-2.2 0-4-1.5-4-4V9.5c0-3 2-5 5-5z"+Qs(12.8,9.5,10.4,10.5,1.2)+Qs(24.8,9.5,10.4,10.5,1.2)+Ge(15.5,29,2.3)+Ge(32.5,29,2.3)+Mt(20,28,8,2.2)+"M14.5 38.5h4.3l-3.5 5H11zM33.5 38.5h-4.3l3.5 5H37z"+Mt(5,43.5,38,2.6)),"th-history":ee("M3 7h42v14h-3.4v-4.4a3 3 0 0 0-6 0V21h-3.6v-4.4a3 3 0 0 0-6 0V21h-4.2v-4.4a3 3 0 0 0-6 0V21H12.4v-4.4a3 3 0 0 0-6 0V21H3zM3 23h42v21h-3.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34A5.2 5.2 0 0 0 6.2 34v10H3z"),"th-types":ee(Mt(3,6,19,4)+Mt(6.2,12,3.4,9)+Mt(15.4,12,3.4,9)+Mt(26,6,19,3.6)+"M26.5 21.5c1.4-7 4.4-10.6 9-10.6s7.6 3.6 9 10.6h-3.8c-1-4.2-2.6-6.6-5.2-6.6s-4.2 2.4-5.2 6.6z"+Mt(3,36.5,19,3.6)+Mt(26,38,19,3.6))+ee(Mt(6.2,26.5,3,16)+Mt(15.8,26.5,3,16))+un("M3.5 33 7.7 27.5Q12.5 40.5 17.3 27.5l4.2 5.5",2.2)+un("M27.5 38 31 28.5h9l3.5 9.5M31 28.5l4.5 9.5 4.5-9.5",2.8),"th-forces":ee(Mt(15.5,17.5,17,14)+"M2 23h5.5v-4l6 5.5-6 5.5v-4H2zM46 23h-5.5v-4l-6 5.5 6 5.5v-4h5.5zM22.5 2.5h3v6.5h4l-5.5 6.5L18.5 9h4zM22.5 46.5h3V40h4l-5.5-6.5-5.5 6.5h4z"),"th-loads":ee("M3 30q21 4.5 42 0v4q-21 4.5-42 0zM6.5 36.5 2.5 43h8zM41.5 36.5l-4 6.5h8zM14 29.5 17 15h14l3 14.5z"+Ge(24,10,5)+Ge(24,10,2.3)),"th-materials":ee("M3 6h18v5.5h-6.5v25H21V42H3v-5.5h6.5v-25H3z"+Mt(25,6,9.2,5.9)+Mt(35.8,6,9.2,5.9)+Mt(25,13.5,4.4,5.9)+Mt(31,13.5,8,5.9)+Mt(40.6,13.5,4.4,5.9)+Mt(25,21,9.2,5.9)+Mt(35.8,21,9.2,5.9)+Mt(25,28.5,4.4,5.9)+Mt(31,28.5,8,5.9)+Mt(40.6,28.5,4.4,5.9)+Mt(25,36,9.2,6)+Mt(35.8,36,9.2,6)),"th-calc":ee("M9 4h20v11h10v29H9zM31 5.5V13h7.5z"+Mt(13.5,9.5,11,2.4)+Mt(13.5,15,11,2.4)+Mt(13.5,20.5,21,2.4)+"M13.5 32 21 39.5 34.5 26l-3-3L21 33.5 16.5 29z"),"set-control":ee(Qs(15,8,18,32,9)+Mt(22.6,12.5,2.8,8)+Mt(15,21.5,18,1.6))+ee("M2.5 24 9 18.5v11zM45.5 24 39 18.5v11z"),"set-graphics":ee(Mt(4,7,40,27)+Mt(8,11,32,19))+ee("M11 27.5l8.5-9.5 6 6.5 4-4.5 7.5 7.5z"+Ge(33,15.5,2.4))+ee("M20 34h8l2 5H18z"+Mt(13,39,22,3)),"set-sound":ee("M4 18h7.5L22 9.5v29L11.5 30H4z")+ee(Mt(26.5,20,3.2,8)+Mt(31.8,15,3.2,18)+Mt(37.1,10,3.2,28)+Mt(42.4,17,3.2,14)),"set-about":ee(Ge(24,24,20)+Mt(21.4,20.5,5.2,16)+Ge(24,13.5,3.1))},fx={...dx,...Ed},Td=i=>i in Ed;function Ne(i,t=""){let e=Td(i);return`<svg class="ic ${e?"ic-game":""} ${t}"${e?"":' fill="none" stroke-width="1.6"'} aria-hidden="true"><use href="#i-${i}"/></svg>`}function Ad(){let i=Object.entries(fx).map(([e,n])=>Td(e)?`<symbol id="i-${e}" viewBox="0 0 48 48" fill="currentColor" stroke="none">${n}</symbol>`:`<symbol id="i-${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${n}</symbol>`).join(""),t=document.createElement("div");t.style.display="none",t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${i}</svg>`,document.body.prepend(t)}var Nl=`<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <path fill="#FFFFFF" fill-rule="evenodd" d="M13 6.5 16.25 3.5 19.5 6.5V48H13zM44.5 6.5 47.75 3.5 51 6.5V48h-6.5zM14.95 11h2.6v8h-2.6zM46.45 11h2.6v8h-2.6z"/>
  <path fill="#FFFFFF" d="M2 36h60v7H2zM2 48h60v4.5H2zM9 56.5h46V60H9z"/>
  <path fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linejoin="round" d="M4 37Q10.5 25 16.25 8Q32 58 47.75 8Q53.5 25 60 37"/>
  <path fill="none" stroke="#FFFFFF" stroke-width="2.2" d="M22.3 23.5v13M27 29.5v7M32 31.5v5M37 29.5v7M41.7 23.5v13"/>
</svg>`;var zi={rock:{name:"\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0441\u043A\u0430\u043B\u0430"},gravel:{name:"\u0413\u0440\u0430\u0432\u0438\u0439 \u0438 \u043F\u043B\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0441\u043E\u043A",short:"\u0433\u0440\u0430\u0432\u0438\u0439"},clay:{name:"\u0421\u0443\u0433\u043B\u0438\u043D\u043E\u043A",short:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A"},silt:{name:"\u0421\u043B\u0430\u0431\u044B\u0439 \u0438\u043B\u0438\u0441\u0442\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0438\u043B"}},ki=[{id:"canal",name:"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u043A\u0430\u043D\u0430\u043B",region:"\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0446\u0435\u043D\u0442\u0440 \u0433\u043E\u0440\u043E\u0434\u0430",icon:"loc-canal",difficulty:1,span:42,height:6,flow:.3,wind:20,seismic:0,ground:"gravel",maxPiers:1,fairway:18,waves:.2,recommendedLoad:"cars",ideal:["beam","arch"],brief:"\u0423\u0437\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B \u043C\u0435\u0436\u0434\u0443 \u0433\u0440\u0430\u043D\u0438\u0442\u043D\u044B\u043C\u0438 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438. \u041F\u043E \u043A\u0430\u043D\u0430\u043B\u0443 \u0445\u043E\u0434\u044F\u0442 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0443 \u0440\u0443\u0441\u043B\u0430 \u043D\u0443\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043C\u043E\u0441\u0442\u043E\u043C \u0434\u043B\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043E\u0432 \u0438 \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",facts:["\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 18 \u043C","\u041F\u043B\u043E\u0442\u043D\u043E\u0435 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0435 \u043E\u043A\u0440\u0443\u0436\u0435\u043D\u0438\u0435","\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0435 \u0442\u0435\u0447\u0435\u043D\u0438\u0435"],scene:{kind:"canal",span:46,deckY:6.2,waterY:0,bankY:4.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[20,18,68],target:[0,4.5,0]},view:{pos:[150,112,200],target:[0,0,0]}}},{id:"river",name:"\u0411\u0443\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430",region:"\u041F\u0440\u0435\u0434\u0433\u043E\u0440\u044C\u044F, \u0442\u0430\u0451\u0436\u043D\u044B\u0439 \u0440\u0430\u0439\u043E\u043D",icon:"loc-river",difficulty:2,span:120,height:16,flow:4.5,wind:22,seismic:6,ground:"rock",maxPiers:2,fairway:0,waves:1,recommendedLoad:"trucks",ideal:["truss","arch"],brief:"\u0413\u043E\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430 \u0441 \u043F\u043E\u0440\u043E\u0433\u0430\u043C\u0438 \u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C\u044E \u0442\u0435\u0447\u0435\u043D\u0438\u044F 4,5 \u043C/\u0441. \u0412\u0435\u0441\u043D\u043E\u0439 \u2014 \u043B\u0435\u0434\u043E\u0445\u043E\u0434 \u0438 \u043F\u0430\u0432\u043E\u0434\u043E\u043A. \u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0431\u044B\u0441\u0442\u0440\u043E \u043F\u043E\u0434\u043C\u044B\u0432\u0430\u0435\u0442.",task:"\u041F\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043C\u043E\u0441\u0442 \u0434\u043B\u044F \u043B\u0435\u0441\u043E\u0432\u043E\u0437\u043E\u0432 \u0438 \u0433\u0440\u0443\u0437\u043E\u0432\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u0431\u0443\u0440\u043D\u0443\u044E \u0440\u0435\u043A\u0443.",facts:["\u0422\u0435\u0447\u0435\u043D\u0438\u0435 4,5 \u043C/\u0441","\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C 6 \u0431\u0430\u043B\u043B\u043E\u0432"],scene:{kind:"river",span:72,deckY:13,waterY:0,bankY:9,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[48,34,92],target:[0,6,0]},view:{pos:[200,150,250],target:[0,2,0]}}},{id:"gorge",name:"\u0413\u043E\u0440\u043D\u043E\u0435 \u0443\u0449\u0435\u043B\u044C\u0435",region:"\u0412\u044B\u0441\u043E\u043A\u043E\u0433\u043E\u0440\u044C\u0435",icon:"loc-gorge",difficulty:3,span:260,height:170,flow:2,wind:28,seismic:7,ground:"rock",maxPiers:0,fairway:0,waves:0,recommendedLoad:"trucks",ideal:["arch"],brief:"\u041E\u0442\u0432\u0435\u0441\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u0433\u043B\u0443\u0431\u0438\u043D\u0430 170 \u043C. \u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0434\u043D\u043E \u0443\u0449\u0435\u043B\u044C\u044F \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u2014 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0443\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0446\u0435\u043B\u0438\u043A\u043E\u043C.",task:"\u041F\u0440\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u0430\u0432\u0442\u043E\u0434\u043E\u0440\u043E\u0433\u0443 \u0447\u0435\u0440\u0435\u0437 \u0443\u0449\u0435\u043B\u044C\u0435 \u0434\u043B\u044F \u0433\u0440\u0443\u0437\u043E\u0432\u043E\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430.",facts:["\u0413\u043B\u0443\u0431\u0438\u043D\u0430 170 \u043C","\u041F\u043E\u0440\u044B\u0432\u0438\u0441\u0442\u044B\u0439 \u0432\u0435\u0442\u0435\u0440 28 \u043C/\u0441","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C 7 \u0431\u0430\u043B\u043B\u043E\u0432"],scene:{kind:"gorge",span:112,deckY:70,waterY:0,bankY:66,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[42,62,162],target:[0,56,0]},view:{pos:[60,250,390],target:[0,30,-10]}}},{id:"strait",name:"\u041C\u043E\u0440\u0441\u043A\u043E\u0439 \u043F\u0440\u043E\u043B\u0438\u0432",region:"\u041F\u043E\u0431\u0435\u0440\u0435\u0436\u044C\u0435, \u0432\u044B\u0445\u043E\u0434 \u0432 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0435 \u043C\u043E\u0440\u0435",icon:"loc-strait",difficulty:4,span:1280,height:67,flow:1.8,wind:34,seismic:6,ground:"silt",maxPiers:2,fairway:900,waves:2.5,recommendedLoad:"trucks",ideal:["suspension"],brief:"\u0428\u0438\u0440\u043E\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0438\u0432 \u0441 \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u044B\u043C \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E\u043C: \u043F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C \u0434\u043E\u043B\u0436\u043D\u044B \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u043A\u0440\u0443\u043F\u043D\u044B\u0435 \u0441\u0443\u0434\u0430. \u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440 \u0441 \u043C\u043E\u0440\u044F \u0438 \u0441\u043B\u0430\u0431\u043E\u0435 \u0438\u043B\u0438\u0441\u0442\u043E\u0435 \u0434\u043D\u043E.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C, \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044F \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440.",facts:["\u0428\u0438\u0440\u0438\u043D\u0430 1 280 \u043C","\u041F\u043E\u0434\u043C\u043E\u0441\u0442\u043E\u0432\u043E\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442 67 \u043C","\u0412\u0435\u0442\u0435\u0440 \u0434\u043E 34 \u043C/\u0441"],scene:{kind:"strait",span:230,deckY:30,waterY:0,bankY:14,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[150,62,230],target:[0,28,0]},view:{pos:[420,290,500],target:[0,0,0]}}},{id:"valley",name:"\u0428\u0438\u0440\u043E\u043A\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430",region:"\u0420\u0430\u0432\u043D\u0438\u043D\u0430, \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C",icon:"loc-valley",difficulty:2,span:420,height:32,flow:.5,wind:18,seismic:0,ground:"clay",maxPiers:10,fairway:0,waves:0,recommendedLoad:"rail",ideal:["truss","beam"],brief:"\u041F\u043E\u043B\u043E\u0433\u0430\u044F \u0434\u043E\u043B\u0438\u043D\u0430 \u0441 \u0440\u0443\u0447\u044C\u0451\u043C \u0438 \u043F\u043E\u0439\u043C\u043E\u0439 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 420 \u043C. \u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E, \u043D\u043E \u0433\u0440\u0443\u043D\u0442 \u2014 \u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A, \u0431\u0435\u0437 \u0441\u043A\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",task:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0443\u044E \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C \u0447\u0435\u0440\u0435\u0437 \u0434\u043E\u043B\u0438\u043D\u0443 (\u0432\u0438\u0430\u0434\u0443\u043A).",facts:["\u0414\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 420 \u043C","\u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u043F\u043E\u0440\u044B","\u0422\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],scene:{kind:"valley",span:170,deckY:24,waterY:0,bankY:20,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[100,52,150],target:[0,19,0]},view:{pos:[400,270,470],target:[0,10,0]}}},{id:"lake",name:"\u041E\u0437\u0451\u0440\u043D\u0430\u044F \u043F\u0440\u043E\u0442\u043E\u043A\u0430",region:"\u0417\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439, \u0442\u0438\u0445\u0430\u044F \u0432\u043E\u0434\u0430",icon:"loc-lake",difficulty:2,span:310,height:2.5,flow:.15,wind:16,seismic:0,ground:"silt",maxPiers:6,fairway:0,waves:.4,recommendedLoad:"cars",ideal:["pontoon"],brief:"\u0422\u0438\u0445\u0430\u044F \u043F\u0440\u043E\u0442\u043E\u043A\u0430 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 310 \u043C \u0438 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439 14 \u043C. \u0414\u043D\u043E \u043F\u043E\u043A\u0440\u044B\u0442\u043E \u0442\u043E\u043B\u0441\u0442\u044B\u043C \u0441\u043B\u043E\u0435\u043C \u0438\u043B\u0430 \u2014 \u043E\u043F\u043E\u0440\u044B \u043E\u0431\u043E\u0439\u0434\u0443\u0442\u0441\u044F \u043E\u0447\u0435\u043D\u044C \u0434\u043E\u0440\u043E\u0433\u043E. \u0422\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0447\u0442\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442.",task:"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043D\u0435\u0434\u043E\u0440\u043E\u0433\u0443\u044E \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0443 \u0434\u043B\u044F \u0442\u0443\u0440\u0438\u0441\u0442\u043E\u0432 \u0438 \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",facts:["\u0413\u043B\u0443\u0431\u0438\u043D\u0430 14 \u043C","\u0421\u043B\u0430\u0431\u044B\u0439 \u0438\u043B\u0438\u0441\u0442\u044B\u0439 \u0433\u0440\u0443\u043D\u0442","\u0422\u0435\u0447\u0435\u043D\u0438\u0435 0,15 \u043C/\u0441"],scene:{kind:"lake",span:150,deckY:2.2,waterY:0,bankY:2.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[44,52,130],target:[0,1,0]},view:{pos:[330,220,400],target:[0,0,0]}}}],yi=i=>ki.find(t=>t.id===i);var tr=[{id:"beam",name:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439",full:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-beam",material:"\u041F\u0440\u0435\u0434\u043D\u0430\u043F\u0440\u044F\u0436\u0451\u043D\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 60 \u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:60,multiSpan:!0,capacity:75,windLimit:40,seismicLimit:8.5,railFactor:1,needsRock:!1,costPerM:1.2,color:12170410,summary:"\u0421\u0430\u043C\u0430\u044F \u043F\u0440\u043E\u0441\u0442\u0430\u044F \u0438 \u0440\u0430\u0441\u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0451\u043D\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430: \u0431\u0430\u043B\u043A\u0430 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431. \u0412\u0435\u0440\u0445 \u0431\u0430\u043B\u043A\u0438 \u0441\u0436\u0430\u0442, \u043D\u0438\u0437 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442.",pros:["\u0414\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u0441\u044F","\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0432\u0438\u0430\u0434\u0443\u043A\u043E\u0432 \u0441 \u043C\u043D\u043E\u0433\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"],cons:["\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440","\u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0443\u044F\u0437\u0432\u0438\u043C\u044B \u0434\u043B\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F"],examples:["\u0411\u043E\u043B\u044C\u0448\u0438\u043D\u0441\u0442\u0432\u043E \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432","\u0412\u0438\u0430\u0434\u0443\u043A\u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u044B\u0445 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0435\u0439"],theory:"forces"},{id:"truss",name:"\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0444\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-truss",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 160 \u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:160,multiSpan:!0,capacity:90,windLimit:45,seismicLimit:8,railFactor:1.05,needsRock:!1,costPerM:1.8,color:4157274,summary:"\u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0438\u0437 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432: \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u0442\u0435\u0440\u0436\u0435\u043D\u044C \u043B\u0438\u0431\u043E \u0441\u0436\u0430\u0442, \u043B\u0438\u0431\u043E \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442. \u041B\u0451\u0433\u043A\u0430\u044F \u0438 \u043E\u0447\u0435\u043D\u044C \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0436\u0435\u043B\u0435\u0437\u043D\u044B\u0445 \u0434\u043E\u0440\u043E\u0433.",pros:["\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C \u2014 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u041C\u0430\u043B\u044B\u0439 \u0432\u0435\u0441 \u043F\u0440\u0438 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u043A\u0440\u0430\u0441\u043A\u0438 \u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F","\u041C\u043D\u043E\u0433\u043E \u0443\u0437\u043B\u043E\u0432 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439"],examples:["\u041C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0415\u043D\u0438\u0441\u0435\u0439 \u0432 \u041A\u0440\u0430\u0441\u043D\u043E\u044F\u0440\u0441\u043A\u0435 (1899)","\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u0412\u043E\u043B\u0433\u0443"],theory:"types"},{id:"arch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439",full:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443",icon:"br-arch",material:"\u0421\u0442\u0430\u043B\u044C \u0438 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 550 \u043C",maxSpan:550,multiSpan:!1,capacity:80,windLimit:45,seismicLimit:9,railFactor:.95,needsRock:!0,costPerM:2.4,color:14275268,summary:"\u0410\u0440\u043A\u0430 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u0432 \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0440\u0430\u0441\u043F\u043E\u0440. \u041D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",pros:["\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435 \u0443\u0449\u0435\u043B\u044C\u044F \u0431\u0435\u0437 \u043E\u043F\u043E\u0440","\u0414\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u0435\u043D \u0438 \u043A\u0440\u0430\u0441\u0438\u0432"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u043E\u0432","\u0421\u043B\u043E\u0436\u043D\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436 \u0430\u0440\u043A\u0438"],examples:["\u041C\u043E\u0441\u0442 \u0427\u0430\u043E\u0442\u044F\u043D\u044C\u043C\u044D\u043D\u044C, \u041A\u0438\u0442\u0430\u0439 (552 \u043C)","\u0420\u0438\u043C\u0441\u043A\u0438\u0439 \u0430\u043A\u0432\u0435\u0434\u0443\u043A \u041F\u043E\u043D-\u0434\u044E-\u0413\u0430\u0440"],theory:"forces"},{id:"cantilever",name:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-cantilever",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 550 \u043C",maxSpan:550,multiSpan:!1,capacity:85,windLimit:42,seismicLimit:7.5,railFactor:1,needsRock:!1,costPerM:2.6,color:10238762,summary:"\u0414\u0432\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 \u043D\u0430\u0432\u0441\u0442\u0440\u0435\u0447\u0443 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0443 \u043E\u0442 \u043E\u043F\u043E\u0440 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u043E\u0439 \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u0439. \u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0431\u0435\u0437 \u043B\u0435\u0441\u043E\u0432 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.",pros:["\u041C\u043E\u043D\u0442\u0430\u0436 \u0431\u0435\u0437 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u043E\u043F\u043E\u0440 \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435","\u0412\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],cons:["\u041E\u0447\u0435\u043D\u044C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u044B\u0439 \u0438 \u0434\u043E\u0440\u043E\u0433\u043E\u0439","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0435"],examples:["\u0424\u043E\u0440\u0442-\u0411\u0440\u0438\u0434\u0436, \u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0438\u044F (1890)","\u041A\u0432\u0435\u0431\u0435\u043A\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u041A\u0430\u043D\u0430\u0434\u0430 (549 \u043C)"],theory:"history"},{id:"cable",name:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439",full:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0434\u0432\u0443\u043C\u044F \u043F\u0438\u043B\u043E\u043D\u0430\u043C\u0438",icon:"br-cable",material:"\u0421\u0442\u0430\u043B\u044C, \u0432\u044B\u0441\u043E\u043A\u043E\u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u043D\u0430\u0442\u044B",spanRange:"\u0434\u043E 1 100 \u043C",maxSpan:1100,multiSpan:!1,capacity:60,windLimit:48,seismicLimit:9,railFactor:.85,needsRock:!1,costPerM:3.5,color:15659765,summary:"\u041F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u043E \u043A \u043F\u0438\u043B\u043E\u043D\u0430\u043C \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u043A\u0430\u043D\u0430\u0442\u0430\u043C\u0438 \u2014 \u0432\u0430\u043D\u0442\u0430\u043C\u0438. \u0412\u0430\u043D\u0442\u044B \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B, \u043F\u0438\u043B\u043E\u043D\u044B \u0441\u0436\u0430\u0442\u044B.",pros:["\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043F\u0440\u0438 \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438","\u0425\u043E\u0440\u043E\u0448\u0430\u044F \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C"],cons:["\u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u044B","\u0414\u043E\u0440\u043E\u0433\u0438\u0435 \u043A\u0430\u043D\u0430\u0442\u044B \u0438 \u0438\u0445 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435"],examples:["\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u0412\u043B\u0430\u0434\u0438\u0432\u043E\u0441\u0442\u043E\u043A (1 104 \u043C)","\u041C\u043E\u0441\u0442 \u0421\u0443\u0442\u0443\u043D, \u041A\u0438\u0442\u0430\u0439 (1 088 \u043C)"],theory:"types"},{id:"suspension",name:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439",full:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043D\u0435\u0441\u0443\u0449\u0438\u043C\u0438 \u043A\u0430\u0431\u0435\u043B\u044F\u043C\u0438",icon:"br-suspension",material:"\u0421\u0442\u0430\u043B\u044C, \u043A\u0430\u0431\u0435\u043B\u0438 \u0438\u0437 \u043F\u0440\u043E\u0432\u043E\u043B\u043E\u043A",spanRange:"\u0434\u043E 2 000 \u043C",maxSpan:2e3,multiSpan:!1,capacity:45,windLimit:50,seismicLimit:9,railFactor:.5,needsRock:!1,costPerM:4.5,color:12863532,summary:"\u0413\u043B\u0430\u0432\u043D\u044B\u0435 \u043A\u0430\u0431\u0435\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B \u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0432 \u0430\u043D\u043A\u0435\u0440\u0430\u0445 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430\u0445; \u0431\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438 \u0432\u0438\u0441\u0438\u0442 \u043D\u0430 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430\u0445.",pros:["\u0420\u0435\u043A\u043E\u0440\u0434\u043D\u044B\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u2014 \u0434\u043E 2 \u043A\u043C","\u041D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0443"],cons:["\u0413\u0438\u0431\u043A\u0438\u0439: \u043F\u043B\u043E\u0445\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0432\u0435\u0442\u0440\u0443 (\u0444\u043B\u0430\u0442\u0442\u0435\u0440)"],examples:["\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u0412\u043E\u0440\u043E\u0442\u0430, \u0421\u0428\u0410 (1 280 \u043C)","\u041C\u043E\u0441\u0442 \u0427\u0430\u043D\u0430\u043A\u043A\u0430\u043B\u0435-1915, \u0422\u0443\u0440\u0446\u0438\u044F (2 023 \u043C)"],theory:"calc"},{id:"pontoon",name:"\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439",full:"\u041F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",icon:"br-pontoon",material:"\u0421\u0442\u0430\u043B\u044C, \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0435 \u043F\u043E\u043D\u0442\u043E\u043D\u044B",spanRange:"\u043B\u044E\u0431\u043E\u0439 \u2014 \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435",maxSpan:1e5,multiSpan:!1,floating:!0,capacity:24,windLimit:22,seismicLimit:9,railFactor:.3,needsRock:!1,costPerM:.6,color:5925752,summary:"\u041D\u0430\u0441\u0442\u0438\u043B \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0445 \u043F\u043E\u043D\u0442\u043E\u043D\u0430\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u0438\u043B\u0430 \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430. \u0421\u0442\u0440\u043E\u0438\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u043E, \u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435.",pros:["\u041E\u0447\u0435\u043D\u044C \u0434\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F","\u041D\u0435 \u043D\u0443\u0436\u043D\u044B \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0441\u043B\u0430\u0431\u043E\u043C \u0434\u043D\u0435"],cons:["\u0411\u043E\u0438\u0442\u0441\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F, \u0432\u043E\u043B\u043D \u0438 \u0432\u0435\u0442\u0440\u0430","\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E"],examples:["\u041C\u043E\u0441\u0442 \u042D\u0432\u0435\u0440\u0433\u0440\u0438\u043D-\u041F\u043E\u0439\u043D\u0442, \u0421\u0428\u0410","\u0412\u043E\u0435\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u041F\u041C\u041F"],theory:"types"}],On=i=>tr.find(t=>t.id===i);var gh=[{id:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F",short:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u044B",icon:"load-ped",q:6,dyn:1,note:"\u0422\u043E\u043B\u043F\u0430 \u043B\u044E\u0434\u0435\u0439, 4 \u043A\u041F\u0430 \u043D\u0430 \u0442\u0440\u043E\u0442\u0443\u0430\u0440"},{id:"cars",name:"\u041B\u0435\u0433\u043A\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442",short:"\u041B\u0435\u0433\u043A\u043E\u0432\u044B\u0435",icon:"load-car",q:18,dyn:1,note:"\u041F\u043E\u0442\u043E\u043A \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439"},{id:"trucks",name:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u041014)",short:"\u0413\u0440\u0443\u0437\u043E\u0432\u044B\u0435",icon:"load-truck",q:30,dyn:1,note:"\u041D\u043E\u0440\u043C\u0430\u0442\u0438\u0432\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u041014 \u043F\u043E \u0421\u041F 35.13330"},{id:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F (\u042114)",short:"\u041F\u043E\u0435\u0437\u0434",icon:"load-train",q:48,dyn:1.1,note:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0441\u043E\u0441\u0442\u0430\u0432, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1"}],Hi=[{id:"low",name:"\u041D\u0438\u0437\u043A\u0430\u044F",k:.8},{id:"mid",name:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",k:1},{id:"high",name:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",k:1.25}],ao=i=>gh.find(t=>t.id===i);var px=`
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
</svg>`,mx=`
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
</svg>`,gx=`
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
</svg>`,_x=`
<svg class="diagram" viewBox="0 0 560 170" role="img" aria-label="\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F">
  <rect x="30" y="49" width="500" height="8" fill="#444"/>
  <rect x="30" y="49" width="300" height="8" fill="var(--c-ok)"/>
  <rect x="30" y="109" width="500" height="8" fill="#444"/>
  <rect x="30" y="109" width="500" height="8" fill="var(--c-fail)"/>
  <line x1="430" y1="28" x2="430" y2="140" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="434" y="24" class="d-lbl">u = 1 (\u043F\u0440\u0435\u0434\u0435\u043B)</text>
  <text x="30" y="88" class="d-lbl">u = 0,6 \u2192 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K \u2248 1,7</text>
  <text x="30" y="150" class="d-lbl">u = 1,25 \u2192 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438</text>
</svg>`,us=[{id:"history",title:"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F",icon:"th-history",minutes:6,lead:"\u041C\u043E\u0441\u0442\u044B \u2014 \u043E\u0434\u043D\u0438 \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u0434\u0440\u0435\u0432\u043D\u0438\u0445 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0445 \u0441\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u0438\u0439. \u0418\u0445 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432: \u0434\u0435\u0440\u0435\u0432\u043E, \u043A\u0430\u043C\u0435\u043D\u044C, \u0447\u0443\u0433\u0443\u043D, \u0441\u0442\u0430\u043B\u044C, \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D.",body:`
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
          <tr><td>\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439</td><td>\u0418\u0437\u0433\u0438\u0431 \u0431\u0430\u043B\u043A\u0438 \u043C\u0435\u0436\u0434\u0443 \u043E\u043F\u043E\u0440\u0430\u043C\u0438</td><td>\u0434\u043E 60\u2013200 \u043C</td></tr>
          <tr><td>\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0441\u0442\u0435\u0440\u0436\u043D\u0435\u0439 \u0440\u0435\u0448\u0451\u0442\u043A\u0438</td><td>\u0434\u043E 160\u2013550 \u043C</td></tr>
          <tr><td>\u0410\u0440\u043E\u0447\u043D\u044B\u0439</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0430\u0440\u043A\u0438, \u0440\u0430\u0441\u043F\u043E\u0440 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430</td><td>\u0434\u043E 550 \u043C</td></tr>
          <tr><td>\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439</td><td>\u041A\u043E\u043D\u0441\u043E\u043B\u0438, \u0443\u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0448\u0435\u043D\u043D\u044B\u0435 \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u043C\u0438</td><td>\u0434\u043E 550 \u043C</td></tr>
          <tr><td>\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439</td><td>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0432\u0430\u043D\u0442, \u0441\u0436\u0430\u0442\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u043E\u0432</td><td>\u0434\u043E 1 100 \u043C</td></tr>
          <tr><td>\u0412\u0438\u0441\u044F\u0447\u0438\u0439</td><td>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0433\u043B\u0430\u0432\u043D\u044B\u0445 \u043A\u0430\u0431\u0435\u043B\u0435\u0439</td><td>\u0434\u043E 2 000 \u043C</td></tr>
          <tr><td>\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439</td><td>\u041F\u043B\u0430\u0432\u0443\u0447\u0435\u0441\u0442\u044C (\u0437\u0430\u043A\u043E\u043D \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430)</td><td>\u043B\u044E\u0431\u043E\u0439 \u043D\u0430 \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u0435</td></tr>
        </tbody>
      </table>
      <p>\u0415\u0441\u043B\u0438 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E, \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0434\u0435\u043B\u044F\u0442 \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432 \u2014 \u0442\u0430\u043A \u0441\u0442\u0440\u043E\u044F\u0442 <b>\u0432\u0438\u0430\u0434\u0443\u043A\u0438</b>. \u0415\u0441\u043B\u0438 \u043D\u0435\u043B\u044C\u0437\u044F (\u0433\u043B\u0443\u0431\u043E\u043A\u043E\u0435 \u0443\u0449\u0435\u043B\u044C\u0435, \u0431\u0443\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430, \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440) \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430, \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0432\u0441\u0451 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 7 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u2014 \u043F\u043E \u043E\u0434\u043D\u043E\u0439 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0442\u0438\u043F. \u041E\u0442\u043A\u0440\u043E\u0439 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u043E\u0441\u0442\u044B \u0432 3D \u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0443\u0441\u0438\u043B\u0438\u0439.</div>`,quiz:{q:"\u041A\u0430\u043A\u043E\u0439 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0441\u0430\u043C\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442?",options:["\u0410\u0440\u043E\u0447\u043D\u044B\u0439","\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439","\u0412\u0438\u0441\u044F\u0447\u0438\u0439"],answer:2}},{id:"forces",title:"\u0421\u0436\u0430\u0442\u0438\u0435, \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435, \u0438\u0437\u0433\u0438\u0431",icon:"th-forces",minutes:7,lead:"\u041B\u044E\u0431\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0430 \u043C\u043E\u0441\u0442 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u044F. \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u0443 \u0432\u0430\u0436\u043D\u043E, \u0447\u0442\u043E\u0431\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u043B \u0442\u0430\u043A, \u043A\u0430\u043A \u0435\u043C\u0443 \xAB\u0443\u0434\u043E\u0431\u043D\u043E\xBB \u0435\u0433\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0443.",body:`
      <h3>\u0411\u0430\u043B\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431</h3>
      ${px}
      <p>\u041F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439 \u0431\u0430\u043B\u043A\u0430 \u043F\u0440\u043E\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0412\u0435\u0440\u0445\u043D\u0438\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430 \u0443\u043A\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u2014 <span class="c-compress">\u0441\u0436\u0430\u0442\u0438\u0435</span>, \u043D\u0438\u0436\u043D\u0438\u0435 \u0443\u0434\u043B\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u2014 <span class="c-tension">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>. \u0411\u0435\u0442\u043E\u043D \u0445\u043E\u0440\u043E\u0448\u043E \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0436\u0430\u0442\u0438\u044E, \u043D\u043E \u043F\u043B\u043E\u0445\u043E \u2014 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u044E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u043D\u0438\u0436\u043D\u044E\u044E \u0437\u043E\u043D\u0443 \u043A\u043B\u0430\u0434\u0443\u0442 \u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443.</p>
      <h3>\u0410\u0440\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435</h3>
      ${mx}
      <p>\u0410\u0440\u043A\u0430 \xAB\u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442\xBB \u0431\u0435\u0440\u0435\u0433\u0430 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0438\u043B\u043E\u0439 \u2014 <b>\u0440\u0430\u0441\u043F\u043E\u0440\u043E\u043C</b>. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0430\u0440\u043E\u0447\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0441\u0442\u0440\u043E\u044F\u0442 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435: \u0441\u043B\u0430\u0431\u044B\u0439 \u0433\u0440\u0443\u043D\u0442 \u0441\u0434\u0432\u0438\u043D\u0435\u0442\u0441\u044F \u0438 \u0430\u0440\u043A\u0430 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u0442\u0441\u044F.</p>
      <h3>\u041A\u0430\u0431\u0435\u043B\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0430 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</h3>
      ${gx}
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
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0442\u044B \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0448\u044C \u0442\u0438\u043F \u0438 \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F, \u0430 \u0432\u0435\u0442\u0435\u0440, \u0441\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C \u0438 \u0433\u0440\u0443\u043D\u0442 \u0437\u0430\u0434\u0430\u0451\u0442 \u0441\u0430\u043C\u0430 \u043B\u043E\u043A\u0430\u0446\u0438\u044F.</div>`,quiz:{q:"\u0427\u0442\u043E \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442?",options:["\u0412\u0435\u0441 \u0441\u043D\u0435\u0433\u0430","\u0420\u0430\u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u0434\u0432\u0438\u0436\u0443\u0449\u0438\u043C\u0441\u044F \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043E\u043C","\u0422\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u0443 \u0441\u0442\u0430\u043B\u0438"],answer:1}},{id:"materials",title:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0438 \u043E\u043F\u043E\u0440\u044B",icon:"th-materials",minutes:5,lead:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0432\u0435\u0441, \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0438 \u0434\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u043D\u043E\u0441\u0442\u044C \u043C\u043E\u0441\u0442\u0430, \u0430 \u043E\u043F\u043E\u0440\u044B \u2014 \u0442\u043E, \u043A\u0430\u043A \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u0433\u0440\u0443\u043D\u0442.",body:`
      <table class="t-table">
        <thead><tr><th>\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B</th><th>\u0421\u0438\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430</th><th>\u0421\u043B\u0430\u0431\u0430\u044F \u0441\u0442\u043E\u0440\u043E\u043D\u0430</th></tr></thead>
        <tbody>
          <tr><td>\u041A\u0430\u043C\u0435\u043D\u044C</td><td>\u0421\u0436\u0430\u0442\u0438\u0435, \u0434\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u043D\u043E\u0441\u0442\u044C</td><td>\u041D\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435, \u0442\u044F\u0436\u0451\u043B\u044B\u0439</td></tr>
          <tr><td>\u0414\u0435\u0440\u0435\u0432\u043E</td><td>\u041B\u0451\u0433\u043A\u043E\u0435, \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0435</td><td>\u0413\u043D\u0438\u0451\u0442, \u0433\u043E\u0440\u0438\u0442</td></tr>
          <tr><td>\u0421\u0442\u0430\u043B\u044C</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</td><td>\u041A\u043E\u0440\u0440\u043E\u0437\u0438\u044F, \u043D\u0443\u0436\u043D\u0430 \u043E\u043A\u0440\u0430\u0441\u043A\u0430</td></tr>
          <tr><td>\u0416\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D</td><td>\u0414\u0451\u0448\u0435\u0432, \u043F\u0440\u043E\u0447\u0435\u043D \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435</td><td>\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u0432\u0435\u0441</td></tr>
          <tr><td>\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0442\u044B</td><td>\u041B\u0451\u0433\u043A\u0438\u0435, \u043D\u0435 \u0440\u0436\u0430\u0432\u0435\u044E\u0442</td><td>\u0414\u043E\u0440\u043E\u0433\u0438</td></tr>
        </tbody>
      </table>
      <h3>\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F</h3>
      <p>\u041B\u0443\u0447\u0448\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u2014 \u0441\u043A\u0430\u043B\u0430. \u041D\u0430 \u0441\u043B\u0430\u0431\u044B\u0445 \u0433\u0440\u0443\u043D\u0442\u0430\u0445 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u0441\u0432\u0430\u0438 \u0434\u043B\u0438\u043D\u043E\u0439 \u0434\u0435\u0441\u044F\u0442\u043A\u0438 \u043C\u0435\u0442\u0440\u043E\u0432. \u0412 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u0440\u0435\u043A\u0435 \u0432\u043E\u0434\u0430 \u0432\u044B\u043C\u044B\u0432\u0430\u0435\u0442 \u0433\u0440\u0443\u043D\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u043E\u043F\u043E\u0440 \u2014 \u044D\u0442\u043E \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F <b>\u0440\u0430\u0437\u043C\u044B\u0432</b>, \u043E\u0434\u043D\u0430 \u0438\u0437 \u0447\u0430\u0441\u0442\u044B\u0445 \u043F\u0440\u0438\u0447\u0438\u043D \u0430\u0432\u0430\u0440\u0438\u0439 \u043C\u043E\u0441\u0442\u043E\u0432.</p>`,quiz:{q:"\u041F\u043E\u0447\u0435\u043C\u0443 \u0432 \u043D\u0438\u0436\u043D\u044E\u044E \u0447\u0430\u0441\u0442\u044C \u0431\u0435\u0442\u043E\u043D\u043D\u043E\u0439 \u0431\u0430\u043B\u043A\u0438 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443?",options:["\u0414\u043B\u044F \u043A\u0440\u0430\u0441\u043E\u0442\u044B","\u0411\u0435\u0442\u043E\u043D \u043F\u043B\u043E\u0445\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435","\u0427\u0442\u043E\u0431\u044B \u043C\u043E\u0441\u0442 \u0431\u044B\u043B \u043B\u0435\u0433\u0447\u0435"],answer:1}},{id:"calc",title:"\u0420\u0430\u0441\u0447\u0451\u0442 \u0438 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438",icon:"th-calc",minutes:6,lead:"\u0420\u0430\u0441\u0447\u0451\u0442 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0445\u0432\u0430\u0442\u0438\u0442 \u043B\u0438 \u043C\u043E\u0441\u0442\u0443 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438. \u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043F\u043E \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F\u043C.",body:`
      <h3>\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F</h3>
      ${_x}
      <p>\u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 <b>u = \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 / \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C</b>. \u0415\u0441\u043B\u0438 u \u2264 1 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0432\u0435\u043B\u0438\u0447\u0438\u043D\u0430 K = 1/u \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 <b>\u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438</b>.</p>
      <h3>\u0414\u0432\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0439</h3>
      <ul>
        <li><b>\u041F\u0435\u0440\u0432\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043F\u043E\u0442\u0435\u0440\u044F \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438: \u0440\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435, \u043F\u043E\u0442\u0435\u0440\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438, \u043E\u043F\u0440\u043E\u043A\u0438\u0434\u044B\u0432\u0430\u043D\u0438\u0435.</li>
        <li><b>\u0412\u0442\u043E\u0440\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043D\u0435\u043F\u0440\u0438\u0433\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u043A \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0439 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438: \u0447\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0433\u0438\u0431\u044B, \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F, \u0442\u0440\u0435\u0449\u0438\u043D\u044B.</li>
      </ul>
      <h3>\u0423\u0440\u043E\u043A \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437</h3>
      <p>\u0412 1940 \u0433\u043E\u0434\u0443 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437 \u0432 \u0421\u0428\u0410 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u043B\u0441\u044F \u043F\u0440\u0438 \u0432\u0435\u0442\u0440\u0435 \u0432\u0441\u0435\u0433\u043E \u043E\u043A\u043E\u043B\u043E 19 \u043C/\u0441: \u0443\u0437\u043A\u043E\u0435 \u0438 \u0433\u0438\u0431\u043A\u043E\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u0432\u043E\u0448\u043B\u043E \u0432 \u0430\u0432\u0442\u043E\u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F (\u0444\u043B\u0430\u0442\u0442\u0435\u0440). \u0421 \u0442\u0435\u0445 \u043F\u043E\u0440 \u0432\u0441\u0435 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043C\u043E\u0441\u0442\u044B \u043F\u0440\u043E\u0434\u0443\u0432\u0430\u044E\u0442 \u0432 \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0442\u0440\u0443\u0431\u0430\u0445.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0435\u0441\u043B\u0438 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u0430\u0451\u0442 u &gt; 1, \u043C\u043E\u0441\u0442 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F <span class="c-fail">\u043A\u0440\u0430\u0441\u043D\u044B\u043C</span> \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u043E\u0442\u043A\u0430\u0437\u0430.</div>`,quiz:{q:"\u0427\u0435\u043C\u0443 \u0440\u0430\u0432\u0435\u043D \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K, \u0435\u0441\u043B\u0438 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F u = 0,5?",options:["0,5","1","2"],answer:2}}],_h=i=>us.find(t=>t.id===i);var Dt=(i,t=0)=>Number(i).toLocaleString("ru-RU",{minimumFractionDigits:t,maximumFractionDigits:t}),xh={ok:{label:"\u041C\u043E\u0441\u0442 \u043F\u0440\u043E\u0448\u0451\u043B \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435",short:"\u041D\u0430\u0434\u0451\u0436\u043D\u043E"},warn:{label:"\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442, \u043D\u043E \u043D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435",short:"\u041D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435"},fail:{label:"\u041C\u043E\u0441\u0442 \u043D\u0435 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443",short:"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435"}};function Vi(i,t){if(t.floating)return{spans:1,effSpan:0,piers:0};if(!t.multiSpan)return{spans:1,effSpan:i.span,piers:0};let e=Math.max(1,Math.ceil(i.span/(t.maxSpan*.85))),n=Math.min(i.maxPiers+1,e);return{spans:n,effSpan:i.span/n,piers:n-1}}function Rd(i,t,e,n="mid"){let s=Hi.find(M=>M.id===n)||Hi[1],r=Vi(i,t),o=t.floating?0:r.effSpan/t.maxSpan,a=e.id==="rail"?1/t.railFactor:1,l=e.q*e.dyn*s.k,c=l*a,h=t.capacity*(1.15-.35*Math.min(o,1.2))/Math.max(1,o),u=[];{let M=t.floating?.1:o,b;t.floating?b="\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043B\u0435\u0436\u0430\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435 \u2014 \u0434\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430.":r.spans>1?b=`${r.spans} \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E ${Dt(r.effSpan)} \u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${Dt(t.maxSpan)} \u043C.`:b=`\u041F\u0440\u043E\u043B\u0451\u0442 ${Dt(i.span)} \u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C ${Dt(t.maxSpan)} \u043C.`;let T="";M>1&&(T=i.maxPiers===0?`${t.name} \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${Dt(t.maxSpan)} \u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${Dt(i.span)} \u043C \u2014 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E.`:`\u0414\u0430\u0436\u0435 \u0441 ${i.maxPiers} \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442 ${Dt(r.effSpan)} \u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${Dt(t.maxSpan)} \u043C.`),u.push({id:"span",name:"\u0414\u043B\u0438\u043D\u0430 \u043F\u0440\u043E\u043B\u0451\u0442\u0430",u:M,text:b,fail:T,theory:"types"})}{let M=c/h,b=`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${Dt(l)} \u043A\u041D/\u043C \xB7 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C ${Dt(h/a)} \u043A\u041D/\u043C.`,T="";M>1&&(T=e.id==="rail"&&t.railFactor<.9?`${t.name} \u043C\u043E\u0441\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0433\u0438\u0431\u043A\u0438\u0439 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432: \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E.`:`\u041F\u043E\u0433\u043E\u043D\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${Dt(l)} \u043A\u041D/\u043C \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u043D\u0435\u0441\u0443\u0449\u0443\u044E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F (${Dt(h/a)} \u043A\u041D/\u043C).`),u.push({id:"strength",name:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C",u:M,text:b,fail:T,theory:"loads"})}{let M=c/t.capacity*(.55+.6*Math.min(o,3))*(t.floating,1),b=e.id==="rail"?600:400,T=Math.round(b/Math.max(M,.05)),A=`\u041F\u0440\u043E\u0433\u0438\u0431 \u2248 L/${Dt(T)} \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C L/${b}.`,y=M>1?`\u041F\u0440\u043E\u0433\u0438\u0431 \u0432 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (L/${Dt(T)}) \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E L/${b} \u2014 \u043C\u043E\u0441\u0442 \xAB\u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442\xBB.`:"";u.push({id:"stiffness",name:"\u0416\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C (\u043F\u0440\u043E\u0433\u0438\u0431)",u:M,text:A,fail:y,theory:"calc"})}{let M=i.wind/t.windLimit*(1+.25*Math.min(o,1.5)),b=`\u0412\u0435\u0442\u0435\u0440 ${Dt(i.wind)} \u043C/\u0441 \xB7 \u043F\u0440\u0435\u0434\u0435\u043B \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438 ${Dt(t.windLimit)} \u043C/\u0441.`,T=M>1?`\u0412\u0435\u0442\u0435\u0440 ${Dt(i.wind)} \u043C/\u0441 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (\u0432\u0441\u043F\u043E\u043C\u043D\u0438\u0442\u0435 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437, 1940).`:"";u.push({id:"wind",name:"\u0412\u0435\u0442\u0440\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",u:M,text:b,fail:T,theory:"calc"})}{let M=i.seismic/t.seismicLimit,b=i.seismic?`\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C ${i.seismic} \u0431\u0430\u043B\u043B\u043E\u0432 \xB7 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 ${Dt(t.seismicLimit,1)}.`:"\u0420\u0430\u0439\u043E\u043D \u043D\u0435\u0441\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u043D.",T=M>1?`\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0437\u0435\u043C\u043B\u0435\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435 \u0441\u0438\u043B\u043E\u0439 ${i.seismic} \u0431\u0430\u043B\u043B\u043E\u0432.`:"";u.push({id:"seismic",name:"\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",u:M,text:b,fail:T,theory:"loads"})}{let M=.35,b=`\u0413\u0440\u0443\u043D\u0442: ${zi[i.ground].name.toLowerCase()}.`,T="",A={rock:0,gravel:.1,clay:.15,silt:.25}[i.ground];if(t.floating)i.height>15?(M=2.4,T="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435, \u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435\u043C."):(M=Math.max(i.flow/1.2,i.waves/1,.2),b=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${Dt(i.flow,1)} \u043C/\u0441 \xB7 \u0432\u043E\u043B\u043D\u0430 ${Dt(i.waves,1)} \u043C.`,M>1&&(T=i.flow>1.2?`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${Dt(i.flow,1)} \u043C/\u0441 \u0441\u043E\u0440\u0432\u0451\u0442 \u043F\u043E\u043D\u0442\u043E\u043D\u044B \u0441 \u044F\u043A\u043E\u0440\u0435\u0439.`:`\u0412\u043E\u043B\u043D\u044B \u0432\u044B\u0441\u043E\u0442\u043E\u0439 ${Dt(i.waves,1)} \u043C \u0440\u0430\u0437\u0440\u0443\u0448\u0430\u0442 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043D\u0430\u0441\u0442\u0438\u043B.`));else if(t.needsRock)M={rock:.45,gravel:.8,clay:1.25,silt:1.7}[i.ground],b=`\u0420\u0430\u0441\u043F\u043E\u0440 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u043D\u0430 ${zi[i.ground].short}.`,M>1&&(T=`\u0410\u0440\u043A\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0440\u0430\u0441\u043F\u043E\u0440 \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u043A\u0430\u043B\u0430, \u0430 \u0437\u0434\u0435\u0441\u044C ${zi[i.ground].name.toLowerCase()}.`);else if(t.multiSpan&&Vi(i,t).piers>0){let y=Vi(i,t).piers;M=.35+i.flow/3+A*1.2,b=`${y} \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D${y===1?"\u0430\u044F \u043E\u043F\u043E\u0440\u0430":y<5?"\u044B\u0435 \u043E\u043F\u043E\u0440\u044B":"\u044B\u0445 \u043E\u043F\u043E\u0440"} \xB7 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 ${Dt(i.flow,1)} \u043C/\u0441.`,M>1&&(T=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${Dt(i.flow,1)} \u043C/\u0441 \u043F\u043E\u0434\u043C\u043E\u0435\u0442 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435.`)}else M=({cable:.5,suspension:.5,cantilever:.45}[t.id]||.35)+A;u.push({id:"ground",name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B",u:M,text:b,fail:T,theory:"materials"})}if(i.fairway>0){let M,b="";if(t.floating)M=2,b="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E.";else{let T=Vi(i,t).effSpan;M=i.fairway/T,M>1&&(b=`\u041E\u043F\u043E\u0440\u044B \u0441\u0443\u0436\u0430\u044E\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u0434\u043E ${Dt(T)} \u043C \u043F\u0440\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0445 ${Dt(i.fairway)} \u043C.`)}u.push({id:"fairway",name:"\u0421\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442",u:M,text:`\u0422\u0440\u0435\u0431\u0443\u0435\u043C\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u0441\u0443\u0434\u043E\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u2014 ${Dt(i.fairway)} \u043C.`,fail:b,theory:"types"})}let f=Math.max(...u.map(M=>M.u)),p=f>1?"fail":f>.8?"warn":"ok",g=1/Math.max(f,.01),_=u.reduce((M,b)=>b.u>M.u?b:M,u[0]),m={ped:.6,cars:1,trucks:1.2,rail:1.4}[e.id],d=i.span*t.costPerM*m,w=i.ideal.includes(t.id),v=0;p!=="fail"&&(v=w&&p==="ok"?3:p==="ok"?2:1);let x;return p==="fail"?x=_.fail||"\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.":p==="warn"?x=`\u0412\u0441\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B, \u043D\u043E \xAB${_.name.toLowerCase()}\xBB \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0430 \u043D\u0430 ${Math.round(_.u*100)}% \u2014 \u0437\u0430\u043F\u0430\u0441\u0430 \u043F\u043E\u0447\u0442\u0438 \u043D\u0435\u0442.`:w?x=`${t.full} \u2014 \u043E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438.`:x="\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438 \u0435\u0441\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0435 \u0438 \u0434\u0435\u0448\u0451\u0432\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435.",{status:p,stars:v,safety:g,maxU:f,checks:u,worst:_,verdict:x,cost:d,layout:Vi(i,t),q:l,capacity:h,ideal:w}}function Cd(i){return i>=1e3?`${Dt(i/1e3,1)} \u043C\u043B\u0440\u0434 \u20BD`:`${Dt(i)} \u043C\u043B\u043D \u20BD`}var nr=class extends Xn{constructor(){super();let t=new me;t.deleteAttribute("uv");let e=new Re({side:ze}),n=new Re,s=new Yr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Et(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new gi(t,n,6),a=new Be;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Et(t,er(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Et(t,er(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Et(t,er(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Et(t,er(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Et(t,er(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Et(t,er(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function er(i){return new $r({color:0,emissive:16777215,emissiveIntensity:i})}function vh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ee,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Id(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let g=Id(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Id(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new $e(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Gi(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Mi=new Uint8Array(512);{let i=Gi(1337),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){let n=Math.floor(i()*(e+1));[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Mi[e]=t[e&255]}var ir=(i,t,e)=>{let n=i&7,s=n<4?t:e,r=n<4?e:t;return(n&1?-s:s)+(n&2?-2*r:2*r)},Pd=i=>i*i*i*(i*(i*6-15)+10);function yh(i,t){let e=Math.floor(i)&255,n=Math.floor(t)&255;i-=Math.floor(i),t-=Math.floor(t);let s=Pd(i),r=Pd(t),o=Mi[e]+n,a=Mi[e+1]+n,l=ir(Mi[o],i,t)+s*(ir(Mi[a],i-1,t)-ir(Mi[o],i,t)),c=ir(Mi[o+1],i,t-1)+s*(ir(Mi[a+1],i-1,t-1)-ir(Mi[o+1],i,t-1));return(l+r*(c-l))*.35}function yn(i,t,e=5,n=2,s=.5){let r=0,o=.5,a=1;for(let l=0;l<e;l++)r+=o*yh(i*a,t*a),a*=n,o*=s;return r}var Me=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},xe=(i,t,e)=>Math.min(e,Math.max(t,i)),sr=(i,t,e)=>i+(t-i)*e;function rr(i,t,e,{repeat:n=!0,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new Nr(r);return n&&(a.wrapS=a.wrapT=Is),s&&(a.colorSpace=Je),a.anisotropy=4,a}function Mh(i,t,e,n,s,r,o=2){let a=Gi(r);for(let l=0;l<n;l++)i.fillStyle=s[Math.floor(a()*s.length)],i.globalAlpha=.05+a()*.12,i.fillRect(a()*t,a()*e,o,o);i.globalAlpha=1}var Ze={};function Ld(){return Ze.road||(Ze.road=rr(512,256,(i,t,e)=>{i.fillStyle="#3a3d42",i.fillRect(0,0,t,e),Mh(i,t,e,9e3,["#22252a","#55585e","#2c2f33"],3),i.fillStyle="#e9e6dc",i.fillRect(0,14,t,6),i.fillRect(0,e-20,t,6),i.fillStyle="#f2c94c";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-3,80,6)}))}function Fl(){return Ze.rail||(Ze.rail=rr(512,256,(i,t,e)=>{i.fillStyle="#6b6258",i.fillRect(0,0,t,e),Mh(i,t,e,16e3,["#4a433b","#8d8377","#3b352f","#a39a8e"],5,3);for(let n=6;n<t;n+=32)i.fillStyle="#4a3a2c",i.fillRect(n,56,16,144),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(n+13,56,3,144);i.fillStyle="#b8bcc2",i.fillRect(0,86,t,8),i.fillRect(0,162,t,8),i.fillStyle="#e4e7eb",i.fillRect(0,87,t,3),i.fillRect(0,163,t,3)}))}function Dd(){return Ze.concrete||(Ze.concrete=rr(256,256,(i,t,e)=>{i.fillStyle="#cfcac0",i.fillRect(0,0,t,e),Mh(i,t,e,7e3,["#9d978c","#e6e1d6","#b3ada2"],11,2),i.strokeStyle="rgba(0,0,0,.08)";for(let n=0;n<e;n+=64)i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke()}))}function Ol(){return Ze.grid||(Ze.grid=rr(512,512,(i,t,e)=>{i.fillStyle="#0a0d13",i.fillRect(0,0,t,e),i.strokeStyle="rgba(62,109,211,.18)",i.lineWidth=1;for(let n=0;n<=t;n+=32)i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,e),i.stroke(),i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke();i.strokeStyle="rgba(62,109,211,.42)",i.lineWidth=2,i.strokeRect(1,1,t-2,e-2)},{}))}function Ud(){return Ze.strata||(Ze.strata=rr(8,128,(i,t,e)=>{i.fillStyle="#9c9c9c",i.fillRect(0,0,t,e),i.fillStyle="#ffffff",i.fillRect(0,0,t,2),i.fillStyle="#6e6e6e",i.fillRect(0,2,t,3),i.fillStyle="#c8c8c8",i.fillRect(0,64,t,1)}))}function Nd(){return Ze.lane||(Ze.lane=rr(512,256,(i,t,e)=>{i.fillStyle="#2c3038",i.fillRect(0,0,t,e),i.fillStyle="#c9ced8",i.fillRect(0,14,t,4),i.fillRect(0,e-18,t,4),i.fillStyle="#9aa1ad";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-2,72,4)}))}var xx=new P(1,0,0),vx=new P(0,1,0),bh=new me(1,1,1),Sh=new Ln(1,1,1,10,1),lt=(i,t,e)=>new P(i,t,e);function oi(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Kt(i,t,e,n,s,r,o=1){let a=new P().subVectors(e,t),l=a.length(),c;return o>1?c=new Et(new me(l,s,n,o,1,1),r):(c=new Et(bh,r),c.scale.set(l,s,n)),c.position.addVectors(t,e).multiplyScalar(.5),c.quaternion.setFromUnitVectors(xx,a.normalize()),i.add(oi(c)),c}function lo(i,t,e,n,s,r=1){let o=new P().subVectors(e,t),a=o.length(),l;return r>1?l=new Et(new Ln(n,n,a,8,r),s):(l=new Et(Sh,s),l.scale.set(n,a,n)),l.position.addVectors(t,e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(vx,o.normalize()),i.add(oi(l)),l}function ai(i,t,e,n,s,r,o,a,l=1){let c=new Et(new me(e-t,s-n,o-r,l,1,1),a);return c.position.set((t+e)/2,(n+s)/2,(r+o)/2),i.add(oi(c)),c}function Fd(i,t,e,n,s=120){let r=new zs(t),o=new Et(new Wr(r,s,e,8,!1),n);return i.add(oi(o)),o}function ds(i,t="steel"){let e=t==="steel",n=Dd(),s={color:i,metalness:e?.55:.05,roughness:e?.42:.82,map:e?null:n},r=Ld().clone(),o=Fl().clone();return r.needsUpdate=o.needsUpdate=!0,{roadMap:r,railMap:o,road:Fn({color:16777215,roughness:.9,map:r,role:"b",sb:.25,sp:.75,halfH:.3}),slab:Fn({color:12104617,roughness:.85,map:n,role:"b",sb:.25,sp:.75,halfH:.35}),curb:Fn({color:10131086,roughness:.8,map:n,role:"n"}),rail:Fn({color:14212578,metalness:.7,roughness:.35,role:"n"}),concrete:Fn({color:12433582,roughness:.88,map:n,role:"c",sb:.5,sp:.5}),comp:(a=.6,l=.6)=>Fn({...s,role:"c",sb:a,sp:l}),tens:(a=.6,l=.6,c=i)=>Fn({...s,color:c,role:"t",sb:a,sp:l}),bend:(a,l=.25,c=1)=>Fn({...s,role:"b",sb:l,sp:c,halfH:a}),neutral:()=>Fn({...s,role:"n"}),cable:(a=.6,l=.9)=>Fn({color:15330801,metalness:.8,roughness:.3,role:"t",sb:a,sp:l})}}function fs(i,t,e,n,s,r){let o=n-e,a=xe(Math.round(o/1.5),6,220),l=(e+n)/2,c=new Et(new me(o,.7,r,a,1,1),t.slab);c.position.set(l,s-.45,0),i.add(oi(c));let h=new gn(o,r-2.2,a,1);h.rotateX(-Math.PI/2);let u=new Et(h,t.road);u.position.set(l,s-.08,0),u.receiveShadow=!0,i.add(u),t.roadMap.repeat.set(o/12,1),t.railMap.repeat.set(o/9,1);for(let m of[-1,1]){let d=new Et(new me(o,.32,1.1,a,1,1),t.curb);d.position.set(l,s+.02,m*(r/2-.55)),i.add(oi(d));for(let w of[.62,1.12]){let v=new Et(new me(o,.1,.1,a,1,1),t.rail);v.position.set(l,s+.18+w,m*(r/2-.1)),i.add(v)}}let f=Math.max(2,Math.floor(o/2.4)),p=new gi(bh,t.rail,f*2),g=new le,_=0;for(let m=0;m<f;m++){let d=e+(m+.5)*o/f;for(let w of[-1,1])g.compose(lt(d,s+.75,w*(r/2-.1)),new nn,lt(.1,1.2,.1)),p.setMatrixAt(_++,g)}p.castShadow=!0,i.add(p)}function Bl(i,t,e,n,s,r,o=7){for(let a of[-1,1]){let l=a*(e/2-1),c=a*(e/2+o);ai(i,Math.min(l,c),Math.max(l,c),Math.min(r,n)-16,n-.8,-s/2-1.2,s/2+1.2,t.concrete)}}function wh(i,t,e,n,s,r,o,a){let c=r-1.1;for(let h of[-o*.27,o*.27]){let u=c-s;if(u<=.2)continue;let f=new Et(Sh,t);f.scale.set(a,u,a),f.position.set(n,s+u/2,h),i.add(oi(f))}if(ai(i,n-a*1.3,n+a*1.3,c,r,-o*.5,o*.5,e),r-s>22){let h=s+(c-s)*.5;ai(i,n-a*.6,n+a*.6,h-.5,h+.5,-o*.27,o*.27,e)}}function yx(i){let{S:t,D:e,W:n,spans:s}=i,r=new pe,o=ds(i.color,"concrete"),a=t/s,l=xe(a*.06,1.1,3.4),c=e-.8,h=o.bend(l/2,.25,1);for(let f of[-n*.3,0,n*.3]){let p=new Et(new me(t+2,l,1.1,s*24,1,1),h);p.position.set(0,c-l/2,f),r.add(oi(p))}fs(r,o,-t/2-1,t/2+1,e,n);let u=o.comp(.55,.55);for(let f=1;f<s;f++){let p=-t/2+f*a;wh(r,u,o.concrete,p,i.groundAt(p)-2,c-l,n,xe(a*.03,.6,1.4))}return Bl(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function Mx(i){let{S:t,D:e,W:n,spans:s}=i,r=new pe,o=ds(i.color,"steel"),a=t/s,l=xe(a*.15,4.5,16),c=Math.max(6,2*Math.round(a/(l*1.1)/2)),h=a/c,u=n/2+.45,f=e-.55,p=f+l,g=o.comp(.35,1),_=o.tens(.35,1),m=o.comp(.5,.35),d=o.tens(.95,.3),w=o.neutral(),v=o.bend(.5,.3,.6),x=xe(l*.06,.5,.9);for(let M=0;M<s;M++){let b=-t/2+M*a;for(let T of[-u,u]){Kt(r,lt(b,f,T),lt(b+a,f,T),x,x*1.1,_,c*3),Kt(r,lt(b+h,p,T),lt(b+a-h,p,T),x*1.1,x*1.1,g,c*3),Kt(r,lt(b,f,T),lt(b+h,p,T),x*1.1,x*1.1,g,4),Kt(r,lt(b+a,f,T),lt(b+a-h,p,T),x*1.1,x*1.1,g,4);for(let A=1;A<c;A++)Kt(r,lt(b+A*h,f,T),lt(b+A*h,p,T),x*.7,x*.7,m,2);for(let A=1;A<c/2;A++)Kt(r,lt(b+A*h,p,T),lt(b+(A+1)*h,f,T),x*.6,x*.6,d,2),Kt(r,lt(b+(c-A)*h,p,T),lt(b+(c-A-1)*h,f,T),x*.6,x*.6,d,2)}for(let T=1;T<c;T++){let A=b+T*h;Kt(r,lt(A,p,-u),lt(A,p,u),.35,.45,w),T<c-1&&(Kt(r,lt(A,p,-u),lt(A+h,p,u),.18,.18,w),Kt(r,lt(A,p,u),lt(A+h,p,-u),.18,.18,w))}for(let T=0;T<=c;T++)Kt(r,lt(b+T*h,f-.5,-u),lt(b+T*h,f-.5,u),.5,.8,v);M>0&&wh(r,o.comp(.55,.55),o.concrete,b,i.groundAt(b)-2,f-1,n+1.5,xe(a*.025,.7,1.5))}return fs(r,o,-t/2-1,t/2+1,e,n),Bl(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function bx(i){let{S:t,D:e,W:n}=i,s=new pe,r=ds(i.color,(i.showroom,"concrete")),o=1/0;for(let h=1;h<20;h++)o=Math.min(o,i.groundAt(-t/2+t*h/20));let a=e-Math.max(o,i.waterY??-1e9),l=r.comp(.95,.45),c=36;if(a>t*.15){let h=Math.min(t*.24,a-2.5),f=e-1.7-h,p=v=>f+h*(1-Math.pow(2*v/t,2)),g=n*.32;for(let v of[-g,g])for(let x=0;x<c;x++){let M=-t/2+t*x/c,b=-t/2+t*(x+1)/c,T=Math.abs((M+b)/t),A=xe(t*.022,1.2,3.2)*(1+T*.6);Kt(s,lt(M,p(M),v),lt(b,p(b),v),1.5,A,l)}let _=r.comp(.5,.45),m=Math.max(8,Math.round(t/6)),d=e-.8-1.3;for(let v=1;v<m;v++){let x=-t/2+t*v/m,M=p(x);if(!(d-M<.8)){for(let b of[-g,g])Kt(s,lt(x,M,b),lt(x,d,b),.8,.8,_,3);Kt(s,lt(x,d-.4,-g),lt(x,d-.4,g),.6,.8,r.concrete)}}for(let v=2;v<c;v+=4){let x=-t/2+t*v/c;Kt(s,lt(x,p(x),-g),lt(x,p(x),g),.6,.9,r.neutral())}let w=r.bend(.65,.3,.5);for(let v of[-g,g]){let x=new Et(new me(t+2,1.3,1,120,1,1),w);x.position.set(0,e-.8-.65,v),s.add(oi(x))}for(let v of[-1,1])ai(s,v*t/2-4,v*t/2+4,f-6,f+2.5,-n/2,n/2,r.concrete)}else{let h=t*.2,u=e-.6,f=m=>u+h*(1-Math.pow(2*m/t,2)),p=n/2+.5;for(let m of[-p,p]){for(let d=0;d<c;d++){let w=-t/2+t*d/c,v=-t/2+t*(d+1)/c;Kt(s,lt(w,f(w),m),lt(v,f(v),m),.9,xe(t*.018,.8,2.2),l)}Kt(s,lt(-t/2,u,m),lt(t/2,u,m),.7,.9,r.tens(.6,.8),120)}let g=r.tens(.55,.55),_=Math.max(10,Math.round(t/4));for(let m=1;m<_;m++){let d=-t/2+t*m/_;for(let w of[-p,p])lo(s,lt(d,f(d),w),lt(d,u+.4,w),.07,g)}for(let m=6;m<=c-6;m+=4){let d=-t/2+t*m/c;Kt(s,lt(d,f(d),-p),lt(d,f(d),p),.35,.45,r.neutral())}}return fs(s,r,-t/2-1,t/2+1,e,n),Bl(s,r,t,e,n,i.bankY),{group:s,mats:r,spans:1}}function Sx(i){let{S:t,D:e,W:n}=i,s=new pe,r=ds(i.color,"steel"),o=t*.26,a=t*.3,l=xe(t*.05,3.5,9),c=xe(t*.2,10,48),h=t/2+o,u=M=>{let b=Math.abs(Math.abs(M)-t/2),T=Math.abs(M)>t/2?o:a;return b>T?l:l+(c-l)*Math.pow(1-b/T,1.4)},f=2*Math.round(t/9/2)+2*Math.round(o/(t/18)),p=[];for(let M=0;M<=f;M++)p.push(-h+2*h*M/f);let g=n/2+.6,_=e-.55,m=xe(t*.006,.55,1.2),d=r.comp(.95,.3),w=r.tens(.95,.3),v=r.comp(.6,.3),x=r.tens(.8,.3);for(let M of[-g,g]){Kt(s,lt(-h,_,M),lt(h,_,M),m,m*1.2,d,f*3);for(let b=0;b<f;b++){let T=p[b],A=p[b+1];Kt(s,lt(T,_+u(T),M),lt(A,_+u(A),M),m,m*1.2,w),Kt(s,lt(T,_,M),lt(T,_+u(T),M),m*.75,m*.75,v,3),b%2===0?Kt(s,lt(T,_,M),lt(A,_+u(A),M),m*.6,m*.6,x,3):Kt(s,lt(T,_+u(T),M),lt(A,_,M),m*.6,m*.6,x,3)}Kt(s,lt(h,_,M),lt(h,_+u(h),M),m*.75,m*.75,v,3)}for(let M=1;M<f;M++){let b=p[M];Kt(s,lt(b,_+u(b),-g),lt(b,_+u(b),g),.4,.5,r.neutral()),Kt(s,lt(b,_-.5,-g),lt(b,_-.5,g),.5,.8,r.bend(.4))}for(let M of[-1,1]){let b=M*t/2,T=i.groundAt(b-M*2);ai(s,b-4,b+4,Math.min(T,i.bankY)-12,_-.9,-n/2-2.5,n/2+2.5,r.concrete);let A=M*h;ai(s,A-2.5,A+2.5,i.bankY-12,_-.9,-n/2-1.5,n/2+1.5,r.concrete)}return fs(s,r,-h,h,e,n),{group:s,mats:r,spans:1}}function wx(i){let{S:t,D:e,W:n}=i,s=new pe,r=ds(i.color,"steel"),o=xe(t*.26,18,95),a=t*.34,l=t/2,c=r.comp(.7,.7),h=r.bend(.7,.3,.55),u=new Et(new me(t+2*a,1.4,n+.6,260,1,1),h);u.position.set(0,e-.8-.7,0),s.add(oi(u));let f=r.cable(.45,.95),p=xe(Math.round(t/9),8,16),g=xe(t*.012,1.2,3.2);for(let _ of[-1,1]){let m=_*l,d=i.groundAt(m+_*3),w=e+o*.6;for(let v of[-1,1])Kt(s,lt(m,Math.min(d,e-4)-3,v*(n/2+2.4)),lt(m,w,v*.8),g,g,c,10);Kt(s,lt(m,w,0),lt(m,e+o,0),g*1.2,g*1.1,c,8),Kt(s,lt(m,e-2.4,-(n/2+2.2)),lt(m,e-2.4,n/2+2.2),g,1.4,r.concrete),Kt(s,lt(m,e+o*.25,-(n/2+1.5)),lt(m,e+o*.25,n/2+1.5),g*.8,1.1,c);for(let v=1;v<=p;v++){let x=e+o*(.66+.31*v/p),M=m-_*(l-4)*v/p,b=m+_*(a-3)*v/p;for(let T of[-1,1])lo(s,lt(m,x,T*.35),lt(M,e+.1,T*(n/2+.1)),.11,f),lo(s,lt(m,x,T*.35),lt(b,e+.1,T*(n/2+.1)),.11,f)}for(let v of[.55,1]){let x=_*(l+a*v);wh(s,r.concrete,r.concrete,x,i.bankY-10,e-2.2,n,.9)}}return fs(s,r,-l-a,l+a,e,n),{group:s,mats:r,spans:1}}function Ex(i){let{S:t,D:e,W:n}=i,s=new pe,r=ds(i.color,"steel"),o=t/2,a=xe(t*.17,16,72),l=t*.27,c=n/2+1,h=e+a,u=e+2.2,f=M=>u+(h-u)*Math.pow(M/o,2),p=r.comp(.75,.75),g=xe(t*.012,1.4,3.6);for(let M of[-1,1]){let b=M*o,T=i.groundAt(b+M*3);for(let y of[-c,c])Kt(s,lt(b,Math.min(T,e-4)-3,y),lt(b,h+1.6,y),g,g*1.2,p,12);for(let y of[.98,.7,.42])Kt(s,lt(b,e+a*y,-c),lt(b,e+a*y,c),g*.8,g*.9,p);Kt(s,lt(b,e-2.6,-c),lt(b,e-2.6,c),g*.8,1.4,p),ai(s,b-g,b+g,h+1.6,h+2.4,-c-g*.6,c+g*.6,r.neutral());let A=M*(o+l);ai(s,A-6,A+6,i.bankY-10,e+3,-c-3,c+3,r.concrete)}let _=r.tens(.95,.6),m=r.cable(.6,.6);for(let M of[-c,c]){let b=[];for(let T=0;T<=40;T++){let A=-o+t*T/40;b.push(lt(A,f(A),M))}Fd(s,b,xe(t*.0028,.3,.75),_,160);for(let T of[-1,1]){let A=[];for(let y=0;y<=12;y++){let S=y/12,L=T*(o+l*S),N=h+(e+3-h)*S-Math.sin(Math.PI*S)*a*.06;A.push(lt(L,N,M))}Fd(s,A,xe(t*.0028,.3,.75),_,40)}}let d=xe(Math.round(t/5),16,60);for(let M=1;M<d;M++){let b=-o+t*M/d;for(let T of[-c,c])lo(s,lt(b,f(b),T),lt(b,e+.1,T),.06,m)}let w=xe(t*.012,1.4,3.2),v=r.bend(w/2,.3,.7),x=r.tens(.6,.4);for(let M of[-c+.3,c-.3]){Kt(s,lt(-o-l*.9,e-.8-w,M),lt(o+l*.9,e-.8-w,M),.4,.4,v,260),Kt(s,lt(-o-l*.9,e-.9,M),lt(o+l*.9,e-.9,M),.4,.4,v,260);let b=Math.round((t+l*1.8)/(w*1.4));for(let T=0;T<b;T++){let A=-o-l*.9+(t+l*1.8)*T/b,y=-o-l*.9+(t+l*1.8)*(T+1)/b;T%2?Kt(s,lt(A,e-.9,M),lt(y,e-.8-w,M),.22,.22,x):Kt(s,lt(A,e-.8-w,M),lt(y,e-.9,M),.22,.22,x)}}return fs(s,r,-o-l*.9,o+l*.9,e,n),{group:s,mats:r,spans:1}}function Tx(i){let{S:t,D:e,W:n}=i,s=new pe,r=ds(i.color,"steel"),o=i.waterY??0,a=o+1.35,l=7,c=-t/2+l,h=t/2-l,f=Math.max(3,Math.round((h-c)/8)),p=r.comp(.5,.5),g=Fn({color:i.color,metalness:.4,roughness:.5,role:"c",sb:.5,sp:.5}),_=(h-c)/f;for(let d=0;d<f;d++){let w=c+d*_+.2,v=c+(d+1)*_-.2;if(ai(s,w,v,o-1.1,a-.6,-n/2-.8,n/2+.8,g,4),ai(s,w+.4,v-.4,a-.65,a-.55,-n/2-.6,n/2+.6,r.rail),d%2===0)for(let x of[-1,1])lo(s,lt((w+v)/2,o-.6,x*(n/2+.6)),lt((w+v)/2+3,o-9,x*(n/2+7)),.06,r.cable())}fs(s,r,c,h,a,n);for(let d of[-1,1]){let w=lt(d*(t/2+1),e-.45,0),v=lt(d*(t/2-l),a-.45,0);Kt(s,w,v,n,.7,r.slab,6);let x=lt(d*(t/2+1),e-.07,0),M=lt(d*(t/2-l),a-.07,0);Kt(s,x,M,n-2.2,.02,r.road,6);for(let b of[-1,1])Kt(s,lt(x.x,e+1.3,b*(n/2-.1)),lt(M.x,a+1.3,b*(n/2-.1)),.1,.1,r.rail)}return Bl(s,r,t+2,e,n,i.bankY,6),{group:s,mats:r,spans:1,surfaceY:d=>{let w=Math.abs(d);return w>=t/2+1?e:w<=t/2-l?a:a+(e-a)*(w-(t/2-l))/(l+1)},spanA:c,spanB:h}}var Ax={beam:yx,truss:Mx,arch:bx,cantilever:Sx,cable:wx,suspension:Ex,pontoon:Tx};function zl(i,t){let e=Ax[i]({spans:1,bankY:t.D-2,waterY:0,...t}),n=t.D;e.type=i,e.spanA??(e.spanA=-t.S/2),e.spanB??(e.spanB=t.S/2),e.surfaceY??(e.surfaceY=()=>n);let s=new pe;return e.group.updateMatrixWorld(!0),e.group.traverse(r=>{if(!r.isMesh||r.isInstancedMesh)return;let o=new Et(r.geometry,Sd);r.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.renderOrder=5,s.add(o)}),s.visible=!1,e.group.add(s),e.halo=s,e.setSurface=r=>{let o=e.mats.road;o.map=r==="rail"?e.mats.railMap:e.mats.roadMap,o.needsUpdate=!0},e.dispose=()=>{e.group.traverse(r=>{r.geometry&&r.geometry!==bh&&r.geometry!==Sh&&r.geometry.dispose()})},e}var Rx=`
varying vec3 vWorld;
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Cx=`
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
}`;function Od({x0:i,x1:t,z0:e,z1:n,y:s=0,color:r=927046,sheen:o=1586786,line:a=9417461,flowSpeed:l=.5,density:c=.2,lane:h=2,opacity:u=.82,lineK:f=.55,sides:p=null}){let g=new pe,_=new gn(t-i,n-e,1,1);_.rotateX(-Math.PI/2),_.translate((i+t)/2,0,(e+n)/2);let m=new ye({vertexShader:Rx,fragmentShader:Cx,fog:!0,transparent:!0,depthWrite:!1,uniforms:Zn.merge([gt.fog,{uTime:{value:0},uFlowSpeed:{value:l},uDensity:{value:c},uLane:{value:h},uOpacity:{value:u},uLineK:{value:f},uColor:{value:new pt(r)},uSheen:{value:new pt(o)},uLine:{value:new pt(a)}}])}),d=new Et(_,m);if(d.position.y=s,d.renderOrder=2,g.add(d),p){let w=new Tn({color:new pt(r).lerp(new pt(o),.35),transparent:!0,opacity:Math.min(1,u+.06),depthWrite:!1,side:Un}),v=new Et(p,w);v.renderOrder=1,g.add(v)}return g.userData.update=w=>{m.uniforms.uTime.value=w},g}var Ix=new me(1,1,1),Px=new Ln(.42,.42,.3,12).rotateX(Math.PI/2),Lx=new Br(.28,1,3,8),or=[14240571,3108822,15790320,2238513,15905076,3972461,9080729,8077237],Eh=new Map,je=(i,t={})=>{let e=i+JSON.stringify(t);return Eh.has(e)||Eh.set(e,new Re({color:i,roughness:.45,metalness:.3,...t})),Eh.get(e)},Th=()=>je(1779251,{roughness:.15,metalness:.6}),Dx=()=>je(1710618,{roughness:.9,metalness:0});function Ke(i,t,e,n,s,r,o,a){let l=new Et(Ix,a);return l.scale.set(t,e,n),l.position.set(s,r,o),l.castShadow=!0,i.add(l),l}function Ah(i,t,e){for(let n of t)for(let s of[-e,e]){let r=new Et(Px,Dx());r.position.set(n,.42,s),i.add(r)}}function Ux(i){let t=new pe;return Ke(t,4.3,.85,1.9,0,.8,0,je(i)),Ke(t,2.3,.7,1.7,-.25,1.55,0,Th()),Ke(t,2.1,.08,1.72,-.25,1.94,0,je(i)),Ke(t,.1,.2,.5,2.16,.9,.6,je(16774352,{emissive:16773312,emissiveIntensity:.6})),Ke(t,.1,.2,.5,2.16,.9,-.6,je(16774352,{emissive:16773312,emissiveIntensity:.6})),Ah(t,[-1.35,1.35],.86),t.userData.len=4.3,t}function Nx(i){let t=new pe;return Ke(t,2.3,2.5,2.4,3.6,1.85,0,je(i)),Ke(t,.15,1,2.1,4.75,2.45,0,Th()),Ke(t,7.2,2.9,2.5,-1.3,2.25,0,je(15263976,{roughness:.6})),Ke(t,7.2,.25,2.52,-1.3,3.05,0,je(i)),Ke(t,9.6,.4,2,.2,.75,0,je(2763306)),Ah(t,[-4,-2.8,1,3.8],1.05),t.userData.len=9.8,t}function Bd(i,t){let e=new pe,n=i?15:14;if(i)Ke(e,n,3.4,3.1,0,2.6,0,je(t)),Ke(e,.2,1.1,2.6,n/2+.05,3.4,0,Th()),Ke(e,n,.35,3.15,0,4.1,0,je(3159098)),Ke(e,n*.98,.35,3.12,0,1.55,0,je(15921906));else{Ke(e,n,3.1,3,0,2.5,0,je(t,{roughness:.7}));for(let s=-2;s<=2;s++)Ke(e,.12,2.6,3.04,s*2.6,2.5,0,je(0,{roughness:.9,transparent:!0,opacity:.25}))}return Ke(e,n-1,.6,2.4,0,.8,0,je(2302755)),Ah(e,[-n/2+2,-n/2+3.2,n/2-3.2,n/2-2],.75),e.userData.len=n,e}function Fx(i){let t=new pe,e=new Et(Lx,je(i,{metalness:0}));return e.position.y=.8,e.castShadow=!0,t.add(e),t.userData.len=.8,t}var kl=class{constructor(t){this.group=new pe,t.add(this.group),this.items=[],this.speedK=1,this.kind=null}clear(){for(let t of this.items)this.group.remove(t.mesh);this.items=[],this.kind=null}start(t,e){this.clear(),this.kind=t,this.opts=e,this.speedK=1;let n=Gi(7),{from:s,to:r,W:o}=e,a=r-s,l=(c,h,u,f,p)=>{c.rotation.y=f>0?0:Math.PI,this.group.add(c),this.items.push({mesh:c,x:h,z:u,dir:f,speed:p})};if(t==="rail"){let c=[Bd(!0,12991279)],h=[4020864,7041116,10249796,4020864,6255728,7041116,10249796,4020864];for(let f of h)c.push(Bd(!1,f));let u=s+10;for(let f of c)l(f,u,0,1,11),u-=f.userData.len+.7;this.trainLen=s+10-u}else if(t==="ped"){let c=Math.round(a/2.2);for(let h=0;h<c;h++){let u=n()>.5?1:-1,f=(u>0?1:-1)*(o/2-.55+(n()-.5)*.5);l(Fx(or[Math.floor(n()*or.length)]),s+n()*a,f,u,2.2+n()*.8)}}else{let c=t==="trucks",u=Math.floor(a/(c?20:15));for(let f of[1,-1])for(let p=0;p<u;p++){let g=c?Nx(or[Math.floor(n()*or.length)]):Ux(or[Math.floor(n()*or.length)]),_=s+(p+n()*.4+(f<0?.5:0))*a/u;l(g,_,f*(o/4-.1),f,c?9:13)}}this.update(0)}update(t){if(!this.kind)return;let{from:e,to:n,surfaceAt:s}=this.opts,r=n-e;for(let o of this.items){o.x+=o.dir*o.speed*this.speedK*t,this.kind==="rail"?o.x>n+6&&(o.x-=r+this.trainLen):o.dir>0&&o.x>n?o.x-=r:o.dir<0&&o.x<e&&(o.x+=r);let a=s(o.x),l=(s(o.x+1.2)-s(o.x-1.2))/2.4;o.mesh.position.set(o.x,a+(this.kind==="ped"?.2:0),o.z),o.mesh.rotation.z=o.dir>0?Math.atan(l):-Math.atan(l),o.mesh.visible=o.x>e-1&&o.x<n+1}}};var Le={bg:461069,bed:1712432,land:2830912,high:4278876,rock:3818066,side:4015964,road:1909291,tree:3820122,block:3489100,roof:4805478,hull:4608095,light:9213608,rim:4091347,water:927046},co=(i,t,e)=>{let n=[];for(let s=i;s<=e+1e-6;s+=t)n.push(+s.toFixed(3));return n},Ox={canal:{W:9,X:124,Z:100,nx:62,nz:50,base:-10,strata:2.4,levels:[-3,4.2],flow:{speed:1.4,density:.16,lane:1.6}},river:{W:9,X:186,Z:150,nx:96,nz:78,base:-12,strata:3.4,levels:[-3.6,-1.6,.5,3.3,6.1,9,12.55,...co(16.5,4,60)],flow:{speed:9,density:.88,lane:1.3}},gorge:{W:9,X:232,Z:180,nx:96,nz:76,base:-14,strata:6.5,levels:[-2,7.5,16.5,25.5,34.5,43.5,52.5,60.5,66,69.55,...co(78,9,140)],flow:{speed:6,density:.62,lane:1.2}},strait:{W:11,X:430,Z:330,nx:96,nz:80,base:-32,strata:5,levels:[-22,-12,-4,1.2,7.5,14,21.5,29.55,...co(37,8,120)],flow:{speed:2.4,density:.16,lane:5.5}},valley:{W:9,X:350,Z:250,nx:96,nz:72,base:-10,strata:4,levels:[-1.2,.4,4,8,12,16,20,23.55,...co(27.5,4,90)],flow:{speed:2.2,density:.3,lane:.9}},lake:{W:9,X:330,Z:260,nx:96,nz:76,base:-20,strata:4,levels:[-14,-8,-3,.8,1.75,4.5,...co(8,4,60)],flow:{speed:.5,density:.08,lane:4.5}}};function Bx(i,t,e){let n=t/2;switch(i){case"canal":return s=>Math.abs(s)<n+.2?-3:e;case"river":return(s,r)=>{let o=9*Math.sin(r*.011)*Me(40,170,Math.abs(r)),a=Math.abs(s-o),l=n*.72,c=yn(s*.03,r*.03,3);if(a<l)return-2.6+c*1.8+Me(l-9,l,a)*2.8;if(a<n+4){let f=(a-l)/(n+4-l);return sr(.2,e,Me(0,1,f))+c*2*(1-f)}let h=a-n-4,u=yn(s*.008+3.1,r*.008,2);return e+h*.1+Math.max(0,u+.15)*52*Me(0,110,h)};case"gorge":return(s,r)=>{let o=Math.abs(r),a=s-yn(r*.006,3.3,2)*30*Me(30,170,o),l=Math.abs(a),c=9+yn(r*.02,1.1,2)*4,h=yn(s*.03,r*.03,2),u=n+2+yn(r*.01,9.1,2)*14*Me(40,160,o);if(l<c)return-1.5+yh(s*.1,r*.1)*.4;if(l<u){let p=(l-c)/(u-c);return e*(.12*p+.88*Math.pow(p,2.1))+h*7*Math.sin(Math.PI*p)}let f=l-u;return e+1+Me(30,190,f)*64*xe(.35+yn(s*.006+1.3,r*.006,2)*1.3,0,1)};case"strait":return(s,r)=>{let o=Math.abs(r),a=n+6+Me(60,330,o)*60+yn(r*.006,7.7,2)*50*Me(40,300,o),l=Math.abs(s),c=yn(s*.008,r*.008,2);if(l<a-40)return-22;if(l<a)return sr(-22,1.6,Me(a-40,a,l));let h=l-a;return 1.6+Me(0,16,h)*(e-1.2)+Me(20,280,h)*Math.max(0,22+c*56)};case"valley":return(s,r)=>{let o=12*Math.sin(r*.012+1)*Me(20,120,Math.abs(r)),a=Math.abs(s-o),l=yn(s*.012,r*.012,2);if(a<6.5)return-.9;if(a<n+6){let h=(a-6.5)/(n+6-6.5);return .5+(e-.4)*Math.pow(Me(0,1,h),1.25)+l*3*Math.sin(Math.PI*h)}let c=a-n-6;return e+.3+Me(0,220,c)*Math.max(0,20+l*32)};case"lake":default:return(s,r)=>{let o=Math.abs(r),a=n-3+Me(50,230,o)*(70+yn(r*.01,3.1,2)*30)+yn(r*.008,1.7,2)*12*Me(20,120,o),l=Math.abs(s),c=yn(s*.01,r*.01,2);if(l<a-30)return-12+c*3;if(l<a)return sr(-12,e-.7,Me(a-30,a,l));let h=l-a;return e-.7+Me(0,30,h)*1.4+Me(40,300,h)*Math.max(0,12+c*24)}}}function zd(i,t,e){let n=[];for(let r=0;r<=t;r++)n.push(-i+2*i*r/t);for(let r of e)Math.abs(r)<i-.5&&n.push(r);n.sort((r,o)=>r-o);let s=[];for(let r of n)(!s.length||r-s[s.length-1]>.05)&&s.push(r);return s}function kd(i,t){let e=i.length-2;if(t<=i[0])return 0;if(t>=i[e+1])return e;let n=0,s=e;for(;n<s;){let r=n+s+1>>1;i[r]<=t?n=r:s=r-1}return n}var Hl=(i,t)=>{let e=0;for(;e+1<i.length&&i[e+1]<=t;)e++;return e},Ch=class{constructor(t,e,n,s){this.xs=t,this.zs=e,this.nx=t.length,this.nz=e.length;let r=this.H=new Float64Array(this.nx*this.nz),o=1/0;for(let a=0;a<this.nz;a++)for(let l=0;l<this.nx;l++){let c=n(t[l],e[a]);for(let h of s)Math.abs(c-h)<.002&&(c=h+.003);r[a*this.nx+l]=c,o=Math.min(o,c)}this.levels=s.slice(),o<this.levels[0]&&(this.levels[0]=o-.01)}h(t,e){return this.H[e*this.nx+t]}lin(t,e){let{xs:n,zs:s}=this;t=xe(t,n[0],n[this.nx-1]),e=xe(e,s[0],s[this.nz-1]);let r=kd(n,t),o=kd(s,e),a=(t-n[r])/(n[r+1]-n[r]),l=(e-s[o])/(s[o+1]-s[o]),c=this.h(r,o),h=this.h(r+1,o),u=this.h(r,o+1),f=this.h(r+1,o+1);return a>=l?c+(h-c)*a+(f-h)*l:c+(f-u)*a+(u-c)*l}q(t){let e=this.levels;return t<e[0]?e[0]:e[Hl(e,t)]}at(t,e){return this.q(this.lin(t,e))}};function Hd(i,t,e){let n=[];for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],a=e?r[2]>=t:r[2]<t,l=e?o[2]>=t:o[2]<t;if(a&&n.push(r),a!==l){let c=(t-r[2])/(o[2]-r[2]);n.push([r[0]+(o[0]-r[0])*c,r[1]+(o[1]-r[1])*c,t])}}return n}function zx(i,t,e){let n=[],s=[],r=[],o=i.levels,a=(g,_,m,d)=>{n.push(g[0],g[1],g[2],_[0],_[1],_[2],m[0],m[1],m[2]),s.push(d.r,d.g,d.b,d.r,d.g,d.b,d.r,d.g,d.b)},l=(g,_,m)=>{for(let d=1;d+1<g.length;d++){let w=g[0],v=g[d],x=g[d+1],M=(v[1]-w[1])*(x[0]-w[0])-(v[0]-w[0])*(x[1]-w[1]);Math.abs(M)<1e-9||(M>0?a([w[0],_,w[1]],[v[0],_,v[1]],[x[0],_,x[1]],m):a([w[0],_,w[1]],[x[0],_,x[1]],[v[0],_,v[1]],m))}},c=(g,_,m,d)=>{let w=[];for(let L=0;L<3;L++){let N=g[L],H=g[(L+1)%3];if(N[2]<_!=H[2]<_){let V=(_-N[2])/(H[2]-N[2]);w.push([N[0]+(H[0]-N[0])*V,N[1]+(H[1]-N[1])*V])}}if(w.length!==2)return;let[v,x]=w,M=g[0];for(let L of g)L[2]<M[2]&&(M=L);let b=(v[0]+x[0])/2,T=(v[1]+x[1])/2,A=x[0]-v[0];-(x[1]-v[1])*(M[0]-b)+A*(M[1]-T)<0&&([v,x]=[x,v]);let S=t("wall",m,b,T,d);a([v[0],m,v[1]],[x[0],m,x[1]],[x[0],d,x[1]],S),a([v[0],m,v[1]],[x[0],d,x[1]],[v[0],d,v[1]],S),d>e&&r.push(v[0],d+.04,v[1],x[0],d+.04,x[1])},h=g=>{let _=Math.min(g[0][2],g[1][2],g[2][2]),m=Math.max(g[0][2],g[1][2],g[2][2]),d=Hl(o,_),w=Hl(o,m);for(let v=d;v<=w;v++){let x=g;if(v>d&&(x=Hd(x,o[v],!0)),v<w&&(x=Hd(x,o[v+1],!1)),x.length>=3){let M=0,b=0;for(let T of x)M+=T[0],b+=T[1];l(x,o[v],t("top",o[v],M/x.length,b/x.length))}v<w&&c(g,o[v+1],o[v],o[v+1])}},{xs:u,zs:f}=i;for(let g=0;g<i.nz-1;g++)for(let _=0;_<i.nx-1;_++){let m=[u[_],f[g],i.h(_,g)],d=[u[_+1],f[g],i.h(_+1,g)],w=[u[_],f[g+1],i.h(_,g+1)],v=[u[_+1],f[g+1],i.h(_+1,g+1)];h([m,d,v]),h([m,v,w])}let p=new Ee;return p.setAttribute("position",new Zt(n,3)),p.setAttribute("color",new Zt(s,3)),p.computeVertexNormals(),{geo:p,lip:r}}function kx(i,t,e){let n=i.levels,s=[];for(let r=0;r<t.length;r++){let o=e(r);if(r>0){let a=e(r-1),l=o>a,c=n.filter(h=>h>Math.min(a,o)&&h<=Math.max(a,o));l||c.reverse();for(let h of c){let u=(h-a)/(o-a),f=t[r-1]+(t[r]-t[r-1])*u,p=i.q(h-1e-4);s.push([f,l?p:h],[f,l?h:p])}}s.push([t[r],i.q(o)])}return s}function Hx(i,t,e,n){let s=[];for(let[r,o]of i)Math.abs(r-t)<.001?s.push([r,o],[r,Math.max(o,n)]):Math.abs(r-e)<.001?s.push([r,Math.max(o,n)],[r,o]):r>t&&r<e?s.push([r,Math.max(o,n)]):s.push([r,o]);return s}function Vx(i,{X:t,Z:e,base:n,waterY:s,rimW:r,road:o}){let a=[],l=[],c=[],h=[],u=i.xs,f=i.zs,p=[{cs:u,h:m=>i.h(m,i.nz-1),p:(m,d)=>[m,d,e],n:[0,0,1]},{cs:u,h:m=>i.h(m,0),p:(m,d)=>[m,d,-e],n:[0,0,-1]},{cs:f,h:m=>i.h(i.nx-1,m),p:(m,d)=>[t,d,m],n:[1,0,0],road:!0},{cs:f,h:m=>i.h(0,m),p:(m,d)=>[-t,d,m],n:[-1,0,0],road:!0}],g=(m,d,w,v,x,M,b)=>{let T=[w[0]-d[0],w[1]-d[1],w[2]-d[2]],A=[x[0]-d[0],x[1]-d[1],x[2]-d[2]],y=[T[1]*A[2]-T[2]*A[1],T[2]*A[0]-T[0]*A[2],T[0]*A[1]-T[1]*A[0]],L=y[0]*M[0]+y[1]*M[1]+y[2]*M[2]<0?[d,v,w,d,x,v]:[d,w,v,d,v,x];for(let N of L)m.push(N[0],N[1],N[2]);if(b)for(let N of L)b.push((N[0]+N[2])/8,N[1])};for(let m of p){let d=kx(i,m.cs,m.h);m.road&&o&&(d=Hx(d,-o.half,o.half,o.y));let w=(M,b)=>[M[0]+m.n[0]*b,M[1],M[2]+m.n[2]*b];for(let M=1;M<d.length;M++){let[b,T]=d[M-1],[A,y]=d[M];A-b>1e-4&&(g(a,m.p(b,T),m.p(A,y),m.p(A,n),m.p(b,n),m.n,l),T<s-.001&&y<s-.001&&g(c,m.p(b,s),m.p(A,s),m.p(A,y),m.p(b,T),m.n))}let v=d.map(([M,b])=>[M,Math.max(b,s)]),x=r/2;for(let M=1;M<v.length;M++){let[b,T]=v[M-1],[A,y]=v[M],S=A-b,L=y-T,N=Math.hypot(S,L);if(N<1e-4)continue;let H=S/N,V=L/N,W=[b-H*x,T-V*x],X=[A+H*x,y+V*x],rt=-V*x,$=H*x;g(h,w(m.p(W[0]+rt,W[1]+$),.08),w(m.p(X[0]+rt,X[1]+$),.08),w(m.p(X[0]-rt,X[1]-$),.08),w(m.p(W[0]-rt,W[1]-$),.08),m.n)}}let _=(m,d)=>{let w=new Ee;return w.setAttribute("position",new Zt(m,3)),d&&w.setAttribute("uv",new Zt(d,2)),w.computeVertexNormals(),w};return{side:_(a,l),water:c.length?_(c):null,rim:_(h)}}var Gx=new zr(1,1,6,1).translate(0,.5,0),Vd=new me(1,1,1).translate(0,.5,0),Wx=new kr(1,0),Xx=(()=>{let i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,4,1],[3,2,5],[0,1,2],[0,2,3]],e=[];for(let s of t)for(let r of s)e.push(...i[r]);let n=new Ee;return n.setAttribute("position",new Zt(e,3)),n.computeVertexNormals(),n})(),ho=(i={})=>new Re({color:16777215,roughness:.82,metalness:.05,flatShading:!0,...i});function uo(i,t,e,n=ho()){if(!e.length)return null;let s=new gi(t,n,e.length),r=new le,o=new nn,a=new mn,l=new pt;return e.forEach((c,h)=>{a.set(c.rx||0,c.ry||0,c.rz||0),o.setFromEuler(a),r.compose(new P(c.x,c.y,c.z),o,new P(c.sx,c.sy,c.sz)),s.setMatrixAt(h,r),s.setColorAt(h,l.set(c.c))}),s.castShadow=s.receiveShadow=!0,i.add(s),s}function Gd(i){let t=i.map(({w:e,h:n,d:s,x:r=0,y:o=0,z:a=0,c:l,ry:c=0,sz:h=1})=>{let u=new me(e,n,s);c&&u.rotateY(c),h!==1&&u.scale(1,1,h),u.translate(r,o,a);let f=new pt(l),p=new Float32Array(u.attributes.position.count*3);for(let g=0;g<p.length;g+=3)f.toArray(p,g);return u.setAttribute("color",new $e(p,3)),u});return vh(t)}var $x=(i,t,e,n)=>{let s=n.x-e.x,r=n.z-e.z,o=xe(((i-e.x)*s+(t-e.z)*r)/(s*s+r*r||1),0,1);return Math.hypot(i-e.x-s*o,t-e.z-r*o)};function Vl(i,{count:t,accept:e,seed:n,size:s=[6,10],area:r}){let{F:o,X:a,Z:l,W:c}=i,h=Gi(n),u=[],f=0;for(;u.length<t&&f<t*40;){f++;let p=(h()-.5)*2*(r?.[0]??a-8),g=(h()-.5)*2*(r?.[1]??l-8),_=o.at(p,g),m=1.6;if(o.at(p+m,g)!==_||o.at(p-m,g)!==_||o.at(p,g+m)!==_||o.at(p,g-m)!==_||Math.abs(g)<c/2+10||i.avoid&&$x(p,g,i.avoid[0],i.avoid[1])<16||!e(p,g,_,h))continue;let d=s[0]+h()*(s[1]-s[0]),w=.92+h()*.16;u.push({x:p,y:_-.2,z:g,sx:d*.3,sy:d,sz:d*.3,ry:h()*3,c:new pt(Le.tree).multiplyScalar(w)})}return uo(i.scene,Gx,u)}function qx(i){let{scene:t,S:e,bankY:n,W:s,X:r,Z:o,rnd:a,clip:l}=i,c=e/2,h=[],u=[{x0:c+13,d:15,h:[11,18]},{x0:c+13+15+9,d:17,h:[14,26]},{x0:c+13+15+9+17+9,d:16,h:[12,30]}];for(let m of[-1,1])for(let d of u){if(d.x0+d.d>r-3)continue;let w=-o+4,v=0;for(;w<o-8;){let x=13+a()*11,M=Math.min(w+x,o-4);if(w<s/2+8&&M>-s/2-8){w=s/2+8,v=0;continue}if(M-w>6){let b=d.h[0]+a()*(d.h[1]-d.h[0]),T=.86+a()*.26;h.push({x:m*(d.x0+d.d/2),y:n,z:(w+M)/2,sx:d.d,sy:b,sz:M-w-1.2,c:new pt(Le.block).multiplyScalar(T)})}v++,w=M+(v%3===0?8:1.2)}}uo(t,Vd,h,ho({roughness:.9}));let f=new Tn({color:new pt(Le.rim).multiplyScalar(1.5)});for(let m of[-1,1]){let d=new Et(new me(.22,.22,2*o),f);d.position.set(m*(c+.3),n+.02,0),t.add(d)}let p=ho({vertexColors:!0,clippingPlanes:l}),g=new Et(Gd([{w:4.2,h:1.1,d:15,y:.25,c:Le.light},{w:4.2/Math.SQRT2,h:1.1,d:4.2/Math.SQRT2,ry:Math.PI/4,sz:1.6,y:.25,z:7.5,c:Le.light},{w:3.3,h:1.3,d:9.5,y:1.4,z:-.8,c:Le.hull}]),p);g.castShadow=!0,g.position.x=-c*.36,t.add(g);let _=2*o+40;return m=>{g.position.z=o+20-(m*3.2+60)%_,g.rotation.y=Math.PI}}function Yx(i){let{scene:t,F:e,S:n,bankY:s,rnd:r}=i;Vl(i,{count:46,seed:11,size:[8,13],accept:(l,c,h)=>h>=s&&Math.abs(l)>n/2+8});let o=[],a=0;for(;o.length<14&&a<600;){a++;let l=(r()-.5)*n*.8,c=(r()-.5)*260,h=e.at(l,c);if(h>-.5||Math.abs(c)<10)continue;let u=1.4+r()*2.2;o.push({x:l,y:Math.max(h,-1.4)+u*.25,z:c,sx:u,sy:u*.75,sz:u*.9,rx:r()*3,ry:r()*6,c:new pt(Le.rock).multiplyScalar(.9+r()*.25)})}return uo(t,Wx,o),null}function Zx(i){let{bankY:t}=i;return Vl(i,{count:34,seed:21,size:[9,14],accept:(e,n,s)=>s>=t&&s<t+30}),null}function Jx(i){let{scene:t,F:e,S:n,Z:s,clip:r}=i,o=n/2+30,a=-72,l=e.at(o,a),c=new Et(new Ln(1.8,2.8,24,12).translate(0,12,0),ho({color:6121337,flatShading:!1}));c.position.set(o,l,a),c.castShadow=!0,t.add(c);let h=new Et(new Ln(1.5,1.5,2.4,12),new Tn({color:new pt(11126015).multiplyScalar(1.2)}));h.position.set(o,l+25.4,a),t.add(h);let u=ho({vertexColors:!0,clippingPlanes:r}),f=(_,m)=>{let d=_*.16,w=[{w:d,h:4,d:_,y:.6,c:Le.hull},{w:d/Math.SQRT2,h:4,d:d/Math.SQRT2,ry:Math.PI/4,sz:1.9,y:.6,z:_/2,c:Le.hull},{w:d*.92,h:7,d:6,y:5.6,z:-_*.4,c:Le.light}];m&&w.push({w:d*.82,h:4.6,d:_*.62,y:4.9,z:_*.08,c:5792890});let v=new Et(Gd(w),u);return v.castShadow=!0,t.add(v),v},p=[{m:f(66,!0),x:-14,speed:5,off:0},{m:f(36,!1),x:54,speed:-7,off:380}],g=2*s+220;return _=>{for(let m of p){let d=((_*m.speed+m.off)%g+g)%g-g/2;m.m.position.set(m.x,0,d),m.m.rotation.y=m.speed>0?0:Math.PI}}}function Kx(i){let{scene:t,F:e,S:n,rnd:s,bankY:r}=i,o=[],a=[],l=0;for(;o.length<15&&l<900;){l++;let c=n/2+46+s()*130,h=34+s()*140,u=6+s()*3,f=9+s()*4,p=e.at(c,h),g=Math.max(u,f)*.75;if(e.at(c+g,h+g)!==p||e.at(c-g,h-g)!==p||e.at(c+g,h-g)!==p||e.at(c-g,h+g)!==p||o.some(d=>Math.hypot(d.x-c,d.z-h)<15))continue;let _=(s()-.5)*.5+(s()>.5?Math.PI/2:0),m=.9+s()*.2;o.push({x:c,y:p,z:h,sx:u,sy:4,sz:f,ry:_,c:new pt(Le.light).multiplyScalar(.5*m)}),a.push({x:c,y:p+4,z:h,sx:u+.8,sy:3,sz:f+.6,ry:_,c:new pt(Le.roof).multiplyScalar(m)})}return uo(t,Vd,o),uo(t,Xx,a),Vl(i,{count:40,seed:41,size:[7,11],accept:(c,h,u)=>u>=r-8&&Math.abs(c)>24&&!(c>n/2+30&&h>20&&h<190)}),null}function jx(i){let{bankY:t}=i;return Vl(i,{count:64,seed:51,size:[8,13],accept:(e,n,s)=>s>=t-.5}),null}var Qx={canal:qx,river:Yx,gorge:Zx,strait:Jx,valley:Kx,lake:jx};function tv(i,t,e,n,s,r){let o=Nd().clone(),a=Fl().clone();o.needsUpdate=a.needsUpdate=!0;let l=r-(n/2+.5);o.repeat.set(l/12,1),a.repeat.set(l/9,1);let c=new Re({map:o,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=Math.max(8,Math.round(l/2.5)),u=[],f=[],p=[],g=s/2+.6,_=new pt(2304308),m=new pt(Le.rock).multiplyScalar(.92),d=(T,A,y,S,L)=>{let N=[A[0]-T[0],A[1]-T[1],A[2]-T[2]],H=[y[0]-T[0],y[1]-T[1],y[2]-T[2]],V=[N[1]*H[2]-N[2]*H[1],N[2]*H[0]-N[0]*H[2],N[0]*H[1]-N[1]*H[0]],W=V[0]*S[0]+V[1]*S[1]+V[2]*S[2]<0?[T,y,A]:[T,A,y];for(let X of W)f.push(X[0],X[1],X[2]),p.push(L.r,L.g,L.b)},w=(T,A,y,S,L,N)=>{d(T,A,y,L,N),d(T,y,S,L,N)},v=(T,A,y)=>{let S=A-t.at(T,y*(g+1.5)),L=y*(g+xe(S*1.05,.8,10));return[T,Math.min(A-.4,t.at(T,L)-.3),L]};for(let T of[-1,1]){let A=T*(n/2+.5),y=new gn(l,s-2.2,h,1);y.rotateX(-Math.PI/2);let S=y.attributes.position;for(let V=0;V<S.count;V++){let W=A+T*(S.getX(V)+l/2);S.setX(V,W),S.setY(V,e(W)-.06)}if(T<0){let V=y.index.array;for(let W=0;W<V.length;W+=3)[V[W+1],V[W+2]]=[V[W+2],V[W+1]]}y.computeVertexNormals(),u.push(y);for(let V=0;V<h;V++){let W=A+T*l*V/h,X=A+T*l*(V+1)/h,rt=e(W)-.12,$=e(X)-.12;w([W,rt,g],[X,$,g],[X,$,-g],[W,rt,-g],[0,1,0],_);for(let ut of[1,-1])w([W,rt,ut*g],[X,$,ut*g],v(X,$,ut),v(W,rt,ut),[0,.6,ut],m)}let L=e(A)-.12,N=v(A,L,1),H=v(A,L,-1);w([A,L,g],[A,L,-g],H,N,[-T,0,0],m)}let x=new Et(vh(u),c);x.receiveShadow=!0,i.add(x);let M=new Ee;M.setAttribute("position",new Zt(f,3)),M.setAttribute("color",new Zt(p,3)),M.computeVertexNormals();let b=new Et(M,new Re({vertexColors:!0,roughness:.92,metalness:.02,flatShading:!0}));return b.receiveShadow=b.castShadow=!0,i.add(b),{setSurface(T){c.map=T==="rail"?a:o,c.color.set(T==="rail"?10133674:16777215),c.needsUpdate=!0}}}var ar={top:461069,horizon:1121587};function Ih({top:i=ar.top,horizon:t=ar.horizon}={}){let e=new ye({uniforms:{cTop:{value:new pt(i)},cHor:{value:new pt(t)}},vertexShader:`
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
      }`,side:ze,depthWrite:!1,fog:!1}),n=new Et(new Gr(5e3,32,16),e);return n.frustumCulled=!1,n.renderOrder=-10,n}var Rh=new WeakMap;function ev(i){if(!Rh.has(i)){let t=new Oi(i);Rh.set(i,t.fromScene(new nr,.04).texture),t.dispose()}return Rh.get(i)}function Wd(i,t){let e=i.scene,n=Ox[e.kind],s=e.span,r=e.deckY,o=n.W,a=e.bankY,l=e.waterY,{X:c,Z:h}=n,u=s/2,f=new Xn;t.localClippingEnabled=!0;let p=Math.hypot(c,h);f.background=new pt(Le.bg),f.add(Ih()),f.fog=new ts(ar.horizon,p*(e.fogNear??1.5),p*(e.fogFar??4.2)),f.environment=ev(t),f.environmentIntensity=.25;let g=Ol().clone();g.needsUpdate=!0;let _=Math.max(40,Math.round(p/6/10)*10),m=p*14;g.repeat.set(m/_,m/_);let d=new Et(new gn(m,m),new Re({map:g,roughness:.9,metalness:0,color:12110046}));d.rotation.x=-Math.PI/2,d.position.y=n.base-.05,d.receiveShadow=!0,f.add(d);let w=$s.degToRad(e.sun.azimuth),v=$s.degToRad(e.sun.elevation),x=new P(Math.cos(v)*Math.sin(w),Math.sin(v),Math.cos(v)*Math.cos(w)),M=new _i(16774114,e.sun.intensity??2.5),b=p*.9+20;M.position.copy(x).multiplyScalar(b*2),M.target.position.set(0,0,0),M.castShadow=!0,M.shadow.mapSize.set(2048,2048),Object.assign(M.shadow.camera,{left:-b,right:b,top:b,bottom:-b,near:1,far:b*4}),M.shadow.bias=-5e-4,M.shadow.normalBias=Math.max(.4,b/400),f.add(M,M.target);let T=new _i(7321343,1.1);T.position.set(-Math.sin(w)*140,70,-Math.cos(w)*140),f.add(T),f.add(new ns(11456767,1712688,.42));let A=Bx(e.kind,s,a),y=o/2+3.5,S=Lt=>sr(r-.45,Math.max(1.2,A(Lt,0))-.3,Me(u+28,u+140,Math.abs(Lt))),L=(Lt,I)=>{let E=A(Lt,I),G=Math.abs(Lt);if(G>u){let J=(1-Me(y,y+18,Math.abs(I)))*Me(u+.5,u+7,G);J>0&&(E=sr(E,S(Lt),J))}return E},N=Lt=>S(Lt)+.42,H=[u,-u,u+.2,-u-.2,u+.5,-u-.5,u+7,-u-7],V=[o/2+.6,-o/2-.6,y,-y,y+9,-y-9,y+18,-y-18],W=new Ch(zd(c,n.nx,H),zd(h,n.nz,V),L,n.levels),X=new pt(Le.bed),rt=new pt(Le.land),$=new pt(Le.high),ut=new pt(Le.rock),yt=Math.max(12,n.levels[n.levels.length-1]-a)*.6,Ct=new pt,qt=(Lt,I,E,G,J)=>{if(Lt==="top")return I<l?Ct.copy(X).lerp(rt,.25*Me(-8,0,I)).clone():Ct.copy(rt).lerp($,Me(a,a+yt,I)).clone();if(J<=l)return Ct.copy(X).multiplyScalar(1.2).clone();let ot=Hl(n.levels,I)%2?.94:1.04;return Ct.copy(ut).multiplyScalar(ot).clone()},{geo:oe,lip:he}=zx(W,qt,l+.1),jt=new Et(oe,new Re({vertexColors:!0,roughness:.92,metalness:.02}));jt.castShadow=jt.receiveShadow=!0,f.add(jt);let nt=new Ee;nt.setAttribute("position",new Zt(he,3)),f.add(new Ur(nt,new Bs({color:6254736,transparent:!0,opacity:.5})));let st=Vx(W,{X:c,Z:h,base:n.base,waterY:l,rimW:xe(p/420,.3,1.1),road:{half:o/2+.6,y:N(c)-.12}}),bt=Ud().clone();bt.needsUpdate=!0;{let Lt=st.side.attributes.uv;for(let I=0;I<Lt.count;I++)Lt.setY(I,Lt.getY(I)/n.strata)}let Ft=new Et(st.side,new Re({color:Le.side,map:bt,roughness:.95}));Ft.receiveShadow=!1,f.add(Ft),f.add(new Et(st.rim,new Tn({color:new pt(Le.rim).multiplyScalar(1.6)})));let Rt=Od({x0:-c+.02,x1:c-.02,z0:-h+.02,z1:h-.02,y:l,color:Le.water,flowSpeed:n.flow.speed,density:n.flow.density,lane:n.flow.lane,sides:st.water});f.add(Rt);let Gt=new P(...e.cam.pos),Ce=new P(...e.cam.target);Math.abs(Gt.x)<c&&Math.abs(Gt.z)<h&&(Gt.y=Math.max(Gt.y,W.at(Gt.x,Gt.z)+10));let D=[new cn(new P(0,0,1),h-.3),new cn(new P(0,0,-1),h-.3)],se=Gi(s*7+3),kt=Qx[e.kind]({scene:f,F:W,S:s,D:r,W:o,X:c,Z:h,bankY:a,rnd:se,clip:D,avoid:[Gt,Ce]}),Nt=tv(f,W,N,s,o,c),wt=new pe;f.add(wt);let Qt=new kl(f),mt=null,zt=Lt=>W.at(Lt,0),we={kind:"location",id:i.id,loc:i,scene:f,S:s,D:r,W:o,waterY:l,bankY:a,exposure:e.exposure,traffic:Qt,get bridge(){return mt},cam:{pos:Gt,target:Ce},view:e.view?{pos:new P(...e.view.pos),target:new P(...e.view.target)}:null,heightAt:(Lt,I)=>W.at(Lt,I),groundAt:zt,setBridge(Lt,I=1,E){return this.clearBridge(),mt=zl(Lt,{S:s,D:r,W:o,spans:I,groundAt:zt,waterY:l,bankY:a,color:E}),wt.add(mt.group),this.applySpan(),mt},applySpan(){mt&&(ce.uSpanA.value=mt.spanA,ce.uSpanB.value=mt.spanB,ce.uSpans.value=mt.spans)},clearBridge(){Qt.clear(),mt&&(wt.remove(mt.group),mt.dispose(),mt=null)},setSurface(Lt){Nt.setSurface(Lt),mt?.setSurface(Lt)},surfaceAt(Lt){return Math.abs(Lt)<=s/2+1?mt?mt.surfaceY(Lt)-bd(Lt):r:N(Lt)-.08},startTraffic(Lt){let I=Math.min(s*.7+60,220);Qt.start(Lt,{from:-s/2-I*.5,to:s/2+I*.5,W:o,surfaceAt:E=>we.surfaceAt(E)})},update(Lt,I){Rt.userData.update(I),kt&&kt(I),Qt.update(Lt)}};return we}var nv={beam:12,truss:10,arch:24,cantilever:12,cable:14,suspension:14,pontoon:2.4},iv={beam:2};function Xd(i){let t=new Xn;t.background=new pt(ar.top),t.add(Ih()),t.fog=new ts(ar.horizon,260,620);let e=new Oi(i);t.environment=e.fromScene(new nr,.04).texture,t.environmentIntensity=.35,e.dispose();let n=new _i(16774114,2.6);n.position.set(120,160,90),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:10,far:600}),n.shadow.bias=-4e-4,n.shadow.normalBias=.4,t.add(n);let s=new _i(7321343,1.4);s.position.set(-140,60,-120),t.add(s),t.add(new ns(11456767,1712688,.7));let r=Ol().clone();r.needsUpdate=!0,r.repeat.set(40,40);let o=new Et(new gn(1600,1600),new Re({map:r,roughness:.9,metalness:0,color:12110046}));o.rotation.x=-Math.PI/2,o.position.y=-.6,o.receiveShadow=!0,t.add(o);let a=90,l=9,c=new Re({color:1780544,roughness:.6,metalness:.25}),h=new Re({color:2793983,emissive:2793983,emissiveIntensity:.7}),u=new Re({color:399920,roughness:.8,metalness:0}),f=new Et(new me(a+2,.6,70),u);f.position.set(0,.1,0),t.add(f);let p=new pe;t.add(p);let g=new pe;t.add(g);let _=null,m=12;function d(v){p.clear();for(let x of[-1,1]){let b=v-.8,T=new Et(new me(70,b+.6,70),c);T.position.set(x*(a/2+70/2),(b-.6)/2,0),T.receiveShadow=T.castShadow=!0,p.add(T);let A=new Et(new me(.25,.25,70),h);A.position.set(x*(a/2),b+.05,0),p.add(A);let y=new Et(new me(68,.7,l),new Re({color:3817286,roughness:.9}));y.position.set(x*(a/2+70/2+1),v-.4,0),y.receiveShadow=!0,p.add(y)}}return{kind:"showroom",scene:t,S:a,W:l,exposure:.95,get D(){return m},get bridge(){return _},cam:{pos:new P(103,56,127),target:new P(0,12,0)},setBridge(v,x){return _&&(g.remove(_.group),_.dispose()),m=nv[v],d(m),_=zl(v,{S:a,D:m,W:l,spans:iv[v]||1,groundAt:()=>0,waterY:.4,bankY:m-.8,color:x,showroom:!0}),g.add(_.group),this.applySpan(),_},applySpan(){_&&(ce.uSpanA.value=_.spanA,ce.uSpanB.value=_.spanB,ce.uSpans.value=_.spans)},update(){}}}var _t=(i,t=document)=>t.querySelector(i),fo=(i,t=document)=>[...t.querySelectorAll(i)],po=(i,t,e)=>i+(t-i)*e,lr=(i,t,e)=>Math.min(e,Math.max(t,i)),$d="mostostroy-progress-v1",sv=new pt(1,.03,.02),qd=new pt(.1,1,.45),rv=new pt(1,.62,.05),Yd=new pt(.25,.85,1),Gl=["I","II","III","IV","V","VI","VII","VIII"],Ph=i=>`${String(i+1).padStart(2,"0")}.`,Zd=(i,t=3)=>`<span class="stars">${Array.from({length:t},(e,n)=>Ne("star",n<i?"on":"off")).join("")}</span>`,ov=i=>`<span class="diff">${[1,2,3,4].map(t=>`<i class="${t<=i?"on":""}"></i>`).join("")}</span>`,Jd=i=>`${Math.round(i*100)}%`,av=i=>i>1?"var(--red)":i>.8?"var(--orange)":"var(--teal)",Fe=(i,t,e="",{cls:n="",bar:s=null}={})=>`<div class="prop ${n}"><span class="pl">${i}</span><span class="pv">${t}${s===null?"":`<i style="width:${Math.round(lr(s,.04,1)*100)}%"></i>`}</span><span class="pu">${e}</span></div>`,Wl={pos:new P(-70,84,300),target:new P(0,118,0)},Kd=["\u0421\u0431\u043E\u0440 \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u043A","\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0441\u0447\u0451\u0442","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u041F\u0440\u043E\u0433\u0438\u0431 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C","\u0412\u0435\u0442\u0435\u0440 \u0438 \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0430","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B"],lv=["\u041B\u043E\u043A\u0430\u0446\u0438\u044F","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430","\u0420\u0430\u0441\u0447\u0451\u0442"],Lh=[{id:"control",name:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",icon:"set-control",desc:"\u041A\u0430\u043C\u0435\u0440\u0430, \u043C\u044B\u0448\u044C \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",rows:[{k:"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:["\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430"],v:0},{k:"\u0421\u0434\u0432\u0438\u0433 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:["\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u043A\u043D\u043E\u043F\u043A\u0430"],v:0},{k:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431",type:"text",v:"\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438"},{k:"\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",type:"range",v:.6},{k:"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",type:"check",v:!1}],info:["\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u0443\u0440\u0441\u043E\u0440, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044C \u0438 \u043C\u043E\u0441\u0442 \u0441\u043E \u0432\u0441\u0435\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.","\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u043A\u0430\u043C\u0435\u0440\u0443 \u043A \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438."]},{id:"graphics",name:"\u0413\u0440\u0430\u0444\u0438\u043A\u0430",icon:"set-graphics",desc:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E, \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0442\u0435\u043D\u0438",rows:[{k:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438",type:"select",opts:["\u0421\u0440\u0435\u0434\u043D\u0435\u0435","\u0412\u044B\u0441\u043E\u043A\u043E\u0435","\u0423\u043B\u044C\u0442\u0440\u0430"],v:1},{k:"\u0421\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435",type:"select",opts:["\u0412\u044B\u043A\u043B","FXAA","SMAA"],v:2},{k:"\u0422\u0435\u043D\u0438",type:"select",opts:["\u041D\u0438\u0437\u043A\u0438\u0435","\u0421\u0440\u0435\u0434\u043D\u0438\u0435","\u0412\u044B\u0441\u043E\u043A\u0438\u0435"],v:2},{k:"\u0410\u0432\u0442\u043E\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"check",v:!0},{k:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438 \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435",type:"check",v:!0}],info:["\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438","\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u2014 \u0434\u043B\u044F \u043D\u043E\u0443\u0442\u0431\u0443\u043A\u043E\u0432 \u0438 \u0441\u043B\u0430\u0431\u044B\u0445 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442.","\u0412\u044B\u0441\u043E\u043A\u043E\u0435 \u2014 \u043C\u044F\u0433\u043A\u0438\u0435 \u0442\u0435\u043D\u0438 \u0438 \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435.","\u0423\u043B\u044C\u0442\u0440\u0430 \u2014 \u043C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432."]},{id:"audio",name:"\u0417\u0432\u0443\u043A",icon:"set-sound",desc:"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438 \u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432",rows:[{k:"\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C",type:"range",v:.7},{k:"\u041C\u0443\u0437\u044B\u043A\u0430",type:"range",v:.5},{k:"\u0417\u0432\u0443\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",type:"check",v:!0},{k:"\u0417\u0432\u0443\u043A \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430",type:"check",v:!0}],info:["\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","\u0420\u0435\u0433\u0443\u043B\u0438\u0440\u0443\u0435\u0442 \u0432\u0441\u0435 \u0437\u0432\u0443\u043A\u0438 \u0438\u0433\u0440\u044B: \u043C\u0443\u0437\u044B\u043A\u0443, \u0449\u0435\u043B\u0447\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 \u0438 \u0448\u0443\u043C \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u043D\u0430 \u043C\u043E\u0441\u0442\u0443."]},{id:"about",name:"\u041E\u0431 \u0438\u0433\u0440\u0435",icon:"set-about",desc:"\u0420\u0435\u0436\u0438\u043C, \u044F\u0437\u044B\u043A \u0438 \u0432\u0435\u0440\u0441\u0438\u044F",rows:[{k:"\u0420\u0435\u0436\u0438\u043C",type:"select",opts:["\u0423\u0447\u0435\u043D\u0438\u043A","\u0423\u0447\u0438\u0442\u0435\u043B\u044C"],v:0},{k:"\u042F\u0437\u044B\u043A",type:"text",v:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},{k:"\u0412\u0435\u0440\u0441\u0438\u044F",type:"text",v:"\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F 2.0"}],info:["\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439","\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \u0434\u043B\u044F \u0443\u0447\u0430\u0449\u0438\u0445\u0441\u044F 7\u201311 \u043A\u043B\u0430\u0441\u0441\u043E\u0432 \u0438 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0435\u0439.","\u0420\u0430\u0441\u0447\u0451\u0442 \u2014 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u0430\u044F \u0443\u0447\u0435\u0431\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C."]}],cv=[["\u041F\u0440\u043E\u043B\u0451\u0442","\u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438 \u043C\u043E\u0441\u0442\u0430."],["\u0420\u0430\u0441\u043F\u043E\u0440","\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0438\u043B\u0430, \u0441 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0430\u0440\u043A\u0430 \u0434\u0430\u0432\u0438\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430."],["\u041F\u0438\u043B\u043E\u043D","\u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u043F\u043E\u0440\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043A\u0440\u0435\u043F\u044F\u0442\u0441\u044F \u0432\u0430\u043D\u0442\u044B \u0438\u043B\u0438 \u043A\u0430\u0431\u0435\u043B\u0438."],["\u041F\u0440\u043E\u0433\u0438\u0431","\u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439."],["\u0417\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u0432\u043E \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438."]];function jd(i,{demo:t=!1}={}){Ad();try{for(let C of["400 1em Tektur","500 1em Tektur","700 1em Tektur","400 1em Jost","500 1em Jost","600 1em Jost"])document.fonts.load(C,"A\u0411").catch(()=>{})}catch{}let e=_t("#ui"),n=_t("#fade"),s=null,r={screen:null,locId:"gorge",bridgeId:null,loadId:"trucks",intensity:"mid",libBridge:"suspension",libForces:!1,theoryId:"forces",phase:"setup",result:null,stressMap:!1,quiz:{},read:new Set(["history"]),progress:t?{canal:3,river:2}:f(),backTo:"menu",setCat:"graphics"},o=new Map,a=null,l=C=>(o.has(C)||o.set(C,Wd(yi(C),i.renderer)),o.get(C)),c=()=>a||(a=Xd(i.renderer)),h={mode:"none",t0:0},u=!1;function f(){try{return JSON.parse(localStorage.getItem($d))||{}}catch{return{}}}function p(){if(!t)try{localStorage.setItem($d,JSON.stringify(r.progress))}catch{}}let g=()=>Object.values(r.progress).reduce((C,z)=>C+z,0),_=()=>g()<6?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440-\u0441\u0442\u0430\u0436\u0451\u0440":g()<12?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440 II \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0438\u043D\u0436\u0435\u043D\u0435\u0440",m=(C='go" data-to="menu')=>`<button class="txt-btn" data-act="${C}">\u041D\u0430\u0437\u0430\u0434</button>`,d=`<div class="view-hint">${Ne("orbit")}\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</div>`;e.innerHTML=`
    <div class="screen" id="scr-menu">
      <div class="scrim"></div>
      <div class="corner-logo">${Nl}</div>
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
      <button class="logo-btn" data-act="go" data-to="menu" title="\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E">${Nl}</button>
      <div class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>
      <div class="crumbs" id="crumbs"></div>
    </header>

    <div class="toast" id="toast"></div>
    <div class="modal-wrap" id="settings">
      <header class="head">
        <div class="corner-logo">${Nl}</div>
        <div class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>
        <div class="crumbs">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438<i>/</i><b id="set-crumb"></b></div>
      </header>
      <div class="set-cats" id="set-cats"></div>
      <div class="set-body"><div class="set-rows" id="set-rows"></div><div class="set-info" id="set-info"></div></div>
      <div class="foot"><button class="txt-btn" data-act="settings-close">\u041D\u0430\u0437\u0430\u0434</button><button class="txt-btn primary" data-act="settings-apply">\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C</button></div>
    </div>`,s=_t("#vignette"),e.addEventListener("click",C=>{let z=C.target.closest("[data-act]");if(!z||u)return;let F=z.dataset;switch(F.act){case"go":W(F.to);break;case"back":W(r.backTo||"menu");break;case"loc":Ct(F.id);break;case"build":W("build");break;case"lib":he(F.id);break;case"lib-forces":jt();break;case"lib-theory":W("theory",{chapter:On(r.libBridge).theory});break;case"chapter":bt(F.id);break;case"quiz":Ft(+F.i);break;case"bridge":we(F.id);break;case"load":Lt(F.id);break;case"intensity":I(F.id);break;case"calc":E();break;case"edit":Z();break;case"retry":E();break;case"stress":ot();break;case"res-theory":W("theory",{chapter:F.id});break;case"next-loc":Pt();break;case"settings":Rt(),_t("#settings").classList.add("show");break;case"settings-close":_t("#settings").classList.remove("show");break;case"settings-apply":_t("#settings").classList.remove("show"),w("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u044B","check");break;case"set-cat":r.setCat=F.id,Rt();break;case"set-cycle":case"set-check":{let O=Lh.find(Q=>Q.id===r.setCat).rows[+F.i];O.type==="check"?O.v=!O.v:O.v=(O.v+1)%O.opts.length,Rt();break}}});function w(C,z="info",F=2.6){let O=_t("#toast");O.innerHTML=`${Ne(z)}${C}`,O.classList.add("show"),Ye(F,()=>{}).then(()=>O.classList.remove("show"))}async function v(C,z=.35){let F=+n.style.opacity||0;await Ye(z,O=>n.style.opacity=String(po(F,C,O)))}let x=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)||16,M=C=>C.offsetLeft+C.offsetWidth;function b(){return{L:M(_t("#build-left")),R:_t("#build-right").offsetLeft}}function T(){let C=window.innerWidth,z=C/2,F=0,O=r.screen;if(O==="locations"||O==="library"){let Q=O==="locations"?"loc":"lib";z=(M(_t(`#${Q}-list`))+_t(`#${Q}-details`).offsetLeft)/2}else if(O==="build"){let{L:Q,R:et}=b();z=(Q+et)/2,F=window.innerHeight*.05,_t("#scr-build").style.setProperty("--cx",`${z}px`),document.body.style.setProperty("--hud-cx",`${z}px`),S()}i.setShift(z-C/2,F)}let A=new Oe;function y(C=1,z=i.world){let F=z.cam,O=z.bridge;if(!O||r.screen!=="build")return{pos:F.pos.clone(),target:F.target.clone()};let Q=window.innerWidth,et=window.innerHeight,K=x(),{L:xt,R:U}=b(),it=((U-xt)/2-9.3*K)*.9/(Q/2),ct=et*.05,at=(et/2-ct-10.5*K)/(et/2),j=new En().setFromObject(O.group),St=[];for(let Pe of[j.min.x,j.max.x])for(let rn of[j.min.y,j.max.y])for(let on of[j.min.z,j.max.z])St.push(new P(Pe,rn,on));let At=A;At.fov=i.camera.fov,At.aspect=Q/et,At.near=i.camera.near,At.far=i.camera.far,At.updateProjectionMatrix();let ie=F.pos.clone().sub(F.target),Ht=F.target.clone(),Xt=Pe=>{At.position.copy(Ht).addScaledVector(ie,Pe),At.lookAt(Ht),At.updateMatrixWorld()},ue=Pe=>{Xt(Pe);for(let rn of St){let on=rn.clone().project(At);if(on.z>1||Math.abs(on.x)>it||on.y>at)return!1}return!0},de=()=>{let Pe=.75,rn=2.4;if(ue(Pe))return Pe;for(let on=0;on<14;on++){let jn=(Pe+rn)/2;ue(jn)?rn=jn:Pe=jn}return rn},We=new P(0,z.D??(j.min.y+j.max.y)/2,0),Kn=(et/2-ct-.38*et)/(et/2),Qe=ie.length(),Bn=1;for(let Pe=0;Pe<3;Pe++){Bn=de();let rn=Ht.y,on=-Qe,jn=Qe;for(let _o=0;_o<18;_o++){let hr=(on+jn)/2;Ht.y=rn+hr,Xt(Bn),We.clone().project(At).y>Kn?on=hr:jn=hr}Ht.y=rn+(on+jn)/2}Bn=de();let dn=Ht.clone().addScaledVector(ie,Bn*C);return z.heightAt&&(dn.y=Math.max(dn.y,z.heightAt(dn.x,dn.z)+6)),{pos:dn,target:Ht.clone()}}function S(){let C=_t("#hud-frame"),z=window.innerWidth,F=window.innerHeight,O=x(),{L:Q,R:et}=b(),K=(Q+et)/2,xt=Q+9.3*O,U=et-9.3*O,tt=5.85*O,it=F-6.9*O;if(U-xt<10*O){C.innerHTML="";return}let ct=Math.min(8*O,(it-tt)*.18,(U-xt)*.15),at=Math.max(12.5*O,_t("#hud-top").offsetWidth/2+1.6*O),j=Math.max(17.5*O,_t("#hud-chips").offsetWidth/2+2*O,_t("#stress-legend").offsetWidth/2+2*O),St=Qe=>{let Bn=Qe.offsetTop-.9*O,dn=Qe.offsetTop+Qe.offsetHeight+.9*O;return[lr(Bn,tt+ct+4,it-ct-4),lr(dn,tt+ct+4,it-ct-4)]},At=St(_t("#stepper")),Ht=r.phase==="result"&&!_t("#risk").classList.contains("hidden")?St(_t("#risk")):null,Xt=Qe=>Qe.toFixed(1),ue=(Qe,Bn,dn,Pe=6)=>`<rect class="fm ${dn}" x="${Xt(Qe-Pe/2)}" y="${Xt(Bn-Pe/2)}" width="${Pe}" height="${Pe}"/>`,de=`M${Xt(K-at)} ${Xt(tt)}H${Xt(xt+ct)}L${Xt(xt)} ${Xt(tt+ct)}V${Xt(At[0])}M${Xt(xt)} ${Xt(At[1])}V${Xt(it-ct)}L${Xt(xt+ct)} ${Xt(it)}H${Xt(K-j)}`,We=`M${Xt(K+at)} ${Xt(tt)}H${Xt(U-ct)}L${Xt(U)} ${Xt(tt+ct)}`+(Ht?`V${Xt(Ht[0])}M${Xt(U)} ${Xt(Ht[1])}`:"")+`V${Xt(it-ct)}L${Xt(U-ct)} ${Xt(it)}H${Xt(K+j)}`,Kn=[ue(K-at,tt,""),ue(K+at,tt,"st"),ue(K-j,it,""),ue(K+j,it,"st"),ue(xt,At[0],""),ue(xt,At[1],""),ue(xt+ct,tt,"",4),ue(xt,it-ct,"",4),ue(U-ct,tt,"st",4),ue(U,it-ct,"st",4),...Ht?[ue(U,Ht[0],"st"),ue(U,Ht[1],"st")]:[ue(U,(At[0]+At[1])/2,"st",4)]];C.setAttribute("viewBox",`0 0 ${z} ${F}`),C.innerHTML=`<path class="fl" d="${de}"/><path class="fl st" d="${We}"/>${Kn.join("")}`,C.setAttribute("class",`hud-frame ${r.phase==="result"&&r.result?r.result.status:""}`)}function L(){h.mode="none";let C=ce;C.uGlow.value=0,C.uDefAmp.value=0,C.uShake.value=0,C.uScanX.value=-1e5,C.uReveal.value=1e5,C.uScanColor.value.copy(Yd),s.className="vignette",s.style.opacity=""}function N(C){let z=new En().setFromObject(C.group);return{min:z.min.x,max:z.max.x}}async function H(C,z=1.5){let F=N(C);ce.uReveal.value=F.min,await Ye(z,O=>ce.uReveal.value=po(F.min-2,F.max+4,O),vn.inOut),ce.uReveal.value=1e5}function V(...C){_t("#crumbs").innerHTML=C.map((z,F)=>F===C.length-1&&F>0?`<b>${z}</b>`:z).join("<i>/</i>")}async function W(C,z={}){if(C===r.screen&&!z.force){C==="theory"&&z.chapter&&bt(z.chapter);return}let F=r.screen;r.screen=C,C==="theory"&&F!=="theory"&&(r.backTo=["library","build","locations"].includes(F)?F:"menu"),fo(".screen").forEach(O=>O.classList.toggle("active",O.id===`scr-${C}`)),_t("#head").classList.toggle("hidden",!["locations","library","theory"].includes(C)),_t("#settings").classList.remove("show"),rt(),C!=="build"&&(r.phase="setup",L(),ce.uViz.value=0),C==="menu"?($(),await X("menu",F)):C==="locations"?(ut(),await X("locations",F)):C==="library"?(qt(),await X("library",F)):C==="theory"?(r.theoryId=z.chapter||r.theoryId,nt(),i.setInteractive(!1),i.setOrbit(.03)):C==="build"&&(Gt(),await X("build",F)),T()}async function X(C,z){let F,O;if(C==="menu")F=l("strait"),F.setBridge("suspension",1,On("suspension").color),F.setSurface("road"),F.startTraffic("cars"),O=Wl;else if(C==="locations")F=l(r.locId),F.clearBridge(),O=F.view||{pos:F.cam.pos.clone().sub(F.cam.target).multiplyScalar(1.12).add(F.cam.target),target:F.cam.target};else if(C==="library"){F=c();let et=On(r.libBridge);F.setBridge(et.id,et.color),ce.uViz.value=r.libForces?2:0,O={pos:F.cam.pos,target:new P(0,F.D*.75,0)}}else{if(F=l(r.locId),r.bridgeId){let et=On(r.bridgeId);F.setBridge(et.id,Vi(F.loc,et).spans,et.color)}else F.clearBridge();F.setSurface(r.loadId==="rail"?"rail":"road"),O=y(1,F)}i.world===F?(F.applySpan?.(),i.flyTo(O.pos,O.target,1.6)):(z!==null&&await v(1,.3),i.setWorld(F,O),T(),i.snapShift(),await v(0,.6)),i.setOrbit(C==="library"?.07:C==="locations"?.025:0),i.setSway(C==="menu"?.14:0,46),i.setInteractive(C!=="menu"&&!t)}function rt(){$()}function $(){let C=Object.keys(r.progress).length,z='<span class="sep">/</span>';_t("#menu-stats").innerHTML=`${_()}${z}\u0417\u0432\u0451\u0437\u0434\u044B <b>${g()}/${ki.length*3}</b>${z}\u041B\u043E\u043A\u0430\u0446\u0438\u0438 <b>${C}/${ki.length}</b>${z}\u0422\u0435\u043E\u0440\u0438\u044F <b>${r.read.size}/${us.length}</b>`}function ut(){V("\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E","\u0412\u044B\u0431\u043E\u0440 \u043B\u043E\u043A\u0430\u0446\u0438\u0438"),_t("#loc-list").innerHTML=ki.map((C,z)=>`
      <div class="row ${C.id===r.locId?"active":""}" data-act="loc" data-id="${C.id}">
        <span class="row-ic">${Ne(C.icon)}</span>
        <div class="row-main">
          <div class="row-num">${Ph(z)}</div>
          <div class="row-title">${C.name}</div>
          <div class="row-desc"><div><p class="caps">${C.brief}</p></div></div>
        </div>
        <div class="row-meta"><span>${Dt(C.span)} <span class="nc">\u043C</span></span>${Zd(r.progress[C.id]||0)}</div>
      </div>`).join(""),yt()}function yt(){let C=yi(r.locId),z=C.maxPiers===0?"\u043D\u0435\u043B\u044C\u0437\u044F":`\u0434\u043E ${C.maxPiers}`;_t("#loc-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</div>
        <h2 class="props-title">${C.name}</h2>
        <div class="props-sub props-split"><span>${C.region}</span><span class="nw">\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C${ov(C.difficulty)}</span></div>
      </div>
      <div class="props-body">
        <div class="sec">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u0438</div>
        ${Fe("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",Dt(C.span),"\u043C")}
        ${Fe("\u0412\u044B\u0441\u043E\u0442\u0430 \u043D\u0430\u0434 \u0434\u043D\u043E\u043C",Dt(C.height),"\u043C")}
        ${Fe("\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0442\u0435\u0447\u0435\u043D\u0438\u044F",Dt(C.flow,1),"\u043C/\u0441")}
        ${Fe("\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440",Dt(C.wind),"\u043C/\u0441")}
        ${Fe("\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?Dt(C.seismic):"\u043D\u0435\u0442",C.seismic?"\u0431\u0430\u043B\u043B":"")}
        ${Fe("\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F",zi[C.ground].short)}
        ${Fe("\u041E\u043F\u043E\u0440\u044B \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",z,"",{cls:C.maxPiers===0?"bad":""})}
        ${Fe("\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",C.fairway?Dt(C.fairway):"\u043D\u0435\u0442",C.fairway?"\u043C":"")}
        <div class="sec">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div>
        <p class="txt">${C.task}</p>
      </div>`}async function Ct(C){C===r.locId&&i.world?.id===C||(r.locId=C,r.bridgeId=null,fo("#loc-list .row").forEach(z=>z.classList.toggle("active",z.dataset.id===C)),yt(),await X("locations",r.screen))}function qt(){_t("#lib-list").innerHTML=tr.map((C,z)=>`
      <div class="row ${C.id===r.libBridge?"active":""}" data-act="lib" data-id="${C.id}">
        <span class="row-ic">${Ne(C.icon)}</span>
        <div class="row-main">
          <div class="row-num">${Ph(z)}</div>
          <div class="row-title">${C.name}</div>
          <div class="row-desc"><div><p class="caps">${C.summary}</p></div></div>
        </div>
        <div class="row-meta"><span>${C.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${Dt(C.maxSpan)} <span class="nc">\u043C</span>`}</span></div>
      </div>`).join(""),oe()}function oe(){let C=On(r.libBridge),z=tr.indexOf(C);V("\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043C\u043E\u0441\u0442\u043E\u0432",C.name);let F=C.floating?1:Math.log10(C.maxSpan/30)/Math.log10(2e3/30);_t("#lib-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041C\u043E\u0434\u0435\u043B\u044C ${Ph(z).slice(0,2)} / ${String(tr.length).padStart(2,"0")}</div>
        <h2 class="props-title sm">${C.full}</h2>
        <div class="props-sub">${C.material}</div>
      </div>
      <div class="props-body">
        <div class="sec">\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438</div>
        ${Fe("\u041C\u0430\u043A\u0441. \u043F\u0440\u043E\u043B\u0451\u0442",C.floating?"\u043B\u044E\u0431\u043E\u0439":Dt(C.maxSpan),C.floating?"":"\u043C",{bar:F})}
        ${Fe("\u041D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C",Dt(C.capacity),"\u043A\u041D/\u043C",{bar:C.capacity/90})}
        ${Fe("\u0412\u0435\u0442\u0440\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",Dt(C.windLimit),"\u043C/\u0441",{bar:C.windLimit/50})}
        ${Fe("\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",Dt(C.seismicLimit,1),"\u0431\u0430\u043B\u043B",{bar:C.seismicLimit/9})}
        ${Fe("\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C 1 \u043C",Dt(C.costPerM,1),"\u043C\u043B\u043D \u20BD",{bar:C.costPerM/4.5})}
        <div class="sec">\u0414\u043E\u0441\u0442\u043E\u0438\u043D\u0441\u0442\u0432\u0430</div>
        <ul class="plist">${C.pros.map(O=>`<li>${O}</li>`).join("")}</ul>
        <div class="sec">\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F</div>
        <ul class="plist minus">${C.cons.map(O=>`<li>${O}</li>`).join("")}</ul>
        <div class="sec">\u041F\u0440\u0438\u043C\u0435\u0440\u044B</div>
        <p class="txt">${C.examples.join(" \xB7 ")}</p>
        <div class="check-row ${r.libForces?"on":""}" data-act="lib-forces"><span class="box">${Ne("check")}</span>\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439</div>
        <div class="legend-in ${r.libForces?"":"hidden"}" id="lib-legend">
          <span><i class="sw" style="background:var(--compress)"></i>\u0421\u0436\u0430\u0442\u0438\u0435</span>
          <span><i class="sw" style="background:var(--tension)"></i>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>
          <span><i class="sw" style="background:linear-gradient(90deg,var(--tension),#8c99a8,var(--compress))"></i>\u0418\u0437\u0433\u0438\u0431</span>
          <span><i class="sw" style="background:#8c99a8"></i>\u0411\u0435\u0437 \u0443\u0441\u0438\u043B\u0438\u0439</span>
        </div>
      </div>`}async function he(C){r.libBridge=C,fo("#lib-list .row").forEach(Q=>Q.classList.toggle("active",Q.dataset.id===C)),oe();let z=c(),F=On(C),O=z.setBridge(C,F.color);i.flyTo(z.cam.pos.clone().applyAxisAngle(new P(0,1,0),0),new P(0,z.D*.75,0),1.2),await H(O,1.3)}function jt(){r.libForces=!r.libForces,ce.uViz.value=r.libForces?2:0,_t("#lib-details .check-row")?.classList.toggle("on",r.libForces),_t("#lib-legend")?.classList.toggle("hidden",!r.libForces)}function nt(){_t("#th-list").innerHTML=us.map((C,z)=>`
      <div class="ch-tile ${C.id===r.theoryId?"active":""}" data-act="chapter" data-id="${C.id}">
        ${r.read.has(C.id)?`<span class="ch-done">${Ne("check")}</span>`:""}
        ${Ne(C.icon)}
        <div class="ch-num">\u0413\u043B\u0430\u0432\u0430 ${Gl[z]}</div>
        <div class="ch-name">${C.title}</div>
      </div>`).join(""),st()}function st(){let C=_h(r.theoryId),z=us.indexOf(C);V("\u0422\u0435\u043E\u0440\u0438\u044F",`\u0413\u043B\u0430\u0432\u0430 ${Gl[z]}`),_t("#th-article").innerHTML=`
      <div class="article-head"><div class="ch">\u0413\u043B\u0430\u0432\u0430 ${Gl[z]}</div><h1>${C.title}</h1></div>
      <div class="article-body">
        <div class="meta"><span>${C.minutes} \u043C\u0438\u043D \u0447\u0442\u0435\u043D\u0438\u044F</span><span>${r.read.has(C.id)?"\u0413\u043B\u0430\u0432\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u0432\u0435\u0442\u044C \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441 \u0441\u043F\u0440\u0430\u0432\u0430"}</span></div>
        <p class="lead">${C.lead}</p>${C.body}
      </div>`,_t("#th-article").scrollTop=0;let F=us[(z+1)%us.length];_t("#th-next").dataset.id=F.id;let O=C.quiz,Q=r.quiz[C.id];_t("#th-side").innerHTML=`
      <div class="props-head"><div class="kicker">\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0441\u0435\u0431\u044F</div><h2 class="props-title">\u0422\u0435\u0441\u0442</h2><div class="props-sub">\u0413\u043B\u0430\u0432\u0430 ${Gl[z]} \xB7 \u043E\u0434\u0438\u043D \u0432\u043E\u043F\u0440\u043E\u0441</div></div>
      <div class="props-body">
        <div class="quiz-q">${O.q}</div>
        ${O.options.map((et,K)=>{let xt="";return Q!==void 0&&(xt=K===O.answer?"right":K===Q?"wrong":""),`<div class="opt ${xt}" data-act="quiz" data-i="${K}"><span class="dot"></span>${et}</div>`}).join("")}
        <div class="quiz-res">${Q===void 0?"":Q===O.answer?'<span class="ok">\u0412\u0435\u0440\u043D\u043E \u2014 \u0433\u043B\u0430\u0432\u0430 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u0430</span>':'<span class="no">\u041D\u0435\u0432\u0435\u0440\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0447\u0438\u0442\u0430\u0439 \u0440\u0430\u0437\u0434\u0435\u043B</span>'}</div>
        <div class="sec">\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u043D\u044F\u0442\u0438\u044F</div>
        <div class="gloss">${cv.map(([et,K])=>`<div><b>${et}</b>${K}</div>`).join("")}</div>
      </div>`}function bt(C){r.theoryId=C,nt()}function Ft(C){let z=_h(r.theoryId);r.quiz[z.id]===void 0&&(r.quiz[z.id]=C,C===z.quiz.answer&&r.read.add(z.id),nt())}function Rt(){let C=Lh.find(O=>O.id===r.setCat);_t("#set-crumb").textContent=C.name,_t("#set-cats").innerHTML=Lh.map(O=>`<div class="set-cat ${O.id===C.id?"active":""}" data-act="set-cat" data-id="${O.id}"><div class="cat-ic">${Ne(O.icon)}</div><div class="cat-t">${O.name}</div><p class="caps">${O.desc}</p></div>`).join(""),_t("#set-rows").innerHTML=C.rows.map((O,Q)=>{let et,K="";return O.type==="select"?(et=`<span>${O.opts[O.v]}</span><span class="caret"></span>`,K="set-cycle"):O.type==="range"?et=`<span class="range"><i style="width:${O.v*100}%"></i><b style="left:${O.v*100}%"></b></span><span>${Math.round(O.v*100)}%</span>`:O.type==="check"?(et=`<span>${O.v?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"}</span><span class="box ${O.v?"on":""}">${Ne("check")}</span>`,K="set-check"):et=`<span>${O.v}</span>`,`<div class="set-row" ${K?`data-act="${K}" data-i="${Q}"`:""}><div class="sl">${O.k}</div><div class="sv">${et}</div></div>`}).join("");let[z,...F]=C.info;_t("#set-info").innerHTML=`<div class="kicker">\u041F\u0440\u043E \u044D\u0442\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443</div><h3>${z}</h3>${F.map(O=>`<p class="caps">${O}</p>`).join("")}`}function Gt(){let C=yi(r.locId);(!r.loadId||r.lastLoc!==C.id)&&(r.loadId=C.recommendedLoad),r.lastLoc=C.id,r.phase="setup",r.stressMap=!1,L(),ce.uViz.value=0,_t("#result").classList.add("hidden"),_t("#risk").classList.add("hidden"),_t("#stress-legend").classList.add("hidden"),_t("#build-left").classList.remove("locked"),_t("#build-right").classList.remove("away"),mt()}let Ce=()=>r.bridgeId?r.phase==="setup"?3:4:2;function D(){let C=Ce();_t("#hud-top").innerHTML=`<div class="hud-loc">${yi(r.locId).name}</div><div class="stages">${lv.map((z,F)=>{let O=F+1;return`<div class="stage-seg ${O<C||O===4&&r.phase==="result"?"done":O===C?"cur":""}"><i></i><span>${z}</span></div>`}).join("")}</div>`}function se(){D();let C=yi(r.locId),z=`<span class="cb">${Ne("check")}</span>`,F,O;if(r.phase==="setup"){let Q=r.bridgeId&&On(r.bridgeId),et=ao(r.loadId),K=Hi.find(U=>U.id===r.intensity);F=`\u042D\u0442\u0430\u043F ${Ce()}`,O=`<ul class="tasks">${[["done",`\u041B\u043E\u043A\u0430\u0446\u0438\u044F: <b>${C.name}</b>`,'data-act="go" data-to="locations"'],[Q?"done":"cur",Q?`\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430: <b>${Q.name}</b>`:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430"],[Q?"cur":"",`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430: <b>${et.short} \xB7 ${K.name}</b>`],["","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0440\u0430\u0441\u0447\u0451\u0442"]].map(([U,tt,it=""])=>`<li class="${U}" ${it}>${z}<span>${tt}</span></li>`).join("")}</ul>
        <div class="stage-task"><div class="kicker">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div><p class="txt">${C.task}</p></div>`}else{F=r.phase==="calc"?"\u042D\u0442\u0430\u043F 4 \xB7 \u0420\u0430\u0441\u0447\u0451\u0442":"\u042D\u0442\u0430\u043F 4 \xB7 \u0418\u0442\u043E\u0433";let Q=r.phase==="result";O=`<ul class="tasks">${Kd.map(et=>`<li class="cs ${Q?"done":""}">${z}<span>${et}</span></li>`).join("")}</ul>`,Q&&r.result&&(O+=`<div class="stage-res">\u0418\u0442\u043E\u0433<b class="st-${r.result.status}">${xh[r.result.status].short}</b></div>`)}_t("#stepper").innerHTML=`<div class="tab">${F}</div><div class="cf">${O}</div>`,r.screen==="build"&&S()}function kt(){_t("#bridge-grid").innerHTML=tr.map(C=>`<div class="tool ${C.id===r.bridgeId?"active":""}" data-act="bridge" data-id="${C.id}" data-name="${C.name}">${Ne(C.icon)}</div>`).join(""),Nt()}function Nt(){let C=r.bridgeId&&On(r.bridgeId),z=_t("#tool-name");z.className=`tool-name ${C?"":"none"}`,z.innerHTML=C?`<div class="tn">${C.name}</div><div class="kicker ts">${C.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${Dt(C.maxSpan)} <span class="nc">\u043C</span>`}</div>`:'<div class="tn">\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D</div>'}function wt(){let C=yi(r.locId),z=(F,O,Q)=>`<div class="hud-chip">${Ne(F)}<div>${O}<b>${Q}</b></div></div>`;_t("#hud-chips").innerHTML=z("span","\u041F\u0440\u043E\u043B\u0451\u0442",`${Dt(C.span)} <span class="nc">\u043C</span>`)+z("wind","\u0412\u0435\u0442\u0435\u0440",`${Dt(C.wind)} <span class="nc">\u043C/\u0441</span>`)+z("quake","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?`${C.seismic} \u0431\u0430\u043B\u043B\u043E\u0432`:"\u043D\u0435\u0442")+z("ground","\u0413\u0440\u0443\u043D\u0442",zi[C.ground].short),_t("#hud-chips").classList.toggle("hidden",r.phase!=="setup")}function Qt(){let C=r.bridgeId&&On(r.bridgeId),z=ao(r.loadId),F=Hi.find(et=>et.id===r.intensity),O=(et,K)=>`<div class="ctrl-side ${et}">${K}</div>`,Q;if(r.phase==="setup")Q=O("l",C?`\u041C\u043E\u0441\u0442 <b>${C.name}</b>`:"\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D")+`<div class="ctrl-main"><button class="hud-btn primary big" id="btn-calc" data-act="calc" ${C?"":"disabled"}>${Ne("calc")}\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C</button></div>`+O("r",`<span class="nc">q</span> = <b>${Dt(z.q*z.dyn*F.k,1)}</b> <span class="nc">\u043A\u041D/\u043C</span>`);else if(r.phase==="calc")Q=O("l",`${C.name} \xB7 ${z.short}`)+'<div class="ctrl-main"><div class="prog"><div class="prog-top"><span id="calc-title">\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438</span><b id="calc-pct">0%</b></div><div class="bar"><i id="calc-bar" style="width:0"></i></div></div></div>'+O("r",'<span class="nc">u</span> = <span class="u-val" id="g-val">0%</span>');else{let et=r.result,K=et.status==="fail",xt=(U,tt,it,ct="")=>`<button class="hud-btn" data-act="${U}" ${ct}>${Ne(tt)}${it}</button>`;Q=`<div class="ctrl-main">${K?"":xt("edit","back","\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442")}${xt("stress","stress","\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439",'id="btn-stress"')}${xt("retry","reset","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C")}${xt("res-theory","book","\u0422\u0435\u043E\u0440\u0438\u044F",`data-id="${et.worst.theory}"`)}${K?`<button class="hud-btn primary" data-act="edit">${Ne("back")}\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442</button>`:`<button class="hud-btn primary" data-act="next-loc">\u0414\u0430\u043B\u0435\u0435${Ne("next")}</button>`}</div>`}_t("#ctrl").innerHTML=Q}function mt(){se(),kt(),zt(),wt(),Qt(),_t("#place-hint").classList.toggle("hidden",!!r.bridgeId)}function zt(){let C=yi(r.locId),z=ao(r.loadId),F=Hi.find(Q=>Q.id===r.intensity),O=z.q*z.dyn*F.k;_t("#build-right").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</h2>
        <div class="props-sub">${z.name}</div>
      </div>
      <div class="props-body">
        <div class="sec">\u0422\u0438\u043F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</div>
        <div class="loads">${gh.map(Q=>`<div class="load-opt ${Q.id===r.loadId?"active":""}" data-act="load" data-id="${Q.id}">${Ne(Q.icon)}<span>${Q.short}</span><small>${Q.q} <span class="nc">\u043A\u041D/\u043C</span></small></div>`).join("")}</div>
        <div class="sec">\u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F</div>
        <div class="seg">${Hi.map(Q=>`<button class="seg-opt ${Q.id===r.intensity?"active":""}" data-act="intensity" data-id="${Q.id}">${Q.name}</button>`).join("")}</div>
        <div class="sec">\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        ${Fe('\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 <span class="nc">q</span>',Dt(O,1),"\u043A\u041D/\u043C",{cls:"hi"})}
        <p class="q-note">${z.note}</p>
        <div class="sec">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u043B\u043E\u043A\u0430\u0446\u0438\u0438</div>
        ${Fe("\u041F\u0440\u043E\u043B\u0451\u0442",Dt(C.span),"\u043C")}
        ${Fe("\u0412\u0435\u0442\u0435\u0440",Dt(C.wind),"\u043C/\u0441")}
        ${Fe("\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?Dt(C.seismic):"\u043D\u0435\u0442",C.seismic?"\u0431\u0430\u043B\u043B":"")}
        ${Fe("\u0413\u0440\u0443\u043D\u0442",zi[C.ground].short)}
        ${Fe("\u0422\u0435\u0447\u0435\u043D\u0438\u0435",Dt(C.flow,1),"\u043C/\u0441")}
        ${Fe("\u041E\u043F\u043E\u0440\u044B \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",C.maxPiers?`\u0434\u043E ${C.maxPiers}`:"\u043D\u0435\u043B\u044C\u0437\u044F","",{cls:C.maxPiers?"":"bad"})}
      </div>`}async function we(C){if(r.phase!=="setup")return;r.bridgeId=C,fo("#bridge-grid .tool").forEach(et=>et.classList.toggle("active",et.dataset.id===C)),Nt(),se(),Qt(),_t("#place-hint").classList.add("hidden"),zt();let z=i.world,F=On(C),O=z.setBridge(C,Vi(z.loc,F).spans,F.color);z.setSurface(r.loadId==="rail"?"rail":"road");let Q=y();i.flyTo(Q.pos,Q.target,1.4),await H(O,1.6)}function Lt(C){r.phase==="setup"&&(r.loadId=C,i.world.setSurface?.(C==="rail"?"rail":"road"),zt(),se(),Qt())}function I(C){r.phase==="setup"&&(r.intensity=C,zt(),se(),Qt())}async function E(){if(!r.bridgeId||u)return;u=!0;let C=yi(r.locId),z=On(r.bridgeId),F=ao(r.loadId),O=Rd(C,z,F,r.intensity),Q=i.world,et=Q.bridge;r.phase="calc",r.result=O,r.stressMap=!1,L(),ce.uViz.value=0,Q.traffic.clear(),_t("#result").classList.add("hidden"),_t("#risk").classList.add("hidden"),_t("#stress-legend").classList.add("hidden"),_t("#build-left").classList.add("locked"),_t("#build-right").classList.add("away"),se(),wt(),Qt(),T();let K=fo("#stepper .cs"),xt=_t("#calc-bar"),U=_t("#calc-pct"),tt=_t("#calc-title"),it=_t("#g-val"),ct=de=>{xt.style.width=`${(de*100).toFixed(1)}%`,U.textContent=`${Math.round(de*100)}%`;let We=de*Kd.length;K.forEach((Kn,Qe)=>{Kn.classList.toggle("done",Qe<Math.floor(We)||de>=1),Kn.classList.toggle("run",Qe===Math.floor(We)&&de<1)})},at=de=>{it.textContent=Jd(de),it.style.color=av(de)},j=y(.95),St=j.pos;i.setOrbit(0),i.flyTo(St,j.target,2.4);let At=N(et);for(let de=0;de<2;de++)await Ye(1.35,We=>{ce.uScanX.value=po(At.min-6,At.max+6,We),ct((de+We)/2*.45),at(O.maxU*.25*((de+We)/2))},vn.linear);ce.uScanX.value=-1e5,tt.textContent="\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439",Q.startTraffic(F.id);let ie=(et.spanB-et.spanA)/et.spans,Ht=O.checks.find(de=>de.id==="stiffness").u,Xt=Math.min(Ht,1)*ie*.006,ue=lr(O.maxU-.5,.7,2.6)*ie*.028;await Ye(3.2,de=>{ce.uDefAmp.value=Xt*Math.min(1,de*1.4),ct(.45+.55*de),at(O.maxU*(.25+.75*vn.inOut(de)))},vn.linear),ct(1),at(O.maxU),tt.textContent="\u0420\u0430\u0441\u0447\u0451\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",r.phase="result",se(),O.status==="fail"?(h.mode="fail",h.t0=Ue.now,_t("#vignette").className="vignette fail",Ye(1.8,de=>ce.uDefAmp.value=po(Xt,ue,de),vn.outBack)):(h.mode=O.status,h.t0=Ue.now,_t("#vignette").className=`vignette ${O.status==="ok"?"ok":""}`),O.stars>(r.progress[C.id]||0)&&(r.progress[C.id]=O.stars,p(),rt()),await Ye(.5,()=>{}),J(O,C,z,F),Qt(),_t("#result").classList.remove("hidden"),_t("#risk").classList.remove("hidden"),T(),u=!1}function G(C,z,F,O){let Q=[];for(let et of[...C.checks].filter(K=>K.u>1).sort((K,xt)=>xt.u-K.u)){let K="";et.id==="span"?K=z.maxPiers===0?"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C: \u0430\u0440\u043E\u0447\u043D\u044B\u0439, \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u0438\u043B\u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442.":"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\xF3\u043B\u044C\u0448\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":et.id==="strength"?K=O.id==="rail"?"\u0414\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432 \u043D\u0443\u0436\u043D\u0430 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u2014 \u0444\u0435\u0440\u043C\u0430 \u0438\u043B\u0438 \u0431\u0430\u043B\u043A\u0430.":"\u0421\u043D\u0438\u0437\u0438\u0442\u044C \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u043D\u0435\u0441\u0443\u0449\u0443\u044E \u0441\u0445\u0435\u043C\u0443.":et.id==="stiffness"?K="\u041D\u0443\u0436\u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u0444\u0435\u0440\u043C\u0430 \u0438\u043B\u0438 \u0430\u0440\u043A\u0430.":et.id==="wind"?K="\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u0443\u044E \u0441\u0445\u0435\u043C\u0443 \u2014 \u0444\u0435\u0440\u043C\u0443 \u0438\u043B\u0438 \u0430\u0440\u043A\u0443.":et.id==="seismic"?K="\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u0441\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C\u044E.":et.id==="ground"?K=F.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u0433\u043E\u0434\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u044B \u043D\u0430 \u043C\u0430\u043B\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u0435.":F.needsRock?"\u0410\u0440\u043A\u0435 \u043D\u0443\u0436\u043D\u044B \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0431\u0435\u0437\u0440\u0430\u0441\u043F\u043E\u0440\u043D\u0443\u044E \u0441\u0445\u0435\u043C\u0443.":"\u0423\u0431\u0440\u0430\u0442\u044C \u043E\u043F\u043E\u0440\u044B \u0438\u0437 \u0440\u0443\u0441\u043B\u0430 \u2014 \u043D\u0443\u0436\u0435\u043D \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442.":et.id==="fairway"&&(K="\u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442\u044C \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u2014 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435."),K&&!Q.includes(K)&&Q.push(K)}return Q.slice(0,2)}function J(C,z,F,O){let Q=xh[C.status],et=[...C.checks].sort((tt,it)=>it.u-tt.u),K=C.checks.filter(tt=>tt.u<=1).length,xt=C.checks.length;_t("#result").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title st-${C.status}">${Q.short}</h2>
        <div class="props-sub">${F.full}<br><b>${z.name}</b></div>
      </div>
      <div class="sum"><div class="sum-row"><span>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ${K} \u0438\u0437 ${xt}</span><span>[${Math.round(K/xt*100)}%]</span></div><div class="bar"><i style="width:${K/xt*100}%;background:${K===xt?"var(--teal)":"var(--blue)"}"></i></div></div>
      <div class="props-body">${et.map(tt=>{let it=tt.u>1?"fail":tt.u>.8?"warn":"ok";return`<div class="chk ${it}"><div class="chk-row">${Ne(it==="fail"?"close":it==="warn"?"warning":"check")}${tt.name}<span class="pct">${Jd(tt.u)}</span></div><div class="bar"><i style="width:${Math.min(100,tt.u/1.25*100)}%"></i></div><div class="chk-txt">${it==="fail"?tt.fail:tt.text}</div></div>`}).join("")}</div>`;let U=_t("#risk");U.className=`risk ${C.status}`,C.status==="fail"?U.innerHTML=`<div class="tab r">\u0420\u0438\u0441\u043A\u0438</div><div class="cf cf-l">
        <div class="r-title">${Q.label}</div>
        <h4>\u0427\u0442\u043E \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442</h4><p>${C.verdict}</p>
        <h4>\u0427\u0442\u043E \u043C\u043E\u0436\u043D\u043E \u0441\u0434\u0435\u043B\u0430\u0442\u044C</h4><ul>${G(C,z,F,O).map(tt=>`<li>${tt}</li>`).join("")}</ul></div>`:U.innerHTML=`<div class="tab r">\u0418\u0442\u043E\u0433</div><div class="cf cf-l">
        <div class="r-title">${Q.label}</div>
        ${Zd(C.stars)}
        <p>${C.verdict}</p>
        <div class="kpi3">
          <div><div class="v">${Dt(C.safety,2)}</div><div class="k">\u0417\u0430\u043F\u0430\u0441 K</div></div>
          <div><div class="v">${Dt(C.q,1)}</div><div class="k"><span class="nc">q, \u043A\u041D/\u043C</span></div></div>
          <div><div class="v">${Cd(C.cost).replace(" \u20BD","")}</div><div class="k">\u0421\u043C\u0435\u0442\u0430, \u20BD</div></div>
        </div></div>`}function ot(){r.stressMap=!r.stressMap,ce.uViz.value=r.stressMap?1:0,ce.uStressScale.value=lr(r.result?.maxU??.6,.35,1.4),_t("#stress-legend").classList.toggle("hidden",!r.stressMap),_t("#btn-stress")?.classList.toggle("on",r.stressMap)}function Z(){r.phase="setup",r.stressMap=!1,L(),ce.uViz.value=0,i.world.traffic.clear(),_t("#result").classList.add("hidden"),_t("#risk").classList.add("hidden"),_t("#stress-legend").classList.add("hidden"),_t("#build-left").classList.remove("locked"),_t("#build-right").classList.remove("away"),mt();let C=y();i.flyTo(C.pos,C.target,1.6),T()}function Pt(){let C=ki.findIndex(z=>z.id===r.locId);r.locId=ki[(C+1)%ki.length].id,r.bridgeId=null,W("locations")}function dt(C,z){let F=ce,O=i.world?.bridge;if(O?.halo&&(O.halo.visible=F.uGlow.value>.05,F.uInflate.value=lr(i.world.S*.0045,.22,.9)),h.mode==="fail"){s.style.opacity=(.775+.225*Math.sin(z*5.24)).toFixed(3),F.uGlowColor.value.copy(sv),F.uGlow.value=1.5+.8*Math.sin(z*6),F.uShake.value=.3+.2*Math.max(0,1-(z-h.t0)/2);let Q=i.world?.traffic;Q&&(Q.speedK=Math.max(0,Q.speedK-C*.7))}else if(h.mode==="warn")F.uGlowColor.value.copy(rv),F.uGlow.value=.45+.25*Math.sin(z*3.5);else if(h.mode==="ok"){let Q=z-h.t0;if(F.uGlowColor.value.copy(qd),F.uGlow.value=.18+1.3*Math.exp(-Q*1.1),Q<1.6&&i.world?.bridge){let et=N(i.world.bridge);F.uScanColor.value.copy(qd),F.uScanX.value=po(et.min-6,et.max+6,Q/1.6)}else F.uScanX.value>-1e4&&(F.uScanX.value=-1e5,F.uScanColor.value.copy(Yd))}r.stressMap&&h.mode!=="none"&&(F.uGlow.value*=h.mode==="fail"?.2:0)}return window.addEventListener("resize",()=>T()),Rt(),{state:r,go:W,update:dt,getWorld:l,getRoom:c,selectLocation:Ct,chooseBridge:we,chooseLoad:Lt,setIntensity:I,runCalc:E,toggleStress:ot,toggleForces:jt,selectLibBridge:he,openChapter:bt,answerQuiz:Ft,backToSetup:Z,toast:w,fadeTo:v,resetFx:L,isBusy:()=>u}}var Qd={pos:new P(-150,52,196),target:new P(-10,112,0)},tf={pos:new P(70,92,330),target:new P(0,128,0)},Wi=i=>document.querySelector(i),hv='<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="M6 3.5 25.5 17l-8.6 1.4 4.9 9.3-3.6 1.9-4.9-9.4L6.6 26z" fill="#fff" stroke="#0b1626" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="ripple"></span>',uv="[data-act]",dv=`<svg class="tc-frame" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
  <path d="M880 0 L908 32 H1920"/><path d="M700 0 L1060 360"/><path d="M1920 300 H1600 L1550 350 V560 L1600 610 H1920"/><path d="M1814 1080 V1040 L1856 998 H1920"/>
</svg><div class="tc-corner tl">\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F 2.0</div><div class="tc-corner bl">2026</div><div class="tc-corner br" id="tc-num">00</div>`;function ef(i,t,{capture:e=!1}={}){let n={done:!1,events:[]},s=A=>n.events.push({t:+Ue.now.toFixed(3),type:A});document.body.insertAdjacentHTML("beforeend",`<div id="cursor">${hv}</div><div id="caption"><div class="cap"><span class="num"></span><span class="txt"></span></div></div><div id="titlecard"><div class="shade"></div>${dv}<div class="tc"></div></div>`),document.body.classList.add("demo");let r=Wi("#cursor"),o=r.querySelector(".ripple"),a={x:window.innerWidth*.62,y:window.innerHeight*.7},l=null,c=()=>{r.style.transform=`translate(${a.x-6}px, ${a.y-4}px)`;let A=document.elementFromPoint(a.x,a.y)?.closest(uv)||null;A!==l&&(l?.classList.remove("is-hover"),A?.classList.add("is-hover"),l=A)},h=A=>{let y=typeof A=="string"?Wi(A):A;if(!y)throw new Error(`demo: \u043D\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 ${A}`);let S=y.getBoundingClientRect();return{el:y,x:S.left+S.width*.5,y:S.top+S.height*.55}};async function u(){r.style.display="block",r.style.opacity="0",c(),await Ye(.4,A=>r.style.opacity=String(A))}async function f(){await Ye(.3,A=>r.style.opacity=String(1-A)),r.style.display="none",l?.classList.remove("is-hover"),l=null}async function p(A,y=.9){let S=typeof A=="object"&&"x"in A?A:h(A),L=a.x,N=a.y,H=S.x-L,V=S.y-N,W=Math.min(80,Math.hypot(H,V)*.15);await Ye(y,X=>{let rt=Math.sin(Math.PI*X)*W;a.x=L+H*X+-V/(Math.hypot(H,V)||1)*rt,a.y=N+V*X+H/(Math.hypot(H,V)||1)*rt,c()},vn.inOut)}async function g(A,{move:y=.85,pause:S=.25}={}){A&&await p(A,y),await Wt(S);let L=document.elementFromPoint(a.x,a.y)?.closest("[data-act]");l?.classList.add("is-press"),Ye(.45,N=>{o.style.opacity=String(1-N),o.style.transform=`scale(${.4+N*1.1})`},vn.out),await Wt(.12),l?.classList.remove("is-press"),s("click"),L?.click(),await Wt(.1)}async function _(A,y){let S=Wi("#caption");S.classList.contains("show")&&(S.classList.remove("show"),await Wt(.35)),S.querySelector(".num").textContent=y??"",S.querySelector(".num").style.display=y?"":"none",S.querySelector(".txt").textContent=A,S.classList.add("show")}let m=()=>Wi("#caption").classList.remove("show");async function d(A,y,S="00"){let L=Wi("#titlecard");L.querySelector(".tc").innerHTML=A,Wi("#tc-num").textContent=S,L.classList.add("show"),s("title"),y&&(await Wt(y),L.classList.remove("show"))}async function w(A,y=.1,S=30){let L=Ue.now;for(;!A()&&Ue.now-L<S;)await Wt(y)}async function v(A,y,S){let L=Wi(A),N=L.scrollTop;await Ye(S,H=>L.scrollTop=N+(y-N)*H,vn.inOut)}let x=Wi("#ui"),M=A=>x.style.opacity=String(A),b=(A,y,S="")=>`<div class="tc-kicker">${A}</div><h1 class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</h1><div class="tc-sub">${y}</div>${S}`;async function T(){M(0),i.go("menu"),await Wt(.2),t.jumpTo(Qd.pos,Qd.target),t.setOrbit(.03),await d(b("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441","3D-\u0441\u0438\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0430-\u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044F"),4.6),t.flyTo(Wl.pos,Wl.target,2.2),t.setSway(.14,46),await Wt(.5),await Ye(.8,A=>M(A)),await Wt(.6),await u(),await p('#scr-menu .menu-item[data-to="locations"]',1),await Wt(.6),await p('#scr-menu .menu-item[data-to="theory"]',.6),await Wt(.4),await g('#scr-menu .menu-item[data-to="library"]',{move:.5}),await Wt(.9),_("\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u2014 7 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432","01"),await Wt(1.2),await g('#lib-list .row[data-id="arch"]'),await Wt(2),await g('#lib-list .row[data-id="cable"]'),await Wt(1.6),await g("#lib-details .check-row"),_("\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439: \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435","01"),await Wt(2.2),await g('#lib-list .row[data-id="truss"]'),await Wt(2.4),await g('#lib-list .row[data-id="suspension"]'),await Wt(2),await g("#scr-library .txt-btn.primary"),_("\u0422\u0435\u043E\u0440\u0438\u044F \u0441 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u044F\u043C\u0438 \u0438 \u0442\u0435\u0441\u0442\u0430\u043C\u0438","02"),await Wt(1),await g('#th-list .ch-tile[data-id="forces"]'),await Wt(.8),await p("#th-article",.6),await v("#th-article",380,2.6),await Wt(.4),await g('#th-side .opt[data-i="1"]'),await Wt(1.4),m(),await g("#head .logo-btn",{move:.8}),await Wt(1),await g('#scr-menu .menu-item[data-to="locations"]',{move:.7}),_("6 \u043B\u043E\u043A\u0430\u0446\u0438\u0439 \u0441 \u0440\u0430\u0437\u043D\u043E\u0439 \u0433\u0435\u043E\u0433\u0440\u0430\u0444\u0438\u0435\u0439","03"),await Wt(1.4),await g('#loc-list .row[data-id="strait"]'),await Wt(2.4),await g('#loc-list .row[data-id="river"]'),await Wt(2.4),await g('#loc-list .row[data-id="gorge"]'),await Wt(2.6),await p("#loc-details .prop.bad",.8),await Wt(1),await g("#scr-locations .txt-btn.primary"),await Wt(1),_("\u0412\u044B\u0431\u043E\u0440 \u0442\u0438\u043F\u0430 \u043C\u043E\u0441\u0442\u0430 \u0438 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438","04"),await Wt(.6),await g('#bridge-grid .tool[data-id="beam"]'),await Wt(1.8),await g('#build-right .load-opt[data-id="trucks"]'),await Wt(.6),await g('#build-right .seg-opt[data-id="high"]',{move:.6}),await Wt(.7),await g("#btn-calc"),_("\u0420\u0430\u0441\u0447\u0451\u0442 \u0438 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439","05"),await p({x:window.innerWidth*.5,y:window.innerHeight*.62},1),await w(()=>i.state.phase==="result"&&!i.isBusy()),s("fail"),_("\u041C\u043E\u0441\u0442 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u2014 \u043E\u0442\u043A\u0430\u0437 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D \u043A\u0440\u0430\u0441\u043D\u044B\u043C","05"),await Wt(2.6),await p("#risk .cf",1),await Wt(1.4),await p("#result .chk.fail",.9),await Wt(1.6),await g("#ctrl .hud-btn.primary"),_("\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043D\u0430 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u0430\u0445","06"),await Wt(1.2),await g('#bridge-grid .tool[data-id="arch"]'),await Wt(2.2),await g("#btn-calc"),await p({x:window.innerWidth*.48,y:window.innerHeight*.66},1),await w(()=>i.state.phase==="result"&&!i.isBusy()),s("success"),_("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430 \u2014 \u043E\u0446\u0435\u043D\u043A\u0430 \u0440\u0435\u0448\u0435\u043D\u0438\u044F","06"),await Wt(3),await g("#btn-stress"),_("\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439 \u0432 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u0445 \u043C\u043E\u0441\u0442\u0430","07"),t.setOrbit(-.035),await Wt(3.6),await f(),m(),await Ye(.8,A=>M(1-A)),i.go("menu"),await Wt(1),t.setOrbit(.025),t.flyTo(tf.pos,tf.target,6,vn.out),await d(b("\u0423\u0447\u0438\u0441\u044C \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043C\u043E\u0441\u0442\u044B","\u041E\u0442 \u0442\u0435\u043E\u0440\u0438\u0438 \u0434\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u0430",`<div class="feats">
           <span class="feat"><b>6</b>\u043B\u043E\u043A\u0430\u0446\u0438\u0439</span>
           <span class="feat"><b>7</b>\u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043C\u043E\u0441\u0442\u043E\u0432</span>
           <span class="feat"><b>6</b>\u0433\u043B\u0430\u0432 \u0442\u0435\u043E\u0440\u0438\u0438</span>
           <span class="feat"><b>4</b>\u0442\u0438\u043F\u0430 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438</span>
         </div>`),0,"08"),await Wt(5),await i.fadeTo(1,1.2),s("end"),n.done=!0}return T().catch(A=>{console.error(A),n.done=!0,n.error=String(A)}),n}var mo=new URLSearchParams(location.search),sf=mo.has("demo"),nf=mo.has("capture"),go=new Ul(document.getElementById("scene")),cr=jd(go,{demo:sf||mo.has("preset")}),Xl=null;function fv(i){ph(i),cr.update(i,Ue.now),go.step(i,Ue.now)}function pv(i){for(let t of document.getAnimations()){if(!t.__cap){t.__cap=!0,t.pause(),t.currentTime=0;continue}let e=t.effect?.getComputedTiming().endTime??1/0,n=(t.currentTime||0)+i;Number.isFinite(e)&&n>=e?t.finish():t.currentTime=n}}async function mv(i,t=!0){return ph(i),await new Promise(e=>setTimeout(e,0)),await new Promise(e=>setTimeout(e,0)),pv(i*1e3),cr.update(i,Ue.now),go.step(i,Ue.now,t),{t:Ue.now,done:Xl?Xl.done:!0}}window.MOSTOSTROY={app:cr,engine:go,clock:Ue,step:mv,get director(){return Xl}};async function gv(){try{await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1500))])}catch{}if(sf)Xl=ef(cr,go,{capture:nf});else{let i=mo.get("screen"),t=mo.get("loc");t&&(cr.state.locId=t),cr.go(i||"menu")}if(window.MOSTOSTROY.ready=!0,!nf){let i=performance.now(),t=e=>{let n=Math.min(.05,(e-i)/1e3);i=e,fv(n),requestAnimationFrame(t)};requestAnimationFrame(t)}}gv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
