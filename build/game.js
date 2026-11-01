(()=>{var mi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qu=0,mh=1,td=2;var gh=1,el=2,gi=3,ni=0,qe=1,$n=2,ri=0,Ii=1,Lo=2,_h=3,xh=4,ed=5,qi=100,nd=101,id=102,sd=103,rd=104,od=200,ad=201,ld=202,cd=203,wa=204,Ea=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,_d=213,xd=214,nl=0,il=1,sl=2,ds=3,rl=4,ol=5,al=6,ll=7,cl=0,vd=1,yd=2,Ui=0,hl=1,ul=2,dl=3,hr=4,fl=5,pl=6,ml=7;var vh=300,Ms=301,bs=302,gl=303,_l=304,Do=306,Zs=1e3,Xi=1001,Ta=1002,Sn=1003,Md=1004;var Uo=1005;var ii=1006,xl=1007;var Ji=1008;var oi=1009,yh=1010,Mh=1011,ur=1012,vl=1013,ji=1014,ai=1015,Tn=1016,yl=1017,Ml=1018,dr=1020,bh=35902,Sh=35899,wh=1021,Eh=1022,Xn=1023,Ks=1026,fr=1027,bl=1028,Sl=1029,Th=1030,wl=1031;var El=1033,No=33776,Fo=33777,Oo=33778,Bo=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37808,Ul=37809,Nl=37810,Fl=37811,Ol=37812,Bl=37813,kl=37814,zl=37815,Hl=37816,Vl=37817,Gl=37818,Wl=37819,$l=37820,Xl=37821,ql=36492,Yl=36494,Zl=36495,Kl=36283,Jl=36284,jl=36285,Ql=36286;var Jr=2300,Aa=2301,Sa=2302,sh=2400,rh=2401,oh=2402;var bd=3200,tc=3201;var ec=0,Sd=1,Ni="",rn="srgb",fs="srgb-linear",jr="linear",Te="srgb";var hs=7680;var ah=519,wd=512,Ed=513,Td=514,Ah=515,Ad=516,Rd=517,Cd=518,Id=519,lh=35044;var Rh="300 es",ei=2e3,Qr=2001;var di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,qr=Math.PI/180,Js=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Ch(i,t){return(i%t+t)%t}function mp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gp(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function _p(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function xp(i,t=1){return t-Math.abs(Ch(i,t*2)-t)}function vp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bp(i,t){return i+Math.random()*(t-i)}function Sp(i){return i*(.5-Math.random())}function wp(i){i!==void 0&&(bu=i);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ep(i){return i*qr}function Tp(i){return i*Js}function Ap(i){return(i&i-1)===0&&i!==0}function Rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ip(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pr={DEG2RAD:qr,RAD2DEG:Js,generateUUID:Ss,clamp:fe,euclideanModulo:Ch,mapLinear:mp,inverseLerp:gp,lerp:Yr,damp:_p,pingpong:xp,smoothstep:vp,smootherstep:yp,randInt:Mp,randFloat:bp,randFloatSpread:Sp,seededRandom:wp,degToRad:Ep,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Rp,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Ip,normalize:xn,denormalize:qs},lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*v,E=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let b=Math.sqrt(y),w=Math.atan2(b,f*E);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}let _=a*E;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new L,Su=new dn,oe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],E=s[1],y=s[4],_=s[7],b=s[2],w=s[5],A=s[8];return r[0]=o*v+a*E+c*b,r[3]=o*m+a*y+c*w,r[6]=o*f+a*_+c*A,r[1]=l*v+h*E+u*b,r[4]=l*m+h*y+u*w,r[7]=l*f+h*_+u*A,r[2]=d*v+p*E+g*b,r[5]=d*m+p*y+g*w,r[8]=d*f+p*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new oe;function Ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=to("canvas");return i.style.display="block",i}var wu={};function js(i){i in wu||(wu[i]=!0,console.warn(i))}function Ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Eu=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ye=Pp();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=to("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dc(s[o].image)):r.push(Dc(s[o]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dp=0,Uc=new L,yn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=ii,o=Ji,a=Xn,c=oi,l=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ss(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=vh;yn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(p+1)/2,b=(f+1)/2,w=(h+d)/4,A=(u+v)/4,S=(g+m)/4;return y>_&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=A/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=S/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-v)/E,this.z=(d-h)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new yn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),ta.subVectors(this.max,Br),Ns.subVectors(t.a,Br),Fs.subVectors(t.b,Br),Os.subVectors(t.c,Br),ki.subVectors(Fs,Ns),zi.subVectors(Os,Fs),os.subVectors(Ns,Os);let e=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-os.z,os.y,ki.z,0,-ki.x,zi.z,0,-zi.x,os.z,0,-os.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-os.y,os.x,0];return!Nc(e,Ns,Fs,Os,ta)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,Ns,Fs,Os,ta))?!1:(ea.crossVectors(ki,zi),e=[ea.x,ea.y,ea.z],Nc(e,Ns,Fs,Os,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new L,new L,new L,new L,new L,new L,new L,new L],jn=new L,Qo=new fn,Ns=new L,Fs=new L,Os=new L,ki=new L,zi=new L,os=new L,Br=new L,ta=new L,ea=new L,as=new L;function Nc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),l=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Up=new fn,kr=new L,Fc=new L,Pi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Fc)),this.expandByPoint(kr.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ei=new L,Oc=new L,na=new L,Hi=new L,Bc=new L,ia=new L,kc=new L,ps=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oc.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=Hi.dot(this.direction),c=-Hi.dot(na),l=Hi.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(na,d),p}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){Bc.subVectors(e,t),ia.subVectors(n,t),kc.crossVectors(Bc,ia);let o=this.direction.dot(kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);let c=a*this.direction.dot(ia.crossVectors(Hi,ia));if(c<0)return null;let l=a*this.direction.dot(Bc.cross(Hi));if(l<0||c+l>o)return null;let h=-a*Hi.dot(kc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Fp)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Vi.crossVectors(n,Ln),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Vi.crossVectors(n,Ln)),Vi.normalize(),sa.crossVectors(Ln,Vi),s[0]=Vi.x,s[4]=sa.x,s[8]=Ln.x,s[1]=Vi.y,s[5]=sa.y,s[9]=Ln.y,s[2]=Vi.z,s[6]=sa.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],E=n[3],y=n[7],_=n[11],b=n[15],w=s[0],A=s[4],S=s[8],x=s[12],M=s[1],P=s[5],D=s[9],B=s[13],H=s[2],W=s[6],G=s[10],Q=s[14],Y=s[3],ft=s[7],Tt=s[11],Pt=s[15];return r[0]=o*w+a*M+c*H+l*Y,r[4]=o*A+a*P+c*W+l*ft,r[8]=o*S+a*D+c*G+l*Tt,r[12]=o*x+a*B+c*Q+l*Pt,r[1]=h*w+u*M+d*H+p*Y,r[5]=h*A+u*P+d*W+p*ft,r[9]=h*S+u*D+d*G+p*Tt,r[13]=h*x+u*B+d*Q+p*Pt,r[2]=g*w+v*M+m*H+f*Y,r[6]=g*A+v*P+m*W+f*ft,r[10]=g*S+v*D+m*G+f*Tt,r[14]=g*x+v*B+m*Q+f*Pt,r[3]=E*w+y*M+_*H+b*Y,r[7]=E*A+y*P+_*W+b*ft,r[11]=E*S+y*D+_*G+b*Tt,r[15]=E*x+y*B+_*Q+b*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+v*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],E=u*m*l-v*d*l+v*c*p-a*m*p-u*c*f+a*d*f,y=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,_=h*v*l-g*u*l+g*a*p-o*v*p-h*a*f+o*u*f,b=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,w=e*E+n*y+s*_+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=E*A,t[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*A,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*f+n*c*f)*A,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*A,t[4]=y*A,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*A,t[8]=_*A,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*f-e*u*f)*A,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*f+e*a*f)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*A,t[12]=b*A,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*A,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,v=o*h,m=o*u,f=a*u,E=c*l,y=c*h,_=c*u,b=n.x,w=n.y,A=n.z;return s[0]=(1-(v+f))*b,s[1]=(p+_)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(d+f))*w,s[6]=(m+E)*w,s[7]=0,s[8]=(g+y)*A,s[9]=(m-E)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let l=1/r,h=1/o,u=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ei)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Qr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ei)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Qr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new L,Qn=new Ae,Np=new L(0,0,0),Fp=new L(1,1,1),Vi=new L,sa=new L,Ln=new L,Au=new Ae,Ru=new dn,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,Cu=new L,ks=new dn,Ti=new Ae,ra=new L,zr=new L,Bp=new L,kp=new dn,Iu=new L(1,0,0),Pu=new L(0,1,0),Lu=new L(0,0,1),Du={type:"added"},zp={type:"removed"},zs={type:"childadded",child:null},zc={type:"childremoved",child:null},Xe=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new wn,n=new dn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new oe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Iu,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Lu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Iu,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(zr,ra,this.up):Ti.lookAt(ra,zr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ti),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Du),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Du),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new L(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new L,Ai=new L,Hc=new L,Ri=new L,Hs=new L,Vs=new L,Uu=new L,Vc=new L,Gc=new L,Wc=new L,$c=new Ie,Xc=new Ie,qc=new Ie,$i=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ai.subVectors(n,e),Hc.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ai),c=ti.dot(Hc),l=Ai.dot(Ai),h=Ai.dot(Hc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return $c.setScalar(0),Xc.setScalar(0),qc.setScalar(0),$c.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),qc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(Xc,r.y),o.addScaledVector(qc,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ai.subVectors(t,e),ti.cross(Ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ti.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Vs.subVectors(r,n),Vc.subVectors(t,n);let c=Hs.dot(Vc),l=Vs.dot(Vc);if(c<=0&&l<=0)return e.copy(n);Gc.subVectors(t,s);let h=Hs.dot(Gc),u=Vs.dot(Gc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hs,o);Wc.subVectors(t,r);let p=Hs.dot(Wc),g=Vs.dot(Wc);if(g>=0&&p<=g)return e.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Uu.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Uu,a);let f=1/(m+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(Hs,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Ch(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yc(o,r,t+1/3),this.g=Yc(o,r,t),this.b=Yc(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ye.workingToColorSpace(un.copy(this),t),Math.round(fe(un.r*255,0,255))*65536+Math.round(fe(un.g*255,0,255))*256+Math.round(fe(un.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=rn){ye.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(oa);let n=Yr(Gi.h,oa.h,e),s=Yr(Gi.s,oa.s,e),r=Yr(Gi.l,oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new St;St.NAMES=Dd;var Hp=0,fi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=Ii,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ea,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Un=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new L,aa=new lt,Vp=0,tn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lh&&(t.usage=this.usage),t}};var io=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=0,Gn=new Ae,Zc=new Xe,Gs=new L,Dn=new fn,Hr=new fn,Qe=new L,Oe=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ih(t)?so:io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Dn.min,Hr.min),Dn.expandByPoint(Qe),Qe.addVectors(Dn.max,Hr.max),Dn.expandByPoint(Qe)):(Dn.expandByPoint(Hr.min),Dn.expandByPoint(Hr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Qe.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(t,l),Qe.add(Gs)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new L,c[S]=new L;let l=new L,h=new L,u=new L,d=new lt,p=new lt,g=new lt,v=new L,m=new L;function f(S,x,M){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,x),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[S].add(v),a[x].add(v),a[M].add(v),c[S].add(m),c[x].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let S=0,x=E.length;S<x;++S){let M=E[S],P=M.start,D=M.count;for(let B=P,H=P+D;B<H;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new L,_=new L,b=new L,w=new L;function A(S){b.fromBufferAttribute(s,S),w.copy(b);let x=a[S];y.copy(x),y.sub(b.multiplyScalar(b.dot(x))).normalize(),_.crossVectors(w,x);let P=_.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,P)}for(let S=0,x=E.length;S<x;++S){let M=E[S],P=M.start,D=M.count;for(let B=P,H=P+D;B<H;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new tn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new Ae,ls=new ps,la=new Pi,Fu=new L,ca=new L,ha=new L,ua=new L,Kc=new L,da=new L,Ou=new L,fa=new L,Nt=class extends Xe{constructor(t=new Oe,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Kc.fromBufferAttribute(u,t),o?da.addScaledVector(Kc,h):da.addScaledVector(Kc.sub(e),h))}e.add(da)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(la.containsPoint(ls.origin)===!1&&(ls.intersectSphere(la,Fu)===null||ls.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,b=y;_<b;_+=3){let w=a.getX(_),A=a.getX(_+1),S=a.getX(_+2);s=pa(this,f,t,n,l,h,u,w,A,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=pa(this,o,t,n,l,h,u,E,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,b=y;_<b;_+=3){let w=_,A=_+1,S=_+2;s=pa(this,f,t,n,l,h,u,w,A,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let E=m,y=m+1,_=m+2;s=pa(this,o,t,n,l,h,u,E,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ni,a),c===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fa);return l<e.near||l>e.far?null:{distance:l,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ca),i.getVertexPosition(c,ha),i.getVertexPosition(l,ua);let h=Wp(i,t,e,n,ca,ha,ua,Ou);if(h){let u=new L;$i.getBarycoord(Ou,ca,ha,ua,u),s&&(h.uv=$i.getInterpolatedAttribute(s,a,c,l,u,new lt)),r&&(h.uv1=$i.getInterpolatedAttribute(r,a,c,l,u,new lt)),o&&(h.normal=$i.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};$i.getNormal(ca,ha,ua,d.normal),h.face=d,h.barycoord=u}return h}var Re=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(v,m,f,E,y,_,b,w,A,S,x){let M=_/A,P=b/S,D=_/2,B=b/2,H=w/2,W=A+1,G=S+1,Q=0,Y=0,ft=new L;for(let Tt=0;Tt<G;Tt++){let Pt=Tt*P-B;for(let qt=0;qt<W;qt++){let ue=qt*M-D;ft[v]=ue*E,ft[m]=Pt*y,ft[f]=H,l.push(ft.x,ft.y,ft.z),ft[v]=0,ft[m]=0,ft[f]=w>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(qt/A),u.push(1-Tt/S),Q+=1}}for(let Tt=0;Tt<S;Tt++)for(let Pt=0;Pt<A;Pt++){let qt=d+Pt+W*Tt,ue=d+Pt+W*(Tt+1),Me=d+(Pt+1)+W*(Tt+1),me=d+(Pt+1)+W*Tt;c.push(qt,ue,me),c.push(ue,Me,me),Y+=6}a.addGroup(p,Y,x),p+=Y,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var li={clone:ws,merge:pn},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ro=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new L,Bu=new lt,ku=new lt,$e=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,ku),e.subVectors(ku,Bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,$s=1,Pa=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ws,$s,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ws,$s,t,e);r.layers=this.layers,this.add(r);let o=new $e(Ws,$s,t,e);o.layers=this.layers,this.add(o);let a=new $e(Ws,$s,t,e);a.layers=this.layers,this.add(a);let c=new $e(Ws,$s,t,e);c.layers=this.layers,this.add(c);let l=new $e(Ws,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},oo=class extends yn{constructor(t=[],e=Ms,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:ri});r.uniforms.tEquirect.value=e;let o=new Nt(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=ii),new Pa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Se=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ms=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Da=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Sn,h=Sn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xs=new Ae,zu=new Ae,ma=[],Hu=new fn,Zp=new Ae,Vr=new Nt,Gr=new Pi,Li=class extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Hu.copy(t.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xs),Gr.copy(t.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),zu.multiplyMatrices(n,Xs),Vr.matrixWorld=zu,Vr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let c=ma[o];c.instanceId=r,c.object=this,e.push(c)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(s*this.count),s,this.count,bl,ai));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jc=new L,Kp=new L,Jp=new oe,vn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(Kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jp.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Pi,jp=new lt(.5,.5),ga=new L,nr=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],v=r[9],m=r[10],f=r[11],E=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,p-h,f-g,b-E).normalize(),s[1].setComponents(l+o,p+h,f+g,b+E).normalize(),s[2].setComponents(l+a,p+u,f+v,b+y).normalize(),s[3].setComponents(l-a,p-u,f-v,b-y).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,p-d,f-m,b-_).normalize();else if(s[4].setComponents(l-c,p-d,f-m,b-_).normalize(),e===ei)s[5].setComponents(l+c,p+d,f+m,b+_).normalize();else if(e===Qr)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=jp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ua=new L,Na=new L,Vu=new Ae,Wr=new ps,_a=new Pi,jc=new L,Gu=new L,Fa=class extends Xe{constructor(t=new Oe,e=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ua.fromBufferAttribute(e,s-1),Na.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ua.distanceTo(Na);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Vu.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let f=h.getX(v),E=h.getX(v+1),y=xa(this,t,Wr,c,f,E,v);y&&e.push(y)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),f=xa(this,t,Wr,c,v,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let f=xa(this,t,Wr,c,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){let v=xa(this,t,Wr,c,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ua.fromBufferAttribute(a,s),Na.fromBufferAttribute(a,r),e.distanceSqToSegment(Ua,Na,jc,Gu)>n)return;jc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(jc);if(!(l<t.near||l>t.far))return{distance:l,point:Gu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Wu=new L,$u=new L,ao=class extends Fa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wu.fromBufferAttribute(e,s),$u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wu.distanceTo($u);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lo=class extends yn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},co=class extends yn{constructor(t,e,n=ji,s,r,o,a=Sn,c=Sn,l,h=Ks,u=1){if(h!==Ks&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ho=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},uo=class i extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=n*2+r,v=s+1,m=new L,f=new L;for(let E=0;E<=g;E++){let y=0,_=0,b=0,w=0;if(E<=n){let x=E/n,M=x*Math.PI/2;_=-h-t*Math.cos(M),b=t*Math.sin(M),w=-t*Math.cos(M),y=x*u}else if(E<=n+r){let x=(E-n)/r;_=-h+x*e,b=t,w=0,y=u+x*d}else{let x=(E-n-r)/n,M=x*Math.PI/2;_=h+t*Math.sin(M),b=t*Math.cos(M),w=t*Math.sin(M),y=u+d+x*u}let A=Math.max(0,Math.min(1,y/p)),S=0;E===0?S=.5/s:E===g&&(S=-.5/s);for(let x=0;x<=s;x++){let M=x/s,P=M*Math.PI*2,D=Math.sin(P),B=Math.cos(P);f.x=-b*B,f.y=_,f.z=b*D,a.push(f.x,f.y,f.z),m.set(-b*B,w,b*D),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+S,A)}if(E>0){let x=(E-1)*v;for(let M=0;M<s;M++){let P=x+M,D=x+M+1,B=E*v+M,H=E*v+M+1;o.push(P,D,B),o.push(D,H,B)}}}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Wn=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],m=n/2,f=0;E(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(p,2));function E(){let _=new L,b=new L,w=0,A=(e-t)/n;for(let S=0;S<=r;S++){let x=[],M=S/r,P=M*(e-t)+t;for(let D=0;D<=s;D++){let B=D/s,H=B*c+a,W=Math.sin(H),G=Math.cos(H);b.x=P*W,b.y=-M*n+m,b.z=P*G,u.push(b.x,b.y,b.z),_.set(W,A,G).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-M),x.push(g++)}v.push(x)}for(let S=0;S<s;S++)for(let x=0;x<r;x++){let M=v[x][S],P=v[x+1][S],D=v[x+1][S+1],B=v[x][S+1];(t>0||x!==0)&&(h.push(M,P,B),w+=3),(e>0||x!==r-1)&&(h.push(P,D,B),w+=3)}l.addGroup(f,w,0),f+=w}function y(_){let b=g,w=new lt,A=new L,S=0,x=_===!0?t:e,M=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let P=g;for(let D=0;D<=s;D++){let H=D/s*c+a,W=Math.cos(H),G=Math.sin(H);A.x=x*G,A.y=m*M,A.z=x*W,u.push(A.x,A.y,A.z),d.push(0,M,0),w.x=W*.5+.5,w.y=G*.5*M+.5,p.push(w.x,w.y),g++}for(let D=0;D<s;D++){let B=b+D,H=P+D;_===!0?h.push(H,H+1,B):h.push(H+1,H,B),S+=3}l.addGroup(f,S,_===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class i extends Wn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let y=new L,_=new L,b=new L;for(let w=0;w<e.length;w+=3)p(e[w+0],y),p(e[w+1],_),p(e[w+2],b),c(y,_,b,E)}function c(E,y,_,b){let w=b+1,A=[];for(let S=0;S<=w;S++){A[S]=[];let x=E.clone().lerp(_,S/w),M=y.clone().lerp(_,S/w),P=w-S;for(let D=0;D<=P;D++)D===0&&S===w?A[S][D]=x:A[S][D]=x.clone().lerp(M,D/P)}for(let S=0;S<w;S++)for(let x=0;x<2*(w-S)-1;x++){let M=Math.floor(x/2);x%2===0?(d(A[S][M+1]),d(A[S+1][M]),d(A[S][M])):(d(A[S][M+1]),d(A[S+1][M+1]),d(A[S+1][M]))}}function l(E){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(E),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let E=new L;for(let y=0;y<r.length;y+=3){E.x=r[y+0],E.y=r[y+1],E.z=r[y+2];let _=m(E)/2/Math.PI+.5,b=f(E)/Math.PI+.5;o.push(_,1-b)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){let y=o[E+0],_=o[E+2],b=o[E+4],w=Math.max(y,_,b),A=Math.min(y,_,b);w>.9&&A<.1&&(y<.2&&(o[E+0]+=1),_<.2&&(o[E+2]+=1),b<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,y){let _=E*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let E=new L,y=new L,_=new L,b=new L,w=new lt,A=new lt,S=new lt;for(let x=0,M=0;x<r.length;x+=9,M+=6){E.set(r[x+0],r[x+1],r[x+2]),y.set(r[x+3],r[x+4],r[x+5]),_.set(r[x+6],r[x+7],r[x+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),b.copy(E).add(y).add(_).divideScalar(3);let P=m(b);v(w,M+0,E,P),v(A,M+2,y,P),v(S,M+4,_,P)}}function v(E,y,_,b){b<0&&E.x===1&&(o[y]=E.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},fo=class i extends Oa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new lt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new Ae;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(fe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(fe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ba=class extends sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var va=new L,Qc=new Lh,th=new Lh,eh=new Lh,rr=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Qc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),th.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),eh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),th.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),eh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Qc.calc(c),th.calc(c),eh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Qp(i,t){let e=1-i;return e*e*t}function tm(i,t){return 2*(1-i)*i*t}function em(i,t){return i*i*t}function Zr(i,t,e,n){return Qp(i,t)+tm(i,e)+em(i,n)}function nm(i,t){let e=1-i;return e*e*e*t}function im(i,t){let e=1-i;return 3*e*e*i*t}function sm(i,t){return 3*(1-i)*i*i*t}function rm(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return nm(i,t)+im(i,e)+sm(i,n)+rm(i,s)}var po=class extends Nn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends Nn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends Nn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Nn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Nn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Nn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,c.x,l.x,h.x,u.x),Xu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:rr,CubicBezierCurve:po,CubicBezierCurve3:ka,EllipseCurve:sr,LineCurve:mo,LineCurve3:za,QuadraticBezierCurve:go,QuadraticBezierCurve3:_o,SplineCurve:xo}),Va=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ha[s.type]().fromJSON(s))}return this}},vo=class extends Va{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mo(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new go(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new po(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new sr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},or=class extends vo{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vo().fromJSON(s))}return this}};function om(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ud(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=um(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let p=i[d],g=i[d+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return yo(r,o,e,a,c,l,0),o}function Ud(i,t,e,n,s){let r;if(s===bm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qu(o/n|0,i[o],i[o+1],r);return r&&ar(r,r.next)&&(bo(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||ze(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?lm(i,n,s,r):am(i)){t.push(c.i,i.i,l.i),bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=cm(_s(i),t),yo(i,t,e,n,s,r,2)):o===2&&hm(i,t,e,n,s,r):yo(_s(i),t,e,n,s,r,1);break}}}function am(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Xr(s,a,r,c,o,l,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(h,u,d),v=Math.max(a,c,l),m=Math.max(h,u,d),f=ch(p,g,t,e,n),E=ch(v,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=f&&_&&_.z<=E;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xr(a,h,c,u,l,d,y.x,y.y)&&ze(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xr(a,h,c,u,l,d,_.x,_.y)&&ze(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Xr(a,h,c,u,l,d,y.x,y.y)&&ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=E;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Xr(a,h,c,u,l,d,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ar(n,s)&&Fd(n,e,e.next,s)&&Mo(n,s)&&Mo(s,n)&&(t.push(n.i,e.i,s.i),bo(e),bo(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function hm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vm(o,a)){let c=Od(o,a);o=_s(o,o.next),c=_s(c,c.next),yo(o,t,e,n,s,r,0),yo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function um(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ud(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(xm(l))}s.sort(dm);for(let r=0;r<s.length;r++)e=fm(s[r],e);return e}function dm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fm(i,t){let e=pm(i,t);if(!e)return t;let n=Od(e,i);return _s(n,n.next),_s(e,e.next)}function pm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Nd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Mo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&mm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function mm(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function gm(i,t,e,n){let s=i;do s.z===0&&(s.z=ch(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_m(s)}function _m(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ch(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Nd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Nd(i,t,e,n,s,r,o,a)}function vm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ym(i,t)&&(Mo(i,t)&&Mo(t,i)&&Mm(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||ar(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function Fd(i,t,e,n){let s=Ma(ze(i,t,e)),r=Ma(ze(i,t,n)),o=Ma(ze(e,n,i)),a=Ma(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&ya(i,e,t)||r===0&&ya(i,n,t)||o===0&&ya(e,i,n)||a===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ma(i){return i>0?1:i<0?-1:0}function ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Mo(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function Mm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Od(i,t){let e=hh(i.i,i.x,i.y),n=hh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=hh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var uh=class{static triangulate(t,e,n=2){return om(t,e,n)}},us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),Zu(n,t);let o=t.length;e.forEach(Yu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Zu(n,e[c]);let a=uh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var So=class i extends Oe{constructor(t=new or([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Sm,y,_=!1,b,w,A,S;f&&(y=f.getSpacedPoints(h),_=!0,d=!1,b=f.computeFrenetFrames(h,!1),w=new L,A=new L,S=new L),d||(m=0,p=0,g=0,v=0);let x=a.extractPoints(l),M=x.shape,P=x.holes;if(!us.isClockWise(M)){M=M.reverse();for(let ct=0,st=P.length;ct<st;ct++){let tt=P[ct];us.isClockWise(tt)&&(P[ct]=tt.reverse())}}function B(ct){let tt=10000000000000001e-36,et=ct[0];for(let _t=1;_t<=ct.length;_t++){let ut=_t%ct.length,dt=ct[ut],Zt=dt.x-et.x,Yt=dt.y-et.y,I=Zt*Zt+Yt*Yt,T=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(et.x),Math.abs(et.y)),V=tt*T*T;if(I<=V){ct.splice(ut,1),_t--;continue}et=dt}}B(M),P.forEach(B);let H=P.length,W=M;for(let ct=0;ct<H;ct++){let st=P[ct];M=M.concat(st)}function G(ct,st,tt){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(st,tt)}let Q=M.length;function Y(ct,st,tt){let et,_t,ut,dt=ct.x-st.x,Zt=ct.y-st.y,Yt=tt.x-ct.x,I=tt.y-ct.y,T=dt*dt+Zt*Zt,V=dt*I-Zt*Yt;if(Math.abs(V)>Number.EPSILON){let K=Math.sqrt(T),ot=Math.sqrt(Yt*Yt+I*I),J=st.x-Zt/K,Bt=st.y+dt/K,yt=tt.x-I/ot,Ot=tt.y+Yt/ot,kt=((yt-J)*I-(Ot-Bt)*Yt)/(dt*I-Zt*Yt);et=J+dt*kt-ct.x,_t=Bt+Zt*kt-ct.y;let mt=et*et+_t*_t;if(mt<=2)return new lt(et,_t);ut=Math.sqrt(mt/2)}else{let K=!1;dt>Number.EPSILON?Yt>Number.EPSILON&&(K=!0):dt<-Number.EPSILON?Yt<-Number.EPSILON&&(K=!0):Math.sign(Zt)===Math.sign(I)&&(K=!0),K?(et=-Zt,_t=dt,ut=Math.sqrt(T)):(et=dt,_t=Zt,ut=Math.sqrt(T/2))}return new lt(et/ut,_t/ut)}let ft=[];for(let ct=0,st=W.length,tt=st-1,et=ct+1;ct<st;ct++,tt++,et++)tt===st&&(tt=0),et===st&&(et=0),ft[ct]=Y(W[ct],W[tt],W[et]);let Tt=[],Pt,qt=ft.concat();for(let ct=0,st=H;ct<st;ct++){let tt=P[ct];Pt=[];for(let et=0,_t=tt.length,ut=_t-1,dt=et+1;et<_t;et++,ut++,dt++)ut===_t&&(ut=0),dt===_t&&(dt=0),Pt[et]=Y(tt[et],tt[ut],tt[dt]);Tt.push(Pt),qt=qt.concat(Pt)}let ue;if(m===0)ue=us.triangulateShape(W,P);else{let ct=[],st=[];for(let tt=0;tt<m;tt++){let et=tt/m,_t=p*Math.cos(et*Math.PI/2),ut=g*Math.sin(et*Math.PI/2)+v;for(let dt=0,Zt=W.length;dt<Zt;dt++){let Yt=G(W[dt],ft[dt],ut);Gt(Yt.x,Yt.y,-_t),et===0&&ct.push(Yt)}for(let dt=0,Zt=H;dt<Zt;dt++){let Yt=P[dt];Pt=Tt[dt];let I=[];for(let T=0,V=Yt.length;T<V;T++){let K=G(Yt[T],Pt[T],ut);Gt(K.x,K.y,-_t),et===0&&I.push(K)}et===0&&st.push(I)}}ue=us.triangulateShape(ct,st)}let Me=ue.length,me=g+v;for(let ct=0;ct<Q;ct++){let st=d?G(M[ct],qt[ct],me):M[ct];_?(A.copy(b.normals[0]).multiplyScalar(st.x),w.copy(b.binormals[0]).multiplyScalar(st.y),S.copy(y[0]).add(A).add(w),Gt(S.x,S.y,S.z)):Gt(st.x,st.y,0)}for(let ct=1;ct<=h;ct++)for(let st=0;st<Q;st++){let tt=d?G(M[st],qt[st],me):M[st];_?(A.copy(b.normals[ct]).multiplyScalar(tt.x),w.copy(b.binormals[ct]).multiplyScalar(tt.y),S.copy(y[ct]).add(A).add(w),Gt(S.x,S.y,S.z)):Gt(tt.x,tt.y,u/h*ct)}for(let ct=m-1;ct>=0;ct--){let st=ct/m,tt=p*Math.cos(st*Math.PI/2),et=g*Math.sin(st*Math.PI/2)+v;for(let _t=0,ut=W.length;_t<ut;_t++){let dt=G(W[_t],ft[_t],et);Gt(dt.x,dt.y,u+tt)}for(let _t=0,ut=P.length;_t<ut;_t++){let dt=P[_t];Pt=Tt[_t];for(let Zt=0,Yt=dt.length;Zt<Yt;Zt++){let I=G(dt[Zt],Pt[Zt],et);_?Gt(I.x,I.y+y[h-1].y,y[h-1].x+tt):Gt(I.x,I.y,u+tt)}}}j(),ht();function j(){let ct=s.length/3;if(d){let st=0,tt=Q*st;for(let et=0;et<Me;et++){let _t=ue[et];Lt(_t[2]+tt,_t[1]+tt,_t[0]+tt)}st=h+m*2,tt=Q*st;for(let et=0;et<Me;et++){let _t=ue[et];Lt(_t[0]+tt,_t[1]+tt,_t[2]+tt)}}else{for(let st=0;st<Me;st++){let tt=ue[st];Lt(tt[2],tt[1],tt[0])}for(let st=0;st<Me;st++){let tt=ue[st];Lt(tt[0]+Q*h,tt[1]+Q*h,tt[2]+Q*h)}}n.addGroup(ct,s.length/3-ct,0)}function ht(){let ct=s.length/3,st=0;Ct(W,st),st+=W.length;for(let tt=0,et=P.length;tt<et;tt++){let _t=P[tt];Ct(_t,st),st+=_t.length}n.addGroup(ct,s.length/3-ct,1)}function Ct(ct,st){let tt=ct.length;for(;--tt>=0;){let et=tt,_t=tt-1;_t<0&&(_t=ct.length-1);for(let ut=0,dt=h+m*2;ut<dt;ut++){let Zt=Q*ut,Yt=Q*(ut+1),I=st+et+Zt,T=st+_t+Zt,V=st+_t+Yt,K=st+et+Yt;se(I,T,V,K)}}}function Gt(ct,st,tt){c.push(ct),c.push(st),c.push(tt)}function Lt(ct,st,tt){_e(ct),_e(st),_e(tt);let et=s.length/3,_t=E.generateTopUV(n,s,et-3,et-2,et-1);U(_t[0]),U(_t[1]),U(_t[2])}function se(ct,st,tt,et){_e(ct),_e(st),_e(et),_e(st),_e(tt),_e(et);let _t=s.length/3,ut=E.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);U(ut[0]),U(ut[1]),U(ut[3]),U(ut[1]),U(ut[2]),U(ut[3])}function _e(ct){s.push(c[ct*3+0]),s.push(c[ct*3+1]),s.push(c[ct*3+2])}function U(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ha[s.type]().fromJSON(s)),new i(n,t.options)}},Sm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,c),new lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new lt(o,1-c),new lt(l,1-u),new lt(d,1-g),new lt(v,1-f)]:[new lt(a,1-c),new lt(h,1-u),new lt(p,1-g),new lt(m,1-f)]}};function wm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var En=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let E=f*d-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-E,0),v.push(0,0,1),m.push(y/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){let y=E+l*f,_=E+l*(f+1),b=E+1+l*(f+1),w=E+1+l*f;p.push(y,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wo=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let E=[],y=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let w=b/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+_,1-y),E.push(l++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){let y=h[f][E+1],_=h[f][E],b=h[f+1][E],w=h[f+1][E+1];(f!==0||o>0)&&p.push(y,_,w),(f!==n-1||c<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Eo=class i extends Oe{constructor(t=new _o(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new lt,h=new L,u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(p,2));function v(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),E(),f()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],b=o.binormals[y];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,S=Math.sin(A),x=-Math.cos(A);c.x=x*_.x+S*b.x,c.y=x*_.y+S*b.y,c.z=x*_.z+S*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let b=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),A=(s+1)*y+_,S=(s+1)*(y-1)+_;g.push(b,w,S),g.push(w,A,S)}}function E(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var To=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},He=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ao=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lr=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ba(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wa=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-n;break;case oh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,c=2*n-e;break;case oh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,E=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+E*o[l+b]+y*o[c+b]+_*o[u+b];return r}},$a=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Xa=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ba(e,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ba(t.times,Array),values:ba(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Aa:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Em(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Aa;var Yi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Jr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var Ya=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ro=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Jr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bd=new Ja,ja=class{constructor(t){this.manager=t!==void 0?t:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vs=class extends cr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nh=new Ae,Ku=new L,Ju=new L,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ju=new Ae,$r=new L,ih=new L,dh=class extends Qa{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$r.setFromMatrixPosition(t.matrixWorld),n.position.copy($r),ih.copy(n.position),ih.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ih),n.updateMatrixWorld(),s.makeTranslation(-$r.x,-$r.y,-$r.z),ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ju,n.coordinateSystem,n.reversedDepth)}},Co=class extends cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ys=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fh=class extends Qa{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tl=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Io=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Dh="\\[\\]\\.:\\/",Tm=new RegExp("["+Dh+"]","g"),Uh="[^"+Dh+"]",Am="[^"+Dh.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",Uh),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Lm=new RegExp("^"+Rm+Cm+Im+Pm+"$"),Dm=["material","materials","bones","map"],ph=class{constructor(t,e,n){let s=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Lm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=ph;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);var pi=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Po=class extends di{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Nh(i,t,e,n){let s=Um(n);switch(e){case wh:return i*t;case bl:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case Th:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ql:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(i){switch(i){case oi:case yh:return{byteLength:1,components:1};case ur:case Mh:case Tn:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case ji:case vl:case ai:return{byteLength:4,components:1};case bh:case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,H0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,t_=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,o_=`#define MATCAP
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
}`,a_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
}`,f_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Vm,alphahash_pars_fragment:Gm,alphamap_fragment:Wm,alphamap_pars_fragment:$m,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:Km,batching_vertex:Jm,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:_0,colorspace_fragment:x0,colorspace_pars_fragment:v0,envmap_fragment:y0,envmap_common_pars_fragment:M0,envmap_pars_fragment:b0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:U0,envmap_vertex:w0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:I0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:N0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:k0,lights_physical_pars_fragment:z0,lights_fragment_begin:H0,lights_fragment_maps:V0,lights_fragment_end:G0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:K0,map_particle_pars_fragment:J0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:_g,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:yg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:wg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:Ag,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ug,transmission_fragment:Ng,transmission_pars_fragment:Fg,uv_pars_fragment:Og,uv_pars_vertex:Bg,uv_vertex:kg,worldpos_vertex:zg,background_vert:Hg,background_frag:Vg,backgroundCube_vert:Gg,backgroundCube_frag:Wg,cube_vert:$g,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distanceRGBA_vert:Zg,distanceRGBA_frag:Kg,equirect_vert:Jg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:t_,meshbasic_vert:e_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:o_,meshnormal_vert:a_,meshnormal_frag:l_,meshphong_vert:c_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:d_,meshtoon_vert:f_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:__,shadow_frag:x_,sprite_vert:v_,sprite_frag:y_},At={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},_i={basic:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:pn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:pn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new St(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:pn([At.points,At.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:pn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:pn([At.common,At.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:pn([At.sprite,At.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:pn([At.common,At.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:pn([At.lights,At.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};_i.physical={uniforms:pn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var nc={r:0,b:0,g:0},Es=new wn,M_=new Ae;function b_(i,t,e,n,s,r,o){let a=new St(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,b=g(y);b===null?f(a,c):b&&b.isColor&&(f(b,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===Do)?(h===void 0&&(h=new Nt(new Re(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ws(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(_.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(Es)),h.material.toneMapped=ye.getTransfer(b.colorSpace)!==Te,(u!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Nt(new En(2,2),new Ne({name:"BackgroundMaterial",uniforms:ws(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ye.getTransfer(b.colorSpace)!==Te,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,_){y.getRGB(nc,Ph(i)),n.buffers.color.setClear(nc.r,nc.g,nc.b,_,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:v,addToRenderList:m,dispose:E}}function S_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,P,D,B,H){let W=!1,G=u(B,D,P);r!==G&&(r=G,l(r.object)),W=p(M,B,D,H),W&&g(M,B,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(M,P,D,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,D){let B=D.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let W=H[P.id];W===void 0&&(W={},H[P.id]=W);let G=W[B];return G===void 0&&(G=d(c()),W[B]=G),G}function d(M){let P=[],D=[],B=[];for(let H=0;H<e;H++)P[H]=0,D[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,P,D,B){let H=r.attributes,W=P.attributes,G=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let Tt=H[Y],Pt=W[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Pt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Pt=M.instanceColor)),Tt===void 0||Tt.attribute!==Pt||Pt&&Tt.data!==Pt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function g(M,P,D,B){let H={},W=P.attributes,G=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let Tt=W[Y];Tt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Tt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Tt=M.instanceColor));let Pt={};Pt.attribute=Tt,Tt&&Tt.data&&(Pt.data=Tt.data),H[Y]=Pt,G++}r.attributes=H,r.attributesNum=G,r.index=B}function v(){let M=r.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){let D=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;D[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),H[M]!==P&&(i.vertexAttribDivisor(M,P),H[M]=P)}function E(){let M=r.newAttributes,P=r.enabledAttributes;for(let D=0,B=P.length;D<B;D++)P[D]!==M[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function y(M,P,D,B,H,W,G){G===!0?i.vertexAttribIPointer(M,P,D,H,W):i.vertexAttribPointer(M,P,D,B,H,W)}function _(M,P,D,B){v();let H=B.attributes,W=D.getAttributes(),G=P.defaultAttributeValues;for(let Q in W){let Y=W[Q];if(Y.location>=0){let ft=H[Q];if(ft===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),ft!==void 0){let Tt=ft.normalized,Pt=ft.itemSize,qt=t.get(ft);if(qt===void 0)continue;let ue=qt.buffer,Me=qt.type,me=qt.bytesPerElement,j=Me===i.INT||Me===i.UNSIGNED_INT||ft.gpuType===vl;if(ft.isInterleavedBufferAttribute){let ht=ft.data,Ct=ht.stride,Gt=ft.offset;if(ht.isInstancedInterleavedBuffer){for(let Lt=0;Lt<Y.locationSize;Lt++)f(Y.location+Lt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Lt=0;Lt<Y.locationSize;Lt++)m(Y.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Lt=0;Lt<Y.locationSize;Lt++)y(Y.location+Lt,Pt/Y.locationSize,Me,Tt,Ct*me,(Gt+Pt/Y.locationSize*Lt)*me,j)}else{if(ft.isInstancedBufferAttribute){for(let ht=0;ht<Y.locationSize;ht++)f(Y.location+ht,ft.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ht=0;ht<Y.locationSize;ht++)m(Y.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ht=0;ht<Y.locationSize;ht++)y(Y.location+ht,Pt/Y.locationSize,Me,Tt,Pt*me,Pt/Y.locationSize*ht*me,j)}}else if(G!==void 0){let Tt=G[Q];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(Y.location,Tt);break;case 3:i.vertexAttrib3fv(Y.location,Tt);break;case 4:i.vertexAttrib4fv(Y.location,Tt);break;default:i.vertexAttrib1fv(Y.location,Tt)}}}}E()}function b(){S();for(let M in n){let P=n[M];for(let D in P){let B=P[D];for(let H in B)h(B[H].object),delete B[H];delete P[D]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let D in P){let B=P[D];for(let H in B)h(B[H].object),delete B[H];delete P[D]}delete n[M.id]}function A(M){for(let P in n){let D=n[P];if(D[M.id]===void 0)continue;let B=D[M.id];for(let H in B)h(B[H].object),delete B[H];delete D[M.id]}}function S(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:x,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function w_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function E_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==oi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ai&&!S)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:w}}function T_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vn,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:n,y=E*4,_=f.clippingState||null;c.value=_,_=h(g,d,y,p);for(let b=0;b!==y;++b)_[b]=e[b];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=p;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(E,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function A_(i){let t=new WeakMap;function e(o,a){return a===gl?o.mapping=Ms:a===_l&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gl||a===_l)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new La(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var gr=4,kd=[.125,.215,.35,.446,.526,.582],Rs=20,Fh=new ys,zd=new St,Oh=null,Bh=0,kh=0,zh=!1,As=(1+Math.sqrt(5))/2,mr=1/As,Hd=[new L(-As,mr,0),new L(As,mr,0),new L(-mr,0,As),new L(mr,0,As),new L(0,As,-mr),new L(0,As,mr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],R_=new L,Qi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=R_}=r;Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oh,Bh,kh),this._renderer.xr.enabled=zh,t.scissorTest=!1,ic(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Tn,format:Xn,colorSpace:fs,depthBuffer:!1},s=Vd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C_(r)),this._blurMaterial=I_(r,t,e)}return s}_compileMaterial(t){let e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,Fh)}_sceneToCubeUV(t,e,n,s,r){let c=new $e(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(zd),u.toneMapping=Ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Un({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new Nt(new Re,v),f=!1,E=t.background;E?E.isColor&&(v.color.copy(E),t.background=null,f=!0):(v.color.copy(zd),f=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;ic(s,_*b,y>2?b:0,b,b),u.setRenderTarget(s),f&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=E}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ic(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Fh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hd[(s-r-1)%Hd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Nt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Rs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Rs;m>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);let f=[],E=0;for(let A=0;A<Rs;++A){let S=A/v,x=Math.exp(-S*S/2);f.push(x),A===0?E+=x:A<m&&(E+=2*x)}for(let A=0;A<f.length;A++)f[A]=f[A]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[s],b=3*_*(s>y-gr?s-y+gr:0),w=4*(this._cubeSize-_);ic(e,b,w,3*_,2*_),c.setRenderTarget(e),c.render(u,Fh)}};function C_(i){let t=[],e=[],n=[],s=i,r=i-gr+1+kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gr?c=kd[o-i+gr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,E=new Float32Array(v*g*p),y=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let w=0;w<p;w++){let A=w%3*2/3-1,S=w>2?0:-1,x=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];E.set(x,v*g*w),y.set(d,m*g*w);let M=[w,w,w,w,w,w];_.set(M,f*g*w)}let b=new Oe;b.setAttribute("position",new tn(E,v)),b.setAttribute("uv",new tn(y,m)),b.setAttribute("faceIndex",new tn(_,f)),t.push(b),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vd(i,t,e){let n=new en(i,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ic(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function I_(i,t,e){let n=new Float32Array(Rs),s=new L(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Gd(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Wd(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function P_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===gl||c===_l,h=c===Ms||c===bs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Qi(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Qi(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function L_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let y=0,_=E.length;y<_;y+=3){let b=E[y+0],w=E[y+1],A=E[y+2];d.push(b,w,w,A,A,b)}}else if(g!==void 0){let E=g.array;v=g.version;for(let y=0,_=E.length/3-1;y<_;y+=3){let b=y+0,w=y+1,A=y+2;d.push(b,w,w,A,A,b)}}else return;let m=new(Ih(d)?so:io)(d,1);m.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function U_(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*v[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function N_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F_(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let x=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*u),A=new eo(w,_,b,u);A.type=ai,A.needsUpdate=!0;let S=y*4;for(let M=0;M<u;M++){let P=m[M],D=f[M],B=E[M],H=_*b*4*M;for(let W=0;W<P.count;W++){let G=W*S;p===!0&&(s.fromBufferAttribute(P,W),w[H+G+0]=s.x,w[H+G+1]=s.y,w[H+G+2]=s.z,w[H+G+3]=0),g===!0&&(s.fromBufferAttribute(D,W),w[H+G+4]=s.x,w[H+G+5]=s.y,w[H+G+6]=s.z,w[H+G+7]=0),v===!0&&(s.fromBufferAttribute(B,W),w[H+G+8]=s.x,w[H+G+9]=s.y,w[H+G+10]=s.z,w[H+G+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new lt(_,b)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function O_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var hf=new yn,$d=new co(1,1),uf=new eo,df=new Ia,ff=new oo,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Kd=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=qd[t];e===void 0&&(e=new Int32Array(t),qd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),Ze(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),Ze(e,n)}}function W_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Ze(e,n)}}function $_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($d.compareFunction=Ah,r=$d):r=hf,e.setTexture2D(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||df,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ff,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||uf,s)}function ix(i){switch(i){case 5126:return B_;case 35664:return k_;case 35665:return z_;case 35666:return H_;case 35674:return V_;case 35675:return G_;case 35676:return W_;case 5124:case 35670:return $_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return K_;case 36295:return J_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Q_;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cx(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function fx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function _x(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function vx(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hf,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||df,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ff,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uf,r[o])}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return _x;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,t){i.seq.push(t),i.map[t.id]=t}function wx(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),o=Hh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jd(e,l===void 0?new Vh(a,i,t):new Gh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Wh(a),Jd(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function jd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ex=37297,Tx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qd=new oe;function Rx(i){ye._getMatrix(Qd,ye.workingColorSpace,i);let t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),a)}else return r}function Cx(i,t){let e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ix(i,t){let e;switch(t){case hl:e="Linear";break;case ul:e="Reinhard";break;case dl:e="Cineon";break;case hr:e="ACESFilmic";break;case pl:e="AgX";break;case ml:e="Neutral";break;case fl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new L;function Px(){ye.getLuminanceCoefficients(sc);let i=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ko(i){return i!==""}function ef(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(Nx,Ox)}var Fx=new Map;function Ox(i,t){let e=pe[t];if(e===void 0){let n=Fx.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $h(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(Bx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===el?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Hx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function Gx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cl:t="ENVMAP_BLENDING_MULTIPLY";break;case vd:t="ENVMAP_BLENDING_MIX";break;case yd:t="ENVMAP_BLENDING_ADD";break}return t}function Wx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $x(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=zx(e),l=Hx(e),h=Vx(e),u=Gx(e),d=Wx(e),p=Lx(e),g=Dx(r),v=s.createProgram(),m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ko).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ko).join(`
`),f.length>0&&(f+=`
`)):(m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),f=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=$h(o),o=ef(o,e),o=nf(o,e),a=$h(a),a=ef(a,e),a=nf(a,e),o=sf(o),a=sf(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=E+m+o,_=E+f+a,b=jd(s,s.VERTEX_SHADER,y),w=jd(s,s.FRAGMENT_SHADER,_);s.attachShader(v,b),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(b)||"",H=s.getShaderInfoLog(w)||"",W=D.trim(),G=B.trim(),Q=H.trim(),Y=!0,ft=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,w);else{let Tt=tf(s,b,"vertex"),Pt=tf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+Tt+`
`+Pt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||Q==="")&&(ft=!1);ft&&(P.diagnostics={runnable:Y,programLog:W,vertexShader:{log:G,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(b),s.deleteShader(w),S=new _r(s,v),x=Ux(s,v)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Ex)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var Xx=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qh(t),e.set(t,n)),n}},qh=class{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}};function qx(i,t,e,n,s,r,o){let a=new no,c=new Xh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,D,B){let H=D.fog,W=B.geometry,G=x.isMeshStandardMaterial?D.environment:null,Q=(x.isMeshStandardMaterial?e:t).get(x.envMap||G),Y=Q&&Q.mapping===Do?Q.image.height:null,ft=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let Tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Pt=Tt!==void 0?Tt.length:0,qt=0;W.morphAttributes.position!==void 0&&(qt=1),W.morphAttributes.normal!==void 0&&(qt=2),W.morphAttributes.color!==void 0&&(qt=3);let ue,Me,me,j;if(ft){let be=_i[ft];ue=be.vertexShader,Me=be.fragmentShader}else ue=x.vertexShader,Me=x.fragmentShader,c.update(x),me=c.getVertexShaderID(x),j=c.getFragmentShaderID(x);let ht=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Gt=B.isInstancedMesh===!0,Lt=B.isBatchedMesh===!0,se=!!x.map,_e=!!x.matcap,U=!!Q,ct=!!x.aoMap,st=!!x.lightMap,tt=!!x.bumpMap,et=!!x.normalMap,_t=!!x.displacementMap,ut=!!x.emissiveMap,dt=!!x.metalnessMap,Zt=!!x.roughnessMap,Yt=x.anisotropy>0,I=x.clearcoat>0,T=x.dispersion>0,V=x.iridescence>0,K=x.sheen>0,ot=x.transmission>0,J=Yt&&!!x.anisotropyMap,Bt=I&&!!x.clearcoatMap,yt=I&&!!x.clearcoatNormalMap,Ot=I&&!!x.clearcoatRoughnessMap,kt=V&&!!x.iridescenceMap,mt=V&&!!x.iridescenceThicknessMap,Rt=K&&!!x.sheenColorMap,Kt=K&&!!x.sheenRoughnessMap,Wt=!!x.specularMap,It=!!x.specularColorMap,Jt=!!x.specularIntensityMap,k=ot&&!!x.transmissionMap,gt=ot&&!!x.thicknessMap,wt=!!x.gradientMap,Dt=!!x.alphaMap,pt=x.alphaTest>0,rt=!!x.alphaHash,zt=!!x.extensions,ee=Ui;x.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Ce={shaderID:ft,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:Me,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:fs,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:_e,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:Y,aoMap:ct,lightMap:st,bumpMap:tt,normalMap:et,displacementMap:d&&_t,emissiveMap:ut,normalMapObjectSpace:et&&x.normalMapType===Sd,normalMapTangentSpace:et&&x.normalMapType===ec,metalnessMap:dt,roughnessMap:Zt,anisotropy:Yt,anisotropyMap:J,clearcoat:I,clearcoatMap:Bt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ot,dispersion:T,iridescence:V,iridescenceMap:kt,iridescenceThicknessMap:mt,sheen:K,sheenColorMap:Rt,sheenRoughnessMap:Kt,specularMap:Wt,specularColorMap:It,specularIntensityMap:Jt,transmission:ot,transmissionMap:k,thicknessMap:gt,gradientMap:wt,opaque:x.transparent===!1&&x.blending===Ii&&x.alphaToCoverage===!1,alphaMap:Dt,alphaTest:pt,alphaHash:rt,combine:x.combine,mapUv:se&&v(x.map.channel),aoMapUv:ct&&v(x.aoMap.channel),lightMapUv:st&&v(x.lightMap.channel),bumpMapUv:tt&&v(x.bumpMap.channel),normalMapUv:et&&v(x.normalMap.channel),displacementMapUv:_t&&v(x.displacementMap.channel),emissiveMapUv:ut&&v(x.emissiveMap.channel),metalnessMapUv:dt&&v(x.metalnessMap.channel),roughnessMapUv:Zt&&v(x.roughnessMap.channel),anisotropyMapUv:J&&v(x.anisotropyMap.channel),clearcoatMapUv:Bt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:yt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&v(x.sheenRoughnessMap.channel),specularMapUv:Wt&&v(x.specularMap.channel),specularColorMapUv:It&&v(x.specularColorMap.channel),specularIntensityMapUv:Jt&&v(x.specularIntensityMap.channel),transmissionMapUv:k&&v(x.transmissionMap.channel),thicknessMapUv:gt&&v(x.thicknessMap.channel),alphaMapUv:Dt&&v(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(et||Yt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(se||Dt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ct,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:qt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:ut&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:zt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&x.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function f(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(E(M,x),y(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function E(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function y(x,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){let M=g[x.type],P;if(M){let D=_i[M];P=li.clone(D.uniforms)}else P=x.uniforms;return P}function b(x,M){let P;for(let D=0,B=h.length;D<B;D++){let H=h[D];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new $x(i,M,x,r),h.push(P)),P}function w(x){if(--x.usedTimes===0){let M=h.indexOf(x);h[M]=h[h.length-1],h.pop(),x.destroy()}}function A(x){c.remove(x)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:S}}function Yx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function af(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,d,p,g,v,m){let f=o(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,v,m){let f=o(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Zx),n.length>1&&n.sort(d||of),s.length>1&&s.sort(d||of)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Kx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new af,i.set(n,[o])):s>=r.length?(o=new af,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new St};break;case"SpotLight":e={position:new L,direction:new L,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qx=0;function tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ev(i){let t=new Jx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Ae,o=new Ae;function a(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,E=0,y=0,_=0,b=0,w=0,A=0;l.sort(tv);for(let x=0,M=l.length;x<M;x++){let P=l[x],D=P.color,B=P.intensity,H=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*B,u+=D.g*B,d+=D.b*B;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],B);A++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,Y=e.get(P);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=G,p++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(D).multiplyScalar(B),G.distance=H,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[v]=G;let Q=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Q.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=Q.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=W,_++}v++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(D).multiplyScalar(B),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Q=P.shadow,Y=e.get(P);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(B),G.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==p||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==m||S.hemiLength!==f||S.numDirectionalShadows!==E||S.numPointShadows!==y||S.numSpotShadows!==_||S.numSpotMaps!==b||S.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,S.directionalLength=p,S.pointLength=g,S.spotLength=v,S.rectAreaLength=m,S.hemiLength=f,S.numDirectionalShadows=E,S.numPointShadows=y,S.numSpotShadows=_,S.numSpotMaps=b,S.numLightProbes=A,n.version=Qx++)}function c(l,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,E=l.length;f<E;f++){let y=l[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function lf(i){let t=new ev(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function nv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lf(i),t.set(s,[a])):r>=o.length?(a=new lf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`;function rv(i,t,e){let n=new nr,s=new lt,r=new lt,o=new Ie,a=new lr({depthPacking:tc}),c=new Ga,l={},h=e.maxTextureSize,u={[ni]:qe,[qe]:ni,[$n]:$n},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let f=this.type;this.render=function(w,A,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let x=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ri),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=f!==gi&&this.type===gi,H=f===gi&&this.type!==gi;for(let W=0,G=w.length;W<G;W++){let Q=w[W],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ft=Y.getFrameExtents();if(s.multiply(ft),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,Y.mapSize.y=r.y)),Y.map===null||B===!0||H===!0){let Pt=this.type!==gi?{minFilter:Sn,magFilter:Sn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new en(s.x,s.y,Pt),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Tt=Y.getViewportCount();for(let Pt=0;Pt<Tt;Pt++){let qt=Y.getViewport(Pt);o.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),D.viewport(o),Y.updateMatrices(Q,Pt),n=Y.getFrustum(),_(A,S,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===gi&&E(Y,S),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(x,M,P)};function E(w,A){let S=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new en(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,S,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,S,p,v,null)}function y(w,A,S,x){let M=null,P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=S.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=M.uuid,B=A.uuid,H=l[D];H===void 0&&(H={},l[D]=H);let W=H[B];W===void 0&&(W=M.clone(),H[B]=W,A.addEventListener("dispose",b)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,x===gi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=S}return M}function _(w,A,S,x,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===gi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let B=t.update(w),H=w.material;if(Array.isArray(H)){let W=B.groups;for(let G=0,Q=W.length;G<Q;G++){let Y=W[G],ft=H[Y.materialIndex];if(ft&&ft.visible){let Tt=y(w,ft,x,M);w.onBeforeShadow(i,w,A,S,B,Tt,Y),i.renderBufferDirect(S,null,B,Tt,w,Y),w.onAfterShadow(i,w,A,S,B,Tt,Y)}}}else if(H.visible){let W=y(w,H,x,M);w.onBeforeShadow(i,w,A,S,B,W,null),i.renderBufferDirect(S,null,B,W,w,null),w.onAfterShadow(i,w,A,S,B,W,null)}}let D=w.children;for(let B=0,H=D.length;B<H;B++)_(D[B],A,S,x,M)}function b(w){w.target.removeEventListener("dispose",b);for(let S in l){let x=l[S],M=w.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var ov={[nl]:il,[sl]:al,[rl]:ll,[ds]:ol,[il]:nl,[al]:sl,[ll]:rl,[ol]:ds};function av(i,t){function e(){let k=!1,gt=new Ie,wt=null,Dt=new Ie(0,0,0,0);return{setMask:function(pt){wt!==pt&&!k&&(i.colorMask(pt,pt,pt,pt),wt=pt)},setLocked:function(pt){k=pt},setClear:function(pt,rt,zt,ee,Ce){Ce===!0&&(pt*=ee,rt*=ee,zt*=ee),gt.set(pt,rt,zt,ee),Dt.equals(gt)===!1&&(i.clearColor(pt,rt,zt,ee),Dt.copy(gt))},reset:function(){k=!1,wt=null,Dt.set(-1,0,0,0)}}}function n(){let k=!1,gt=!1,wt=null,Dt=null,pt=null;return{setReversed:function(rt){if(gt!==rt){let zt=t.get("EXT_clip_control");rt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),gt=rt;let ee=pt;pt=null,this.setClear(ee)}},getReversed:function(){return gt},setTest:function(rt){rt?ht(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(rt){wt!==rt&&!k&&(i.depthMask(rt),wt=rt)},setFunc:function(rt){if(gt&&(rt=ov[rt]),Dt!==rt){switch(rt){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=rt}},setLocked:function(rt){k=rt},setClear:function(rt){pt!==rt&&(gt&&(rt=1-rt),i.clearDepth(rt),pt=rt)},reset:function(){k=!1,wt=null,Dt=null,pt=null,gt=!1}}}function s(){let k=!1,gt=null,wt=null,Dt=null,pt=null,rt=null,zt=null,ee=null,Ce=null;return{setTest:function(be){k||(be?ht(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(be){gt!==be&&!k&&(i.stencilMask(be),gt=be)},setFunc:function(be,Jn,In){(wt!==be||Dt!==Jn||pt!==In)&&(i.stencilFunc(be,Jn,In),wt=be,Dt=Jn,pt=In)},setOp:function(be,Jn,In){(rt!==be||zt!==Jn||ee!==In)&&(i.stencilOp(be,Jn,In),rt=be,zt=Jn,ee=In)},setLocked:function(be){k=be},setClear:function(be){Ce!==be&&(i.clearStencil(be),Ce=be)},reset:function(){k=!1,gt=null,wt=null,Dt=null,pt=null,rt=null,zt=null,ee=null,Ce=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,y=null,_=null,b=null,w=null,A=new St(0,0,0),S=0,x=!1,M=null,P=null,D=null,B=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=Q>=2);let ft=null,Tt={},Pt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),ue=new Ie().fromArray(Pt),Me=new Ie().fromArray(qt);function me(k,gt,wt,Dt){let pt=new Uint8Array(4),rt=i.createTexture();i.bindTexture(k,rt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<wt;zt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(gt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return rt}let j={};j[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(ds),tt(!1),et(mh),ht(i.CULL_FACE),ct(ri);function ht(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ct(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Gt(k,gt){return u[k]!==gt?(i.bindFramebuffer(k,gt),u[k]=gt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Lt(k,gt){let wt=p,Dt=!1;if(k){wt=d.get(gt),wt===void 0&&(wt=[],d.set(gt,wt));let pt=k.textures;if(wt.length!==pt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,zt=pt.length;rt<zt;rt++)wt[rt]=i.COLOR_ATTACHMENT0+rt;wt.length=pt.length,Dt=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(wt)}function se(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let _e={[qi]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};_e[sd]=i.MIN,_e[rd]=i.MAX;let U={[od]:i.ZERO,[ad]:i.ONE,[ld]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[_d]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(k,gt,wt,Dt,pt,rt,zt,ee,Ce,be){if(k===ri){v===!0&&(Ct(i.BLEND),v=!1);return}if(v===!1&&(ht(i.BLEND),v=!0),k!==ed){if(k!==m||be!==x){if((f!==qi||_!==qi)&&(i.blendEquation(i.FUNC_ADD),f=qi,_=qi),be)switch(k){case Ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}E=null,y=null,b=null,w=null,A.set(0,0,0),S=0,m=k,x=be}return}pt=pt||gt,rt=rt||wt,zt=zt||Dt,(gt!==f||pt!==_)&&(i.blendEquationSeparate(_e[gt],_e[pt]),f=gt,_=pt),(wt!==E||Dt!==y||rt!==b||zt!==w)&&(i.blendFuncSeparate(U[wt],U[Dt],U[rt],U[zt]),E=wt,y=Dt,b=rt,w=zt),(ee.equals(A)===!1||Ce!==S)&&(i.blendColor(ee.r,ee.g,ee.b,Ce),A.copy(ee),S=Ce),m=k,x=!1}function st(k,gt){k.side===$n?Ct(i.CULL_FACE):ht(i.CULL_FACE);let wt=k.side===qe;gt&&(wt=!wt),tt(wt),k.blending===Ii&&k.transparent===!1?ct(ri):ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Dt=k.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ut(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function et(k){k!==Qu?(ht(i.CULL_FACE),k!==P&&(k===mh?i.cullFace(i.BACK):k===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),P=k}function _t(k){k!==D&&(G&&i.lineWidth(k),D=k)}function ut(k,gt,wt){k?(ht(i.POLYGON_OFFSET_FILL),(B!==gt||H!==wt)&&(i.polygonOffset(gt,wt),B=gt,H=wt)):Ct(i.POLYGON_OFFSET_FILL)}function dt(k){k?ht(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function Zt(k){k===void 0&&(k=i.TEXTURE0+W-1),ft!==k&&(i.activeTexture(k),ft=k)}function Yt(k,gt,wt){wt===void 0&&(ft===null?wt=i.TEXTURE0+W-1:wt=ft);let Dt=Tt[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},Tt[wt]=Dt),(Dt.type!==k||Dt.texture!==gt)&&(ft!==wt&&(i.activeTexture(wt),ft=wt),i.bindTexture(k,gt||j[k]),Dt.type=k,Dt.texture=gt)}function I(){let k=Tt[ft];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(k){ue.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ue.copy(k))}function Kt(k){Me.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Me.copy(k))}function Wt(k,gt){let wt=l.get(gt);wt===void 0&&(wt=new WeakMap,l.set(gt,wt));let Dt=wt.get(k);Dt===void 0&&(Dt=i.getUniformBlockIndex(gt,k.name),wt.set(k,Dt))}function It(k,gt){let Dt=l.get(gt).get(k);c.get(gt)!==Dt&&(i.uniformBlockBinding(gt,Dt,k.__bindingPointIndex),c.set(gt,Dt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ft=null,Tt={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,E=null,y=null,_=null,b=null,w=null,A=new St(0,0,0),S=0,x=!1,M=null,P=null,D=null,B=null,H=null,ue.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Ct,bindFramebuffer:Gt,drawBuffers:Lt,useProgram:se,setBlending:ct,setMaterial:st,setFlipSided:tt,setCullFace:et,setLineWidth:_t,setPolygonOffset:ut,setScissorTest:dt,activeTexture:Zt,bindTexture:Yt,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:kt,texImage3D:mt,updateUBOMapping:Wt,uniformBlockBinding:It,texStorage2D:yt,texStorage3D:Ot,texSubImage2D:K,texSubImage3D:ot,compressedTexSubImage2D:J,compressedTexSubImage3D:Bt,scissor:Rt,viewport:Kt,reset:Jt}}function lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return p?new OffscreenCanvas(I,T):to("canvas")}function v(I,T,V){let K=1,ot=Yt(I);if((ot.width>V||ot.height>V)&&(K=V/Math.max(ot.width,ot.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*ot.width),Bt=Math.floor(K*ot.height);u===void 0&&(u=g(J,Bt));let yt=T?g(J,Bt):u;return yt.width=J,yt.height=Bt,yt.getContext("2d").drawImage(I,0,0,J,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+J+"x"+Bt+")."),yt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,T,V,K,ot=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=T;if(T===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),T===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let Bt=ot?jr:ye.getTransfer(K);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Bt===Te?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(I,T){let V;return I?T===null||T===ji||T===dr?V=i.DEPTH24_STENCIL8:T===ai?V=i.DEPTH32F_STENCIL8:T===ur&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===dr?V=i.DEPTH_COMPONENT24:T===ai?V=i.DEPTH_COMPONENT32F:T===ur&&(V=i.DEPTH_COMPONENT16),V}function b(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=I.target;T.removeEventListener("dispose",w),S(T),T.isVideoTexture&&h.delete(T)}function A(I){let T=I.target;T.removeEventListener("dispose",A),M(T)}function S(I){let T=n.get(I);if(T.__webglInit===void 0)return;let V=I.source,K=d.get(V);if(K){let ot=K[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&x(I),Object.keys(K).length===0&&d.delete(V)}n.remove(I)}function x(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let V=I.source,K=d.get(V);delete K[T.__cacheKey],o.memory.textures--}function M(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let ot=0;ot<T.__webglFramebuffer[K].length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[K][ot]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=I.textures;for(let K=0,ot=V.length;K<ot;K++){let J=n.get(V[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(I)}let P=0;function D(){P=0}function B(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function H(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function W(I,T){let V=n.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function G(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){j(V,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Q(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){j(V,I,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function Y(I,T){let V=n.get(I);if(I.version>0&&V.__version!==I.version){ht(V,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let ft={[Zs]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},Tt={[Sn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},Pt={[wd]:i.NEVER,[Id]:i.ALWAYS,[Ed]:i.LESS,[Ah]:i.LEQUAL,[Td]:i.EQUAL,[Cd]:i.GEQUAL,[Ad]:i.GREATER,[Rd]:i.NOTEQUAL};function qt(I,T){if(T.type===ai&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===xl||T.magFilter===Uo||T.magFilter===Ji||T.minFilter===ii||T.minFilter===xl||T.minFilter===Uo||T.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ft[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ft[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ft[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Tt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Uo&&T.minFilter!==Ji||T.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ue(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",w));let K=T.source,ot=d.get(K);ot===void 0&&(ot={},d.set(K,ot));let J=H(T);if(J!==I.__cacheKey){ot[J]===void 0&&(ot[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ot[J].usedTimes++;let Bt=ot[I.__cacheKey];Bt!==void 0&&(ot[I.__cacheKey].usedTimes--,Bt.usedTimes===0&&x(T)),I.__cacheKey=J,I.__webglTexture=ot[J].texture}return V}function Me(I,T,V){return Math.floor(Math.floor(I/V)/T)}function me(I,T,V,K){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,K,T.data);else{J.sort((mt,Rt)=>mt.start-Rt.start);let Bt=0;for(let mt=1;mt<J.length;mt++){let Rt=J[Bt],Kt=J[mt],Wt=Rt.start+Rt.count,It=Me(Kt.start,T.width,4),Jt=Me(Rt.start,T.width,4);Kt.start<=Wt+1&&It===Jt&&Me(Kt.start+Kt.count-1,T.width,4)===It?Rt.count=Math.max(Rt.count,Kt.start+Kt.count-Rt.start):(++Bt,J[Bt]=Kt)}J.length=Bt+1;let yt=i.getParameter(i.UNPACK_ROW_LENGTH),Ot=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let mt=0,Rt=J.length;mt<Rt;mt++){let Kt=J[mt],Wt=Math.floor(Kt.start/4),It=Math.ceil(Kt.count/4),Jt=Wt%T.width,k=Math.floor(Wt/T.width),gt=It,wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Jt,k,gt,wt,V,K,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,yt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function j(I,T,V){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let ot=ue(I,T),J=T.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+V);let Bt=n.get(J);if(J.version!==Bt.__version||ot===!0){e.activeTexture(i.TEXTURE0+V);let yt=ye.getPrimaries(ye.workingColorSpace),Ot=T.colorSpace===Ni?null:ye.getPrimaries(T.colorSpace),kt=T.colorSpace===Ni||yt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let mt=v(T.image,!1,s.maxTextureSize);mt=Zt(T,mt);let Rt=r.convert(T.format,T.colorSpace),Kt=r.convert(T.type),Wt=y(T.internalFormat,Rt,Kt,T.colorSpace,T.isVideoTexture);qt(K,T);let It,Jt=T.mipmaps,k=T.isVideoTexture!==!0,gt=Bt.__version===void 0||ot===!0,wt=J.dataReady,Dt=b(T,mt);if(T.isDepthTexture)Wt=_(T.format===fr,T.type),gt&&(k?e.texStorage2D(i.TEXTURE_2D,1,Wt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,mt.width,mt.height,0,Rt,Kt,null));else if(T.isDataTexture)if(Jt.length>0){k&&gt&&e.texStorage2D(i.TEXTURE_2D,Dt,Wt,Jt[0].width,Jt[0].height);for(let pt=0,rt=Jt.length;pt<rt;pt++)It=Jt[pt],k?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,It.width,It.height,Rt,Kt,It.data):e.texImage2D(i.TEXTURE_2D,pt,Wt,It.width,It.height,0,Rt,Kt,It.data);T.generateMipmaps=!1}else k?(gt&&e.texStorage2D(i.TEXTURE_2D,Dt,Wt,mt.width,mt.height),wt&&me(T,mt,Rt,Kt)):e.texImage2D(i.TEXTURE_2D,0,Wt,mt.width,mt.height,0,Rt,Kt,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Wt,Jt[0].width,Jt[0].height,mt.depth);for(let pt=0,rt=Jt.length;pt<rt;pt++)if(It=Jt[pt],T.format!==Xn)if(Rt!==null)if(k){if(wt)if(T.layerUpdates.size>0){let zt=Nh(It.width,It.height,T.format,T.type);for(let ee of T.layerUpdates){let Ce=It.data.subarray(ee*zt/It.data.BYTES_PER_ELEMENT,(ee+1)*zt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,ee,It.width,It.height,1,Rt,Ce)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,It.width,It.height,mt.depth,Rt,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Wt,It.width,It.height,mt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,It.width,It.height,mt.depth,Rt,Kt,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Wt,It.width,It.height,mt.depth,0,Rt,Kt,It.data)}else{k&&gt&&e.texStorage2D(i.TEXTURE_2D,Dt,Wt,Jt[0].width,Jt[0].height);for(let pt=0,rt=Jt.length;pt<rt;pt++)It=Jt[pt],T.format!==Xn?Rt!==null?k?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,It.width,It.height,Rt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Wt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,It.width,It.height,Rt,Kt,It.data):e.texImage2D(i.TEXTURE_2D,pt,Wt,It.width,It.height,0,Rt,Kt,It.data)}else if(T.isDataArrayTexture)if(k){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Wt,mt.width,mt.height,mt.depth),wt)if(T.layerUpdates.size>0){let pt=Nh(mt.width,mt.height,T.format,T.type);for(let rt of T.layerUpdates){let zt=mt.data.subarray(rt*pt/mt.data.BYTES_PER_ELEMENT,(rt+1)*pt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,mt.width,mt.height,1,Rt,Kt,zt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Rt,Kt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,mt.width,mt.height,mt.depth,0,Rt,Kt,mt.data);else if(T.isData3DTexture)k?(gt&&e.texStorage3D(i.TEXTURE_3D,Dt,Wt,mt.width,mt.height,mt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Rt,Kt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,mt.width,mt.height,mt.depth,0,Rt,Kt,mt.data);else if(T.isFramebufferTexture){if(gt)if(k)e.texStorage2D(i.TEXTURE_2D,Dt,Wt,mt.width,mt.height);else{let pt=mt.width,rt=mt.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Wt,pt,rt,0,Rt,Kt,null),pt>>=1,rt>>=1}}else if(Jt.length>0){if(k&&gt){let pt=Yt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Wt,pt.width,pt.height)}for(let pt=0,rt=Jt.length;pt<rt;pt++)It=Jt[pt],k?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt,Kt,It):e.texImage2D(i.TEXTURE_2D,pt,Wt,Rt,Kt,It);T.generateMipmaps=!1}else if(k){if(gt){let pt=Yt(mt);e.texStorage2D(i.TEXTURE_2D,Dt,Wt,pt.width,pt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Kt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Rt,Kt,mt);m(T)&&f(K),Bt.__version=J.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ht(I,T,V){if(T.image.length!==6)return;let K=ue(I,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let J=n.get(ot);if(ot.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+V);let Bt=ye.getPrimaries(ye.workingColorSpace),yt=T.colorSpace===Ni?null:ye.getPrimaries(T.colorSpace),Ot=T.colorSpace===Ni||Bt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let kt=T.isCompressedTexture||T.image[0].isCompressedTexture,mt=T.image[0]&&T.image[0].isDataTexture,Rt=[];for(let rt=0;rt<6;rt++)!kt&&!mt?Rt[rt]=v(T.image[rt],!0,s.maxCubemapSize):Rt[rt]=mt?T.image[rt].image:T.image[rt],Rt[rt]=Zt(T,Rt[rt]);let Kt=Rt[0],Wt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),Jt=y(T.internalFormat,Wt,It,T.colorSpace),k=T.isVideoTexture!==!0,gt=J.__version===void 0||K===!0,wt=ot.dataReady,Dt=b(T,Kt);qt(i.TEXTURE_CUBE_MAP,T);let pt;if(kt){k&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Jt,Kt.width,Kt.height);for(let rt=0;rt<6;rt++){pt=Rt[rt].mipmaps;for(let zt=0;zt<pt.length;zt++){let ee=pt[zt];T.format!==Xn?Wt!==null?k?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,ee.width,ee.height,Wt,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,Jt,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,ee.width,ee.height,Wt,It,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,Jt,ee.width,ee.height,0,Wt,It,ee.data)}}}else{if(pt=T.mipmaps,k&&gt){pt.length>0&&Dt++;let rt=Yt(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(mt){k?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Rt[rt].width,Rt[rt].height,Wt,It,Rt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Rt[rt].width,Rt[rt].height,0,Wt,It,Rt[rt].data);for(let zt=0;zt<pt.length;zt++){let Ce=pt[zt].image[rt].image;k?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,Ce.width,Ce.height,Wt,It,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,Jt,Ce.width,Ce.height,0,Wt,It,Ce.data)}}else{k?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Wt,It,Rt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Wt,It,Rt[rt]);for(let zt=0;zt<pt.length;zt++){let ee=pt[zt];k?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,Wt,It,ee.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,Jt,Wt,It,ee.image[rt])}}}m(T)&&f(i.TEXTURE_CUBE_MAP),J.__version=ot.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ct(I,T,V,K,ot,J){let Bt=r.convert(V.format,V.colorSpace),yt=r.convert(V.type),Ot=y(V.internalFormat,Bt,yt,V.colorSpace),kt=n.get(T),mt=n.get(V);if(mt.__renderTarget=T,!kt.__hasExternalTextures){let Rt=Math.max(1,T.width>>J),Kt=Math.max(1,T.height>>J);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,J,Ot,Rt,Kt,T.depth,0,Bt,yt,null):e.texImage2D(ot,J,Ot,Rt,Kt,0,Bt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ut(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ot,mt.__webglTexture,0,_t(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ot,mt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let K=T.depthTexture,ot=K&&K.isDepthTexture?K.type:null,J=_(T.stencilBuffer,ot),Bt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=_t(T);ut(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,J,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,I)}else{let K=T.textures;for(let ot=0;ot<K.length;ot++){let J=K[ot],Bt=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),Ot=y(J.internalFormat,Bt,yt,J.colorSpace),kt=_t(T);V&&ut(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ot,T.width,T.height):ut(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let ot=K.__webglTexture,J=_t(T);if(T.depthTexture.format===Ks)ut(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(T.depthTexture.format===fr)ut(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function se(I){let T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",ot)};K.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=K}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?Lt(T.__webglFramebuffer[0],I):Lt(T.__webglFramebuffer,I)}else if(V){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),Gt(T.__webglDepthbuffer[K],I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Gt(T.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,T,V){let K=n.get(I);T!==void 0&&Ct(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&se(I)}function U(I){let T=I.texture,V=n.get(I),K=n.get(T);I.addEventListener("dispose",A);let ot=I.textures,J=I.isWebGLCubeRenderTarget===!0,Bt=ot.length>1;if(Bt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[yt]=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)V.__webglFramebuffer[yt][Ot]=i.createFramebuffer()}else V.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let yt=0;yt<T.mipmaps.length;yt++)V.__webglFramebuffer[yt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let yt=0,Ot=ot.length;yt<Ot;yt++){let kt=n.get(ot[yt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ut(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let yt=0;yt<ot.length;yt++){let Ot=ot[yt];V.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[yt]);let kt=r.convert(Ot.format,Ot.colorSpace),mt=r.convert(Ot.type),Rt=y(Ot.internalFormat,kt,mt,Ot.colorSpace,I.isXRRenderTarget===!0),Kt=_t(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Rt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,V.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),qt(i.TEXTURE_CUBE_MAP,T);for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)Ct(V.__webglFramebuffer[yt][Ot],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ot);else Ct(V.__webglFramebuffer[yt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(T)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let yt=0,Ot=ot.length;yt<Ot;yt++){let kt=ot[yt],mt=n.get(kt),Rt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,mt.__webglTexture),qt(Rt,kt),Ct(V.__webglFramebuffer,I,kt,i.COLOR_ATTACHMENT0+yt,Rt,0),m(kt)&&f(Rt)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(yt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,K.__webglTexture),qt(yt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)Ct(V.__webglFramebuffer[Ot],I,T,i.COLOR_ATTACHMENT0,yt,Ot);else Ct(V.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,yt,0);m(T)&&f(yt),e.unbindTexture()}I.depthBuffer&&se(I)}function ct(I){let T=I.textures;for(let V=0,K=T.length;V<K;V++){let ot=T[V];if(m(ot)){let J=E(I),Bt=n.get(ot).__webglTexture;e.bindTexture(J,Bt),f(J),e.unbindTexture()}}}let st=[],tt=[];function et(I){if(I.samples>0){if(ut(I)===!1){let T=I.textures,V=I.width,K=I.height,ot=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(I),yt=T.length>1;if(yt)for(let kt=0;kt<T.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);let Ot=I.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let kt=0;kt<T.length;kt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[kt]);let mt=n.get(T[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,ot,i.NEAREST),c===!0&&(st.length=0,tt.length=0,st.push(i.COLOR_ATTACHMENT0+kt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push(J),tt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let kt=0;kt<T.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[kt]);let mt=n.get(T[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function _t(I){return Math.min(s.maxSamples,I.samples)}function ut(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Zt(I,T){let V=I.colorSpace,K=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==fs&&V!==Ni&&(ye.getTransfer(V)===Te?(K!==Xn||ot!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=Y,this.rebindTextures=_e,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=ut}function cv(i,t){function e(n,s=Ni){let r,o=ye.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Xn)return i.RGBA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Th)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===No||n===Fo||n===Oo||n===Bo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===$l||n===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===Jl||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Yh,f={},E=e.getContextAttributes(),y=null,_=null,b=[],w=[],A=new lt,S=null,x=new $e;x.viewport=new Ie;let M=new $e;M.viewport=new Ie;let P=[x,M],D=new tl,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=b[j];return ht===void 0&&(ht=new tr,b[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=b[j];return ht===void 0&&(ht=new tr,b[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=b[j];return ht===void 0&&(ht=new tr,b[j]=ht),ht.getHandSpace()};function W(j){let ht=w.indexOf(j.inputSource);if(ht===-1)return;let Ct=b[ht];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,l||o),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<b.length;j++){let ht=w[j];ht!==null&&(w[j]=null,b[j].disconnect(ht))}B=null,H=null,m.reset();for(let j in f)delete f[j];t.setRenderTarget(y),p=null,d=null,u=null,s=null,_=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Gt=null,Lt=null;E.depth&&(Lt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=E.stencil?fr:Ks,Gt=E.stencil?dr:ji);let se={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(se),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new en(d.textureWidth,d.textureHeight,{format:Xn,type:oi,depthTexture:new co(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new en(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(j){for(let ht=0;ht<j.removed.length;ht++){let Ct=j.removed[ht],Gt=w.indexOf(Ct);Gt>=0&&(w[Gt]=null,b[Gt].disconnect(Ct))}for(let ht=0;ht<j.added.length;ht++){let Ct=j.added[ht],Gt=w.indexOf(Ct);if(Gt===-1){for(let se=0;se<b.length;se++)if(se>=w.length){w.push(Ct),Gt=se;break}else if(w[se]===null){w[se]=Ct,Gt=se;break}if(Gt===-1)break}let Lt=b[Gt];Lt&&Lt.connect(Ct)}}let Y=new L,ft=new L;function Tt(j,ht,Ct){Y.setFromMatrixPosition(ht.matrixWorld),ft.setFromMatrixPosition(Ct.matrixWorld);let Gt=Y.distanceTo(ft),Lt=ht.projectionMatrix.elements,se=Ct.projectionMatrix.elements,_e=Lt[14]/(Lt[10]-1),U=Lt[14]/(Lt[10]+1),ct=(Lt[9]+1)/Lt[5],st=(Lt[9]-1)/Lt[5],tt=(Lt[8]-1)/Lt[0],et=(se[8]+1)/se[0],_t=_e*tt,ut=_e*et,dt=Gt/(-tt+et),Zt=dt*-tt;if(ht.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Zt),j.translateZ(dt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Yt=_e+dt,I=U+dt,T=_t-Zt,V=ut+(Gt-Zt),K=ct*U/I*Yt,ot=st*U/I*Yt;j.projectionMatrix.makePerspective(T,V,K,ot,Yt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Pt(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,Ct=j.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),D.near=M.near=x.near=ht,D.far=M.far=x.far=Ct,(B!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,H=D.far),D.layers.mask=j.layers.mask|6,x.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let Gt=j.parent,Lt=D.cameras;Pt(D,Gt);for(let se=0;se<Lt.length;se++)Pt(Lt[se],Gt);Lt.length===2?Tt(D,x,M):D.projectionMatrix.copy(x.projectionMatrix),qt(j,D,Gt)};function qt(j,ht,Ct){Ct===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Js*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return f[j]};let ue=null;function Me(j,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let Ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Gt=!1;Ct.length!==D.cameras.length&&(D.cameras.length=0,Gt=!0);for(let U=0;U<Ct.length;U++){let ct=Ct[U],st=null;if(p!==null)st=p.getViewport(ct);else{let et=u.getViewSubImage(d,ct);st=et.viewport,U===0&&(t.setRenderTargetTextures(_,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(_))}let tt=P[U];tt===void 0&&(tt=new $e,tt.layers.enable(U),tt.viewport=new Ie,P[U]=tt),tt.matrix.fromArray(ct.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ct.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(st.x,st.y,st.width,st.height),U===0&&(D.matrix.copy(tt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Gt===!0&&D.cameras.push(tt)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let U=u.getDepthInformation(Ct[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<Ct.length;U++){let ct=Ct[U].camera;if(ct){let st=f[ct];st||(st=new ho,f[ct]=st);let tt=u.getCameraImage(ct);st.sourceTexture=tt}}}}for(let Ct=0;Ct<b.length;Ct++){let Gt=w[Ct],Lt=b[Ct];Gt!==null&&Lt!==void 0&&Lt.update(Gt,ht,l||o)}ue&&ue(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let me=new cf;me.setAnimationLoop(Me),this.setAnimationLoop=function(j){ue=j},this.dispose=function(){}}},Ts=new wn,dv=new Ae;function fv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ph(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,E,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=t.get(f),y=E.envMap,_=E.envMapRotation;y&&(m.envMap.value=y,Ts.copy(_),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(Ts)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,E,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){let _=y.program;n.uniformBlockBinding(E,_)}function l(E,y){let _=s[E.id];_===void 0&&(g(E),_=h(E),s[E.id]=_,E.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(E,b);let w=t.render.frame;r[E.id]!==w&&(d(E),r[E.id]=w)}function h(E){let y=u();E.__bindingPointIndex=y;let _=i.createBuffer(),b=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let y=s[E.id],_=E.uniforms,b=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=_.length;w<A;w++){let S=Array.isArray(_[w])?_[w]:[_[w]];for(let x=0,M=S.length;x<M;x++){let P=S[x];if(p(P,w,x,b)===!0){let D=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],H=0;for(let W=0;W<B.length;W++){let G=B[W],Q=v(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,D+H,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,y,_,b){let w=E.value,A=y+"_"+_;if(b[A]===void 0)return typeof w=="number"||typeof w=="boolean"?b[A]=w:b[A]=w.clone(),!0;{let S=b[A];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return b[A]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(E){let y=E.uniforms,_=0,b=16;for(let A=0,S=y.length;A<S;A++){let x=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,P=x.length;M<P;M++){let D=x[M],B=Array.isArray(D.value)?D.value:[D.value];for(let H=0,W=B.length;H<W;H++){let G=B[H],Q=v(G),Y=_%b,ft=Y%Q.boundary,Tt=Y+ft;_+=ft,Tt!==0&&b-Tt<Q.storage&&(_+=b-Tt),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Q.storage}}}let w=_%b;return w>0&&(_+=b-w),E.__size=_,E.__cache={},this}function v(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){let y=E.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var rc=class{constructor(t={}){let{canvas:e=Pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=rn;let w=0,A=0,S=null,x=-1,M=null,P=new Ie,D=new Ie,B=null,H=new St(0),W=0,G=e.width,Q=e.height,Y=1,ft=null,Tt=null,Pt=new Ie(0,0,G,Q),qt=new Ie(0,0,G,Q),ue=!1,Me=new nr,me=!1,j=!1,ht=new Ae,Ct=new L,Gt=new Ie,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function _e(){return S===null?Y:1}let U=n;function ct(R,O){return e.getContext(R,O)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let O="webgl2";if(U=ct(O,R),U===null)throw ct(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let st,tt,et,_t,ut,dt,Zt,Yt,I,T,V,K,ot,J,Bt,yt,Ot,kt,mt,Rt,Kt,Wt,It,Jt;function k(){st=new L_(U),st.init(),Wt=new cv(U,st),tt=new E_(U,st,t,Wt),et=new av(U,st),tt.reversedDepthBuffer&&d&&et.buffers.depth.setReversed(!0),_t=new N_(U),ut=new Yx,dt=new lv(U,st,et,ut,tt,Wt,_t),Zt=new A_(_),Yt=new P_(_),I=new Hm(U),It=new S_(U,I),T=new D_(U,I,_t,It),V=new O_(U,T,I,_t),mt=new F_(U,tt,dt),yt=new T_(ut),K=new qx(_,Zt,Yt,st,tt,It,yt),ot=new fv(_,ut),J=new Kx,Bt=new nv(st),kt=new b_(_,Zt,Yt,et,V,p,c),Ot=new rv(_,V,tt),Jt=new pv(U,_t,tt,et),Rt=new w_(U,st,_t),Kt=new U_(U,st,_t),_t.programs=K.programs,_.capabilities=tt,_.extensions=st,_.properties=ut,_.renderLists=J,_.shadowMap=Ot,_.state=et,_.info=_t}k();let gt=new Zh(_,U);this.xr=gt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(G,Q,!1))},this.getSize=function(R){return R.set(G,Q)},this.setSize=function(R,O,q=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,Q=O,e.width=Math.floor(R*Y),e.height=Math.floor(O*Y),q===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(G*Y,Q*Y).floor()},this.setDrawingBufferSize=function(R,O,q){G=R,Q=O,Y=q,e.width=Math.floor(R*q),e.height=Math.floor(O*q),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(Pt)},this.setViewport=function(R,O,q,$){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,O,q,$),et.viewport(P.copy(Pt).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,O,q,$){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,O,q,$),et.scissor(D.copy(qt).multiplyScalar(Y).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(R){et.setScissorTest(ue=R)},this.setOpaqueSort=function(R){ft=R},this.setTransparentSort=function(R){Tt=R},this.getClearColor=function(R){return R.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,q=!0){let $=0;if(R){let N=!1;if(S!==null){let nt=S.texture.format;N=nt===El||nt===wl||nt===Sl}if(N){let nt=S.texture.type,vt=nt===oi||nt===ji||nt===ur||nt===dr||nt===yl||nt===Ml,Et=kt.getClearColor(),Mt=kt.getClearAlpha(),Ht=Et.r,bt=Et.g,Ft=Et.b;vt?(g[0]=Ht,g[1]=bt,g[2]=Ft,g[3]=Mt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Ht,v[1]=bt,v[2]=Ft,v[3]=Mt,U.clearBufferiv(U.COLOR,0,v))}else $|=U.COLOR_BUFFER_BIT}O&&($|=U.DEPTH_BUFFER_BIT),q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),kt.dispose(),J.dispose(),Bt.dispose(),ut.dispose(),Zt.dispose(),Yt.dispose(),V.dispose(),It.dispose(),Jt.dispose(),K.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",In),gt.removeEventListener("sessionend",Nr),hi.stop()};function wt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=_t.autoReset,O=Ot.enabled,q=Ot.autoUpdate,$=Ot.needsUpdate,N=Ot.type;k(),_t.autoReset=R,Ot.enabled=O,Ot.autoUpdate=q,Ot.needsUpdate=$,Ot.type=N}function pt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function rt(R){let O=R.target;O.removeEventListener("dispose",rt),zt(O)}function zt(R){ee(R),ut.remove(R)}function ee(R){let O=ut.get(R).programs;O!==void 0&&(O.forEach(function(q){K.releaseProgram(q)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,q,$,N,nt){O===null&&(O=Lt);let vt=N.isMesh&&N.matrixWorld.determinant()<0,Et=Z(R,O,q,$,N);et.setMaterial($,vt);let Mt=q.index,Ht=1;if($.wireframe===!0){if(Mt=T.getWireframeAttribute(q),Mt===void 0)return;Ht=2}let bt=q.drawRange,Ft=q.attributes.position,ie=bt.start*Ht,xe=(bt.start+bt.count)*Ht;nt!==null&&(ie=Math.max(ie,nt.start*Ht),xe=Math.min(xe,(nt.start+nt.count)*Ht)),Mt!==null?(ie=Math.max(ie,0),xe=Math.min(xe,Mt.count)):Ft!=null&&(ie=Math.max(ie,0),xe=Math.min(xe,Ft.count));let De=xe-ie;if(De<0||De===1/0)return;It.setup(N,$,Et,q,Mt);let Ee,ce=Rt;if(Mt!==null&&(Ee=I.get(Mt),ce=Kt,ce.setIndex(Ee)),N.isMesh)$.wireframe===!0?(et.setLineWidth($.wireframeLinewidth*_e()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(N.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),et.setLineWidth(Vt*_e()),N.isLineSegments?ce.setMode(U.LINES):N.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else N.isPoints?ce.setMode(U.POINTS):N.isSprite&&ce.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))ce.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Vt=N._multiDrawStarts,ve=N._multiDrawCounts,de=N._multiDrawCount,cn=Mt?I.get(Mt).bytesPerElement:1,ui=ut.get($).currentProgram.getUniforms();for(let Pn=0;Pn<de;Pn++)ui.setValue(U,"_gl_DrawID",Pn),ce.render(Vt[Pn]/cn,ve[Pn])}else if(N.isInstancedMesh)ce.renderInstances(ie,De,N.count);else if(q.isInstancedBufferGeometry){let Vt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ve=Math.min(q.instanceCount,Vt);ce.renderInstances(ie,De,ve)}else ce.render(ie,De)};function Ce(R,O,q){R.transparent===!0&&R.side===$n&&R.forceSinglePass===!1?(R.side=qe,R.needsUpdate=!0,z(R,O,q),R.side=ni,R.needsUpdate=!0,z(R,O,q),R.side=$n):z(R,O,q)}this.compile=function(R,O,q=null){q===null&&(q=R),f=Bt.get(q),f.init(O),y.push(f),q.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),R!==q&&R.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let $=new Set;return R.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let nt=N.material;if(nt)if(Array.isArray(nt))for(let vt=0;vt<nt.length;vt++){let Et=nt[vt];Ce(Et,q,N),$.add(Et)}else Ce(nt,q,N),$.add(nt)}),f=y.pop(),$},this.compileAsync=function(R,O,q=null){let $=this.compile(R,O,q);return new Promise(N=>{function nt(){if($.forEach(function(vt){ut.get(vt).currentProgram.isReady()&&$.delete(vt)}),$.size===0){N(R);return}setTimeout(nt,10)}st.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let be=null;function Jn(R){be&&be(R)}function In(){hi.stop()}function Nr(){hi.start()}let hi=new cf;hi.setAnimationLoop(Jn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(R){be=R,gt.setAnimationLoop(R),R===null?hi.stop():hi.start()},gt.addEventListener("sessionstart",In),gt.addEventListener("sessionend",Nr),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(O),O=gt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,O,S),f=Bt.get(R,y.length),f.init(O),y.push(f),ht.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Me.setFromProjectionMatrix(ht,ei,O.reversedDepth),j=this.localClippingEnabled,me=yt.init(this.clippingPlanes,j),m=J.get(R,E.length),m.init(),E.push(m),gt.enabled===!0&&gt.isPresenting===!0){let nt=_.xr.getDepthSensingMesh();nt!==null&&Ds(nt,O,-1/0,_.sortObjects)}Ds(R,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ft,Tt),se=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,se&&kt.addToRenderList(m,R),this.info.render.frame++,me===!0&&yt.beginShadows();let q=f.state.shadowsArray;Ot.render(q,R,O),me===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,N=m.transmissive;if(f.setupLights(),O.isArrayCamera){let nt=O.cameras;if(N.length>0)for(let vt=0,Et=nt.length;vt<Et;vt++){let Mt=nt[vt];jo($,N,R,Mt)}se&&kt.render(R);for(let vt=0,Et=nt.length;vt<Et;vt++){let Mt=nt[vt];Fr(m,R,Mt,Mt.viewport)}}else N.length>0&&jo($,N,R,O),se&&kt.render(R),Fr(m,R,O);S!==null&&A===0&&(dt.updateMultisampleRenderTarget(S),dt.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(_,R,O),It.resetDefaultState(),x=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],me===!0&&yt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ds(R,O,q,$){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Me.intersectsSprite(R)){$&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);let vt=V.update(R),Et=R.material;Et.visible&&m.push(R,vt,Et,q,Gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Me.intersectsObject(R))){let vt=V.update(R),Et=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Gt.copy(vt.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Et)){let Mt=vt.groups;for(let Ht=0,bt=Mt.length;Ht<bt;Ht++){let Ft=Mt[Ht],ie=Et[Ft.materialIndex];ie&&ie.visible&&m.push(R,vt,ie,q,Gt.z,Ft)}}else Et.visible&&m.push(R,vt,Et,q,Gt.z,null)}}let nt=R.children;for(let vt=0,Et=nt.length;vt<Et;vt++)Ds(nt[vt],O,q,$)}function Fr(R,O,q,$){let N=R.opaque,nt=R.transmissive,vt=R.transparent;f.setupLightsView(q),me===!0&&yt.setGlobalState(_.clippingPlanes,q),$&&et.viewport(P.copy($)),N.length>0&&ss(N,O,q),nt.length>0&&ss(nt,O,q),vt.length>0&&ss(vt,O,q),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function jo(R,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new en(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Tn:oi,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));let nt=f.state.transmissionRenderTarget[$.id],vt=$.viewport||P;nt.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);let Et=_.getRenderTarget(),Mt=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(nt),_.getClearColor(H),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),se&&kt.render(q);let bt=_.toneMapping;_.toneMapping=Ui;let Ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),me===!0&&yt.setGlobalState(_.clippingPlanes,$),ss(R,q,$),dt.updateMultisampleRenderTarget(nt),dt.updateRenderTargetMipmap(nt),st.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let xe=0,De=O.length;xe<De;xe++){let Ee=O[xe],ce=Ee.object,Vt=Ee.geometry,ve=Ee.material,de=Ee.group;if(ve.side===$n&&ce.layers.test($.layers)){let cn=ve.side;ve.side=qe,ve.needsUpdate=!0,C(ce,q,$,Vt,ve,de),ve.side=cn,ve.needsUpdate=!0,ie=!0}}ie===!0&&(dt.updateMultisampleRenderTarget(nt),dt.updateRenderTargetMipmap(nt))}_.setRenderTarget(Et,Mt,Ht),_.setClearColor(H,W),Ft!==void 0&&($.viewport=Ft),_.toneMapping=bt}function ss(R,O,q){let $=O.isScene===!0?O.overrideMaterial:null;for(let N=0,nt=R.length;N<nt;N++){let vt=R[N],Et=vt.object,Mt=vt.geometry,Ht=vt.group,bt=vt.material;bt.allowOverride===!0&&$!==null&&(bt=$),Et.layers.test(q.layers)&&C(Et,O,q,Mt,bt,Ht)}}function C(R,O,q,$,N,nt){R.onBeforeRender(_,O,q,$,N,nt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),N.onBeforeRender(_,O,q,$,R,nt),N.transparent===!0&&N.side===$n&&N.forceSinglePass===!1?(N.side=qe,N.needsUpdate=!0,_.renderBufferDirect(q,O,$,N,R,nt),N.side=ni,N.needsUpdate=!0,_.renderBufferDirect(q,O,$,N,R,nt),N.side=$n):_.renderBufferDirect(q,O,$,N,R,nt),R.onAfterRender(_,O,q,$,N,nt)}function z(R,O,q){O.isScene!==!0&&(O=Lt);let $=ut.get(R),N=f.state.lights,nt=f.state.shadowsArray,vt=N.state.version,Et=K.getParameters(R,N.state,nt,O,q),Mt=K.getProgramCacheKey(Et),Ht=$.programs;$.environment=R.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(R.isMeshStandardMaterial?Yt:Zt).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",rt),Ht=new Map,$.programs=Ht);let bt=Ht.get(Mt);if(bt!==void 0){if($.currentProgram===bt&&$.lightsStateVersion===vt)return F(R,Et),bt}else Et.uniforms=K.getUniforms(R),R.onBeforeCompile(Et,_),bt=K.acquireProgram(Et,Mt),Ht.set(Mt,bt),$.uniforms=Et.uniforms;let Ft=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=yt.uniform),F(R,Et),$.needsLights=Ut(R),$.lightsStateVersion=vt,$.needsLights&&(Ft.ambientLightColor.value=N.state.ambient,Ft.lightProbe.value=N.state.probe,Ft.directionalLights.value=N.state.directional,Ft.directionalLightShadows.value=N.state.directionalShadow,Ft.spotLights.value=N.state.spot,Ft.spotLightShadows.value=N.state.spotShadow,Ft.rectAreaLights.value=N.state.rectArea,Ft.ltc_1.value=N.state.rectAreaLTC1,Ft.ltc_2.value=N.state.rectAreaLTC2,Ft.pointLights.value=N.state.point,Ft.pointLightShadows.value=N.state.pointShadow,Ft.hemisphereLights.value=N.state.hemi,Ft.directionalShadowMap.value=N.state.directionalShadowMap,Ft.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ft.spotShadowMap.value=N.state.spotShadowMap,Ft.spotLightMatrix.value=N.state.spotLightMatrix,Ft.spotLightMap.value=N.state.spotLightMap,Ft.pointShadowMap.value=N.state.pointShadowMap,Ft.pointShadowMatrix.value=N.state.pointShadowMatrix),$.currentProgram=bt,$.uniformsList=null,bt}function X(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=_r.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function F(R,O){let q=ut.get(R);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Z(R,O,q,$,N){O.isScene!==!0&&(O=Lt),dt.resetTextureUnits();let nt=O.fog,vt=$.isMeshStandardMaterial?O.environment:null,Et=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:fs,Mt=($.isMeshStandardMaterial?Yt:Zt).get($.envMap||vt),Ht=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,bt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color,De=Ui;$.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(De=_.toneMapping);let Ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ce=Ee!==void 0?Ee.length:0,Vt=ut.get($),ve=f.state.lights;if(me===!0&&(j===!0||R!==M)){let _n=R===M&&$.id===x;yt.setState($,R,_n)}let de=!1;$.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==ve.state.version||Vt.outputColorSpace!==Et||N.isBatchedMesh&&Vt.batching===!1||!N.isBatchedMesh&&Vt.batching===!0||N.isBatchedMesh&&Vt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Vt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Vt.instancing===!1||!N.isInstancedMesh&&Vt.instancing===!0||N.isSkinnedMesh&&Vt.skinning===!1||!N.isSkinnedMesh&&Vt.skinning===!0||N.isInstancedMesh&&Vt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Vt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Vt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Vt.instancingMorph===!1&&N.morphTexture!==null||Vt.envMap!==Mt||$.fog===!0&&Vt.fog!==nt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==yt.numPlanes||Vt.numIntersection!==yt.numIntersection)||Vt.vertexAlphas!==Ht||Vt.vertexTangents!==bt||Vt.morphTargets!==Ft||Vt.morphNormals!==ie||Vt.morphColors!==xe||Vt.toneMapping!==De||Vt.morphTargetsCount!==ce)&&(de=!0):(de=!0,Vt.__version=$.version);let cn=Vt.currentProgram;de===!0&&(cn=z($,O,N));let ui=!1,Pn=!1,Or=!1,ke=cn.getUniforms(),Hn=Vt.uniforms;if(et.useProgram(cn.program)&&(ui=!0,Pn=!0,Or=!0),$.id!==x&&(x=$.id,Pn=!0),ui||M!==R){et.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ke.setValue(U,"projectionMatrix",R.projectionMatrix),ke.setValue(U,"viewMatrix",R.matrixWorldInverse);let bn=ke.map.cameraPosition;bn!==void 0&&bn.setValue(U,Ct.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&ke.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ke.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Pn=!0,Or=!0)}if(N.isSkinnedMesh){ke.setOptional(U,N,"bindMatrix"),ke.setOptional(U,N,"bindMatrixInverse");let _n=N.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ke.setValue(U,"boneTexture",_n.boneTexture,dt))}N.isBatchedMesh&&(ke.setOptional(U,N,"batchingTexture"),ke.setValue(U,"batchingTexture",N._matricesTexture,dt),ke.setOptional(U,N,"batchingIdTexture"),ke.setValue(U,"batchingIdTexture",N._indirectTexture,dt),ke.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&ke.setValue(U,"batchingColorTexture",N._colorsTexture,dt));let Vn=q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&mt.update(N,q,cn),(Pn||Vt.receiveShadow!==N.receiveShadow)&&(Vt.receiveShadow=N.receiveShadow,ke.setValue(U,"receiveShadow",N.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Hn.envMap.value=Mt,Hn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Hn.envMapIntensity.value=O.environmentIntensity),Pn&&(ke.setValue(U,"toneMappingExposure",_.toneMappingExposure),Vt.needsLights&&xt(Hn,Or),nt&&$.fog===!0&&ot.refreshFogUniforms(Hn,nt),ot.refreshMaterialUniforms(Hn,$,Y,Q,f.state.transmissionRenderTarget[R.id]),_r.upload(U,X(Vt),Hn,dt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(_r.upload(U,X(Vt),Hn,dt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ke.setValue(U,"center",N.center),ke.setValue(U,"modelViewMatrix",N.modelViewMatrix),ke.setValue(U,"normalMatrix",N.normalMatrix),ke.setValue(U,"modelMatrix",N.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let _n=$.uniformsGroups;for(let bn=0,Ic=_n.length;bn<Ic;bn++){let rs=_n[bn];Jt.update(rs,cn),Jt.bind(rs,cn)}}return cn}function xt(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Ut(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,O,q){let $=ut.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ut.get(R.texture).__webglTexture=O,ut.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let q=ut.get(R);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let te=U.createFramebuffer();this.setRenderTarget=function(R,O=0,q=0){S=R,w=O,A=q;let $=!0,N=null,nt=!1,vt=!1;if(R){let Mt=ut.get(R);if(Mt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(Mt.__webglFramebuffer===void 0)dt.setupRenderTarget(R);else if(Mt.__hasExternalTextures)dt.rebindTextures(R,ut.get(R.texture).__webglTexture,ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ft=R.depthTexture;if(Mt.__boundDepthTexture!==Ft){if(Ft!==null&&ut.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(vt=!0);let bt=ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(bt[O])?N=bt[O][q]:N=bt[O],nt=!0):R.samples>0&&dt.useMultisampledRTT(R)===!1?N=ut.get(R).__webglMultisampledFramebuffer:Array.isArray(bt)?N=bt[q]:N=bt,P.copy(R.viewport),D.copy(R.scissor),B=R.scissorTest}else P.copy(Pt).multiplyScalar(Y).floor(),D.copy(qt).multiplyScalar(Y).floor(),B=ue;if(q!==0&&(N=te),et.bindFramebuffer(U.FRAMEBUFFER,N)&&$&&et.drawBuffers(R,N),et.viewport(P),et.scissor(D),et.setScissorTest(B),nt){let Mt=ut.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Mt.__webglTexture,q)}else if(vt){let Mt=O;for(let Ht=0;Ht<R.textures.length;Ht++){let bt=ut.get(R.textures[Ht]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ht,bt.__webglTexture,q,Mt)}}else if(R!==null&&q!==0){let Mt=ut.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,q)}x=-1},this.readRenderTargetPixels=function(R,O,q,$,N,nt,vt,Et=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt){et.bindFramebuffer(U.FRAMEBUFFER,Mt);try{let Ht=R.textures[Et],bt=Ht.format,Ft=Ht.type;if(!tt.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-$&&q>=0&&q<=R.height-N&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et),U.readPixels(O,q,$,N,Wt.convert(bt),Wt.convert(Ft),nt))}finally{let Ht=S!==null?ut.get(S).__webglFramebuffer:null;et.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,O,q,$,N,nt,vt,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt)if(O>=0&&O<=R.width-$&&q>=0&&q<=R.height-N){et.bindFramebuffer(U.FRAMEBUFFER,Mt);let Ht=R.textures[Et],bt=Ht.format,Ft=Ht.type;if(!tt.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.bufferData(U.PIXEL_PACK_BUFFER,nt.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et),U.readPixels(O,q,$,N,Wt.convert(bt),Wt.convert(Ft),0);let xe=S!==null?ut.get(S).__webglFramebuffer:null;et.bindFramebuffer(U.FRAMEBUFFER,xe);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ld(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,nt),U.deleteBuffer(ie),U.deleteSync(De),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,q=0){let $=Math.pow(2,-q),N=Math.floor(R.image.width*$),nt=Math.floor(R.image.height*$),vt=O!==null?O.x:0,Et=O!==null?O.y:0;dt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,vt,Et,N,nt),et.unbindTexture()};let jt=U.createFramebuffer(),ne=U.createFramebuffer();this.copyTextureToTexture=function(R,O,q=null,$=null,N=0,nt=null){nt===null&&(N!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=N,N=0):nt=0);let vt,Et,Mt,Ht,bt,Ft,ie,xe,De,Ee=R.isCompressedTexture?R.mipmaps[nt]:R.image;if(q!==null)vt=q.max.x-q.min.x,Et=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,bt=q.min.y,Ft=q.isBox3?q.min.z:0;else{let Vn=Math.pow(2,-N);vt=Math.floor(Ee.width*Vn),Et=Math.floor(Ee.height*Vn),R.isDataArrayTexture?Mt=Ee.depth:R.isData3DTexture?Mt=Math.floor(Ee.depth*Vn):Mt=1,Ht=0,bt=0,Ft=0}$!==null?(ie=$.x,xe=$.y,De=$.z):(ie=0,xe=0,De=0);let ce=Wt.convert(O.format),Vt=Wt.convert(O.type),ve;O.isData3DTexture?(dt.setTexture3D(O,0),ve=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(dt.setTexture2DArray(O,0),ve=U.TEXTURE_2D_ARRAY):(dt.setTexture2D(O,0),ve=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let de=U.getParameter(U.UNPACK_ROW_LENGTH),cn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ui=U.getParameter(U.UNPACK_SKIP_PIXELS),Pn=U.getParameter(U.UNPACK_SKIP_ROWS),Or=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,bt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ft);let ke=R.isDataArrayTexture||R.isData3DTexture,Hn=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let Vn=ut.get(R),_n=ut.get(O),bn=ut.get(Vn.__renderTarget),Ic=ut.get(_n.__renderTarget);et.bindFramebuffer(U.READ_FRAMEBUFFER,bn.__webglFramebuffer),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let rs=0;rs<Mt;rs++)ke&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(R).__webglTexture,N,Ft+rs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(O).__webglTexture,nt,De+rs)),U.blitFramebuffer(Ht,bt,vt,Et,ie,xe,vt,Et,U.DEPTH_BUFFER_BIT,U.NEAREST);et.bindFramebuffer(U.READ_FRAMEBUFFER,null),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(N!==0||R.isRenderTargetTexture||ut.has(R)){let Vn=ut.get(R),_n=ut.get(O);et.bindFramebuffer(U.READ_FRAMEBUFFER,jt),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,ne);for(let bn=0;bn<Mt;bn++)ke?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vn.__webglTexture,N,Ft+bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vn.__webglTexture,N),Hn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_n.__webglTexture,nt,De+bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_n.__webglTexture,nt),N!==0?U.blitFramebuffer(Ht,bt,vt,Et,ie,xe,vt,Et,U.COLOR_BUFFER_BIT,U.NEAREST):Hn?U.copyTexSubImage3D(ve,nt,ie,xe,De+bn,Ht,bt,vt,Et):U.copyTexSubImage2D(ve,nt,ie,xe,Ht,bt,vt,Et);et.bindFramebuffer(U.READ_FRAMEBUFFER,null),et.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Hn?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(ve,nt,ie,xe,De,vt,Et,Mt,ce,Vt,Ee.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(ve,nt,ie,xe,De,vt,Et,Mt,ce,Ee.data):U.texSubImage3D(ve,nt,ie,xe,De,vt,Et,Mt,ce,Vt,Ee):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,nt,ie,xe,vt,Et,ce,Vt,Ee.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,nt,ie,xe,Ee.width,Ee.height,ce,Ee.data):U.texSubImage2D(U.TEXTURE_2D,nt,ie,xe,vt,Et,ce,Vt,Ee);U.pixelStorei(U.UNPACK_ROW_LENGTH,de),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,cn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ui),U.pixelStorei(U.UNPACK_SKIP_ROWS,Pn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Or),nt===0&&O.generateMipmaps&&U.generateMipmap(ve),et.unbindTexture()},this.initRenderTarget=function(R){ut.get(R).__webglFramebuffer===void 0&&dt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?dt.setTextureCube(R,0):R.isData3DTexture?dt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?dt.setTexture2DArray(R,0):dt.setTexture2D(R,0),et.unbindTexture()},this.resetState=function(){w=0,A=0,S=null,et.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var pf={type:"change"},jh={type:"start"},gf={type:"end"},ac=new ps,mf=new vn,mv=Math.cos(70*pr.DEG2RAD),Ke=new L,An=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jh=1e-6,lc=class extends Po{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:mi.ROTATE,MIDDLE:mi.DOLLY,RIGHT:mi.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new dn,this._lastTargetPosition=new L,this._quat=new dn().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pi,this._sphericalDelta=new pi,this._scale=1,this._panOffset=new L,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new L,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_v.bind(this),this._onPointerDown=gv.bind(this),this._onPointerUp=xv.bind(this),this._onContextMenu=Ev.bind(this),this._onMouseWheel=Mv.bind(this),this._onKeyDown=bv.bind(this),this._onTouchStart=Sv.bind(this),this._onTouchMove=wv.bind(this),this._onMouseDown=vv.bind(this),this._onMouseMove=yv.bind(this),this._interceptControlDown=Tv.bind(this),this._interceptControlUp=Av.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pf),this.update(),this.state=Le.NONE}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=An:n>Math.PI&&(n-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ke.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ac.origin.copy(this.object.position),ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ac.direction))<mv?this.object.lookAt(this.target):(mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ac.intersectPlane(mf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jh||this._lastTargetPosition.distanceToSquared(this.target)>Jh?(this.dispatchEvent(pf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?An/60*this.autoRotateSpeed*t:An/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ke.copy(s).sub(this.target);let r=Ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function gv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _v(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gf),this.state=Le.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case mi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Le.DOLLY;break;case mi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Le.ROTATE}break;case mi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(jh)}function yv(i){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Mv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(i.preventDefault(),this.dispatchEvent(jh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(gf))}function bv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Le.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Le.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(jh)}function wv(i){switch(this._trackPointer(i),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Le.NONE}}function Ev(i){this.enabled!==!1&&i.preventDefault()}function Tv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Av(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rv=new ys(-1,1,1,-1,0,1),Qh=class extends Oe{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},Cv=new Qh,ts=class{constructor(t){this._mesh=new Nt(Cv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Rv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var cc=class extends On{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=li.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zo=class extends On{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hc=class extends On{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var uc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cc(vr),this.copyPass.material.blending=ri,this.clock=new Io}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zo!==void 0&&(o instanceof zo?n=!0:o instanceof hc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dc=class extends On{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var _f={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class i extends On{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,o,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new en(r,o,{type:Tn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new en(r,o,{type:Tn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=_f;this.highPassUniforms=li.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=li.clone(vr.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,blending:Lo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new Un,this._fsQuad=new ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};yr.BlurDirectionX=new lt(1,0);yr.BlurDirectionY=new lt(0,1);var Ho={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fc=class extends On{constructor(){super(),this.uniforms=li.clone(Ho.uniforms),this.material=new To({name:Ho.name,uniforms:this.uniforms,vertexShader:Ho.vertexShader,fragmentShader:Ho.fragmentShader}),this._fsQuad=new ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var we={uTime:{value:0},uDefAmp:{value:0},uSpanA:{value:-50},uSpanB:{value:50},uSpans:{value:1},uShake:{value:0},uGlowColor:{value:new St(1,.1,.05)},uGlow:{value:0},uScanX:{value:-1e5},uScanColor:{value:new St(.25,.85,1)},uScanWidth:{value:4},uViz:{value:0},uReveal:{value:1e5},uInflate:{value:.4},uStressScale:{value:.6}};function xf(i){let t=we,e=t.uSpanA.value,n=t.uSpanB.value,s=(i-e)/(n-e);if(s<=0||s>=1)return 0;let r=s*t.uSpans.value;return t.uDefAmp.value*Math.sin(Math.PI*(r-Math.floor(r)))}var vf=`
uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake;
varying vec3 vBWorld;
varying float vObjY;
float bSpanT(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`,yf=`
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
`,Iv=`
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
`,Pv=`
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
`,Lv=`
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
`,Dv={c:-1,t:1,b:2,n:0},Mf=new Ne({uniforms:we,transparent:!0,depthWrite:!1,blending:Ii,vertexShader:`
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
    }`}),bf=(()=>{let i=new lr({depthPacking:tc});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,we),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+vf).replace("#include <project_vertex>",yf),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uReveal;
varying vec3 vBWorld;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`)},i.customProgramCacheKey=()=>"bridge-depth-v1",i})();function Bn(i={}){let t=new He({color:i.color??13421772,metalness:i.metalness??.2,roughness:i.roughness??.6,map:i.map||null,side:i.side??ni});t.userData.bridge=!0;let e={uStressBase:{value:i.sb??.3},uStressPeak:{value:i.sp??.6},uRole:{value:Dv[i.role??"n"]},uHalfH:{value:i.halfH??1}};return t.userData.local=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,we,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+vf).replace("#include <project_vertex>",yf),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Iv).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`).replace("#include <color_fragment>",Pv).replace("#include <emissivemap_fragment>",Lv)},t.customProgramCacheKey=()=>"bridge-v1",t}var Ve={now:0,frame:0},pc=[],tu=new Set;function ae(i){return new Promise(t=>pc.push({t:Ve.now+Math.max(0,i),resolve:t}))}var Mn={linear:i=>i,inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,out:i=>1-Math.pow(1-i,3),in:i=>i*i*i,outBack:i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)};function Je(i,t,e=Mn.inOut){return new Promise(n=>{let s={start:Ve.now,duration:Math.max(1e-4,i),fn:t,easing:e,resolve:n};tu.add(s),t(e(0))})}function eu(i){Ve.now+=i,Ve.frame++;for(let t of[...tu]){let e=Math.min(1,(Ve.now-t.start)/t.duration);t.fn(t.easing(e)),e>=1&&(tu.delete(t),t.resolve())}for(let t=pc.length-1;t>=0;t--)pc[t].t<=Ve.now&&pc.splice(t,1)[0].resolve()}var mc=class{constructor(t,{quality:e="high"}={}){this.canvas=t;let n=this.renderer=new rc({canvas:t,antialias:!1,powerPreference:"high-performance"});this.quality=e==="high"?1:0,n.setPixelRatio(this.pixelRatio()),n.shadowMap.enabled=!0,n.shadowMap.type=el,n.toneMapping=hr,n.toneMappingExposure=.6,n.outputColorSpace=rn,this.camera=new $e(42,16/9,.5,12e3),this.camera.position.set(80,40,80),this.target=new L,this.controls=new lc(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.enabled=!1,this.controls.addEventListener("start",()=>{this.userControl=!0});let s=this.controls._rotateUp.bind(this.controls);this.controls._rotateUp=o=>s(this.invertY?-o:o),this.invertY=!1,this.autoRotate=!0,this.shadowSize=2048;let r=new lt;n.getDrawingBufferSize(r),this.rt=new en(r.x||1,r.y||1,{type:Tn,samples:4}),this.composer=new uc(n,this.rt),this.renderPass=new dc(new si,this.camera),this.bloom=new yr(new lt(256,256),.6,.5,2.6),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(new fc),this.world=null,this.orbitSpeed=0,this.shift=0,this.shiftTarget=0,this.shiftY=0,this.shiftYTarget=0,this.sway=null,this.userControl=!1,this.flying=!1,this.flySeq=0,this.resize(),window.addEventListener("resize",()=>this.resize())}pixelRatio(){let t=window.devicePixelRatio||1;return[Math.min(t,1.5)*.75,Math.min(t,1.5),Math.min(t*1.5,2)][this.quality]}configure({quality:t,samples:e,shadowSize:n,autoRotate:s,rotateButton:r,panButton:o,sensitivity:a,invertY:c}){let l=mi,h=this.controls;h.mouseButtons={LEFT:null,MIDDLE:l.DOLLY,RIGHT:null},h.mouseButtons[r==="right"?"RIGHT":"LEFT"]=l.ROTATE,h.mouseButtons[o==="middle"?"MIDDLE":r==="right"?"LEFT":"RIGHT"]=l.PAN,h.rotateSpeed=.4+a,h.panSpeed=.4+a,h.zoomSpeed=.4+a,this.invertY=c,this.autoRotate=s,t!==this.quality&&(this.quality=t,this.renderer.setPixelRatio(this.pixelRatio()),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.resize());for(let u of[this.composer.renderTarget1,this.composer.renderTarget2])u.samples!==e&&(u.samples=e,u.dispose());n!==this.shadowSize&&(this.shadowSize=n,this.applyShadows())}applyShadows(){this.world?.scene.traverse(t=>{!t.isLight||!t.castShadow||t.shadow.mapSize.x===this.shadowSize||(t.shadow.mapSize.set(this.shadowSize,this.shadowSize),t.shadow.map?.dispose(),t.shadow.map=null)})}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.camera.aspect=t/e,this.applyShift()}applyShift(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;Math.abs(this.shift)<.5&&Math.abs(this.shiftY)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(t,e,-this.shift,this.shiftY,t,e),this.camera.updateProjectionMatrix()}setShift(t,e=0){this.shiftTarget=t,this.shiftYTarget=e}snapShift(){this.shift=this.shiftTarget,this.shiftY=this.shiftYTarget,this.applyShift()}setWorld(t,{pos:e,target:n}={}){this.world=t,this.renderPass.scene=t.scene,this.renderer.toneMappingExposure=t.exposure??.6,t.applySpan?.(),this.applyShadows(),this.jumpTo(e||t.cam.pos,n||t.cam.target)}jumpTo(t,e){this.flySeq++,this.flying=!1,this.camera.position.copy(t),this.target.copy(e),this.controls.target.copy(e),this.camera.lookAt(e),this.userControl=!1,this.sway&&(this.sway.base=null)}flyTo(t,e,n=2,s=Mn.inOut){let r=this.camera.position.clone(),o=this.target.clone(),a=t.clone(),c=e.clone(),l=new pi().setFromVector3(r.clone().sub(o)),h=new pi().setFromVector3(a.clone().sub(c)),u=h.theta-l.theta;u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2);let d=++this.flySeq;return this.flying=!0,this.userControl=!1,this.sway&&(this.sway.base=null),Je(n,p=>{if(d!==this.flySeq)return;this.target.lerpVectors(o,c,p);let g=new pi(l.radius+(h.radius-l.radius)*p,l.phi+(h.phi-l.phi)*p,l.theta+u*p);this.camera.position.setFromSpherical(g).add(this.target),this.controls.target.copy(this.target),this.camera.lookAt(this.target),p>=1&&(this.flying=!1)},s)}setOrbit(t){this.orbitSpeed=t,t&&(this.sway=null)}setSway(t,e=40){this.sway=t?{amp:t,period:e,t:0,base:null}:null,t&&(this.orbitSpeed=0)}setInteractive(t){this.controls.enabled=t,t||(this.userControl=!1)}setLimits({pos:t=this.camera.position,target:e=this.target,arc:n=0,radius:s=1/0}={}){let r=this.controls,o=t.clone().sub(e),a=o.length();r.minDistance=a*.3,r.maxDistance=a*2.2;let c=Math.atan2(o.x,o.z);r.minAzimuthAngle=n?c-n:-1/0,r.maxAzimuthAngle=n?c+n:1/0,r.cursor.copy(e),r.maxTargetRadius=s}step(t,e,n=!0){if(we.uTime.value=e,Math.abs(this.shiftTarget-this.shift)>.3||Math.abs(this.shiftYTarget-this.shiftY)>.3){let s=Math.min(1,t*6);this.shift+=(this.shiftTarget-this.shift)*s,this.shiftY+=(this.shiftYTarget-this.shiftY)*s,this.applyShift()}if(this.world&&this.world.update(t,e),this.sway&&this.autoRotate&&!this.flying&&!this.userControl){let s=this.sway;s.base||(s.base=this.camera.position.clone().sub(this.target),s.t=0),s.t+=t;let r=s.base.clone().applyAxisAngle(new L(0,1,0),s.amp*Math.sin(2*Math.PI*s.t/s.period));this.camera.position.copy(this.target).add(r),this.camera.lookAt(this.target)}if(this.orbitSpeed&&this.autoRotate&&!this.flying&&!this.userControl){let s=this.camera.position.clone().sub(this.target);s.applyAxisAngle(new L(0,1,0),this.orbitSpeed*t),this.camera.position.copy(this.target).add(s),this.camera.lookAt(this.target)}if(this.controls.enabled&&!this.flying){this.controls.update(),this.target.copy(this.controls.target);let s=this.world?.heightAt?.(this.camera.position.x,this.camera.position.z);s!==void 0&&this.camera.position.y<s+4&&(this.camera.position.y=s+4,this.camera.lookAt(this.target))}n&&this.composer.render(t)}};var vi=i=>Math.round(i*100)/100,Xt=(i,t,e,n)=>`M${i} ${t}h${e}v${n}h${-e}z`,gc=(i,t,e,n,s)=>`M${i+s} ${t}h${e-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${n-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${-(e-2*s)}a${s} ${s} 0 0 1 ${-s} ${-s}v${-(n-2*s)}a${s} ${s} 0 0 1 ${s} ${-s}z`,nn=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0z`,Uv=(i,t=4,e=44,n=2.4,s=4)=>{let r=`M${t} ${i}`;for(let o=t,a=0;o<e-.01;o+=s,a++)r+=`q${s/2} ${a%2?n:-n} ${s} 0`;return r},Pe=i=>`<path fill-rule="evenodd" d="${i}"/>`,Be=(i,t=2)=>`<path d="${i}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,wf=(i,t=4,e=44,n=3,s=2.4,r=4)=>Be(Uv(i,t,e,s,r),n),Nv={home:'<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.7h4.6v-5.6h3.8v5.6h4.6V9"/>',map:'<path d="M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"/><path d="M9 4.5v13M15 6.6v13"/>',library:'<rect x="3.5" y="4.5" width="4" height="15"/><rect x="9" y="4.5" width="4" height="15"/><path d="m14.6 5.9 3.9-1.1 3.6 13.4-3.9 1.1z"/><path d="M3.5 8.5h4M9 8.5h4"/>',book:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/>',settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10 8.3 5.6 3.7-5.6 3.7z" fill="currentColor"/>',pause:'<rect x="6.5" y="5.5" width="3.5" height="13"/><rect x="14" y="5.5" width="3.5" height="13"/>',rewind:'<path d="M11.5 6.5 4.5 12l7 5.5zM19.5 6.5 12.5 12l7 5.5z"/>',forward:'<path d="m12.5 6.5 7 5.5-7 5.5zM4.5 6.5l7 5.5-7 5.5z"/>',back:'<path d="M19 12H5.5M11 6l-6 6 6 6"/>',next:'<path d="M5 12h13.5M13 6l6 6-6 6"/>',exit:'<path d="M10.5 4.5h-6v15h6"/><path d="M9.5 12h11M16.5 8l4 4-4 4"/>',menu:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',"caret-down":'<path d="M7 9.5h10L12 15.5z" fill="currentColor"/>',checkbox:'<rect x="4.5" y="4.5" width="15" height="15"/>',"checkbox-on":'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.7 3.7h16.6v16.6H3.7zm3.6 8.6 1.6-1.6 2.3 2.3 4.9-4.9 1.6 1.6-6.5 6.5z"/>',radio:'<circle cx="12" cy="12" r="8"/>',"radio-on":'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',calc:'<rect x="5" y="2.8" width="14" height="18.4" rx="1.5"/><rect x="8" y="5.8" width="8" height="3.6"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.6h.01M12 16.6h.01M15.5 16.6h.01" stroke-width="2.6"/>',check:'<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',warning:'<path d="M12 3.6 2.8 19.6h18.4z"/><path d="M12 9.5v4.6M12 16.9h.01"/>',fail:'<path d="M8.1 3h7.8L21 8.1v7.8L15.9 21H8.1L3 15.9V8.1z"/><path d="m9 9 6 6M15 9l-6 6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 3 3 5.4-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',star:'<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',wind:'<path d="M3 9h11.5a2.8 2.8 0 1 0-2.8-2.8M3 13h15.5a2.8 2.8 0 1 1-2.8 2.8M3 17h7"/>',quake:'<path d="M2.5 12h3.5l2-5 3 11 2.6-8 1.8 4H21.5"/>',flow:'<path d="M3 9c2 0 2-1.6 4-1.6S9 9 11 9s2-1.6 4-1.6S17 9 19 9"/><path d="M3 14c2 0 2-1.6 4-1.6S9 14 11 14s2-1.6 4-1.6S17 14 19 14"/><path d="m18 16.5 3 2-3 2"/><path d="M3 18.5h18"/>',span:'<path d="M3 6v12M21 6v12M6 12h12M8.6 9.2 5.8 12l2.8 2.8M15.4 9.2l2.8 2.8-2.8 2.8"/>',height:'<path d="M6 3h12M6 21h12M12 6v12M9.2 8.6 12 5.8l2.8 2.8M9.2 15.4 12 18.2l2.8-2.8"/>',ground:'<path d="M3 7.5h18M3 12h18M3 16.5h18"/><path d="M6 7.5v4.5M11 12v4.5M16 7.5v4.5M8 16.5v4M18 16.5v4"/>',ship:'<path d="M3 15.5h18l-2.4 4.2H5.4z"/><path d="M6 15.5V11h12v4.5M9 11V7.5h5V11M11.5 7.5V4"/>',pier:'<path d="M3 7h18M7 7v11M17 7v11M4 20h6M14 20h6"/>',cost:'<circle cx="12" cy="12" r="9"/><path d="M10 17V7.5h3.2a2.6 2.6 0 0 1 0 5.2H8.5M8.5 15h5"/>',stress:'<rect x="3" y="4" width="18" height="16"/><path d="M3 15c4 0 4-6 9-6s5 6 9 6"/><path d="M7.5 4v16M12 4v16M16.5 4v16" stroke-width="1" opacity=".55"/>',forces:'<path d="M2.5 12h5M7.5 12 5 9.5M7.5 12 5 14.5M21.5 12h-5M16.5 12l2.5-2.5M16.5 12l2.5 2.5"/><rect x="9" y="9.5" width="6" height="5"/>',orbit:'<ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><path d="m17.6 5.2 2.8 3-3.8.9"/><circle cx="12" cy="12" r="2"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',hint:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.4V16h5v-.8c0-1 .3-1.8 1.1-2.4A6 6 0 0 0 12 3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',layers:'<path d="m12 3.5 9 4.6-9 4.6-9-4.6z"/><path d="m3 12.2 9 4.6 9-4.6M3 16.2l9 4.6 9-4.6"/>',graph:'<path d="M3.5 20.5h17M5.5 17l4-5 3.5 3 5.5-8"/><path d="M15 7h3.5v3.5"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',chevron:'<path d="m9 6 6 6-6 6"/>',lock:'<rect x="5" y="10.5" width="14" height="10"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',trophy:'<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>'},Sf=(i,t,e=1)=>{let n=p=>vi(p*e),s=n(3.7),r=nn(i,vi(t+s),s),o=vi(t+n(9)),a=vi(t+n(22)),c=vi(t+n(36)),l=n(4.6),h=n(2.6),u=n(.85),d=`M${vi(i-l)} ${vi(o+h)}a${h} ${h} 0 0 1 ${h} ${-h}h${vi(2*l-2*h)}a${h} ${h} 0 0 1 ${h} ${h}V${a}h${n(-.4)}V${c}h${n(-3.3)}V${vi(a+n(1.5))}h${vi(-2*u)}V${c}h${n(-3.3)}V${a}h${n(-.4)}z`;return r+d},yi=i=>`<g transform="translate(0 4)">${i}</g>`,Fi=Be("M2 25.5h5l3.2 10.5M46 25.5h-5l-3.2 10.5",1.5)+Be("M10.2 36h27.6",1.5)+wf(31.5,11.5,36.5,1.2,.8,2.5),Ef={"br-beam":yi(Fi+Pe(Xt(5,22,38,2.4)+Xt(16.6,24.4,2,11.6)+Xt(29.4,24.4,2,11.6))),"br-truss":yi(Fi+Pe(Xt(5,22,38,2.4))+Be("M6.5 22 11.5 11h25l5 11",2)+Be("M11.5 11 16.5 22 21.5 11 26.5 22 31.5 11 36.5 22M16.5 11v11M21.5 11v11M26.5 11v11M31.5 11v11",1.2)),"br-cantilever":yi(Fi+Pe(Xt(5,22,38,2.4)+Xt(14,24.4,2.2,11.6)+Xt(31.8,24.4,2.2,11.6))+Be("M5.5 22 15 7.5 24 19.5 33 7.5 42.5 22",2)+Be("M15 7.5V22M33 7.5V22M10 15v7M19.6 14.3V22M28.4 14.3V22M38 15v7",1.2)),"br-frame":yi(Fi+Pe(Xt(5,22,38,2.4)+"M14.5 24.4h6l-1.5 2.2h-3zM27.5 24.4h6l-1.5 2.2h-3z")+Be("M10.6 34.5 17.3 25.5M37.4 34.5 30.7 25.5",2.4)),"br-arch":yi(Fi+Pe(Xt(5,22,38,2.4))+Be("M10 34Q24 14 38 34",2.4)+Be("M13.5 29.63V24M17 26.5V24M31 26.5V24M34.5 29.62V24",1.3)),"br-tiedarch":yi(Fi+Pe(Xt(5,22,38,2.4))+Be("M7 22Q24 -6 41 22",2.2)+Be("M12 14.98V22M16 11.1V22M20 8.78V22M24 8V22M28 8.78V22M32 11.1V22M36 14.98V22",1.2)),"br-suspension":yi(Fi+Pe(Xt(5,22,38,2.4))+Be("M13 5v31M35 5v31",2.2)+Be("M3 21.5 13 7Q24 33 35 7l10 14.5",1.8)+Be("M16.5 13.96V22M20 18.28V22M28 18.28V22M31.5 13.96V22",1.1)),"br-cable":yi(Fi+Pe(Xt(5,22,38,2.4))+Be("M15 4v32M33 4v32",2.2)+Be("M15 6 5.5 22M15 8.5 9.5 22M15 6 23 22M15 8.5 20 22M33 6 42.5 22M33 8.5 38.5 22M33 6 25 22M33 8.5 28 22",1.1)),"br-bascule":yi(Fi+Pe(Xt(4,22,10,2.4)+Xt(34,22,10,2.4)+Xt(10.5,24.4,3.5,11.6)+Xt(34,24.4,3.5,11.6))+Be("M14 22.5 21.5 9M34 22.5 26.5 9",2.6)+Be("M7 22v-4.5h3.5V22M41 22v-4.5h-3.5V22",1.3)),"br-pontoon":yi(Be("M2 22.5h5l3.2 13.5M46 22.5h-5l-3.2 13.5",1.5)+Be("M10.2 36h27.6",1.5)+Pe(Xt(9,25.4,30,1.8)+Xt(10,27.6,7.4,2.6)+Xt(20.3,27.6,7.4,2.6)+Xt(30.6,27.6,7.4,2.6))+Be("M6.5 22.5 9.5 26M41.5 22.5 38.5 26",1.6)+wf(31.6,11.5,36.5,1.2,.8,2.5)),"load-ped":Pe(Sf(16.5,5,1)+Sf(32,15,.78))+Be("M21.6 24.5 27.6 27.6",1.8),"load-car":Pe("M4 31v-4.5c0-1.6 1-2.6 2.5-3l5-1 4.7-6.7c.7-1 1.8-1.6 3-1.6H30.5c1.2 0 2.2.5 3 1.3l6.2 6.6 3.3.9c1.3.4 2 1.4 2 2.7V31h-3.5a5.8 5.8 0 0 0-11.5 0H19.2a5.8 5.8 0 0 0-11.5 0zM18.3 21.6 21.2 17h4.5v4.6zM27.8 17h3.1l4.4 4.6h-7.5z"+nn(13.45,31,4.3)+nn(13.45,31,1.5)+nn(35.95,31,4.3)+nn(35.95,31,1.5)),"load-truck":Pe(gc(3,9,27,22.5,1.2)+"M32 15.5h6.2c1.2 0 2.2.6 2.8 1.6l3.6 6.2c.3.6.4 1.2.4 1.8v6.4H32zM34.4 18h3.6l3 5.4h-6.6z"+nn(10,35.8,3.8)+nn(10,35.8,1.3)+nn(19.5,35.8,3.8)+nn(19.5,35.8,1.3)+nn(38.5,35.8,3.8)+nn(38.5,35.8,1.3)),"load-train":Pe("M14 4.5h20c3 0 5 2 5 5V33c0 2.5-1.8 4-4 4H13c-2.2 0-4-1.5-4-4V9.5c0-3 2-5 5-5z"+gc(12.8,9.5,10.4,10.5,1.2)+gc(24.8,9.5,10.4,10.5,1.2)+nn(15.5,29,2.3)+nn(32.5,29,2.3)+Xt(20,28,8,2.2)+"M14.5 38.5h4.3l-3.5 5H11zM33.5 38.5h-4.3l3.5 5H37z"+Xt(5,43.5,38,2.6)),"th-history":Pe("M3 7h42v14h-3.4v-4.4a3 3 0 0 0-6 0V21h-3.6v-4.4a3 3 0 0 0-6 0V21h-4.2v-4.4a3 3 0 0 0-6 0V21H12.4v-4.4a3 3 0 0 0-6 0V21H3zM3 23h42v21h-3.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34A5.2 5.2 0 0 0 6.2 34v10H3z"),"th-types":Pe(Xt(3,6,19,4)+Xt(6.2,12,3.4,9)+Xt(15.4,12,3.4,9)+Xt(26,6,19,3.6)+"M26.5 21.5c1.4-7 4.4-10.6 9-10.6s7.6 3.6 9 10.6h-3.8c-1-4.2-2.6-6.6-5.2-6.6s-4.2 2.4-5.2 6.6z"+Xt(3,36.5,19,3.6)+Xt(26,38,19,3.6))+Pe(Xt(6.2,26.5,3,16)+Xt(15.8,26.5,3,16))+Be("M3.5 33 7.7 27.5Q12.5 40.5 17.3 27.5l4.2 5.5",2.2)+Be("M27.5 38 31 28.5h9l3.5 9.5M31 28.5l4.5 9.5 4.5-9.5",2.8),"th-forces":Pe(Xt(15.5,17.5,17,14)+"M2 23h5.5v-4l6 5.5-6 5.5v-4H2zM46 23h-5.5v-4l-6 5.5 6 5.5v-4h5.5zM22.5 2.5h3v6.5h4l-5.5 6.5L18.5 9h4zM22.5 46.5h3V40h4l-5.5-6.5-5.5 6.5h4z"),"th-loads":Pe("M3 30q21 4.5 42 0v4q-21 4.5-42 0zM6.5 36.5 2.5 43h8zM41.5 36.5l-4 6.5h8zM14 29.5 17 15h14l3 14.5z"+nn(24,10,5)+nn(24,10,2.3)),"th-materials":Pe("M3 6h18v5.5h-6.5v25H21V42H3v-5.5h6.5v-25H3z"+Xt(25,6,9.2,5.9)+Xt(35.8,6,9.2,5.9)+Xt(25,13.5,4.4,5.9)+Xt(31,13.5,8,5.9)+Xt(40.6,13.5,4.4,5.9)+Xt(25,21,9.2,5.9)+Xt(35.8,21,9.2,5.9)+Xt(25,28.5,4.4,5.9)+Xt(31,28.5,8,5.9)+Xt(40.6,28.5,4.4,5.9)+Xt(25,36,9.2,6)+Xt(35.8,36,9.2,6)),"th-calc":Pe("M9 4h20v11h10v29H9zM31 5.5V13h7.5z"+Xt(13.5,9.5,11,2.4)+Xt(13.5,15,11,2.4)+Xt(13.5,20.5,21,2.4)+"M13.5 32 21 39.5 34.5 26l-3-3L21 33.5 16.5 29z"),"set-control":Pe(gc(15,8,18,32,9)+Xt(22.6,12.5,2.8,8)+Xt(15,21.5,18,1.6))+Pe("M2.5 24 9 18.5v11zM45.5 24 39 18.5v11z"),"set-graphics":Pe(Xt(4,7,40,27)+Xt(8,11,32,19))+Pe("M11 27.5l8.5-9.5 6 6.5 4-4.5 7.5 7.5z"+nn(33,15.5,2.4))+Pe("M20 34h8l2 5H18z"+Xt(13,39,22,3)),"set-sound":Pe("M4 18h7.5L22 9.5v29L11.5 30H4z")+Pe(Xt(26.5,20,3.2,8)+Xt(31.8,15,3.2,18)+Xt(37.1,10,3.2,28)+Xt(42.4,17,3.2,14)),"set-about":Pe(nn(24,24,20)+Xt(21.4,20.5,5.2,16)+nn(24,13.5,3.1))},Fv={...Nv,...Ef},Tf=i=>i in Ef;function le(i,t=""){let e=Tf(i);return`<svg class="ic ${e?"ic-game":""} ${t}"${e?"":' fill="none" stroke-width="1.6"'} aria-hidden="true"><use href="#i-${i}"/></svg>`}function Af(){let i=Object.entries(Fv).map(([e,n])=>Tf(e)?`<symbol id="i-${e}" viewBox="0 0 48 48" fill="currentColor" stroke="none">${n}</symbol>`:`<symbol id="i-${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${n}</symbol>`).join(""),t=document.createElement("div");t.style.display="none",t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${i}</svg>`,document.body.prepend(t)}var Vo=`<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <path fill="currentColor" fill-rule="evenodd" d="M13 6.5 16.25 3.5 19.5 6.5V48H13zM44.5 6.5 47.75 3.5 51 6.5V48h-6.5zM14.95 11h2.6v8h-2.6zM46.45 11h2.6v8h-2.6z"/>
  <path fill="currentColor" d="M2 36h60v7H2zM2 48h60v4.5H2zM9 56.5h46V60H9z"/>
  <path fill="none" stroke="currentColor" stroke-width="4.2" stroke-linejoin="round" d="M4 37Q10.5 25 16.25 8Q32 58 47.75 8Q53.5 25 60 37"/>
  <path fill="none" stroke="currentColor" stroke-width="2.2" d="M22.3 23.5v13M27 29.5v7M32 31.5v5M37 29.5v7M41.7 23.5v13"/>
</svg>`;var ci={rock:{name:"\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0441\u043A\u0430\u043B\u0430",acc:"\u0441\u043A\u0430\u043B\u0443"},gravel:{name:"\u041F\u0435\u0441\u043A\u0438 \u0438 \u0433\u0440\u0430\u0432\u0438\u0439",short:"\u043F\u0435\u0441\u043A\u0438",acc:"\u043F\u0435\u0441\u043A\u0438 \u0438 \u0433\u0440\u0430\u0432\u0438\u0439"},clay:{name:"\u0421\u0443\u0433\u043B\u0438\u043D\u043E\u043A",short:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A",acc:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A"},silt:{name:"\u0421\u043B\u0430\u0431\u044B\u0439 \u043F\u043E\u0439\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u043F\u043E\u0439\u043C\u0430",acc:"\u0441\u043B\u0430\u0431\u044B\u0439 \u043F\u043E\u0439\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442"}},nu=[{id:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439",icon:"load-ped"},{id:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0439",icon:"load-train"},{id:"metro",name:"\u041C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442",icon:"load-train"},{id:"auto",name:"\u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0439",icon:"load-car"}],Rf={flow:{speed:1.2,density:.22,lane:1.6}},qn=[{id:"ped",purpose:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u043A\u0430\u043D\u0430\u043B",place:"\u0412\u043E\u0434\u043E\u043E\u0442\u0432\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B",year:2010,icon:"load-ped",difficulty:1,span:42,height:6,flow:.3,wind:20,seismic:0,ground:"gravel",maxPiers:1,fairway:18,waves:.2,load:"ped",ideal:["beam"],brief:"\u0423\u0437\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u041C\u043E\u0441\u043A\u0432\u044B \u043C\u0435\u0436\u0434\u0443 \u0433\u0440\u0430\u043D\u0438\u0442\u043D\u044B\u043C\u0438 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438. \u041F\u043E \u043D\u0435\u043C\u0443 \u0445\u043E\u0434\u044F\u0442 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430 \u2014 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0443 \u0440\u0443\u0441\u043B\u0430 \u043D\u0443\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435 \u043B\u0451\u0433\u043A\u0438\u043C \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C.",loadInfo:"\u0422\u043E\u043B\u043F\u0430 \u2014 400 \u043A\u0433 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B\u0439 \u043C\u0435\u0442\u0440 \u043D\u0430\u0441\u0442\u0438\u043B\u0430 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 1,5 \u043C: q = 400 \xD7 1,5 \xD7 9,81 \u2248 6 \u043A\u041D/\u043C.",real:{name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u0412\u043E\u0434\u043E\u043E\u0442\u0432\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B",year:"1990\u20132000-\u0435",text:"\u0427\u0435\u0440\u0435\u0437 \u0412\u043E\u0434\u043E\u043E\u0442\u0432\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u043E \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u2014 \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041B\u0443\u0436\u043A\u043E\u0432 \u043C\u043E\u0441\u0442 (1994). \u041F\u0440\u043E\u043B\u0451\u0442\u044B \u0437\u0434\u0435\u0441\u044C \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435, \u0430 \u043A\u0430\u0442\u0435\u0440\u0430\u043C \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u044B \u0440\u0443\u0441\u043B\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043B\u043E\u0436\u043D\u044B\u0435 \u0431\u043E\u043B\u044C\u0448\u0435\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u044B\u0435 \u0441\u0445\u0435\u043C\u044B \u043D\u0435 \u043D\u0443\u0436\u043D\u044B."},notes:{truss:"\u0424\u0435\u0440\u043C\u0430 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u2014 \u0434\u043B\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043E\u0432 \u043E\u043D\u0430 \u0438\u0437\u0431\u044B\u0442\u043E\u0447\u043D\u0430 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0432\u0438\u0434 \u043D\u0430 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u0441 \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u043C\u0438 \u043F\u043B\u0435\u0447\u0430\u043C\u0438 \u0434\u043B\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 42 \u043C \u2014 \u043D\u0435\u043E\u043F\u0440\u0430\u0432\u0434\u0430\u043D\u043D\u043E \u0442\u044F\u0436\u0435\u043B\u043E \u0438 \u0434\u043E\u0440\u043E\u0433\u043E.",frame:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u0435\u043D \u0443\u043F\u043E\u0440 \u0432 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435 \u2014 \u044D\u0442\u043E \u0441\u043B\u043E\u0436\u043D\u0435\u0435 \u0438 \u0434\u043E\u0440\u043E\u0436\u0435 \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u0431\u0430\u043B\u043A\u0438.",arch:"\u0410\u0440\u043A\u0430 \u043A\u0440\u0430\u0441\u0438\u0432\u0430, \u043D\u043E \u0434\u043B\u044F 42 \u043C \u0438 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u043D\u0430 \u0434\u043E\u0440\u043E\u0436\u0435 \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u0431\u0430\u043B\u043A\u0438.",tiedarch:"\u0410\u0440\u043A\u0430 \u043D\u0430\u0434 \u043D\u0430\u0441\u0442\u0438\u043B\u043E\u043C \u0434\u043B\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u2014 \u043B\u0438\u0448\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u043B \u0438 \u043B\u0438\u0448\u043D\u0438\u0435 \u0434\u0435\u043D\u044C\u0433\u0438.",suspension:"\u041F\u0438\u043B\u043E\u043D\u044B \u0438 \u0430\u043D\u043A\u0435\u0440\u044B \u0432\u0438\u0441\u044F\u0447\u0435\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0440\u0430\u0434\u0438 42 \u043C \u2014 \u043D\u0435\u043E\u043F\u0440\u0430\u0432\u0434\u0430\u043D\u043D\u043E \u0434\u043E\u0440\u043E\u0433\u043E.",cable:"\u041F\u0438\u043B\u043E\u043D\u044B \u0438 \u0432\u0430\u043D\u0442\u044B \u0440\u0430\u0434\u0438 42 \u043C \u2014 \u043D\u0435\u043E\u043F\u0440\u0430\u0432\u0434\u0430\u043D\u043D\u043E \u0434\u043E\u0440\u043E\u0433\u043E."},reject:{bascule:"\u041F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u043F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C \u2014 \u0440\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0441 \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u0430\u043C\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043D\u0443\u0436\u0435\u043D."},scene:{kind:"canal",span:46,deckY:6.2,waterY:0,bankY:4.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[20,18,68],target:[0,4.5,0]},view:{pos:[180,134,240],target:[0,0,0]}}},{id:"mck",purpose:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u0447\u0435\u0440\u0435\u0437 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443",place:"\u041E\u043A\u0440\u0443\u0436\u043D\u0430\u044F \u0436\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \xB7 1907",year:1907,icon:"load-train",difficulty:2,span:135,height:12,flow:.4,wind:20,seismic:0,ground:"gravel",maxPiers:0,fairway:60,waves:.2,load:"rail",ideal:["tiedarch"],brief:"\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u0430\u044F \u0436\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u0432\u043E\u043A\u0440\u0443\u0433 \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443. \u0420\u0443\u0441\u043B\u043E \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u043E\u0435 \u2014 \u043E\u043F\u043E\u0440\u044B \u0432 \u0432\u043E\u0434\u0443 \u043D\u0435 \u0441\u0442\u0430\u0432\u044F\u0442. \u041F\u0443\u0442\u0438 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0442 \u043A \u0440\u0435\u043A\u0435 \u043F\u043E \u043D\u0435\u0432\u044B\u0441\u043E\u043A\u0438\u043C \u043D\u0430\u0441\u044B\u043F\u044F\u043C, \u0430 \u043F\u043E \u043C\u043E\u0441\u0442\u0443 \u043F\u043E\u0439\u0434\u0443\u0442 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u0433\u0440\u0443\u0437\u043E\u0432\u044B\u0435 \u0441\u043E\u0441\u0442\u0430\u0432\u044B.",task:"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0440\u0443\u0441\u043B\u043E \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 135 \u043C \u0434\u043B\u044F \u0433\u0440\u0443\u0437\u043E\u0432\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432, \u043D\u0435 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044F \u043D\u0430\u0441\u044B\u043F\u0438.",loadInfo:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0441\u043E\u0441\u0442\u0430\u0432 \u043C\u0430\u0441\u0441\u043E\u0439 5 000 \u0442 \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u043E\u043A\u043E\u043B\u043E 1 \u043A\u043C \u043F\u0443\u0442\u0438: q = 5 000 \u0442 \xD7 9,81 / 1 000 \u043C \u2248 49 \u043A\u041D/\u043C. \u041F\u043E\u0435\u0437\u0434 \u0440\u0430\u0441\u043A\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043F\u0440\u043E\u043B\u0451\u0442 \u2014 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1.",real:{name:"\u0410\u043D\u0434\u0440\u0435\u0435\u0432\u0441\u043A\u0438\u0439 \u0438 \u041A\u0440\u0430\u0441\u043D\u043E\u043B\u0443\u0436\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442\u044B",year:"1907",text:"\u041C\u043E\u0441\u0442\u044B \u041E\u043A\u0440\u0443\u0436\u043D\u043E\u0439 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0433\u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0430 \u041B. \u0414. \u041F\u0440\u043E\u0441\u043A\u0443\u0440\u044F\u043A\u043E\u0432\u0430 \u0438 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440\u0430 \u0410. \u041D. \u041F\u043E\u043C\u0435\u0440\u0430\u043D\u0446\u0435\u0432\u0430: \u0440\u0443\u0441\u043B\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u043B\u0430 \u0441\u0435\u0440\u043F\u043E\u0432\u0438\u0434\u043D\u0430\u044F \u0441\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 135 \u043C, \u043F\u043E\u0434\u043D\u044F\u0442\u0430\u044F \u043D\u0430\u0434 \u043F\u0443\u0442\u044F\u043C\u0438. \u0412 1999\u20132001 \u0433\u043E\u0434\u0430\u0445 \u0441\u0442\u0430\u0440\u044B\u0435 \u0430\u0440\u043A\u0438 \u0437\u0430\u043C\u0435\u043D\u0438\u043B\u0438 \u043D\u043E\u0432\u044B\u043C\u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438, \u0430 \u0441\u0430\u043C\u0438 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0432\u0435\u0437\u043B\u0438 \u043F\u043E \u0440\u0435\u043A\u0435 \u043D\u0430 \u0431\u0430\u0440\u0436\u0430\u0445: \u0438\u0437 \u0410\u043D\u0434\u0440\u0435\u0435\u0432\u0441\u043A\u043E\u0439 \u0441\u0434\u0435\u043B\u0430\u043B\u0438 \u041F\u0443\u0448\u043A\u0438\u043D\u0441\u043A\u0438\u0439 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439 \u043C\u043E\u0441\u0442, \u0438\u0437 \u041A\u0440\u0430\u0441\u043D\u043E\u043B\u0443\u0436\u0441\u043A\u043E\u0439 \u2014 \u043C\u043E\u0441\u0442 \u0411\u043E\u0433\u0434\u0430\u043D\u0430 \u0425\u043C\u0435\u043B\u044C\u043D\u0438\u0446\u043A\u043E\u0433\u043E \u0443 \u041A\u0438\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u0432\u043E\u043A\u0437\u0430\u043B\u0430."},notes:{truss:"\u0424\u0435\u0440\u043C\u0430 \u043D\u0430 135 \u043C \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043F\u043E\u0447\u0442\u0438 \u043D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435: \u0434\u043B\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u0442\u0430\u043A\u043E\u0439 \u0434\u043B\u0438\u043D\u044B \u043E\u043D\u0430 \u0442\u044F\u0436\u0435\u043B\u0435\u0435 \u0438 \u0432\u044B\u0448\u0435 \u0430\u0440\u043A\u0438.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u043E\u0439 \u0444\u0435\u0440\u043C\u0435 \u043D\u0443\u0436\u043D\u044B \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u0435 \u043F\u043B\u0435\u0447\u0438 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430\u0445 \u2014 \u043C\u043E\u0441\u0442 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u0438\u043D\u043D\u0435\u0435, \u0442\u044F\u0436\u0435\u043B\u0435\u0435 \u0438 \u0434\u043E\u0440\u043E\u0436\u0435.",frame:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u0443\u043F\u043E\u0440 \u0432 \u0431\u0435\u0440\u0435\u0433\u0430 \u0438 \u043C\u0435\u0441\u0442\u043E \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u2014 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0442\u044C \u043D\u0430\u0441\u044B\u043F\u0438.",arch:"\u0410\u0440\u043A\u0435 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443 \u043D\u0443\u0436\u043D\u043E \u043C\u0435\u0441\u0442\u043E \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C: \u043D\u0430\u0441\u044B\u043F\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0433\u0438 \u043D\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0430\u0445 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0442\u044C \u043D\u0430 \u0434\u0435\u0441\u044F\u0442\u043E\u043A \u043C\u0435\u0442\u0440\u043E\u0432."},reject:{bascule:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u043B \u0431\u044B \u043F\u043E\u0435\u0437\u0434\u0430 \u043A\u043E\u043B\u044C\u0446\u0430 \u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u043C \u043F\u0440\u043E\u0445\u043E\u0434\u0435 \u0441\u0443\u0434\u043D\u0430."},scene:{kind:"river",look:Rf,span:72,deckY:13,waterY:0,bankY:9,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[48,34,92],target:[0,6,0]},view:{pos:[232,174,290],target:[0,2,0]}}},{id:"luzhniki",purpose:"metro",name:"\u041C\u0435\u0442\u0440\u043E \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 \u043D\u0430 \u043E\u0434\u043D\u043E\u043C \u043C\u043E\u0441\u0442\u0443",place:"\u041B\u0443\u0436\u043D\u0438\u043A\u0438 \u2014 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B \xB7 1958",year:1958,icon:"load-train",difficulty:3,span:108,height:15,flow:.4,wind:20,seismic:0,ground:"gravel",maxPiers:0,fairway:60,waves:.2,load:"metro",ideal:["arch"],brief:"\u041B\u0438\u043D\u0438\u044F \u043C\u0435\u0442\u0440\u043E \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437-\u043F\u043E\u0434 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B\u0445 \u0433\u043E\u0440 \u0438 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443 \u0443 \u041B\u0443\u0436\u043D\u0438\u043A\u043E\u0432. \u041D\u0430\u0434 \u043C\u0435\u0442\u0440\u043E \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u2014 \u043C\u043E\u0441\u0442 \u043D\u0443\u0436\u0435\u043D \u0434\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u044B\u0439. \u0420\u0443\u0441\u043B\u043E \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u043E\u0435.",task:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u043C\u0435\u0442\u0440\u043E \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u0440\u0435\u043A\u0443 \u043D\u0430 \u0434\u0432\u0443\u0445 \u044F\u0440\u0443\u0441\u0430\u0445 \u043E\u0434\u043D\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430.",loadInfo:"\u041C\u0435\u0442\u0440\u043E\u043F\u043E\u0435\u0437\u0434 \u0438\u0437 8 \u0432\u0430\u0433\u043E\u043D\u043E\u0432 \u2248 400 \u0442 \u043D\u0430 160 \u043C \u043F\u0443\u0442\u0438 (25 \u043A\u041D/\u043C) \u0438 \u043F\u043E\u0442\u043E\u043A \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439 \u043D\u0430 \u0432\u0435\u0440\u0445\u043D\u0435\u043C \u044F\u0440\u0443\u0441\u0435 (\u2248 15 \u043A\u041D/\u043C): q \u2248 40 \u043A\u041D/\u043C, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1.",real:{name:"\u041B\u0443\u0436\u043D\u0435\u0446\u043A\u0438\u0439 \u043C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442",year:"1958",text:"\u0414\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u044B\u0439 \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442: \u043D\u0430\u0432\u0435\u0440\u0445\u0443 \u2014 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438, \u0432\u043D\u0438\u0437\u0443 \u2014 \u043C\u0435\u0442\u0440\u043E \u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F \xAB\u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B\xBB \u0441 \u0441\u0430\u043C\u043E\u0439 \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u043E\u0439 \u043C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E \u043C\u0435\u0442\u0440\u043E (282 \u043C). \u0413\u043B\u0430\u0432\u043D\u0430\u044F \u0430\u0440\u043A\u0430 \u2014 108 \u043C. \u041F\u0440\u0438 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0435 \u0431\u0435\u0442\u043E\u043D \u0434\u043B\u044F \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F \u0442\u0432\u0435\u0440\u0434\u0435\u043D\u0438\u044F \u0441\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u043B\u0438 \u0441 \u0434\u043E\u0431\u0430\u0432\u043A\u043E\u0439 \u0441\u043E\u043B\u0438 \u2014 \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0430 \u0431\u044B\u0441\u0442\u0440\u043E \u0437\u0430\u0440\u0436\u0430\u0432\u0435\u043B\u0430, \u0438 \u0432 1980-\u0445 \u043C\u043E\u0441\u0442 \u0437\u0430\u043A\u0440\u044B\u043B\u0438 \u043D\u0430 \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E; \u0441\u0442\u0430\u043D\u0446\u0438\u044E \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u0437\u0430\u043D\u043E\u0432\u043E \u0432 2002 \u0433\u043E\u0434\u0443."},notes:{truss:"\u0414\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430, \u043D\u043E \u0441\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0440\u0435\u0448\u0451\u0442\u043A\u0430 \u0437\u0430\u0441\u043B\u043E\u043D\u0438\u043B\u0430 \u0431\u044B \u041B\u0443\u0436\u043D\u0438\u043A\u0438 \u0438 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B \u2014 \u0430\u0440\u043A\u0430 \u043F\u043E\u0434 \u043D\u0430\u0441\u0442\u0438\u043B\u043E\u043C \u043B\u0435\u0433\u0447\u0435 \u0432\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u043F\u0435\u0439\u0437\u0430\u0436.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u0434\u043B\u044F 108 \u043C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u0435\u0435 \u0430\u0440\u043A\u0438 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0432\u0438\u0434 \u043D\u0430 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B.",tiedarch:"\u0410\u0440\u043A\u0430 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u0437\u0434\u043E\u043C \u0437\u0430\u043D\u044F\u043B\u0430 \u0431\u044B \u043C\u0435\u0441\u0442\u043E \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u044F\u0440\u0443\u0441\u0430: \u043C\u0435\u0442\u0440\u043E \u0438 \u0434\u043E\u0440\u043E\u0433\u0443 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u0440\u0430\u0437\u043D\u043E\u0441\u0438\u0442\u044C \u043F\u043E \u0432\u044B\u0441\u043E\u0442\u0435 \u0435\u0449\u0451 \u0441\u0438\u043B\u044C\u043D\u0435\u0435.",cable:"\u0412\u0430\u043D\u0442\u043E\u0432\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0433\u0438\u0431\u0447\u0435 \u0430\u0440\u043A\u0438, \u0430 \u043F\u043E\u0435\u0437\u0434\u0430 \u043C\u0435\u0442\u0440\u043E \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0436\u0451\u0441\u0442\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430; \u0432 1958 \u0433\u043E\u0434\u0443 \u0442\u0430\u043A\u0438\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u0432 \u041C\u043E\u0441\u043A\u0432\u0435 \u0435\u0449\u0451 \u043D\u0435 \u0441\u0442\u0440\u043E\u0438\u043B\u0438."},reject:{bascule:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0441 \u043B\u0438\u043D\u0438\u0435\u0439 \u043C\u0435\u0442\u0440\u043E \u2014 \u043A\u0430\u0436\u0434\u0430\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u043B\u0430 \u0431\u044B \u043F\u043E\u0435\u0437\u0434\u0430."},scene:{kind:"river",look:Rf,span:84,deckY:16.6,waterY:0,bankY:12.55,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[56,42,108],target:[0,8,0]},view:{pos:[262,196,330],target:[0,4,0]}}},{id:"krymsky",purpose:"auto",name:"\u0421\u0430\u0434\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0447\u0435\u0440\u0435\u0437 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443",place:"\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u0432\u0430\u043B \xB7 1938",year:1938,icon:"load-car",difficulty:3,span:168,height:10,flow:.4,wind:22,seismic:0,ground:"gravel",maxPiers:0,fairway:100,waves:.3,load:"trucks",ideal:["suspension"],brief:"\u0412 1930-\u0445 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443 \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u0434\u043B\u044F \u043A\u0440\u0443\u043F\u043D\u044B\u0445 \u0441\u0443\u0434\u043E\u0432 \u2014 \u043C\u043E\u0441\u0442\u044B \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u043F\u0435\u0440\u0435\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u043B\u0438 \u0441 \u0431\u043E\u043B\u044C\u0448\u0438\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u043C\u0438. \u0421\u0430\u0434\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0434\u043E\u043B\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u0440\u0435\u043A\u0443 \u0443 \u041A\u0440\u044B\u043C\u0441\u043A\u043E\u0433\u043E \u0432\u0430\u043B\u0430 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C, \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435, \u0430 \u043F\u0440\u043E\u0435\u0437\u0436\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u2014 \u043E\u0441\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0435\u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438.",task:"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0440\u0443\u0441\u043B\u043E 168 \u043C \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0441 \u043D\u0438\u0437\u043A\u043E\u0439 \u043F\u0440\u043E\u0435\u0437\u0436\u0435\u0439 \u0447\u0430\u0441\u0442\u044C\u044E \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",loadInfo:"\u041F\u043E\u0442\u043E\u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u043F\u043E 30 \u0442 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 20 \u043C \u0432 \u0434\u0432\u0443\u0445 \u043F\u043E\u043B\u043E\u0441\u0430\u0445: q = 2 \xD7 30 \u0442 \xD7 9,81 / 20 \u043C \u2248 30 \u043A\u041D/\u043C.",real:{name:"\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",year:"1938",text:"\u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u041C\u043E\u0441\u043A\u0432\u044B: \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0446\u0435\u043F\u0438 \u043F\u0435\u0440\u0435\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B-\u043F\u043E\u0440\u0442\u0430\u043B\u044B, \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u2014 168 \u043C \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435, \u0430 \u043F\u0440\u043E\u0435\u0437\u0436\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0435\u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438. \u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440 \u2014 \u0410. \u0412. \u0412\u043B\u0430\u0441\u043E\u0432. \u041C\u043E\u0441\u0442 \u0432\u0435\u0434\u0451\u0442 \u043A \u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u043F\u0430\u0440\u043A\u0443 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u044B \u0438 \u043E\u0442\u0434\u044B\u0445\u0430."},notes:{cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u043D\u0430 168 \u043C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u0430: \u0440\u0435\u0448\u0451\u0442\u043A\u0430 \u0432\u044B\u0441\u043E\u0442\u043E\u0439 \u0441 \u0434\u043E\u043C \u0437\u0430\u0441\u043B\u043E\u043D\u0438\u043B\u0430 \u0431\u044B \u0432\u0438\u0434 \u043D\u0430 \u0446\u0435\u043D\u0442\u0440.",arch:"\u0410\u0440\u043A\u0435 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443 \u043D\u0443\u0436\u0435\u043D \u043F\u043E\u0434\u044A\u0451\u043C \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u2014 \u043F\u0440\u043E\u0435\u0437\u0436\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0421\u0430\u0434\u043E\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430 \u0438 \u043F\u043E\u0434\u0445\u043E\u0434\u044B \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C \u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438.",tiedarch:"\u0410\u0440\u043A\u0430 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0438\u043B\u0430\u0441\u044C \u0431\u044B, \u043D\u043E \u0432\u0438\u0441\u044F\u0447\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0434\u0430\u043B\u0430 \u043B\u0451\u0433\u043A\u0438\u0439 \u0441\u0438\u043B\u0443\u044D\u0442 \u0438 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u0440\u0438 \u0442\u043E\u0439 \u0436\u0435 \u043D\u0438\u0437\u043A\u043E\u0439 \u043F\u0440\u043E\u0435\u0437\u0436\u0435\u0439 \u0447\u0430\u0441\u0442\u0438.",frame:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u043F\u043E\u0434\u044A\u0451\u043C \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0438 \u0443\u043F\u043E\u0440 \u0432 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u0443 \u043D\u0438\u0437\u043A\u0438\u0445 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0445 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043D\u0438\u0445 \u043D\u0435\u0442."},reject:{bascule:"\u0421\u0430\u0434\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0434\u043B\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438: \u043F\u043E \u043D\u0435\u043C\u0443 \u0438\u0434\u0451\u0442 \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A \u043C\u0430\u0448\u0438\u043D."},scene:{kind:"canal",span:90,deckY:6.2,waterY:0,bankY:4.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[40,30,120],target:[0,6,0]},view:{pos:[200,150,270],target:[0,0,0]}}},{id:"ttk",purpose:"auto",name:"\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u0430 \u043D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0438 \u043F\u0443\u0442\u044F\u043C\u0438",place:"\u0422\u0440\u0435\u0442\u044C\u0435 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \xB7 2003",year:2003,icon:"load-car",difficulty:2,span:420,height:8,flow:.2,wind:18,seismic:0,ground:"clay",maxPiers:12,fairway:0,waves:0,load:"trucks",ideal:["beam"],brief:"\u041D\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0434\u043E\u043B\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438, \u0440\u0443\u0447\u044C\u0451\u043C \u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u043C\u0438 \u043F\u0443\u0442\u044F\u043C\u0438 \u0431\u0435\u0437 \u0441\u0432\u0435\u0442\u043E\u0444\u043E\u0440\u043E\u0432. \u041E\u043F\u043E\u0440\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u043E\u0435\u0437\u0434\u0430\u043C\u0438. \u0413\u0440\u0443\u043D\u0442 \u2014 \u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A.",task:"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C \u043D\u0430 \u044D\u0441\u0442\u0430\u043A\u0430\u0434\u0443 \u0434\u043B\u0438\u043D\u043E\u0439 420 \u043C.",loadInfo:"\u041F\u043E\u0442\u043E\u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u043F\u043E 30 \u0442 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 20 \u043C \u0432 \u0434\u0432\u0443\u0445 \u043F\u043E\u043B\u043E\u0441\u0430\u0445: q = 2 \xD7 30 \u0442 \xD7 9,81 / 20 \u043C \u2248 30 \u043A\u041D/\u043C.",real:{name:"\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u0422\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430",year:"2003",text:"\u0422\u0440\u0435\u0442\u044C\u0435 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E (\u043E\u0442\u043A\u0440\u044B\u0442\u043E \u0432 2003 \u0433\u043E\u0434\u0443) \u0432\u043E \u043C\u043D\u043E\u0433\u0438\u0445 \u043C\u0435\u0441\u0442\u0430\u0445 \u043F\u043E\u0434\u043D\u044F\u0442\u043E \u043D\u0430 \u044D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u2014 \u043C\u043D\u043E\u0433\u043E\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u044B\u0435 \u0431\u0430\u043B\u043E\u0447\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u043D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438, \u043F\u043B\u043E\u0449\u0430\u0434\u044F\u043C\u0438 \u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u043C\u0438 \u043F\u0443\u0442\u044F\u043C\u0438. \u041E\u043F\u043E\u0440\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432 \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u0435\u0441\u044F\u0442\u043A\u043E\u0432 \u043C\u0435\u0442\u0440\u043E\u0432, \u0430 \u0431\u0430\u043B\u043A\u0438 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442 \u0431\u044B\u0441\u0442\u0440\u043E \u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430\u0434\u043E\u043B\u0433\u043E."},notes:{truss:"\u0424\u0435\u0440\u043C\u044B \u2014 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432; \u043D\u0430\u0434 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u043C\u0438 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0435\u0435 \u043F\u0440\u043E\u0441\u0442\u044B\u0435 \u0431\u0430\u043B\u043A\u0438.",cantilever:"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0435 \u0444\u0435\u0440\u043C\u044B \u043D\u0438 \u043A \u0447\u0435\u043C\u0443.",tiedarch:"\u0410\u0440\u043A\u0438 \u043D\u0430\u0434 \u043A\u0430\u0436\u0434\u044B\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0441\u043B\u043E\u0436\u043D\u0435\u0435 \u0438 \u0434\u043E\u0440\u043E\u0436\u0435 \u043F\u0440\u043E\u0441\u0442\u044B\u0445 \u0431\u0430\u043B\u043E\u043A \u2014 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043D\u0443\u0436\u043D\u044B.",suspension:"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u0434\u043E\u0440\u043E\u0433\u043E\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0435 \u043D\u0443\u0436\u0435\u043D.",cable:"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u043F\u0438\u043B\u043E\u043D\u044B \u0438 \u0432\u0430\u043D\u0442\u044B \u043E\u043A\u0443\u043F\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u0445."},reject:{bascule:"\u041D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0438 \u043F\u0443\u0442\u044F\u043C\u0438 \u043D\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0430 \u2014 \u0440\u0430\u0437\u0432\u043E\u0434\u0438\u0442\u044C \u043C\u043E\u0441\u0442 \u043D\u0435\u0437\u0430\u0447\u0435\u043C.",pontoon:"\u0417\u0434\u0435\u0441\u044C \u043D\u0435\u0442 \u0448\u0438\u0440\u043E\u043A\u043E\u0439 \u0432\u043E\u0434\u044B \u2014 \u043F\u043E\u043D\u0442\u043E\u043D\u0430\u043C \u043D\u0435 \u043D\u0430 \u0447\u0435\u043C \u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F."},scene:{kind:"valley",span:170,deckY:24,waterY:0,bankY:20,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[100,52,150],target:[0,19,0]},view:{pos:[508,340,597],target:[0,10,0]}}},{id:"zhivopisny",purpose:"auto",name:"\u0411\u043E\u043B\u044C\u0448\u0435\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u0439\u043C\u0443",place:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u044B\u0439 \u0431\u043E\u0440 \xB7 2007",year:2007,icon:"load-car",difficulty:4,span:410,height:25,flow:.3,wind:24,seismic:0,ground:"silt",maxPiers:0,fairway:120,waves:.3,load:"trucks",ideal:["cable"],brief:"\u041C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C \u043D\u0430 \u0441\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u0435 \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u0440\u0435\u043A\u0443 \u0443 \u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u043E\u0433\u043E \u0431\u043E\u0440\u0430. \u0420\u0443\u0441\u043B\u043E \u0438 \u043F\u043E\u0439\u043C\u0430 \u0448\u0438\u0440\u043E\u043A\u0438\u0435, \u043E\u043F\u043E\u0440\u044B \u0432 \u0432\u043E\u0434\u0435 \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u0435 \u0445\u043E\u0442\u044F\u0442, \u0433\u0440\u0443\u043D\u0442\u044B \u043F\u043E\u0439\u043C\u044B \u0441\u043B\u0430\u0431\u044B\u0435. \u041D\u0443\u0436\u0435\u043D \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043E\u043A\u043E\u043B\u043E 410 \u043C.",task:"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C 410 \u043C \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",loadInfo:"\u041F\u043E\u0442\u043E\u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u043F\u043E 30 \u0442 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 20 \u043C \u0432 \u0434\u0432\u0443\u0445 \u043F\u043E\u043B\u043E\u0441\u0430\u0445: q = 2 \xD7 30 \u0442 \xD7 9,81 / 20 \u043C \u2248 30 \u043A\u041D/\u043C.",real:{name:"\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",year:"2007",text:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443 \u0443 \u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u043E\u0433\u043E \u0431\u043E\u0440\u0430: \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u2014 409,5 \u043C, \u0432\u0430\u043D\u0442\u044B \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u044B \u043A \u043F\u0438\u043B\u043E\u043D\u0443-\u0430\u0440\u043A\u0435, \u0432\u0435\u0440\u0448\u0438\u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043D\u0430 105 \u043C \u043D\u0430\u0434 \u0440\u0435\u043A\u043E\u0439. \u041E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435 \u043D\u0435\u0442 \u2014 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0443 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442."},notes:{suspension:"\u0412\u0438\u0441\u044F\u0447\u0435\u043C\u0443 \u043C\u043E\u0441\u0442\u0443 \u043D\u0443\u0436\u043D\u044B \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0435 \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u0435 \u043C\u0430\u0441\u0441\u0438\u0432\u044B, \u0432 \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0437\u0430\u0434\u0435\u043B\u044B\u0432\u0430\u044E\u0442 \u043A\u0430\u0431\u0435\u043B\u0438, \u2014 \u0432 \u0441\u043B\u0430\u0431\u043E\u043C \u0433\u0440\u0443\u043D\u0442\u0435 \u043F\u043E\u0439\u043C\u044B \u043E\u043D\u0438 \u043E\u0447\u0435\u043D\u044C \u0434\u043E\u0440\u043E\u0433\u0438.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u043D\u0430 410 \u043C \u0432\u0435\u0441\u0438\u0442 \u0432 \u0440\u0430\u0437\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u0432\u0430\u043D\u0442\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u0438 \u0441\u0442\u043E\u0438\u0442 \u0434\u043E\u0440\u043E\u0436\u0435."},reject:{bascule:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 410 \u043C \u0438 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442 \u043F\u043E\u0442\u043E\u043A \u043C\u0430\u0448\u0438\u043D \u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u0439 \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0435."},scene:{kind:"lake",span:150,deckY:12.2,waterY:0,bankY:2.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[44,60,130],target:[0,8,0]},view:{pos:[388,259,470],target:[0,0,0]}}}],on=i=>qn.find(t=>t.id===i),iu=i=>nu.find(t=>t.id===i);var su=[{id:"beam",name:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0435",note:"\u041F\u0440\u043E\u043B\u0451\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431, \u043E\u043F\u043E\u0440\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435."},{id:"frame",name:"\u0420\u0430\u043C\u043D\u044B\u0435",note:"\u0420\u0438\u0433\u0435\u043B\u044C \u0436\u0451\u0441\u0442\u043A\u043E \u0441\u0432\u044F\u0437\u0430\u043D \u0441\u043E \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438 \u2014 \u0438\u0437\u0433\u0438\u0431 \u0434\u0435\u043B\u0438\u0442\u0441\u044F \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438."},{id:"arch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0435",note:"\u0410\u0440\u043A\u0430 \u0441\u0436\u0430\u0442\u0430 \u0438 \u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442 \u043E\u043F\u043E\u0440\u044B; \u0440\u0430\u0441\u043F\u043E\u0440 \u0431\u0435\u0440\u0443\u0442 \u0431\u0435\u0440\u0435\u0433\u0430 \u0438\u043B\u0438 \u0437\u0430\u0442\u044F\u0436\u043A\u0430."},{id:"hanging",name:"\u0412\u0438\u0441\u044F\u0447\u0438\u0435 \u0438 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0435",note:"\u041F\u0440\u043E\u043B\u0451\u0442 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D \u043A \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B\u043C \u043A\u0430\u0431\u0435\u043B\u044F\u043C \u0438\u043B\u0438 \u0432\u0430\u043D\u0442\u0430\u043C."},{id:"special",name:"\u041E\u0441\u043E\u0431\u044B\u0435",note:"\u041F\u043E\u0434\u0432\u0438\u0436\u043D\u044B\u0435 \u0438 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0435 \u043C\u043E\u0441\u0442\u044B \u0434\u043B\u044F \u043E\u0441\u043E\u0431\u044B\u0445 \u0443\u0441\u043B\u043E\u0432\u0438\u0439."}],mn=[{id:"beam",name:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439",full:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"beam",moscow:"\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u0422\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430 (2003), \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u044B \u041C\u041A\u0410\u0414",icon:"br-beam",material:"\u041F\u0440\u0435\u0434\u043D\u0430\u043F\u0440\u044F\u0436\u0451\u043D\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 60\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:60,multiSpan:!0,capacity:75,windLimit:40,seismicLimit:8.5,railFactor:1,needsRock:!1,costPerM:8,color:12170410,summary:"\u0421\u0430\u043C\u0430\u044F \u043F\u0440\u043E\u0441\u0442\u0430\u044F \u0438 \u0440\u0430\u0441\u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0451\u043D\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430: \u0431\u0430\u043B\u043A\u0430 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431. \u0412\u0435\u0440\u0445 \u0431\u0430\u043B\u043A\u0438 \u0441\u0436\u0430\u0442, \u043D\u0438\u0437 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442.",pros:["\u0414\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u0441\u044F","\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0432\u0438\u0430\u0434\u0443\u043A\u043E\u0432 \u0441 \u043C\u043D\u043E\u0433\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"],cons:["\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440","\u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0443\u044F\u0437\u0432\u0438\u043C\u044B \u0434\u043B\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F"],examples:["\u0411\u043E\u043B\u044C\u0448\u0438\u043D\u0441\u0442\u0432\u043E \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432","\u0412\u0438\u0430\u0434\u0443\u043A\u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u044B\u0445 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0435\u0439"],theory:"forces"},{id:"truss",name:"\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0444\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"beam",moscow:null,icon:"br-truss",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 160\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:160,multiSpan:!0,capacity:90,windLimit:45,seismicLimit:8,railFactor:1.05,needsRock:!1,costPerM:13,color:4157274,summary:"\u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0438\u0437 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432: \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u0442\u0435\u0440\u0436\u0435\u043D\u044C \u043B\u0438\u0431\u043E \u0441\u0436\u0430\u0442, \u043B\u0438\u0431\u043E \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442. \u041B\u0451\u0433\u043A\u0430\u044F \u0438 \u043E\u0447\u0435\u043D\u044C \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0436\u0435\u043B\u0435\u0437\u043D\u044B\u0445 \u0434\u043E\u0440\u043E\u0433.",pros:["\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C \u2014 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u041C\u0430\u043B\u044B\u0439 \u0432\u0435\u0441 \u043F\u0440\u0438 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u043A\u0440\u0430\u0441\u043A\u0438 \u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F","\u041C\u043D\u043E\u0433\u043E \u0443\u0437\u043B\u043E\u0432 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439"],examples:["\u041C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0415\u043D\u0438\u0441\u0435\u0439 \u0432 \u041A\u0440\u0430\u0441\u043D\u043E\u044F\u0440\u0441\u043A\u0435 (1899)","\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u0412\u043E\u043B\u0433\u0443"],theory:"types"},{id:"cantilever",name:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"beam",moscow:"\u041F\u0430\u0440\u044F\u0449\u0438\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0417\u0430\u0440\u044F\u0434\u044C\u0435 (2017) \u2014 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u043A\u043E\u043D\u0441\u043E\u043B\u044C \u0441 \u0432\u044B\u043D\u043E\u0441\u043E\u043C 70 \u043C \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439",icon:"br-cantilever",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 550\xA0\u043C",maxSpan:550,multiSpan:!1,capacity:85,windLimit:42,seismicLimit:7.5,railFactor:1,needsRock:!1,costPerM:18,color:10238762,summary:"\u0414\u0432\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 \u043D\u0430\u0432\u0441\u0442\u0440\u0435\u0447\u0443 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0443 \u043E\u0442 \u043E\u043F\u043E\u0440 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u043E\u0439 \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u0439. \u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0431\u0435\u0437 \u043B\u0435\u0441\u043E\u0432 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.",pros:["\u041C\u043E\u043D\u0442\u0430\u0436 \u0431\u0435\u0437 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u043E\u043F\u043E\u0440 \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435","\u0412\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],cons:["\u041E\u0447\u0435\u043D\u044C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u044B\u0439 \u0438 \u0434\u043E\u0440\u043E\u0433\u043E\u0439","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0435"],examples:["\u0424\u043E\u0440\u0442-\u0411\u0440\u0438\u0434\u0436, \u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0438\u044F (1890)","\u041A\u0432\u0435\u0431\u0435\u043A\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u041A\u0430\u043D\u0430\u0434\u0430 (549\xA0\u043C)"],theory:"history"},{id:"frame",name:"\u0420\u0430\u043C\u043D\u044B\u0439",full:"\u0420\u0430\u043C\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438",group:"frame",moscow:null,icon:"br-frame",material:"\u0416\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D, \u0441\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 380\xA0\u043C",maxSpan:380,multiSpan:!1,capacity:80,windLimit:42,seismicLimit:8,railFactor:.95,needsRock:!1,thrust:.7,costPerM:14,color:10462618,summary:"\u0411\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0430 \u0441 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0443\u043F\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0432 \u0441\u043A\u043B\u043E\u043D\u044B. \u0421\u0442\u043E\u0439\u043A\u0438 \u0441\u0436\u0430\u0442\u044B \u0438 \u0443\u043A\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0430\u043B\u043A\u0438; \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u0440\u0430\u0441\u043F\u043E\u0440, \u043D\u043E \u043C\u0435\u043D\u044C\u0448\u0435, \u0447\u0435\u043C \u0443 \u0430\u0440\u043A\u0438.",pros:["\u041D\u0435\u0442 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435 \u2014 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0431\u0443\u0440\u043D\u044B\u0445 \u0440\u0435\u043A","\u0414\u0435\u0448\u0435\u0432\u043B\u0435 \u0430\u0440\u043A\u0438 \u043F\u0440\u0438 \u0441\u0440\u0435\u0434\u043D\u0438\u0445 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u0445"],cons:["\u041D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u043B\u043E\u043D\u044B \u0434\u043B\u044F \u0443\u043F\u043E\u0440\u0430 \u0441\u0442\u043E\u0435\u043A","\u041F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0443\u0436\u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0430 \u0434\u043B\u044F \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u0445 \u0441\u0442\u043E\u0435\u043A"],examples:["\u0412\u0438\u0430\u0434\u0443\u043A \u0421\u0444\u0430\u043B\u0430\u0441\u0441\u0430, \u0418\u0442\u0430\u043B\u0438\u044F (376\xA0\u043C)","\u0420\u0430\u043C\u043D\u044B\u0435 \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u044B \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0435\u0439"],theory:"forces"},{id:"arch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439",full:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 (\u0440\u0430\u0441\u043F\u043E\u0440\u043D\u0430\u044F \u0430\u0440\u043A\u0430)",group:"arch",moscow:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u041C\u043E\u0441\u043A\u0432\u043E\u0440\u0435\u0446\u043A\u0438\u0439 \u043C\u043E\u0441\u0442 (1938), \u041B\u0443\u0436\u043D\u0435\u0446\u043A\u0438\u0439 \u043C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442 (1958)",icon:"br-arch",material:"\u0421\u0442\u0430\u043B\u044C \u0438 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 550\xA0\u043C",maxSpan:550,multiSpan:!1,capacity:80,windLimit:45,seismicLimit:9,railFactor:.95,needsRock:!0,costPerM:17,color:14275268,summary:"\u0410\u0440\u043A\u0430 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u0432 \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0440\u0430\u0441\u043F\u043E\u0440. \u041D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",pros:["\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435 \u0443\u0449\u0435\u043B\u044C\u044F \u0431\u0435\u0437 \u043E\u043F\u043E\u0440","\u0414\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u0435\u043D \u0438 \u043A\u0440\u0430\u0441\u0438\u0432"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u043E\u0432","\u0421\u043B\u043E\u0436\u043D\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436 \u0430\u0440\u043A\u0438"],examples:["\u041C\u043E\u0441\u0442 \u0412\u0430\u043D\u044C\u0441\u044F\u043D\u044C, \u041A\u0438\u0442\u0430\u0439 (420\xA0\u043C)","\u0420\u0438\u043C\u0441\u043A\u0438\u0439 \u0430\u043A\u0432\u0435\u0434\u0443\u043A \u041F\u043E\u043D-\u0434\u044E-\u0413\u0430\u0440"],theory:"forces"},{id:"tiedarch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443",full:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443 (\u0441 \u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439)",noun:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443",group:"arch",moscow:"\u041F\u0443\u0448\u043A\u0438\u043D\u0441\u043A\u0438\u0439 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0438 \u043C\u043E\u0441\u0442 \u0411\u043E\u0433\u0434\u0430\u043D\u0430 \u0425\u043C\u0435\u043B\u044C\u043D\u0438\u0446\u043A\u043E\u0433\u043E \u2014 \u0430\u0440\u043A\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 1907 \u0433\u043E\u0434\u0430",icon:"br-tiedarch",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 280\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:280,multiSpan:!0,capacity:85,windLimit:44,seismicLimit:8.5,railFactor:1,needsRock:!1,costPerM:16,color:5998256,summary:"\u0410\u0440\u043A\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u0437\u0436\u0435\u0439 \u0447\u0430\u0441\u0442\u044C\u044E, \u0430 \u043F\u0440\u043E\u0435\u0437\u0434 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D \u043A \u043D\u0435\u0439. \u0420\u0430\u0441\u043F\u043E\u0440 \u043E\u0431\u044B\u0447\u043D\u043E \u0437\u0430\u043C\u044B\u043A\u0430\u0435\u0442 \u0437\u0430\u0442\u044F\u0436\u043A\u0430 \u2014 \u0431\u0430\u043B\u043A\u0430 \u0432\u043D\u0438\u0437\u0443, \u043D\u0430\u0442\u044F\u043D\u0443\u0442\u0430\u044F \u043A\u0430\u043A \u0442\u0435\u0442\u0438\u0432\u0430 \u043B\u0443\u043A\u0430, \u2014 \u0438 \u043D\u0430 \u043E\u043F\u043E\u0440\u044B \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435.",pros:["\u041D\u0435 \u043D\u0443\u0436\u043D\u044B \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u0433\u043E\u0434\u0438\u0442\u0441\u044F \u0434\u043B\u044F \u0441\u043B\u0430\u0431\u044B\u0445 \u0433\u0440\u0443\u043D\u0442\u043E\u0432","\u041F\u0440\u043E\u043B\u0451\u0442\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u044F\u0434 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445"],cons:["\u0410\u0440\u043A\u0430 \u0438 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438 \u043D\u0430\u0434 \u0434\u043E\u0440\u043E\u0433\u043E\u0439 \u2014 \u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436","\u0414\u043E\u0440\u043E\u0436\u0435 \u0431\u0430\u043B\u043E\u0447\u043D\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0442\u043E\u0433\u043E \u0436\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430"],examples:["\u0410\u0440\u043E\u0447\u043D\u044B\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043C\u043E\u0441\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u041A\u0435\u0440\u0447\u0435\u043D\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0438\u0432 (227\xA0\u043C)","\u041C\u043E\u0441\u0442 \u0424\u0435\u043C\u0430\u0440\u043D\u0437\u0443\u043D\u0434, \u0413\u0435\u0440\u043C\u0430\u043D\u0438\u044F (248\xA0\u043C)"],theory:"forces"},{id:"suspension",name:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439",full:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043D\u0435\u0441\u0443\u0449\u0438\u043C\u0438 \u043A\u0430\u0431\u0435\u043B\u044F\u043C\u0438",group:"hanging",moscow:"\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442 (1938) \u2014 \u0435\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u041C\u043E\u0441\u043A\u0432\u044B, \u043F\u0440\u043E\u043B\u0451\u0442 168 \u043C",icon:"br-suspension",material:"\u0421\u0442\u0430\u043B\u044C, \u043A\u0430\u0431\u0435\u043B\u0438 \u0438\u0437 \u043F\u0440\u043E\u0432\u043E\u043B\u043E\u043A",spanRange:"\u0434\u043E 2\xA0000\xA0\u043C",maxSpan:2e3,multiSpan:!1,capacity:45,windLimit:50,seismicLimit:9,railFactor:.5,needsRock:!1,costPerM:32,color:12863532,summary:"\u0413\u043B\u0430\u0432\u043D\u044B\u0435 \u043A\u0430\u0431\u0435\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B \u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0432 \u0430\u043D\u043A\u0435\u0440\u0430\u0445 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430\u0445; \u0431\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438 \u0432\u0438\u0441\u0438\u0442 \u043D\u0430 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430\u0445.",pros:["\u0420\u0435\u043A\u043E\u0440\u0434\u043D\u044B\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u2014 \u0434\u043E 2\xA0\u043A\u043C","\u041D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0443"],cons:["\u0413\u0438\u0431\u043A\u0438\u0439: \u043F\u043B\u043E\u0445\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u041D\u0443\u0436\u043D\u0430 \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0431\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438 \u2014 \u0438\u043D\u0430\u0447\u0435 \u0444\u043B\u0430\u0442\u0442\u0435\u0440"],examples:["\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u0412\u043E\u0440\u043E\u0442\u0430, \u0421\u0428\u0410 (1\xA0280\xA0\u043C)","\u041C\u043E\u0441\u0442 \u0427\u0430\u043D\u0430\u043A\u043A\u0430\u043B\u0435-1915, \u0422\u0443\u0440\u0446\u0438\u044F (2\xA0023\xA0\u043C)"],theory:"calc"},{id:"cable",name:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439",full:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0434\u0432\u0443\u043C\u044F \u043F\u0438\u043B\u043E\u043D\u0430\u043C\u0438",group:"hanging",since:1955,sinceNote:"\u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u0435\u0449\u0451 \u043D\u0435 \u0441\u0442\u0440\u043E\u0438\u043B\u0438: \u043F\u0435\u0440\u0432\u044B\u0439 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u2014 \u0421\u0442\u0440\u0451\u043C\u0441\u0443\u043D\u0434 \u0432 \u0428\u0432\u0435\u0446\u0438\u0438 (1955\u20131956).",moscow:"\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 (2007) \u2014 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 409,5 \u043C",icon:"br-cable",material:"\u0421\u0442\u0430\u043B\u044C, \u0432\u044B\u0441\u043E\u043A\u043E\u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u043D\u0430\u0442\u044B",spanRange:"\u0434\u043E 1\xA0100\xA0\u043C",maxSpan:1100,multiSpan:!1,capacity:60,windLimit:48,seismicLimit:9,railFactor:.85,needsRock:!1,costPerM:25,color:15659765,summary:"\u041F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u043E \u043A \u043F\u0438\u043B\u043E\u043D\u0430\u043C \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u043A\u0430\u043D\u0430\u0442\u0430\u043C\u0438 \u2014 \u0432\u0430\u043D\u0442\u0430\u043C\u0438. \u0412\u0430\u043D\u0442\u044B \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B, \u043F\u0438\u043B\u043E\u043D\u044B \u0441\u0436\u0430\u0442\u044B.",pros:["\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043F\u0440\u0438 \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438","\u0416\u0451\u0441\u0442\u0447\u0435 \u0432\u0438\u0441\u044F\u0447\u0435\u0433\u043E \u2014 \u043C\u0435\u043D\u044C\u0448\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u0439"],cons:["\u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u044B","\u0414\u043E\u0440\u043E\u0433\u0438\u0435 \u043A\u0430\u043D\u0430\u0442\u044B \u0438 \u0438\u0445 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435"],examples:["\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u0412\u043B\u0430\u0434\u0438\u0432\u043E\u0441\u0442\u043E\u043A (1\xA0104\xA0\u043C)","\u041C\u043E\u0441\u0442 \u0421\u0443\u0442\u0443\u043D, \u041A\u0438\u0442\u0430\u0439 (1\xA0088\xA0\u043C)"],theory:"types"},{id:"bascule",name:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439",full:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u043C\u0438\u0441\u044F \u043A\u0440\u044B\u043B\u044C\u044F\u043C\u0438",group:"special",moscow:"\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u0440\u0430\u0437\u0432\u043E\u0434\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u043D\u0435\u0442: \u0441\u0443\u0434\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u043F\u043E\u0434 \u0432\u044B\u0441\u043E\u043A\u0438\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u043C\u0438",icon:"br-bascule",material:"\u0421\u0442\u0430\u043B\u044C, \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B \u0438 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u0432\u0435\u0441\u044B",spanRange:"\u0434\u043E 70\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:70,multiSpan:!0,capacity:65,windLimit:32,seismicLimit:7.5,railFactor:.9,needsRock:!1,movable:!0,costPerM:21,color:8219477,summary:"\u041A\u0440\u044B\u043B\u044C\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043E\u0441\u0435\u0439 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445 \u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442\u0441\u044F, \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u044F \u0441\u0443\u0434\u0430 \u043B\u044E\u0431\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u044B. \u041F\u0440\u043E\u0442\u0438\u0432\u043E\u0432\u0435\u0441\u044B \u0432 \u043E\u043F\u043E\u0440\u0430\u0445 \u0443\u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0448\u0438\u0432\u0430\u044E\u0442 \u043A\u0440\u044B\u043B\u044C\u044F.",pros:["\u041D\u0438\u0437\u043A\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u0438 \u043F\u0440\u0438 \u044D\u0442\u043E\u043C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0441\u0443\u0434\u043E\u0432","\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0446\u0435\u043D\u0442\u0440\u043E\u0432 \u0433\u043E\u0440\u043E\u0434\u043E\u0432"],cons:["\u0421\u043B\u043E\u0436\u043D\u044B\u0435 \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B, \u0434\u043E\u0440\u043E\u0433\u043E\u0435 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043F\u043E \u043C\u043E\u0441\u0442\u0443 \u043F\u0440\u0435\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0432\u0440\u0435\u043C\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438"],examples:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442, \u0421\u0430\u043D\u043A\u0442-\u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433 (1916)","\u0422\u0430\u0443\u044D\u0440\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u041B\u043E\u043D\u0434\u043E\u043D (1894)"],theory:"types"},{id:"pontoon",name:"\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439",full:"\u041F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"special",moscow:"\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u043D\u0430\u043F\u043B\u0430\u0432\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u0431\u044B\u0432\u0430\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u043C\u0438",icon:"br-pontoon",material:"\u0421\u0442\u0430\u043B\u044C, \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0435 \u043F\u043E\u043D\u0442\u043E\u043D\u044B",spanRange:"\u043B\u044E\u0431\u043E\u0439 \u2014 \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435",maxSpan:1e5,multiSpan:!1,floating:!0,capacity:24,windLimit:22,seismicLimit:9,railFactor:.3,needsRock:!1,costPerM:4,color:5925752,summary:"\u041D\u0430\u0441\u0442\u0438\u043B \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0445 \u043F\u043E\u043D\u0442\u043E\u043D\u0430\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u0438\u043B\u0430 \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430. \u0421\u0442\u0440\u043E\u0438\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u043E, \u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435.",pros:["\u041E\u0447\u0435\u043D\u044C \u0434\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F","\u041D\u0435 \u043D\u0443\u0436\u043D\u044B \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0441\u043B\u0430\u0431\u043E\u043C \u0434\u043D\u0435"],cons:["\u0411\u043E\u0438\u0442\u0441\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F, \u0432\u043E\u043B\u043D \u0438 \u0432\u0435\u0442\u0440\u0430","\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E"],examples:["\u041C\u043E\u0441\u0442 \u042D\u0432\u0435\u0440\u0433\u0440\u0438\u043D-\u041F\u043E\u0439\u043D\u0442, \u0421\u0428\u0410","\u0412\u043E\u0435\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u041F\u041C\u041F"],theory:"types"}];var Rn=i=>mn.find(t=>t.id===i);var Ov=[{id:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F",short:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u044B",icon:"load-ped",q:6,dyn:1,note:"\u0422\u043E\u043B\u043F\u0430 \u043B\u044E\u0434\u0435\u0439, 4\xA0\u043A\u041F\u0430 \u043D\u0430 \u0442\u0440\u043E\u0442\u0443\u0430\u0440"},{id:"cars",name:"\u041B\u0435\u0433\u043A\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442",short:"\u041B\u0435\u0433\u043A\u043E\u0432\u044B\u0435",icon:"load-car",q:18,dyn:1,note:"\u041F\u043E\u0442\u043E\u043A \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439"},{id:"trucks",name:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u041014)",short:"\u0413\u0440\u0443\u0437\u043E\u0432\u044B\u0435",icon:"load-truck",q:30,dyn:1,note:"\u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u043E \u043C\u043E\u0442\u0438\u0432\u0430\u043C \u041014 (\u0421\u041F 35.13330)"},{id:"metro",name:"\u041C\u0435\u0442\u0440\u043E \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 (\u0434\u0432\u0430 \u044F\u0440\u0443\u0441\u0430)",short:"\u041C\u0435\u0442\u0440\u043E",icon:"load-train",q:40,dyn:1.1,rail:!0,note:"\u041C\u0435\u0442\u0440\u043E\u043F\u043E\u0435\u0437\u0434 \u0438\u0437 8 \u0432\u0430\u0433\u043E\u043D\u043E\u0432 \u2248 400\xA0\u0442 \u043D\u0430 160\xA0\u043C \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 \u043D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u044F\u0440\u0443\u0441\u0435"},{id:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F (\u042114)",short:"\u041F\u043E\u0435\u0437\u0434",icon:"load-train",q:48,dyn:1.1,rail:!0,note:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0441\u043E\u0441\u0442\u0430\u0432, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1"}],Mr=[{id:"low",name:"\u041D\u0438\u0437\u043A\u0430\u044F",k:.8},{id:"mid",name:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",k:1},{id:"high",name:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",k:1.25}],Yn=i=>Ov.find(t=>t.id===i);var Bv=`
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
  <text x="280" y="190" text-anchor="middle" class="d-cap">\u0421\u0432\u0435\u0440\u0445\u0443 \u0431\u0430\u043B\u043A\u0430 \u0441\u0436\u0430\u0442\u0430 (\u0433\u043E\u043B\u0443\u0431\u043E\u0439), \u0441\u043D\u0438\u0437\u0443 \u2014 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u0430 (\u043E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439)</text>
  <text x="530" y="82" class="d-lbl">\u0441\u0436\u0430\u0442\u0438\u0435</text><text x="530" y="110" class="d-lbl">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</text>
</svg>`,kv=`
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
</svg>`,zv=`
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
</svg>`,Hv=`
<svg class="diagram" viewBox="0 0 560 170" role="img" aria-label="\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F">
  <rect x="30" y="49" width="500" height="8" fill="#444"/>
  <rect x="30" y="49" width="240" height="8" fill="var(--c-ok)"/>
  <rect x="30" y="109" width="500" height="8" fill="#444"/>
  <rect x="30" y="109" width="500" height="8" fill="var(--c-fail)"/>
  <line x1="430" y1="28" x2="430" y2="140" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="434" y="24" class="d-lbl">u = 1 (\u043F\u0440\u0435\u0434\u0435\u043B)</text>
  <text x="30" y="88" class="d-lbl">u = 0,6 \u2192 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K \u2248 1,7</text>
  <text x="30" y="150" class="d-lbl">u = 1,25 \u2192 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438</text>
</svg>`,Zn=[{id:"history",title:"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F",icon:"th-history",minutes:6,lead:"\u041C\u043E\u0441\u0442\u044B \u2014 \u043E\u0434\u043D\u0438 \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u0434\u0440\u0435\u0432\u043D\u0438\u0445 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0445 \u0441\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u0438\u0439. \u0418\u0445 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432: \u0434\u0435\u0440\u0435\u0432\u043E, \u043A\u0430\u043C\u0435\u043D\u044C, \u0447\u0443\u0433\u0443\u043D, \u0441\u0442\u0430\u043B\u044C, \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D.",body:`
      <h3>\u041E\u0442 \u0431\u0440\u0435\u0432\u043D\u0430 \u0434\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u0439 \u0430\u0440\u043A\u0438</h3>
      <p>\u041F\u0435\u0440\u0432\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u2014 \u0431\u0440\u0451\u0432\u043D\u0430, \u043F\u0435\u0440\u0435\u0431\u0440\u043E\u0448\u0435\u043D\u043D\u044B\u0435 \u0447\u0435\u0440\u0435\u0437 \u0440\u0443\u0447\u0435\u0439, \u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0442\u0440\u043E\u043F\u044B \u0438\u0437 \u043B\u0438\u0430\u043D. \u041D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u0439 \u043F\u0440\u043E\u0440\u044B\u0432 \u0441\u043E\u0432\u0435\u0440\u0448\u0438\u043B\u0438 \u0440\u0438\u043C\u043B\u044F\u043D\u0435: \u0438\u0445 \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0435 \u0430\u0440\u043A\u0438 \u0441\u0442\u043E\u044F\u0442 \u0434\u043E \u0441\u0438\u0445 \u043F\u043E\u0440. \u0410\u043A\u0432\u0435\u0434\u0443\u043A <b>\u041F\u043E\u043D-\u0434\u044E-\u0413\u0430\u0440</b> \u0432\u043E \u0424\u0440\u0430\u043D\u0446\u0438\u0438 (I \u0432\u0435\u043A \u043D.\xA0\u044D.) \u0441\u043B\u043E\u0436\u0435\u043D \u0438\u0437 \u0442\u0451\u0441\u0430\u043D\u044B\u0445 \u0431\u043B\u043E\u043A\u043E\u0432 \u043F\u043E\u0447\u0442\u0438 \u0431\u0435\u0437 \u0440\u0430\u0441\u0442\u0432\u043E\u0440\u0430 \u2014 \u0438\u0445 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442 \u0442\u043E\u0447\u043D\u0430\u044F \u043F\u043E\u0434\u0433\u043E\u043D\u043A\u0430 \u0438 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0435\u0441.</p>
      <h3>\u042D\u043F\u043E\u0445\u0430 \u043C\u0435\u0442\u0430\u043B\u043B\u0430</h3>
      <p>\u0412 1779 \u0433\u043E\u0434\u0443 \u0432 \u0410\u043D\u0433\u043B\u0438\u0438 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F <b>\u0416\u0435\u043B\u0435\u0437\u043D\u044B\u0439 \u043C\u043E\u0441\u0442</b> \u0447\u0435\u0440\u0435\u0437 \u0421\u0435\u0432\u0435\u0440\u043D \u2014 \u043F\u0435\u0440\u0432\u044B\u0439 \u0432 \u043C\u0438\u0440\u0435 \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0438\u0437 \u0447\u0443\u0433\u0443\u043D\u0430. \u0412 XIX \u0432\u0435\u043A\u0435 \u0441\u0442\u0430\u043B\u044C \u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u044B\u0435 \u0434\u043E\u0440\u043E\u0433\u0438 \u043F\u043E\u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043B\u0438 \u043F\u0440\u043E\u0447\u043D\u044B\u0445 \u0444\u0435\u0440\u043C \u0438 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432. \u0412 1890 \u0433\u043E\u0434\u0443 \u043E\u0442\u043A\u0440\u044B\u0442 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439 <b>\u0424\u043E\u0440\u0442-\u0411\u0440\u0438\u0434\u0436</b> \u0432 \u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0438\u0438.</p>
      <h3>\u0420\u043E\u0441\u0441\u0438\u0439\u0441\u043A\u0430\u044F \u0448\u043A\u043E\u043B\u0430</h3>
      <p>\u041C\u0435\u0445\u0430\u043D\u0438\u043A <b>\u0418\u0432\u0430\u043D \u041A\u0443\u043B\u0438\u0431\u0438\u043D</b> \u0432 1776 \u0433\u043E\u0434\u0443 \u0438\u0441\u043F\u044B\u0442\u0430\u043B \u043C\u043E\u0434\u0435\u043B\u044C (\u0432 1/10 \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u0435\u043B\u0438\u0447\u0438\u043D\u044B) \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u043E\u0433\u043E \u043E\u0434\u043D\u043E\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0430\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u041D\u0435\u0432\u0443 \u0441 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043E\u043A\u043E\u043B\u043E 300\xA0\u043C. \u041F\u0440\u043E\u0444\u0435\u0441\u0441\u043E\u0440 <b>\u041B\u0430\u0432\u0440 \u041F\u0440\u043E\u0441\u043A\u0443\u0440\u044F\u043A\u043E\u0432</b> \u0441\u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043B \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0415\u043D\u0438\u0441\u0435\u0439 \u0432 \u041A\u0440\u0430\u0441\u043D\u043E\u044F\u0440\u0441\u043A\u0435 (1899), \u0443\u0434\u043E\u0441\u0442\u043E\u0435\u043D\u043D\u044B\u0439 \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u043C\u0435\u0434\u0430\u043B\u0438 \u0412\u0441\u0435\u043C\u0438\u0440\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0438 \u0432 \u041F\u0430\u0440\u0438\u0436\u0435. \u0412 2012 \u0433\u043E\u0434\u0443 \u0432\u043E \u0412\u043B\u0430\u0434\u0438\u0432\u043E\u0441\u0442\u043E\u043A\u0435 \u043E\u0442\u043A\u0440\u044B\u0442 <b>\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442</b> \u2014 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 1\xA0104\xA0\u043C.</p>
      <h3>\u041C\u043E\u0441\u0442\u044B-\u0440\u0435\u043A\u043E\u0440\u0434\u0441\u043C\u0435\u043D\u044B</h3>
      <p>\u0421\u0430\u043C\u044B\u0439 \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0441\u0440\u0435\u0434\u0438 \u0432\u0438\u0441\u044F\u0447\u0438\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u2014 \u0443 \u043C\u043E\u0441\u0442\u0430 <b>\u0427\u0430\u043D\u0430\u043A\u043A\u0430\u043B\u0435-1915</b> \u0447\u0435\u0440\u0435\u0437 \u0414\u0430\u0440\u0434\u0430\u043D\u0435\u043B\u043B\u044B (2\xA0023\xA0\u043C, 2022 \u0433\u043E\u0434). \u0421\u0430\u043C\u044B\u043C \u043F\u0440\u043E\u0442\u044F\u0436\u0451\u043D\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C \u0420\u043E\u0441\u0441\u0438\u0438 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F <b>\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442</b> \u2014 19\xA0\u043A\u043C.</p>`,quiz:{q:"\u0418\u0437 \u043A\u0430\u043A\u043E\u0433\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430 \u0431\u044B\u043B \u043F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043F\u0435\u0440\u0432\u044B\u0439 \u0432 \u043C\u0438\u0440\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 (1779)?",options:["\u0421\u0442\u0430\u043B\u044C","\u0427\u0443\u0433\u0443\u043D","\u0410\u043B\u044E\u043C\u0438\u043D\u0438\u0439"],answer:1}},{id:"types",title:"\u0422\u0438\u043F\u044B \u043C\u043E\u0441\u0442\u043E\u0432",icon:"th-types",minutes:8,lead:"\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442, \u043A\u0430\u043A \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \xAB\u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0443\u0435\u0442\xBB \u043F\u043E \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438 \u043A \u043E\u043F\u043E\u0440\u0430\u043C \u0438 \u0432 \u0433\u0440\u0443\u043D\u0442. \u041E\u0442 \u044D\u0442\u043E\u0433\u043E \u0437\u0430\u0432\u0438\u0441\u044F\u0442 \u043F\u0440\u043E\u043B\u0451\u0442, \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0438 \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F.",body:`
      <table class="t-table">
        <thead><tr><th>\u0422\u0438\u043F</th><th>\u041A\u0430\u043A \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442</th><th>\u041F\u0440\u043E\u043B\u0451\u0442 (\u043F\u0440\u0435\u0434\u0435\u043B \u0432 \u0438\u0433\u0440\u0435)</th></tr></thead>
        <tbody>
          <tr><td>\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439</td><td>\u0418\u0437\u0433\u0438\u0431 \u0431\u0430\u043B\u043A\u0438 \u043C\u0435\u0436\u0434\u0443 \u043E\u043F\u043E\u0440\u0430\u043C\u0438</td><td>\u0434\u043E 60\xA0\u043C</td></tr>
          <tr><td>\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0438 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0441\u0442\u0435\u0440\u0436\u043D\u0435\u0439 \u0440\u0435\u0448\u0451\u0442\u043A\u0438</td><td>\u0434\u043E 160\xA0\u043C</td></tr>
          <tr><td>\u0420\u0430\u043C\u043D\u044B\u0439</td><td>\u0418\u0437\u0433\u0438\u0431 \u0440\u0438\u0433\u0435\u043B\u044F, \u0441\u0436\u0430\u0442\u0438\u0435 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u0445 \u0441\u0442\u043E\u0435\u043A, \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0440\u0430\u0441\u043F\u043E\u0440</td><td>\u0434\u043E 380\xA0\u043C</td></tr>
          <tr><td>\u0410\u0440\u043E\u0447\u043D\u044B\u0439</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0430\u0440\u043A\u0438, \u0440\u0430\u0441\u043F\u043E\u0440 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430</td><td>\u0434\u043E 550\xA0\u043C</td></tr>
          <tr><td>\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u0441 \u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439</td><td>\u0421\u0436\u0430\u0442\u0438\u0435 \u0430\u0440\u043A\u0438, \u0440\u0430\u0441\u043F\u043E\u0440 \u0437\u0430\u043C\u044B\u043A\u0430\u0435\u0442 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u0430\u044F \u0437\u0430\u0442\u044F\u0436\u043A\u0430</td><td>\u0434\u043E 280\xA0\u043C</td></tr>
          <tr><td>\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439</td><td>\u041A\u043E\u043D\u0441\u043E\u043B\u0438, \u0443\u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0448\u0435\u043D\u043D\u044B\u0435 \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u043C\u0438</td><td>\u0434\u043E 550\xA0\u043C</td></tr>
          <tr><td>\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439</td><td>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0432\u0430\u043D\u0442, \u0441\u0436\u0430\u0442\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u043E\u0432</td><td>\u0434\u043E 1\xA0100\xA0\u043C</td></tr>
          <tr><td>\u0412\u0438\u0441\u044F\u0447\u0438\u0439</td><td>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435 \u0433\u043B\u0430\u0432\u043D\u044B\u0445 \u043A\u0430\u0431\u0435\u043B\u0435\u0439</td><td>\u0434\u043E 2\xA0000\xA0\u043C</td></tr>
          <tr><td>\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439</td><td>\u0418\u0437\u0433\u0438\u0431 \u043A\u0440\u044B\u043B\u044C\u0435\u0432; \u043A\u0440\u044B\u043B\u044C\u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442\u0441\u044F, \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u044F \u0441\u0443\u0434\u0430</td><td>\u0434\u043E 70\xA0\u043C</td></tr>
          <tr><td>\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439</td><td>\u041F\u043B\u0430\u0432\u0443\u0447\u0435\u0441\u0442\u044C (\u0437\u0430\u043A\u043E\u043D \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430)</td><td>\u043B\u044E\u0431\u043E\u0439 \u043D\u0430 \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u0435</td></tr>
        </tbody>
      </table>
      <p>\u0415\u0441\u043B\u0438 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E, \u0434\u043B\u0438\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0434\u0435\u043B\u044F\u0442 \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432 \u2014 \u0442\u0430\u043A \u0441\u0442\u0440\u043E\u044F\u0442 <b>\u0432\u0438\u0430\u0434\u0443\u043A\u0438</b>. \u0415\u0441\u043B\u0438 \u043D\u0435\u043B\u044C\u0437\u044F (\u0433\u043B\u0443\u0431\u043E\u043A\u043E\u0435 \u0443\u0449\u0435\u043B\u044C\u0435, \u0431\u0443\u0440\u043D\u0430\u044F \u0440\u0435\u043A\u0430, \u0444\u0430\u0440\u0432\u0430\u0442\u0435\u0440) \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430, \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u0432\u0441\u0451 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 10 \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u2014 \u043F\u043E \u043E\u0434\u043D\u043E\u0439 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0442\u0438\u043F. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u043E\u0441\u0442\u044B \u0432 3D \u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u0445\u0435\u043C\u0443 \u0443\u0441\u0438\u043B\u0438\u0439.</div>`,quiz:{q:"\u041A\u0430\u043A\u043E\u0439 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0441\u0430\u043C\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442?",options:["\u0410\u0440\u043E\u0447\u043D\u044B\u0439","\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439","\u0412\u0438\u0441\u044F\u0447\u0438\u0439"],answer:2}},{id:"forces",title:"\u0421\u0436\u0430\u0442\u0438\u0435, \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435, \u0438\u0437\u0433\u0438\u0431",icon:"th-forces",minutes:7,lead:"\u041B\u044E\u0431\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0430 \u043C\u043E\u0441\u0442 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0443\u0441\u0438\u043B\u0438\u044F. \u0418\u043D\u0436\u0435\u043D\u0435\u0440\u0443 \u0432\u0430\u0436\u043D\u043E, \u0447\u0442\u043E\u0431\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u043B \u0442\u0430\u043A, \u043A\u0430\u043A \xAB\u0443\u0434\u043E\u0431\u043D\u043E\xBB \u0435\u0433\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0443.",body:`
      <h3>\u0411\u0430\u043B\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431</h3>
      ${Bv}
      <p>\u041F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439 \u0431\u0430\u043B\u043A\u0430 \u043F\u0440\u043E\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0412\u0435\u0440\u0445\u043D\u0438\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430 \u0443\u043A\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u2014 <span class="c-compress">\u0441\u0436\u0430\u0442\u0438\u0435</span>, \u043D\u0438\u0436\u043D\u0438\u0435 \u0443\u0434\u043B\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u2014 <span class="c-tension">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>. \u0411\u0435\u0442\u043E\u043D \u0445\u043E\u0440\u043E\u0448\u043E \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0436\u0430\u0442\u0438\u044E, \u043D\u043E \u043F\u043B\u043E\u0445\u043E \u2014 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u044E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u043D\u0438\u0436\u043D\u044E\u044E \u0437\u043E\u043D\u0443 \u043A\u043B\u0430\u0434\u0443\u0442 \u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443.</p>
      <h3>\u0410\u0440\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435</h3>
      ${kv}
      <p>\u0410\u0440\u043A\u0430 \xAB\u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442\xBB \u0431\u0435\u0440\u0435\u0433\u0430 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0438\u043B\u043E\u0439 \u2014 <b>\u0440\u0430\u0441\u043F\u043E\u0440\u043E\u043C</b>. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0440\u0430\u0441\u043F\u043E\u0440\u043D\u044B\u0435 \u0430\u0440\u043A\u0438 \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0435, \u043B\u0443\u0447\u0448\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435: \u043F\u043E\u0434 \u0440\u0430\u0441\u043F\u043E\u0440\u043E\u043C \u0441\u043B\u0430\u0431\u044B\u0439 \u0433\u0440\u0443\u043D\u0442 \u0441\u0434\u0432\u0438\u043D\u0435\u0442\u0441\u044F, \u0438 \u0430\u0440\u043A\u0430 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u0442\u0441\u044F. \u0415\u0441\u043B\u0438 \u0431\u0435\u0440\u0435\u0433\u0430 \u0441\u043B\u0430\u0431\u044B\u0435, \u0440\u0430\u0441\u043F\u043E\u0440 \u0437\u0430\u043C\u044B\u043A\u0430\u044E\u0442 <b>\u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439</b> \u2014 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u043E\u0439 \u0431\u0430\u043B\u043A\u043E\u0439 \u043C\u0435\u0436\u0434\u0443 \u043F\u044F\u0442\u0430\u043C\u0438 \u0430\u0440\u043A\u0438. \u0422\u0430\u043A \u0443\u0441\u0442\u0440\u043E\u0435\u043D \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439.</p>
      <h3>\u041A\u0430\u0431\u0435\u043B\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0430 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</h3>
      ${zv}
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
      <p>\u0412\u0435\u0442\u0435\u0440 \u0434\u0430\u0432\u0438\u0442 \u043D\u0430 \u043F\u0440\u043E\u043B\u0451\u0442 \u0438 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F. \u0412 \u0441\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0440\u0430\u0439\u043E\u043D\u0430\u0445 (7\u20139\xA0\u0431\u0430\u043B\u043B\u043E\u0432) \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u044E\u0442 \u0441\u0435\u0439\u0441\u043C\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044E \u0438 \u0443\u0441\u0438\u043B\u0435\u043D\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B. \u041D\u0430 \u0440\u0435\u043A\u0430\u0445 \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043B\u044C\u0434\u0430 \u0438 \u0440\u0430\u0437\u043C\u044B\u0432 \u0434\u043D\u0430 \u0443 \u043E\u043F\u043E\u0440.</p>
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
      <p>\u041B\u0443\u0447\u0448\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u2014 \u0441\u043A\u0430\u043B\u0430. \u041D\u0430 \u0441\u043B\u0430\u0431\u044B\u0445 \u0433\u0440\u0443\u043D\u0442\u0430\u0445 \u043E\u043F\u043E\u0440\u044B \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u0441\u0432\u0430\u0438 \u0434\u043B\u0438\u043D\u043E\u0439 \u0434\u0435\u0441\u044F\u0442\u043A\u0438 \u043C\u0435\u0442\u0440\u043E\u0432. \u0412 \u0431\u044B\u0441\u0442\u0440\u043E\u0439 \u0440\u0435\u043A\u0435 \u0432\u043E\u0434\u0430 \u0432\u044B\u043C\u044B\u0432\u0430\u0435\u0442 \u0433\u0440\u0443\u043D\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 \u043E\u043F\u043E\u0440 \u2014 \u044D\u0442\u043E \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F <b>\u0440\u0430\u0437\u043C\u044B\u0432</b>, \u043E\u0434\u043D\u0430 \u0438\u0437 \u0447\u0430\u0441\u0442\u044B\u0445 \u043F\u0440\u0438\u0447\u0438\u043D \u0430\u0432\u0430\u0440\u0438\u0439 \u043C\u043E\u0441\u0442\u043E\u0432.</p>`,quiz:{q:"\u041A\u0430\u043A \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u043C\u044B\u0432\u0430\u043D\u0438\u0435 \u0433\u0440\u0443\u043D\u0442\u0430 \u0432\u043E\u043A\u0440\u0443\u0433 \u043E\u043F\u043E\u0440 \u0442\u0435\u0447\u0435\u043D\u0438\u0435\u043C \u0440\u0435\u043A\u0438?",options:["\u0420\u0430\u0441\u043F\u043E\u0440","\u0420\u0430\u0437\u043C\u044B\u0432","\u0424\u043B\u0430\u0442\u0442\u0435\u0440"],answer:1}},{id:"calc",title:"\u0420\u0430\u0441\u0447\u0451\u0442 \u0438 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438",icon:"th-calc",minutes:6,lead:"\u0420\u0430\u0441\u0447\u0451\u0442 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0445\u0432\u0430\u0442\u0438\u0442 \u043B\u0438 \u043C\u043E\u0441\u0442\u0443 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438. \u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u043F\u043E \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F\u043C.",body:`
      <h3>\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F</h3>
      ${Hv}
      <p>\u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 <b>u = \u0432\u043E\u0437\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 / \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C</b>. \u0415\u0441\u043B\u0438 u \u2264 1 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0432\u0435\u043B\u0438\u0447\u0438\u043D\u0430 K = 1/u \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 <b>\u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438</b>.</p>
      <h3>\u0414\u0432\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u043F\u0440\u0435\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0439</h3>
      <ul>
        <li><b>\u041F\u0435\u0440\u0432\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043F\u043E\u0442\u0435\u0440\u044F \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438: \u0440\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435, \u043F\u043E\u0442\u0435\u0440\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438, \u043E\u043F\u0440\u043E\u043A\u0438\u0434\u044B\u0432\u0430\u043D\u0438\u0435.</li>
        <li><b>\u0412\u0442\u043E\u0440\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430</b> \u2014 \u043D\u0435\u043F\u0440\u0438\u0433\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u043A \u043D\u043E\u0440\u043C\u0430\u043B\u044C\u043D\u043E\u0439 \u044D\u043A\u0441\u043F\u043B\u0443\u0430\u0442\u0430\u0446\u0438\u0438: \u0447\u0440\u0435\u0437\u043C\u0435\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0433\u0438\u0431\u044B, \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F, \u0442\u0440\u0435\u0449\u0438\u043D\u044B.</li>
      </ul>
      <h3>\u0423\u0440\u043E\u043A \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437</h3>
      <p>\u0412 1940 \u0433\u043E\u0434\u0443 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437 \u0432 \u0421\u0428\u0410 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u043B\u0441\u044F \u043F\u0440\u0438 \u0432\u0435\u0442\u0440\u0435 \u0432\u0441\u0435\u0433\u043E \u043E\u043A\u043E\u043B\u043E 19\xA0\u043C/\u0441: \u0443\u0437\u043A\u043E\u0435 \u0438 \u0433\u0438\u0431\u043A\u043E\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u0432\u043E\u0448\u043B\u043E \u0432 \u0430\u0432\u0442\u043E\u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F (\u0444\u043B\u0430\u0442\u0442\u0435\u0440). \u0421 \u0442\u0435\u0445 \u043F\u043E\u0440 \u0432\u0441\u0435 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043C\u043E\u0441\u0442\u044B \u043F\u0440\u043E\u0434\u0443\u0432\u0430\u044E\u0442 \u0432 \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0442\u0440\u0443\u0431\u0430\u0445.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u0415\u0441\u043B\u0438 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u0430\u0451\u0442 u &gt; 1, \u043C\u043E\u0441\u0442 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F <span class="c-fail">\u043A\u0440\u0430\u0441\u043D\u044B\u043C</span> \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0438\u0447\u0438\u043D\u0443 \u043E\u0442\u043A\u0430\u0437\u0430.</div>`,quiz:{q:"\u0427\u0435\u043C\u0443 \u0440\u0430\u0432\u0435\u043D \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K, \u0435\u0441\u043B\u0438 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F u = 0,5?",options:["0,5","1","2"],answer:2}},{id:"moscow",title:"\u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B",icon:"br-suspension",minutes:8,lead:"\u041C\u043E\u0441\u043A\u0432\u0430-\u0440\u0435\u043A\u0430 \u0438 \u0435\u0451 \u043F\u0440\u0438\u0442\u043E\u043A\u0438 \u0434\u0430\u043B\u0438 \u0433\u043E\u0440\u043E\u0434\u0443 \u043F\u043E\u0447\u0442\u0438 \u0432\u0441\u0435 \u0442\u0438\u043F\u044B \u043C\u043E\u0441\u0442\u043E\u0432. \u041A\u0430\u0436\u0434\u044B\u0439 \u0438\u0437 \u043D\u0438\u0445 \u0432\u044B\u0431\u0440\u0430\u043D \u043F\u043E\u0434 \u0441\u0432\u043E\u044E \u0437\u0430\u0434\u0430\u0447\u0443: \u0447\u0442\u043E \u0432\u0435\u0437\u0442\u0438, \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0435\u0441\u0442\u0430 \u0432 \u0440\u0443\u0441\u043B\u0435, \u043A\u0430\u043A\u0438\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u0438 \u043A\u0430\u043A\u0438\u0435 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0438 \u0432 \u0433\u043E\u0434 \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438.",body:`
      <h3>\u0422\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F: \u043A\u0430\u043A \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443</h3>
      <table class="t-table">
        <thead><tr><th>\u0413\u0440\u0443\u043F\u043F\u0430</th><th>\u041A\u0430\u043A \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442</th><th>\u041F\u0440\u0438\u043C\u0435\u0440 \u0432 \u041C\u043E\u0441\u043A\u0432\u0435</th></tr></thead>
        <tbody>
          <tr><td>\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0435</td><td>\u041F\u0440\u043E\u043B\u0451\u0442 \u0438\u0437\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F, \u043E\u043F\u043E\u0440\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435</td><td>\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u0422\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430 (2003)</td></tr>
          <tr><td>\u0410\u0440\u043E\u0447\u043D\u044B\u0435</td><td>\u0410\u0440\u043A\u0430 \u0441\u0436\u0430\u0442\u0430 \u0438 \u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442 \u043E\u043F\u043E\u0440\u044B</td><td>\u041B\u0443\u0436\u043D\u0435\u0446\u043A\u0438\u0439 \u043C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442 (1958)</td></tr>
          <tr><td>\u0410\u0440\u043A\u0430 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443</td><td>\u041F\u0440\u043E\u0435\u0437\u0434 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D \u043A \u0430\u0440\u043A\u0435, \u0440\u0430\u0441\u043F\u043E\u0440 \u0437\u0430\u043C\u044B\u043A\u0430\u0435\u0442 \u0437\u0430\u0442\u044F\u0436\u043A\u0430 \u0438\u043B\u0438 \u0431\u0435\u0440\u0443\u0442 \u043E\u043F\u043E\u0440\u044B</td><td>\u0410\u0440\u043A\u0438 \u041E\u043A\u0440\u0443\u0436\u043D\u043E\u0439 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0433\u0438 (1907) \u2014 \u043D\u044B\u043D\u0435 \u041F\u0443\u0448\u043A\u0438\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442</td></tr>
          <tr><td>\u0412\u0438\u0441\u044F\u0447\u0438\u0435</td><td>\u041F\u0440\u043E\u043B\u0451\u0442 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D \u043A \u043A\u0430\u0431\u0435\u043B\u044F\u043C \u0438\u043B\u0438 \u0446\u0435\u043F\u044F\u043C, \u043F\u0435\u0440\u0435\u0431\u0440\u043E\u0448\u0435\u043D\u043D\u044B\u043C \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B</td><td>\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442 (1938)</td></tr>
          <tr><td>\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0435</td><td>\u041F\u0440\u043E\u043B\u0451\u0442 \u0434\u0435\u0440\u0436\u0430\u0442 \u043F\u0440\u044F\u043C\u044B\u0435 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u0435 \u0432\u0430\u043D\u0442\u044B, \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u0435 \u043D\u0430 \u043F\u0438\u043B\u043E\u043D\u0435</td><td>\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 (2007)</td></tr>
          <tr><td>\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0435</td><td>\u041F\u0440\u043E\u043B\u0451\u0442 \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0438\u0437 \u043E\u043F\u043E\u0440\u044B \u0431\u0435\u0437 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u043A\u043E\u043D\u0446\u0435</td><td>\u041F\u0430\u0440\u044F\u0449\u0438\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0417\u0430\u0440\u044F\u0434\u044C\u0435 (2017)</td></tr>
        </tbody>
      </table>
      <h3>\u0427\u0442\u043E \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0432\u044B\u0431\u043E\u0440</h3>
      <ul>
        <li><b>\u041D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435.</b> \u041F\u043E\u0435\u0437\u0434\u0443 \u0438 \u043C\u0435\u0442\u0440\u043E \u043D\u0443\u0436\u0435\u043D \u0436\u0451\u0441\u0442\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442: \u0433\u0438\u0431\u043A\u0438\u0435 \u0432\u0438\u0441\u044F\u0447\u0438\u0435 \u0441\u0445\u0435\u043C\u044B \u0434\u043B\u044F \u043D\u0438\u0445 \u043D\u0435 \u0433\u043E\u0434\u044F\u0442\u0441\u044F. \u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043B\u0451\u0433\u043A\u0438\u0439 \u2014 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u0434\u043B\u044F \u043D\u0435\u0433\u043E \u0438\u0437\u0431\u044B\u0442\u043E\u0447\u043D\u044B.</li>
        <li><b>\u0420\u0443\u0441\u043B\u043E \u0438 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E.</b> \u041A\u043E\u0433\u0434\u0430 \u043E\u043F\u043E\u0440\u044B \u0432 \u0432\u043E\u0434\u0435 \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F, \u043D\u0443\u0436\u0435\u043D \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u2014 \u0430\u0440\u043A\u0430, \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u0438\u043B\u0438 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442.</li>
        <li><b>\u0412\u044B\u0441\u043E\u0442\u0430 \u043F\u0440\u043E\u0435\u0437\u0434\u0430.</b> \u0410\u0440\u043A\u0435 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443 \u043D\u0443\u0436\u043D\u043E \u043C\u0435\u0441\u0442\u043E \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C. \u0415\u0441\u043B\u0438 \u0434\u043E\u0440\u043E\u0433\u0443 \u0438\u043B\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u0443\u044E \u0434\u043E\u0440\u043E\u0433\u0443 \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0442\u044C, \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u0437\u0434\u043E\u043C: \u0430\u0440\u043A\u0443 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443, \u043A\u0430\u0431\u0435\u043B\u0438 \u0438\u043B\u0438 \u0432\u0430\u043D\u0442\u044B.</li>
        <li><b>\u042D\u043F\u043E\u0445\u0430.</b> \u041C\u043E\u0441\u0442 \u0441\u0442\u0440\u043E\u044F\u0442 \u0438\u0437 \u0442\u043E\u0433\u043E, \u0447\u0442\u043E \u0443\u0436\u0435 \u0443\u043C\u0435\u044E\u0442: \u043F\u0435\u0440\u0432\u044B\u0439 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u2014 \u0421\u0442\u0440\u0451\u043C\u0441\u0443\u043D\u0434 \u0432 \u0428\u0432\u0435\u0446\u0438\u0438 \u2014 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F \u043B\u0438\u0448\u044C \u0432 1955\u20131956 \u0433\u043E\u0434\u0430\u0445, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0443 \u041A\u0440\u044B\u043C\u0441\u043A\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430 1938 \u0433\u043E\u0434\u0430 \u0442\u0430\u043A\u043E\u0439 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u043D\u0435 \u0431\u044B\u043B\u043E.</li>
      </ul>
      <h3>\u041F\u044F\u0442\u044C \u043C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0438\u0445 \u0438\u0441\u0442\u043E\u0440\u0438\u0439</h3>
      <p><b>\u041E\u043A\u0440\u0443\u0436\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430, 1907.</b> \u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u043B\u0430 \u0440\u0435\u043A\u0443 \u0441\u0435\u0440\u043F\u043E\u0432\u0438\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0430\u0440\u043A\u0430\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 135\xA0\u043C (\u0438\u043D\u0436\u0435\u043D\u0435\u0440 \u041B.\xA0\u0414.\xA0\u041F\u0440\u043E\u0441\u043A\u0443\u0440\u044F\u043A\u043E\u0432, \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440 \u0410.\xA0\u041D.\xA0\u041F\u043E\u043C\u0435\u0440\u0430\u043D\u0446\u0435\u0432). \u0412 1999\u20132001 \u0433\u043E\u0434\u0430\u0445 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0432\u0435\u0437\u043B\u0438 \u043F\u043E \u0440\u0435\u043A\u0435 \u043D\u0430 \u0431\u0430\u0440\u0436\u0430\u0445 \u2014 \u043E\u043D\u0438 \u0441\u0442\u0430\u043B\u0438 \u041F\u0443\u0448\u043A\u0438\u043D\u0441\u043A\u0438\u043C \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C \u0438 \u043C\u043E\u0441\u0442\u043E\u043C \u0411\u043E\u0433\u0434\u0430\u043D\u0430 \u0425\u043C\u0435\u043B\u044C\u043D\u0438\u0446\u043A\u043E\u0433\u043E.</p>
      <p><b>\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, 1938.</b> \u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u041C\u043E\u0441\u043A\u0432\u044B: \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0446\u0435\u043F\u0438, \u043F\u0440\u043E\u043B\u0451\u0442 168\xA0\u043C \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435, \u043F\u0440\u043E\u0435\u0437\u0436\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u2014 \u043D\u0435\u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438.</p>
      <p><b>\u041B\u0443\u0436\u043D\u0435\u0446\u043A\u0438\u0439 \u043C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442, 1958.</b> \u0414\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u044B\u0439 \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442: \u043D\u0430\u0432\u0435\u0440\u0445\u0443 \u2014 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438, \u0432\u043D\u0438\u0437\u0443 \u2014 \u043C\u0435\u0442\u0440\u043E \u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F \xAB\u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B\xBB. \u0411\u0435\u0442\u043E\u043D \u0441 \u0434\u043E\u0431\u0430\u0432\u043A\u043E\u0439 \u0441\u043E\u043B\u0438 \u0434\u043B\u044F \u0431\u044B\u0441\u0442\u0440\u043E\u0433\u043E \u0442\u0432\u0435\u0440\u0434\u0435\u043D\u0438\u044F \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u043B \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443 \u2014 \u043C\u043E\u0441\u0442 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0434\u043E\u043B\u0433\u043E \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u0438\u0440\u043E\u0432\u0430\u0442\u044C, \u0441\u0442\u0430\u043D\u0446\u0438\u044E \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u0437\u0430\u043D\u043E\u0432\u043E \u0432 2002 \u0433\u043E\u0434\u0443.</p>
      <p><b>\u0422\u0440\u0435\u0442\u044C\u0435 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E, 2003.</b> \u041C\u043D\u043E\u0433\u043E\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u044B\u0435 \u0431\u0430\u043B\u043E\u0447\u043D\u044B\u0435 \u044D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u043D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0438 \u043F\u0443\u0442\u044F\u043C\u0438: \u043E\u043F\u043E\u0440\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E, \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043D\u0435 \u043D\u0443\u0436\u043D\u044B.</p>
      <p><b>\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u043D\u044B\u0439 \u043C\u043E\u0441\u0442, 2007.</b> \u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0433\u043B\u0430\u0432\u043D\u044B\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 409,5\xA0\u043C: \u0432\u0430\u043D\u0442\u044B \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u044B \u043A \u043F\u0438\u043B\u043E\u043D\u0443-\u0430\u0440\u043A\u0435 \u0432\u044B\u0441\u043E\u0442\u043E\u0439 105\xA0\u043C \u043D\u0430\u0434 \u0440\u0435\u043A\u043E\u0439.</p>
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u041A\u0430\u0436\u0434\u044B\u0439 \u043A\u0435\u0439\u0441 \u2014 \u043E\u0434\u043D\u0430 \u0438\u0437 \u044D\u0442\u0438\u0445 \u0438\u0441\u0442\u043E\u0440\u0438\u0439. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u0435\u0439\u0441, \u043F\u043E\u0434\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u0438 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u0432\u044B\u0431\u043E\u0440 \u0441 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u043C \u0440\u0435\u0448\u0435\u043D\u0438\u0435\u043C \u0432 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u043A\u0435\u0439\u0441\u0430.</div>`,quiz:{q:"\u041F\u043E\u0447\u0435\u043C\u0443 \u0434\u043B\u044F \u041A\u0440\u044B\u043C\u0441\u043A\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0432 1938 \u0433\u043E\u0434\u0443 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043B\u0438 \u0432\u0430\u043D\u0442\u043E\u0432\u0443\u044E \u0441\u0445\u0435\u043C\u0443?",options:["\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u0442\u043E\u0433\u0434\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0441\u0442\u0440\u043E\u0438\u043B\u0438","\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u043D\u0435 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438","\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B"],answer:0}}],_c=i=>Zn.find(t=>t.id===i);var $t=(i,t=0)=>Number(i).toLocaleString("ru-RU",{minimumFractionDigits:t,maximumFractionDigits:t}),he="\xA0",xc=i=>$t(i,i<1&&Math.round(i*100)%10!==0?2:1),Kn=(i,[t,e,n])=>{if(!Number.isInteger(i))return e;let s=Math.abs(i)%100,r=s%10;return s>10&&s<20?n:r===1?t:r>=2&&r<=4?e:n},Sr=["\u0431\u0430\u043B\u043B","\u0431\u0430\u043B\u043B\u0430","\u0431\u0430\u043B\u043B\u043E\u0432"],ru=i=>$t(i,Number.isInteger(i)?0:1),wr={ok:{label:"\u041C\u043E\u0441\u0442 \u043F\u0440\u043E\u0448\u0451\u043B \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435",short:"\u041D\u0430\u0434\u0451\u0436\u043D\u043E"},warn:{label:"\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442, \u043D\u043E \u043D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435",short:"\u041D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435"},fail:{label:"\u041C\u043E\u0441\u0442 \u043D\u0435 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443",short:"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435"}};function Oi(i,t){if(t.floating)return{spans:1,effSpan:0,piers:0};if(!t.multiSpan)return{spans:1,effSpan:i.span,piers:0};let e=Math.max(1,Math.ceil(i.span/(t.maxSpan*.85))),n=Math.min(i.maxPiers+1,e);return{spans:n,effSpan:i.span/n,piers:n-1}}var br=i=>i.noun||`${i.name} \u043C\u043E\u0441\u0442`,Go=i=>i[0].toLowerCase()+i.slice(1),Cf={rock:.45,gravel:.8,clay:1.25,silt:1.7};function es(i,t,e,n="mid",s=!0){let r=Mr.find(S=>S.id===n)||Mr[1],o=Oi(i,t),a=t.floating?0:o.effSpan/t.maxSpan,c=e.rail?1/t.railFactor:1,l=e.q*e.dyn*r.k,h=l*c,u=t.capacity*(1.15-.35*Math.min(a,1.2))/Math.max(1,a),d=[];{let S=t.floating?.1:a,x;t.floating?x="\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043B\u0435\u0436\u0430\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435 \u2014 \u0434\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430.":o.spans>1?x=`${o.spans} ${Kn(o.spans,["\u043F\u0440\u043E\u043B\u0451\u0442","\u043F\u0440\u043E\u043B\u0451\u0442\u0430","\u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432"])} \u043F\u043E ${$t(o.effSpan)}${he}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${$t(t.maxSpan)}${he}\u043C.`:x=`\u041F\u0440\u043E\u043B\u0451\u0442 ${$t(i.span)}${he}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C ${$t(t.maxSpan)}${he}\u043C.`;let M="";S>1&&(t.multiSpan?i.maxPiers===0?M=`\u0412 \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 ${Go(br(t))} \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${$t(t.maxSpan)}${he}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${$t(i.span)}${he}\u043C \u2014 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E.`:M=`\u0414\u0430\u0436\u0435 \u0441 ${i.maxPiers} ${Kn(i.maxPiers,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u043E\u0439 \u043E\u043F\u043E\u0440\u043E\u0439","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"])} \u043F\u0440\u043E\u043B\u0451\u0442 ${$t(o.effSpan)}${he}\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 \u0432 \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 ${$t(t.maxSpan)}${he}\u043C.`:M=`\u0412 \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 ${Go(br(t))} \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${$t(t.maxSpan)}${he}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${$t(i.span)}${he}\u043C.`),d.push({id:"span",name:"\u0414\u043B\u0438\u043D\u0430 \u043F\u0440\u043E\u043B\u0451\u0442\u0430",u:S,text:x,fail:M,theory:"types"})}{let S=h/u,x=`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${$t(l,1)}${he}\u043A\u041D/\u043C \xB7 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C ${$t(u/c,1)}${he}\u043A\u041D/\u043C.`,M="";S>1&&(M=e.rail&&t.railFactor<=.5?`${br(t)} \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0433\u0438\u0431\u043A\u0438\u0439 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432: \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E.`:e.rail&&t.railFactor<.9?`${br(t)} \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D \u043D\u0430 \u0442\u0430\u043A\u0443\u044E \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u043E\u0442 \u043F\u043E\u0435\u0437\u0434\u043E\u0432: \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0442\u044F\u0436\u0451\u043B\u043E\u0433\u043E \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435.`:`\u041F\u043E\u0433\u043E\u043D\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${$t(l,1)}${he}\u043A\u041D/\u043C \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u043D\u0435\u0441\u0443\u0449\u0443\u044E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F (${$t(u/c,1)}${he}\u043A\u041D/\u043C).`),d.push({id:"strength",name:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C",u:S,text:x,fail:M,theory:"loads"})}{let S=h/t.capacity*(.55+.6*Math.min(a,3))*(t.floating,1),x=e.rail?600:400,M=Math.round(x/Math.max(S,.05)),P=`\u041F\u0440\u043E\u0433\u0438\u0431 \u2248 L/${$t(M)} \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C L/${x}.`,D=S>1?`\u041F\u0440\u043E\u0433\u0438\u0431 \u0432 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (L/${$t(M)}) \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E L/${x} \u2014 \u043C\u043E\u0441\u0442 \xAB\u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442\xBB.`:"";d.push({id:"stiffness",name:"\u0416\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C (\u043F\u0440\u043E\u0433\u0438\u0431)",u:S,text:P,fail:D,theory:"calc"})}{let S=t.windLimit/(1+.25*Math.min(a,1.5)),x=i.wind/S,M=a<.05?`\u0412\u0435\u0442\u0435\u0440 ${$t(i.wind)}${he}\u043C/\u0441 \xB7 \u043F\u0440\u0435\u0434\u0435\u043B \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438 ${$t(S)}${he}\u043C/\u0441.`:`\u0412\u0435\u0442\u0435\u0440 ${$t(i.wind)}${he}\u043C/\u0441 \xB7 \u0434\u043B\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 ${$t(o.effSpan)}${he}\u043C \u043F\u0440\u0435\u0434\u0435\u043B \u2248${he}${$t(S)}${he}\u043C/\u0441.`,P=x>1?`\u0412\u0435\u0442\u0435\u0440 ${$t(i.wind)}${he}\u043C/\u0441 \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u0440\u0435\u0434\u0435\u043B\u0430 \u2248${he}${$t(S)}${he}\u043C/\u0441 \u0434\u043B\u044F \u0442\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u2014 \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F (\u0432\u0441\u043F\u043E\u043C\u043D\u0438\u0442\u0435 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437, 1940).`:"";d.push({id:"wind",name:"\u0412\u0435\u0442\u0440\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",u:x,text:M,fail:P,theory:"calc"})}{let S=i.seismic/t.seismicLimit,x=i.seismic?`\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C ${i.seismic}${he}${Kn(i.seismic,Sr)} \xB7 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 ${ru(t.seismicLimit)}${he}${Kn(t.seismicLimit,Sr)}.`:"\u0420\u0430\u0439\u043E\u043D \u043D\u0435\u0441\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u043D.",M=S>1?`\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0437\u0435\u043C\u043B\u0435\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435 \u0441\u0438\u043B\u043E\u0439 ${i.seismic}${he}${Kn(i.seismic,Sr)}.`:"";d.push({id:"seismic",name:"\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",u:S,text:x,fail:M,theory:"loads"})}{let S=.35,x=`\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u2014 ${ci[i.ground].short}.`,M="",P={rock:0,gravel:.1,clay:.15,silt:.25}[i.ground];if(t.floating){let D=Math.max(i.flow/1.2,i.waves/1,.2),B=i.height>15;S=B?Math.max(D,2.4):D,x=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${xc(i.flow)}${he}\u043C/\u0441 \xB7 \u0432\u043E\u043B\u043D\u0430 ${$t(i.waves,1)}${he}\u043C.`;let H=D>1?i.flow>1.2?`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${xc(i.flow)}${he}\u043C/\u0441 \u0441\u043E\u0440\u0432\u0451\u0442 \u043F\u043E\u043D\u0442\u043E\u043D\u044B \u0441 \u044F\u043A\u043E\u0440\u0435\u0439`:`\u0412\u043E\u043B\u043D\u044B \u0432\u044B\u0441\u043E\u0442\u043E\u0439 ${$t(i.waves,1)}${he}\u043C \u0440\u0430\u0437\u0440\u0443\u0448\u0430\u0442 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043D\u0430\u0441\u0442\u0438\u043B`:"";B&&H?M=`${H}, \u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0435 ${$t(i.height)}${he}\u043C.`:B?M="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435, \u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435\u043C.":H&&(M=`${H}.`)}else if(t.needsRock)S=Cf[i.ground],x=`\u0420\u0430\u0441\u043F\u043E\u0440 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u043D\u0430 ${ci[i.ground].acc}.`,S>1&&(M=`\u0410\u0440\u043A\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0440\u0430\u0441\u043F\u043E\u0440 \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u043A\u0430\u043B\u0430, \u0430 \u0437\u0434\u0435\u0441\u044C ${ci[i.ground].name.toLowerCase()}.`);else if(t.thrust){S=Cf[i.ground]*t.thrust,x=`\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u0435 \u0441\u0442\u043E\u0439\u043A\u0438 \u0443\u043F\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0432 ${ci[i.ground].acc}.`;let D=S>1,B=i.height<5;B&&(S=Math.max(S,1.6)),D&&B?M=`\u0421\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u043B\u043E\u043D\u044B \u0438 \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${ci[i.ground].name.toLowerCase()} \u0438 \u0434\u043E\u0440\u043E\u0433\u0430 \u043B\u0438\u0448\u044C \u0432 ${ru(i.height)}${he}\u043C \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.`:B?M=`\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C \u0434\u043E\u0440\u043E\u0433\u0430 \u043B\u0438\u0448\u044C \u0432 ${ru(i.height)}${he}\u043C \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.`:D&&(M=`\u0421\u0442\u043E\u0439\u043A\u0438 \u0440\u0430\u043C\u044B \u043F\u0435\u0440\u0435\u0434\u0430\u044E\u0442 \u043D\u0430 \u0441\u043A\u043B\u043E\u043D\u044B \u0440\u0430\u0441\u043F\u043E\u0440 \u2014 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442, \u0430 \u0437\u0434\u0435\u0441\u044C ${ci[i.ground].name.toLowerCase()}.`)}else if(t.multiSpan&&Oi(i,t).piers>0){let D=Oi(i,t).piers;S=.35+i.flow/3+P*1.2,x=`${D} ${Kn(D,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u0430\u044F \u043E\u043F\u043E\u0440\u0430","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440"])} \xB7 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 ${xc(i.flow)}${he}\u043C/\u0441.`,S>1&&(M=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${xc(i.flow)}${he}\u043C/\u0441 \u043F\u043E\u0434\u043C\u043E\u0435\u0442 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435.`)}else S=({cable:.5,suspension:.5,cantilever:.45,bascule:.5,tiedarch:.4}[t.id]||.35)+P;d.push({id:"ground",name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B",u:S,text:x,fail:M,theory:"materials"})}if(i.fairway>0){let S,x="";if(t.floating)S=2,x="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E.";else{let P=Oi(i,t).effSpan;S=i.fairway/P,S>1&&(x=`\u041E\u043F\u043E\u0440\u044B \u0441\u0443\u0436\u0430\u044E\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u0434\u043E ${$t(P)}${he}\u043C \u043F\u0440\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0445 ${$t(i.fairway)}${he}\u043C.`)}let M=`\u0422\u0440\u0435\u0431\u0443\u0435\u043C\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u0441\u0443\u0434\u043E\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u2014 ${$t(i.fairway)}${he}\u043C.`;t.movable&&S<=1?M=`\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 ${$t(Oi(i,t).effSpan)}${he}\u043C \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u2014 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0441\u0443\u0434\u0430 \u043B\u044E\u0431\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u044B.`:t.movable&&(x=`\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 (\u0434\u043E ${$t(t.maxSpan)}${he}\u043C) \u043D\u0435 \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 ${$t(i.fairway)}${he}\u043C.`),d.push({id:"fairway",name:"\u0421\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442",u:S,text:M,fail:x,theory:"types"})}i.year&&t.since&&i.year<t.since&&d.push({id:"era",name:"\u0422\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438 \u044D\u043F\u043E\u0445\u0438",u:2,text:"",fail:`\u0412 ${i.year} \u0433\u043E\u0434\u0443 ${t.sinceNote}`,theory:"history"}),i.reject?.[t.id]&&d.push({id:"case",name:"\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0437\u0430\u0434\u0430\u0447\u0438",u:1.6,text:"",fail:i.reject[t.id],theory:"types"});let p=Math.max(...d.map(S=>S.u)),g=p>1?"fail":p>.8?"warn":"ok",v=1/Math.max(p,.01),m=d.reduce((S,x)=>x.u>S.u?x:S,d[0]),f={ped:.6,cars:1,trucks:1.2,metro:1.5,rail:1.4}[e.id]??1,E=i.span*t.costPerM*f,y=i.ideal.includes(t.id),_=0;g!=="fail"&&(_=y&&g==="ok"?3:g==="ok"?2:1);let b;if(g==="fail")b=m.fail||"\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.";else if(g==="warn")b=`\u0412\u0441\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B, \u043D\u043E \u043F\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \xAB${m.name.toLowerCase()}\xBB \u0437\u0430\u043F\u0430\u0441 \u043F\u043E\u0447\u0442\u0438 \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043D: ${Math.round(m.u*100)}% \u043E\u0442 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E.`;else if(y)b=`${t.full} \u2014 \u043E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438.`;else if(i.notes?.[t.id])b=`\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u043E\u043D \u0445\u0443\u0436\u0435: ${Go(i.notes[t.id])}`;else if(!s)b="\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u0435\u0441\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435.";else{let S=mn.filter(x=>i.ideal.includes(x.id)).map(x=>({b:x,r:es(i,x,e,n,!1)})).filter(x=>x.r.status!=="fail").sort((x,M)=>x.r.cost-M.r.cost);S.length?S[0].r.cost<E?b=`\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0435\u0441\u0442\u044C \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0435\u0435 \u0438 \u0434\u0435\u0448\u0435\u0432\u043B\u0435 \u2014 ${Go(br(S[0].b))}.`:b=`\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0435\u0435 ${Go(br(S[0].b))}.`:b="\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443. \u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u0441\u0445\u0435\u043C\u044B \u0441 \u043D\u0435\u0439 \u043D\u0435 \u0441\u043F\u0440\u0430\u0432\u044F\u0442\u0441\u044F \u2014 \u0437\u0434\u0435\u0441\u044C \u044D\u0442\u043E \u0445\u043E\u0440\u043E\u0448\u0435\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435."}let w=wr[g].label,A=wr[g].short;return g==="fail"&&(m.id==="fairway"?(w="\u041C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",A="\u041D\u0435 \u0433\u043E\u0434\u0438\u0442\u0441\u044F"):["span","ground","era","case"].includes(m.id)&&(w="\u0421\u0445\u0435\u043C\u0430 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438",A="\u041D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442")),{status:g,title:w,short:A,stars:_,safety:v,maxU:p,checks:d,worst:m,verdict:b,cost:E,layout:Oi(i,t),q:l,capacity:u,ideal:y}}function If(i){return i>=1e3?`${$t(i/1e3,1)} \u043C\u043B\u0440\u0434 \u20BD`:`${$t(i)} \u043C\u043B\u043D \u20BD`}var Tr=class extends si{constructor(){super();let t=new Re;t.deleteAttribute("uv");let e=new He({side:qe}),n=new He,s=new Co(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Nt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Li(t,n,6),a=new Xe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Nt(t,Er(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Nt(t,Er(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Nt(t,Er(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Nt(t,Er(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Nt(t,Er(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Nt(t,Er(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Er(i){return new Ao({color:0,emissive:16777215,emissiveIntensity:i})}function ou(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Oe,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Pf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][d]);let g=Pf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Pf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new tn(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ns(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Bi=new Uint8Array(512);{let i=ns(1337),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){let n=Math.floor(i()*(e+1));[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Bi[e]=t[e&255]}var Ar=(i,t,e)=>{let n=i&7,s=n<4?t:e,r=n<4?e:t;return(n&1?-s:s)+(n&2?-2*r:2*r)},Lf=i=>i*i*i*(i*(i*6-15)+10);function au(i,t){let e=Math.floor(i)&255,n=Math.floor(t)&255;i-=Math.floor(i),t-=Math.floor(t);let s=Lf(i),r=Lf(t),o=Bi[e]+n,a=Bi[e+1]+n,c=Ar(Bi[o],i,t)+s*(Ar(Bi[a],i-1,t)-Ar(Bi[o],i,t)),l=Ar(Bi[o+1],i,t-1)+s*(Ar(Bi[a+1],i-1,t-1)-Ar(Bi[o+1],i,t-1));return(c+r*(l-c))*.35}function Cn(i,t,e=5,n=2,s=.5){let r=0,o=.5,a=1;for(let c=0;c<e;c++)r+=o*au(i*a,t*a),a*=n,o*=s;return r}var Ue=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ge=(i,t,e)=>Math.min(e,Math.max(t,i)),Cs=(i,t,e)=>i+(t-i)*e;function Rr(i,t,e,{repeat:n=!0,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new lo(r);return n&&(a.wrapS=a.wrapT=Zs),s&&(a.colorSpace=rn),a.anisotropy=4,a}function lu(i,t,e,n,s,r,o=2){let a=ns(r);for(let c=0;c<n;c++)i.fillStyle=s[Math.floor(a()*s.length)],i.globalAlpha=.05+a()*.12,i.fillRect(a()*t,a()*e,o,o);i.globalAlpha=1}var sn={};function Df(){return sn.road||(sn.road=Rr(512,256,(i,t,e)=>{i.fillStyle="#3a3d42",i.fillRect(0,0,t,e),lu(i,t,e,9e3,["#22252a","#55585e","#2c2f33"],3),i.fillStyle="#e9e6dc",i.fillRect(0,14,t,6),i.fillRect(0,e-20,t,6),i.fillStyle="#f2c94c";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-3,80,6)}))}function vc(){return sn.rail||(sn.rail=Rr(512,256,(i,t,e)=>{i.fillStyle="#6b6258",i.fillRect(0,0,t,e),lu(i,t,e,16e3,["#4a433b","#8d8377","#3b352f","#a39a8e"],5,3);for(let n=6;n<t;n+=32)i.fillStyle="#4a3a2c",i.fillRect(n,56,16,144),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(n+13,56,3,144);i.fillStyle="#b8bcc2",i.fillRect(0,86,t,8),i.fillRect(0,162,t,8),i.fillStyle="#e4e7eb",i.fillRect(0,87,t,3),i.fillRect(0,163,t,3)}))}function cu(){return sn.concrete||(sn.concrete=Rr(256,256,(i,t,e)=>{i.fillStyle="#cfcac0",i.fillRect(0,0,t,e),lu(i,t,e,7e3,["#9d978c","#e6e1d6","#b3ada2"],11,2),i.strokeStyle="rgba(0,0,0,.08)";for(let n=0;n<e;n+=64)i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke()}))}function yc(){return sn.grid||(sn.grid=Rr(512,512,(i,t,e)=>{i.fillStyle="#eef1f5",i.fillRect(0,0,t,e),i.strokeStyle="rgba(70,90,120,.14)",i.lineWidth=1;for(let n=0;n<=t;n+=32)i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,e),i.stroke(),i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke();i.strokeStyle="rgba(70,90,120,.3)",i.lineWidth=2,i.strokeRect(1,1,t-2,e-2)},{}))}function Uf(){return sn.strata||(sn.strata=Rr(8,128,(i,t,e)=>{i.fillStyle="#9c9c9c",i.fillRect(0,0,t,e),i.fillStyle="#ffffff",i.fillRect(0,0,t,2),i.fillStyle="#6e6e6e",i.fillRect(0,2,t,3),i.fillStyle="#c8c8c8",i.fillRect(0,64,t,1)}))}function Nf(){return sn.lane||(sn.lane=Rr(512,256,(i,t,e)=>{i.fillStyle="#2c3038",i.fillRect(0,0,t,e),i.fillStyle="#c9ced8",i.fillRect(0,14,t,4),i.fillRect(0,e-18,t,4),i.fillStyle="#9aa1ad";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-2,72,4)}))}var Vv=new L(1,0,0),Gv=new L(0,1,0),hu=new Re(1,1,1),uu=new Wn(1,1,1,10,1),it=(i,t,e)=>new L(i,t,e);function Mi(i,t,e,n,s){if(!i.heightAt)return i.groundAt(t);let r=1/0;for(let o=0;o<=4;o++)for(let a=0;a<=2;a++)r=Math.min(r,i.heightAt(t-e+2*e*o/4,n+(s-n)*a/2));return r}function zn(i){return i.castShadow=!0,i.receiveShadow=!0,i}function Qt(i,t,e,n,s,r,o=1){let a=new L().subVectors(e,t),c=a.length(),l;return o>1?l=new Nt(new Re(c,s,n,o,1,1),r):(l=new Nt(hu,r),l.scale.set(c,s,n)),l.position.addVectors(t,e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(Vv,a.normalize()),i.add(zn(l)),l}function Is(i,t,e,n,s,r=1){let o=new L().subVectors(e,t),a=o.length(),c;return r>1?c=new Nt(new Wn(n,n,a,8,r),s):(c=new Nt(uu,s),c.scale.set(n,a,n)),c.position.addVectors(t,e).multiplyScalar(.5),c.quaternion.setFromUnitVectors(Gv,o.normalize()),i.add(zn(c)),c}function gn(i,t,e,n,s,r,o,a,c=1){let l=new Nt(new Re(e-t,s-n,o-r,c,1,1),a);return l.position.set((t+e)/2,(n+s)/2,(r+o)/2),i.add(zn(l)),l}function Ff(i,t,e,n,s=120){let r=new rr(t),o=new Nt(new Eo(r,s,e,8,!1),n);return i.add(zn(o)),o}function bi(i,t="steel"){let e=t==="steel",n=cu(),s={color:i,metalness:e?.55:.05,roughness:e?.42:.82,map:e?null:n},r=Df().clone(),o=vc().clone();r.needsUpdate=o.needsUpdate=!0;let a=(c,l)=>(c.userData.layer=l,c);return{roadMap:r,railMap:o,road:a(Bn({color:16777215,roughness:.9,map:r,role:"b",sb:.25,sp:.75,halfH:.3}),"deck"),slab:a(Bn({color:12104617,roughness:.85,map:n,role:"b",sb:.25,sp:.75,halfH:.35}),"deck"),curb:a(Bn({color:10131086,roughness:.8,map:n,role:"n"}),"deck"),rail:a(Bn({color:14212578,metalness:.5,roughness:.55,role:"n"}),"deck"),concrete:a(Bn({color:12433582,roughness:.88,map:n,role:"c",sb:.5,sp:.5}),"base"),comp:(c=.6,l=.6)=>Bn({...s,role:"c",sb:c,sp:l}),tens:(c=.6,l=.6,h=i)=>Bn({...s,color:h,role:"t",sb:c,sp:l}),bend:(c,l=.25,h=1)=>Bn({...s,role:"b",sb:l,sp:h,halfH:c}),neutral:()=>Bn({...s,role:"n"}),cable:(c=.6,l=.9)=>a(Bn({color:15330801,metalness:.8,roughness:.3,role:"t",sb:c,sp:l}),"cables")}}function kn(i,t,e,n,s,r){let o=n-e,a=ge(Math.round(o/1.5),6,220),c=(e+n)/2,l=new Nt(new Re(o,.7,r,a,1,1),t.slab);l.position.set(c,s-.45,0),i.add(zn(l));let h=new En(o,r-2.2,a,1);h.rotateX(-Math.PI/2);let u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setX(f,u.getX(f)*o/12);let d=new Nt(h,t.road);d.position.set(c,s-.08,0),d.receiveShadow=!0,i.add(d),t.roadMap.repeat.set(1,1),t.railMap.repeat.set(12/9,1);for(let f of[-1,1]){let E=new Nt(new Re(o,.32,1.1,a,1,1),t.curb);E.position.set(c,s+.02,f*(r/2-.55)),i.add(zn(E));for(let y of[.62,1.12]){let _=new Nt(new Re(o,.1,.1,a,1,1),t.rail);_.position.set(c,s+.18+y,f*(r/2-.1)),i.add(_)}}let p=Math.max(2,Math.floor(o/2.4)),g=new Li(hu,t.rail,p*2),v=new Ae,m=0;for(let f=0;f<p;f++){let E=e+(f+.5)*o/p;for(let y of[-1,1])v.compose(it(E,s+.75,y*(r/2-.1)),new dn,it(.1,1.2,.1)),g.setMatrixAt(m++,v)}g.castShadow=!0,i.add(g)}function Ps(i,t,e,n,s,r,o=7){for(let a of[-1,1]){let c=a*(e/2-1),l=a*(e/2+o);gn(i,Math.min(c,l),Math.max(c,l),Math.min(r,n)-16,n-.8,-s/2-1.2,s/2+1.2,t.concrete)}}function Cr(i,t,e,n,s,r,o,a){let l=r-1.1;for(let h of[-o*.27,o*.27]){let u=l-s;if(u<=.2)continue;let d=new Nt(uu,t);d.scale.set(a,u,a),d.position.set(n,s+u/2,h),d.userData.layer="base",i.add(zn(d))}if(gn(i,n-a*1.3,n+a*1.3,l,r,-o*.5,o*.5,e).userData.layer="base",r-s>22){let h=s+(l-s)*.5;gn(i,n-a*.6,n+a*.6,h-.5,h+.5,-o*.27,o*.27,e).userData.layer="base"}}function Wv(i){let{S:t,D:e,W:n,spans:s}=i,r=new Se,o=bi(i.color,"concrete");o.slab=Bn({color:12104617,roughness:.85,map:cu(),role:"c",sb:.25,sp:.75}),o.slab.userData.layer="deck";let a=t/s,c=ge(a*.06,1.1,3.4),l=e-.8,h=o.bend(c/2,.25,1);for(let d of[-n*.3,0,n*.3]){let p=new Nt(new Re(t+2,c,1.1,s*24,1,1),h);p.position.set(0,l-c/2,d),r.add(zn(p))}kn(r,o,-t/2-1,t/2+1,e,n);let u=o.comp(.55,.55);for(let d=1;d<s;d++){let p=-t/2+d*a,g=ge(a*.03,.6,1.4);Cr(r,u,o.concrete,p,Mi(i,p,g,-n*.3,n*.3)-2,l-c,n,g)}return Ps(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function $v(i){let{S:t,D:e,W:n,spans:s}=i,r=new Se,o=bi(i.color,"steel"),a=t/s,c=ge(a*.15,4.5,16),l=Math.max(6,2*Math.round(a/(c*1.1)/2)),h=a/l,u=n/2+.45,d=e-.55,p=d+c,g=o.comp(.35,1),v=o.tens(.35,1),m=o.comp(.5,.35),f=o.tens(.95,.3),E=o.neutral(),y=o.bend(.5,.3,.6),_=ge(c*.06,.5,.9);for(let b=0;b<s;b++){let w=-t/2+b*a;for(let S of[-u,u]){Qt(r,it(w,d,S),it(w+a,d,S),_,_*1.1,v,l*3),Qt(r,it(w+h,p,S),it(w+a-h,p,S),_*1.1,_*1.1,g,l*3),Qt(r,it(w,d,S),it(w+h,p,S),_*1.1,_*1.1,g,4),Qt(r,it(w+a,d,S),it(w+a-h,p,S),_*1.1,_*1.1,g,4);for(let x=1;x<l;x++)Qt(r,it(w+x*h,d,S),it(w+x*h,p,S),_*.7,_*.7,m,2);for(let x=1;x<l/2;x++)Qt(r,it(w+x*h,p,S),it(w+(x+1)*h,d,S),_*.6,_*.6,f,2),Qt(r,it(w+(l-x)*h,p,S),it(w+(l-x-1)*h,d,S),_*.6,_*.6,f,2)}for(let S=1;S<l;S++){let x=w+S*h;Qt(r,it(x,p,-u),it(x,p,u),.35,.45,E),S<l-1&&(Qt(r,it(x,p,-u),it(x+h,p,u),.18,.18,E),Qt(r,it(x,p,u),it(x+h,p,-u),.18,.18,E))}for(let S=0;S<=l;S++)Qt(r,it(w+S*h,d-.5,-u),it(w+S*h,d-.5,u),.5,.8,y);let A=ge(a*.025,.7,1.5);b>0&&Cr(r,o.comp(.55,.55),o.concrete,w,Mi(i,w,A,-(n+1.5)*.3,(n+1.5)*.3)-2,d-1,n+1.5,A)}return kn(r,o,-t/2-1,t/2+1,e,n),Ps(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function Xv(i){let{S:t,D:e,W:n}=i,s=new Se,r=bi(i.color,"concrete"),o=1/0;for(let _=1;_<20;_++)o=Math.min(o,i.groundAt(-t/2+t*_/20));let a=Math.max(o,i.waterY??-1e9),c=e-a,l=r.comp(.95,.45),h=36,u=n*.32,d=e-.8-1.3,p,g,v=u;if(c-2.5>=t*.07){let _=Math.min(t*.24,c-2.5);p=e-1.7-_,g=b=>p+_*(1-Math.pow(2*b/t,2))}else{let _=t*.24;p=Math.max(a+.6,e-6),g=b=>p+_*(1-Math.pow(2*b/t,2)),v=n/2+.6}for(let _ of[-v,v])for(let b=0;b<h;b++){let w=-t/2+t*b/h,A=-t/2+t*(b+1)/h,S=Math.abs((w+A)/t),x=ge(t*.022,1.2,3.2)*(1+S*.6);Qt(s,it(w,g(w),_),it(A,g(A),_),v===u?1.5:1.1,x,l)}let m=r.comp(.5,.45),f=r.tens(.55,.55);f.userData.layer="cables";let E=Math.max(8,Math.round(t/6));for(let _=1;_<E;_++){let b=-t/2+t*_/E,w=g(b);if(d-w>.8){for(let A of[-v,v])Qt(s,it(b,w,A),it(b,d,A),.8,.8,m,3);Qt(s,it(b,d-.4,-v),it(b,d-.4,v),.6,.8,r.concrete)}else if(w-e>1.2)for(let A of[-v,v])Is(s,it(b,w,A),it(b,e-.4,A),.08,f)}for(let _=2;_<h;_+=4){let b=-t/2+t*_/h;(g(b)-e>6||d-g(b)>.5)&&Qt(s,it(b,g(b),-v),it(b,g(b),v),.6,.9,r.neutral())}let y=r.bend(.65,.3,.5);for(let _ of[-u,u]){let b=new Nt(new Re(t+2,1.3,1,120,1,1),y);b.position.set(0,e-.8-.65,_),s.add(zn(b))}for(let _ of[-1,1])gn(s,_*t/2-4,_*t/2+4,p-6,p+2.5,-v-1,v+1,r.concrete);return kn(s,r,-t/2-1,t/2+1,e,n),Ps(s,r,t,e,n,i.bankY),{group:s,mats:r,spans:1}}function qv(i){let{S:t,D:e,W:n,spans:s}=i,r=new Se,o=bi(i.color,"steel"),a=t/s,c=a*.17,l=e-.6,h=n/2+.6,u=o.comp(.95,.45),d=o.tens(.6,.85),p=o.cable(.55,.55),g=o.neutral(),v=30,m=ge(a*.012,.8,1.6),f=ge(a*.016,1,2.6);for(let E=0;E<s;E++){let y=-t/2+E*a,_=b=>l+c*(1-Math.pow(2*(b-y-a/2)/a,2));for(let b of[-h,h]){for(let S=0;S<v;S++){let x=y+a*S/v,M=y+a*(S+1)/v;Qt(r,it(x,_(x),b),it(M,_(M),b),m,f,u)}Qt(r,it(y,l-.3,b),it(y+a,l-.3,b),m*.9,ge(a*.012,1,2.2),d,60);let w=Math.max(8,Math.round(a/4.5)),A=a*.14;for(let S=1;S<w;S++){let x=y+a*S/w;for(let M of[-1,1]){let P=x+M*A;P<y+1.2||P>y+a-1.2||Is(r,it(x,_(x)-f*.4,b),it(P,l+.2,b),.06,p)}}}for(let b=5;b<=v-5;b+=2){let w=y+a*b/v;if(!(_(w)-e<4.6)&&(Qt(r,it(w,_(w),-h),it(w,_(w),h),.35,.45,g),b+2<=v-5)){let A=y+a*(b+2)/v;Qt(r,it(w,_(w),-h),it(A,_(A),h),.2,.2,g)}}for(let b of[y+.6,y+a-.6])Qt(r,it(b,l-.6,-h),it(b,l-.6,h),1.2,1.4,o.bend(.5,.3,.6));if(E>0){let b=ge(a*.02,.8,1.6);Cr(r,o.comp(.55,.55),o.concrete,y,Mi(i,y,b,-n*.35,n*.35)-2,l-1,n+1.5,b)}}return kn(r,o,-t/2-1,t/2+1,e,n),Ps(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function Yv(i){let{S:t,D:e,W:n}=i,s=new Se,r=bi(i.color,"steel"),o=t*.26,a=t*.3,c=ge(t*.05,6.5,9),l=ge(t*.2,10,48),h=t/2+o,u=b=>{let w=Math.abs(Math.abs(b)-t/2),A=Math.abs(b)>t/2?o:a;return w>A?c:c+(l-c)*Math.pow(1-w/A,1.4)},d=2*Math.round(t/9/2)+2*Math.round(o/(t/18)),p=[];for(let b=0;b<=d;b++)p.push(-h+2*h*b/d);let g=n/2+.6,v=e-.55,m=ge(t*.006,.55,1.2),f=r.comp(.95,.3),E=r.tens(.95,.3),y=r.comp(.6,.3),_=r.tens(.8,.3);for(let b of[-g,g]){Qt(s,it(-h,v,b),it(h,v,b),m,m*1.2,f,d*3);for(let w=0;w<d;w++){let A=p[w],S=p[w+1];Qt(s,it(A,v+u(A),b),it(S,v+u(S),b),m,m*1.2,E),Qt(s,it(A,v,b),it(A,v+u(A),b),m*.75,m*.75,y,3),w%2===0?Qt(s,it(A,v,b),it(S,v+u(S),b),m*.6,m*.6,_,3):Qt(s,it(A,v+u(A),b),it(S,v,b),m*.6,m*.6,_,3)}Qt(s,it(h,v,b),it(h,v+u(h),b),m*.75,m*.75,y,3)}for(let b=1;b<d;b++){let w=p[b];Qt(s,it(w,v+u(w),-g),it(w,v+u(w),g),.4,.5,r.neutral()),Qt(s,it(w,v-.5,-g),it(w,v-.5,g),.5,.8,r.bend(.4))}for(let b of[-1,1]){let w=b*t/2,A=Mi(i,w,4,-n/2-2.5,n/2+2.5);gn(s,w-4,w+4,Math.min(A,i.bankY)-12,v-.9,-n/2-2.5,n/2+2.5,r.concrete);let S=b*h;gn(s,S-2.5,S+2.5,i.bankY-12,v-.9,-n/2-1.5,n/2+1.5,r.concrete)}return kn(s,r,-h,h,e,n),{group:s,mats:r,spans:1,deckEnd:h}}function Zv(i){let{S:t,D:e,W:n}=i,s=new Se,r=bi(i.color,"steel"),o=ge(t*.26,18,95),a=t*.34,c=t/2,l=r.comp(.7,.7),h=r.bend(.7,.3,.55),u=new Nt(new Re(t+2*a,1.4,n+.6,260,1,1),h);u.position.set(0,e-.8-.7,0),s.add(zn(u));let d=r.cable(.45,.95),p=ge(Math.round(t/9),8,16),g=ge(t*.012,1.2,3.2);for(let v of[-1,1]){let m=v*c,f=Mi(i,m,g*.5,-(n/2+2.4),n/2+2.4),E=e+o*.6;for(let y of[-1,1])Qt(s,it(m,Math.min(f,e-4)-3,y*(n/2+2.4)),it(m,E,y*.8),g,g,l,10);Qt(s,it(m,E,0),it(m,e+o,0),g*1.2,g*1.1,l,8),Qt(s,it(m,e-2.4,-(n/2+2.2)),it(m,e-2.4,n/2+2.2),g,1.4,r.concrete),Qt(s,it(m,e+o*.25,-(n/2+1.5)),it(m,e+o*.25,n/2+1.5),g*.8,1.1,l);for(let y=1;y<=p;y++){let _=e+o*(.66+.31*y/p),b=m-v*(c-4)*y/p,w=m+v*(a-3)*y/p;for(let A of[-1,1])Is(s,it(m,_,A*.35),it(b,e+.1,A*(n/2+.4)),.11,d),Is(s,it(m,_,A*.35),it(w,e+.1,A*(n/2+.4)),.11,d)}for(let y of[.55,1]){let _=v*(c+a*y);Cr(s,r.concrete,r.concrete,_,i.bankY-10,e-2.2,n,.9)}}return kn(s,r,-c-a,c+a,e,n),{group:s,mats:r,spans:1,deckEnd:c+a}}function Kv(i){let{S:t,D:e,W:n}=i,s=new Se,r=bi(i.color,"steel"),o=t/2,a=ge(t*.17,16,72),c=t*.27,l=n/2+1,h=e+a,u=e+2.2,d=w=>u+(h-u)*Math.pow(w/o,2),p=r.comp(.75,.75),g=ge(t*.012,1.4,3.6);for(let w of[-1,1]){let A=w*o,S=Mi(i,A,g*.5,-l,l);for(let M of[-l,l])Qt(s,it(A,Math.min(S,e-4)-3,M),it(A,h+1.6,M),g,g*1.2,p,12);for(let M of[.98,.7,.42])Qt(s,it(A,e+a*M,-l),it(A,e+a*M,l),g*.8,g*.9,p);Qt(s,it(A,e-2.6,-l),it(A,e-2.6,l),g*.8,1.4,p),gn(s,A-g,A+g,h+1.6,h+2.4,-l-g*.6,l+g*.6,r.neutral());let x=w*(o+c);gn(s,x-6,x+6,i.bankY-10,e-1,-l-3,l+3,r.concrete);for(let M of[-1,1])gn(s,x-6,x+6,e-1,e+3,M>0?n/2+.4:-l-3,M>0?l+3:-n/2-.4,r.concrete)}let v=r.tens(.95,.6);v.userData.layer="cables";let m=r.cable(.6,.6);for(let w of[-l,l]){let A=[];for(let S=0;S<=40;S++){let x=-o+t*S/40;A.push(it(x,d(x),w))}Ff(s,A,ge(t*.0028,.3,.75),v,160);for(let S of[-1,1]){let x=[];for(let M=0;M<=12;M++){let P=M/12,D=S*(o+c*P),B=h+(e+3-h)*P-Math.sin(Math.PI*P)*a*.06;x.push(it(D,B,w))}Ff(s,x,ge(t*.0028,.3,.75),v,40)}}let f=ge(Math.round(t/5),16,60);for(let w=1;w<f;w++){let A=-o+t*w/f;for(let S of[-l,l])Is(s,it(A,d(A),S),it(A,e-.9,S-Math.sign(S)*.3),.06,m)}let E=ge(t*.012,1.4,3.2),y=r.comp(.3,.7),_=r.tens(.3,.7),b=r.tens(.6,.4);for(let w of[-l+.3,l-.3]){Qt(s,it(-o-c*.9,e-.8-E,w),it(o+c*.9,e-.8-E,w),.4,.4,_,260),Qt(s,it(-o-c*.9,e-.9,w),it(o+c*.9,e-.9,w),.4,.4,y,260);let A=Math.round((t+c*1.8)/(E*1.4));for(let S=0;S<A;S++){let x=-o-c*.9+(t+c*1.8)*S/A,M=-o-c*.9+(t+c*1.8)*(S+1)/A;S%2?Qt(s,it(x,e-.9,w),it(M,e-.8-E,w),.22,.22,b):Qt(s,it(x,e-.8-E,w),it(M,e-.9,w),.22,.22,b)}}return kn(s,r,-o-c*.9,o+c*.9,e,n),{group:s,mats:r,spans:1,deckEnd:o+c*.9}}function Jv(i){let{S:t,D:e,W:n}=i,s=new Se,r=bi(i.color,"concrete"),o=t*.27,a=ge(t*.022,1.4,4.5),c=a*2.3,l=e-.8,h=y=>{let _=Math.abs(Math.abs(y)-o);return a+(c-a)*Math.pow(Math.max(0,1-_/(t*.14)),1.6)},u=l-a/2,d=r.bend(a/2,.3,.85),p=new or,g=120;p.moveTo(-t/2-1,a/2),p.lineTo(t/2+1,a/2);for(let y=g;y>=0;y--){let _=-t/2-1+(t+2)*y/g;p.lineTo(_,a/2-h(_))}let v=n*.34,m=new So(p,{depth:v,bevelEnabled:!1,curveSegments:1});m.translate(0,0,-v/2);for(let y of[-n*.26,n*.26]){let _=new Nt(m,d);_.position.set(0,u,y),s.add(zn(_))}for(let y=0;y<=12;y++){let _=-t/2+t*y/12;Qt(s,it(_,l-a*.6,-n*.26),it(_,l-a*.6,n*.26),.5,a*.8,r.concrete)}let f=r.comp(.85,.5),E=ge(t*.03,1.8,6);for(let y of[-1,1]){let _=y*(t/2-1.5),b=Mi(i,_,2,-n*.4,n*.4),w=Math.min(b,e-t*.16)-1,A=l-h(y*o)*.9;for(let S of[-n*.26,n*.26])Qt(s,it(_,w,S),it(y*o,A,S),E*.9,E,f,6);for(let S of[.35,.7]){let x=_+(y*o-_)*S,M=w+(A-w)*S;Qt(s,it(x,M,-n*.26),it(x,M,n*.26),E*.5,E*.6,r.neutral())}gn(s,_+y*3-3.5,_+y*3+3.5,w-5,w+1.5,-n*.45,n*.45,r.concrete)}return kn(s,r,-t/2-1,t/2+1,e,n),Ps(s,r,t,e,n,i.bankY),{group:s,mats:r,spans:1}}function jv(i){let{S:t,D:e,W:n,spans:s}=i,r=new Se,o=bi(i.color,"steel"),a=t/s,c=Math.floor(s/2),l=-t/2+c*a,h=l+a,u=e-.8,d=n/2-.2,p=o.bend(.5,.3,.85),g=o.bend(.5,.25,.9),v=o.comp(.55,.55),m=i.showroom?.95:0,f=ge(a*.07,1.6,4.4),E=f*.38,y=_=>E+(f-E)*Math.pow(2*Math.abs(_-l-a/2)/a,1.6);for(let _ of[-1,1]){let b=_<0?l:h,w=u-f*.5,A=new Se;A.name=_<0?"\u041A\u0440\u044B\u043B\u043E \u043B\u0435\u0432\u043E\u0435":"\u041A\u0440\u044B\u043B\u043E \u043F\u0440\u0430\u0432\u043E\u0435",A.userData.part=!0,A.position.set(b,w,0);let S=new Se;S.position.set(-b,-w,0),A.add(S),r.add(A);let x=_<0?l:l+a/2+.08,M=_<0?l+a/2-.08:h,P=12;for(let W of[-d,-d*.33,d*.33,d]){for(let G=0;G<P;G++){let Q=x+(M-x)*G/P,Y=x+(M-x)*(G+1)/P,ft=(y(Q)+y(Y))/2;Qt(S,it(Q,u-ft/2,W),it(Y,u-ft/2,W),.7,ft,p)}Qt(S,it(b,u-f/2,W),it(b-_*4,u-f/2,W),.7,f,o.neutral())}gn(S,Math.min(b,b-_*4.2),Math.max(b,b-_*4.2),u-f-2.6,u-f+.4,-d,d,o.comp(.4,.4));let D=_<0?M:x;Qt(S,it(D,u-E-.2,-d),it(D,u-E-.2,d),.4,.4,o.neutral()),kn(S,o,x,M,e,n),A.rotation.z=-_*m;let B=b-_*9,H=Mi(i,(b+B)/2,4.5,-n/2-2,n/2+2)-2;gn(r,Math.min(b,B),Math.max(b,B),Math.min(H,u-f-4),u-f-2.8,-n/2-2,n/2+2,o.concrete);for(let W of[-1,1]){gn(r,Math.min(b,B),Math.max(b,B),u-f-2.8,u-.9,W*(d+.4)-.4,W*(d+.4)+.4,o.concrete);let G=W*(n/2+1.6);gn(r,b-_*4.5-2,b-_*4.5+2,u-f-2.8,e+3.4,G-1.4,G+1.4,o.concrete);let Q=new Nt(new gs(2.6,2.4,4,1),o.neutral());Q.position.set(b-_*4.5,e+4.6,G),Q.rotation.y=Math.PI/4,r.add(zn(Q)),Is(r,it(b-_*1.6,e,W*(n/2-.3)),it(b-_*1.6,e+5.5,W*(n/2-.3)),.12,o.rail)}}for(let _=0;_<s;_++){if(_===c)continue;let b=-t/2+_*a,w=ge(a*.06,1.1,3.4),A=new Nt(new Re(a,w,n*.7,24,1,1),g);A.position.set(b+a/2,u-w/2,0),r.add(zn(A));let S=_<c?b:b+a;if(Math.abs(S)<t/2-.5){let x=ge(a*.03,.6,1.4);Cr(r,v,o.concrete,S,Mi(i,S,x,-n*.3,n*.3)-2,u-w,n,x)}}return kn(r,o,-t/2-1,l,e,n),kn(r,o,h,t/2+1,e,n),Ps(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function Qv(i){let{S:t,D:e,W:n}=i,s=new Se,r=bi(i.color,"steel"),o=i.waterY??0,a=o+1.35,c=e-a,l=ge(c*2.2,7,t*.32),h=-t/2+l,u=t/2-l,p=Math.max(3,Math.round((u-h)/8)),g=Bn({color:i.color,metalness:.4,roughness:.5,role:"c",sb:.5,sp:.5}),v=(u-h)/p,m=[];for(let b=0;b<p;b++){let w=h+b*v+.2,A=h+(b+1)*v-.2,S=-1/0;if(i.heightAt)for(let P=0;P<=4;P++)for(let D=0;D<=2;D++)S=Math.max(S,i.heightAt(w+(A-w)*P/4,(n/2+.8)*(D-1)));let x=S>o-.2?S+.05:o-1.1,M=x+(a-(o-1.1));if(m.push(M),gn(s,w,A,x,M-.6,-n/2-.8,n/2+.8,g,4),gn(s,w+.4,A-.4,M-.65,M-.55,-n/2-.6,n/2+.6,r.rail),b%2===0&&x<=o-1.1)for(let P of[-1,1]){let D=(w+A)/2+3,B=P*(n/2+7),H=Math.max(o-9,(i.heightAt?.(D,B)??-1e9)+.2);H<o-1.5&&Is(s,it((w+A)/2,o-.6,P*(n/2+.6)),it(D,H,B),.06,r.cable())}}if(m.every(b=>b===a))kn(s,r,h,u,a,n);else for(let b=0;b<p;b++)kn(s,r,h+b*v,h+(b+1)*v,m[b],n);let E=b=>b<0?m[0]:m[p-1],y=(b,w)=>E(w)+(e-E(w))*(b-(t/2-l))/(l+1);for(let b of[-1,1]){let w=E(b),A=it(b*(t/2+1),e-.45,0),S=it(b*(t/2-l),w-.45,0);Qt(s,A,S,n,.7,r.slab,6);let x=it(b*(t/2+1),e-.07,0),M=it(b*(t/2-l),w-.07,0);Qt(s,x,M,n-2.2,.02,r.road,6);for(let D of[-1,1])Qt(s,it(x.x,e+1.3,D*(n/2-.1)),it(M.x,w+1.3,D*(n/2-.1)),.1,.1,r.rail);let P=Math.floor(l/12);for(let D=1;D<=P;D++){let B=t/2-l+l*D/(P+1),H=Math.max(Mi(i,b*B,.5,-n*.3,n*.3),o-1)-1,W=y(B,b)-.8;W-H>2&&Cr(s,r.concrete,r.concrete,b*B,H,W,n,.5)}}return Ps(s,r,t+2,e,n,i.bankY,6),{group:s,mats:r,spans:1,surfaceY:b=>{let w=Math.abs(b);return w>=t/2+1?e:w>t/2-l?y(w,Math.sign(b)):m[ge(Math.floor((b-h)/v),0,p-1)]},spanA:h,spanB:u}}var ty={beam:Wv,truss:$v,arch:Xv,tiedarch:qv,frame:Jv,bascule:jv,cantilever:Yv,cable:Zv,suspension:Kv,pontoon:Qv};function Mc(i,t){let e=ty[i]({spans:1,bankY:t.D-2,waterY:0,...t}),n=t.D;e.type=i,e.deckEnd??(e.deckEnd=t.S/2+1),e.spanA??(e.spanA=-t.S/2),e.spanB??(e.spanB=t.S/2),e.surfaceY??(e.surfaceY=()=>n);let s=[["base","\u041E\u043F\u043E\u0440\u044B \u0438 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u044B"],["main","\u041D\u0435\u0441\u0443\u0449\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F"],["deck","\u041F\u0440\u043E\u0435\u0437\u0436\u0430\u044F \u0447\u0430\u0441\u0442\u044C"],["cables","\u041A\u0430\u043D\u0430\u0442\u044B, \u0432\u0430\u043D\u0442\u044B \u0438 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438"]],r=ge(t.S*.12,6,14),o=e.group.children.map(l=>{let h=l.isMesh&&(l.userData.layer||l.material?.userData?.layer)||"main";return{o:l,layer:h,y0:l.position.y,dy:s.findIndex(([u])=>u===h)*r}});e.group.updateMatrixWorld(!0);let a=new Map;for(let l of o)a.has(l.layer)||a.set(l.layer,new fn),a.get(l.layer).expandByObject(l.o);e.explodeK=0,e.explode=l=>{e.explodeK=l;for(let h of o)h.o.position.y=h.y0+h.dy*l},e.layerAnchors=()=>s.filter(([l])=>a.has(l)).map(([l,h])=>{let u=a.get(l),d=s.findIndex(([p])=>p===l)*r*e.explodeK;return{id:l,name:h,pos:new L(u.min.x-2,(u.min.y+u.max.y)/2+d,0)}});let c=new Se;return e.group.updateMatrixWorld(!0),e.group.traverse(l=>{l.isMesh&&l.material?.userData?.bridge&&(l.customDepthMaterial=bf)}),e.group.traverse(l=>{if(!l.isMesh||l.isInstancedMesh)return;let h=new Nt(l.geometry,Mf);l.matrixWorld.decompose(h.position,h.quaternion,h.scale),h.renderOrder=5,c.add(h)}),c.visible=!1,e.group.add(c),e.halo=c,e.setSurface=l=>{let h=e.mats.road;h.map=l==="rail"?e.mats.railMap:e.mats.roadMap,h.needsUpdate=!0},e.dispose=()=>{e.group.traverse(l=>{l.geometry&&l.geometry!==hu&&l.geometry!==uu&&l.geometry.dispose()})},e}var ey=`
varying vec3 vWorld;
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,ny=`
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
}`;function Of({x0:i,x1:t,z0:e,z1:n,y:s=0,color:r=927046,sheen:o=1586786,line:a=9417461,flowSpeed:c=.5,density:l=.2,lane:h=2,opacity:u=.82,lineK:d=.55,sides:p=null}){let g=new Se,v=new En(t-i,n-e,1,1);v.rotateX(-Math.PI/2),v.translate((i+t)/2,0,(e+n)/2);let m=new Ne({vertexShader:ey,fragmentShader:ny,fog:!0,transparent:!0,depthWrite:!1,uniforms:li.merge([At.fog,{uTime:{value:0},uFlowSpeed:{value:c},uDensity:{value:l},uLane:{value:h},uOpacity:{value:u},uLineK:{value:d},uColor:{value:new St(r)},uSheen:{value:new St(o)},uLine:{value:new St(a)}}])}),f=new Nt(v,m);if(f.position.y=s,f.renderOrder=2,g.add(f),p){let E=new Un({color:new St(r).lerp(new St(o),.35),transparent:!0,opacity:Math.min(1,u+.06),depthWrite:!1,side:$n}),y=new Nt(p,E);y.renderOrder=1,g.add(y)}return g.userData.update=E=>{m.uniforms.uTime.value=E},g}var iy=new Re(1,1,1),sy=new Wn(.42,.42,.3,12).rotateX(Math.PI/2),ry=new uo(.28,1,3,8),Ir=[14240571,3108822,15790320,2238513,15905076,3972461,9080729,8077237],du=new Map,ln=(i,t={})=>{let e=i+JSON.stringify(t);return du.has(e)||du.set(e,new He({color:i,roughness:.45,metalness:.3,...t})),du.get(e)},fu=()=>ln(1779251,{roughness:.15,metalness:.6}),oy=()=>ln(1710618,{roughness:.9,metalness:0});function an(i,t,e,n,s,r,o,a){let c=new Nt(iy,a);return c.scale.set(t,e,n),c.position.set(s,r,o),c.castShadow=!0,i.add(c),c}function pu(i,t,e){for(let n of t)for(let s of[-e,e]){let r=new Nt(sy,oy());r.position.set(n,.42,s),i.add(r)}}function ay(i){let t=new Se;return an(t,4.3,.85,1.9,0,.8,0,ln(i)),an(t,2.3,.7,1.7,-.25,1.55,0,fu()),an(t,2.1,.08,1.72,-.25,1.94,0,ln(i)),an(t,.1,.2,.5,2.16,.9,.6,ln(16774352,{emissive:16773312,emissiveIntensity:.6})),an(t,.1,.2,.5,2.16,.9,-.6,ln(16774352,{emissive:16773312,emissiveIntensity:.6})),pu(t,[-1.35,1.35],.86),t.userData.len=4.3,t}function ly(i){let t=new Se;return an(t,2.3,2.5,2.4,3.6,1.85,0,ln(i)),an(t,.15,1,2.1,4.75,2.45,0,fu()),an(t,7.2,2.9,2.5,-1.3,2.25,0,ln(15263976,{roughness:.6})),an(t,7.2,.25,2.52,-1.3,3.05,0,ln(i)),an(t,9.6,.4,2,.2,.75,0,ln(2763306)),pu(t,[-4,-2.8,1,3.8],1.05),t.userData.len=9.8,t}function Bf(i,t){let e=new Se,n=i?15:14;if(i)an(e,n,3.4,3.1,0,2.6,0,ln(t)),an(e,.2,1.1,2.6,n/2+.05,3.4,0,fu()),an(e,n,.35,3.15,0,4.1,0,ln(3159098)),an(e,n*.98,.35,3.12,0,1.55,0,ln(15921906));else{an(e,n,3.1,3,0,2.5,0,ln(t,{roughness:.7}));for(let s=-2;s<=2;s++)an(e,.12,2.6,3.04,s*2.6,2.5,0,ln(0,{roughness:.9,transparent:!0,opacity:.25}))}return an(e,n-1,.6,2.4,0,.8,0,ln(2302755)),pu(e,[-n/2+2,-n/2+3.2,n/2-3.2,n/2-2],.75),e.userData.len=n,e}function cy(i){let t=new Se,e=new Nt(ry,ln(i,{metalness:0}));return e.position.y=.8,e.castShadow=!0,t.add(e),t.userData.len=.8,t}var bc=class{constructor(t){this.group=new Se,t.add(this.group),this.items=[],this.speedK=1,this.kind=null}clear(){for(let t of this.items)this.group.remove(t.mesh);this.items=[],this.kind=null}start(t,e){this.clear(),this.kind=t,this.opts=e,this.speedK=1;let n=ns(7),{from:s,to:r,W:o}=e,a=r-s,c=(l,h,u,d,p)=>{l.rotation.y=d>0?0:Math.PI,this.group.add(l),this.items.push({mesh:l,x:h,z:u,dir:d,speed:p})};if(t==="rail"){let l=[Bf(!0,12991279)],h=[4020864,7041116,10249796,4020864,6255728,7041116,10249796,4020864];for(let d of h)l.push(Bf(!1,d));let u=s+10;for(let d of l)c(d,u,0,1,11),u-=d.userData.len+.7;this.trainLen=s+10-u}else if(t==="ped"){let l=Math.round(a/2.2);for(let h=0;h<l;h++){let u=n()>.5?1:-1,d=(u>0?1:-1)*(o/2-.55+(n()-.5)*.5);c(cy(Ir[Math.floor(n()*Ir.length)]),s+n()*a,d,u,2.2+n()*.8)}}else{let l=t==="trucks",u=Math.floor(a/(l?20:15));for(let d of[1,-1])for(let p=0;p<u;p++){let g=l?ly(Ir[Math.floor(n()*Ir.length)]):ay(Ir[Math.floor(n()*Ir.length)]),v=s+(p+n()*.4+(d<0?.5:0))*a/u;c(g,v,d*(o/4-.1),d,l?9:13)}}this.update(0)}update(t){if(!this.kind)return;let{from:e,to:n,surfaceAt:s}=this.opts,r=n-e;for(let o of this.items){o.x+=o.dir*o.speed*this.speedK*t,this.kind==="rail"?o.x>n+6&&(o.x-=r+this.trainLen):o.dir>0&&o.x>n?o.x-=r:o.dir<0&&o.x<e&&(o.x+=r);let a=s(o.x),c=(s(o.x+1.2)-s(o.x-1.2))/2.4;o.mesh.position.set(o.x,a+(this.kind==="ped"?.2:0),o.z),o.mesh.rotation.z=o.dir>0?Math.atan(c):-Math.atan(c),o.mesh.visible=o.x>e-1&&o.x<n+1}}};var Ge={bg:15659251,bed:11781074,land:16053751,high:15527922,rock:14541287,side:14080994,road:11120826,tree:13489873,block:15264751,roof:13818079,hull:12239822,light:16777215,rim:9214637,water:10337494},Wo=(i,t,e)=>{let n=[];for(let s=i;s<=e+1e-6;s+=t)n.push(+s.toFixed(3));return n},hy={canal:{W:9,X:124,Z:140,nx:62,nz:70,base:-10,strata:2.4,levels:[-3,4.2],flow:{speed:1.4,density:.16,lane:1.6}},river:{W:9,X:186,Z:190,nx:96,nz:98,base:-12,strata:3.4,levels:[-3.6,-1.6,.5,3.3,6.1,9,12.55,...Wo(16.5,4,60)],flow:{speed:9,density:.88,lane:1.3}},gorge:{W:9,X:232,Z:300,nx:96,nz:126,base:-14,strata:6.5,levels:[-2,7.5,16.5,25.5,34.5,43.5,52.5,60.5,66,69.55,...Wo(78,9,140)],flow:{speed:6,density:.62,lane:1.2}},strait:{W:11,X:430,Z:510,nx:96,nz:124,base:-32,strata:5,levels:[-22,-12,-4,1.2,7.5,14,21.5,29.55,...Wo(37,8,120)],flow:{speed:2.4,density:.16,lane:5.5}},valley:{W:9,X:350,Z:375,nx:96,nz:108,base:-10,strata:4,denseX:30,levels:[-1.2,.4,4,8,12,16,20,23.55,...Wo(27.5,4,90)],flow:{speed:2.2,density:.3,lane:.9}},lake:{W:9,X:330,Z:330,nx:96,nz:96,base:-20,strata:4,levels:[-14,-8,-3,.8,1.75,4.5,...Wo(8,4,60)],flow:{speed:.5,density:.08,lane:4.5}}};function uy(i,t,e){let n=t/2;switch(i){case"canal":return s=>Math.abs(s)<n+.2?-3:e;case"river":return(s,r)=>{let o=9*Math.sin(r*.011)*Ue(40,170,Math.abs(r)),a=Math.abs(s-o),c=n*.72,l=Cn(s*.03,r*.03,3);if(a<c)return-2.6+l*1.8+Ue(c-9,c,a)*2.8;if(a<n+4){let d=(a-c)/(n+4-c);return Cs(.2,e,Ue(0,1,d))+l*2*(1-d)}let h=a-n-4,u=Cn(s*.008+3.1,r*.008,2);return e+h*.1+Math.max(0,u+.15)*52*Ue(0,110,h)};case"gorge":return(s,r)=>{let o=Math.abs(r),a=s-Cn(r*.006,3.3,2)*30*Ue(30,170,o),c=Math.abs(a),l=9+Cn(r*.02,1.1,2)*4,h=Cn(s*.03,r*.03,2),u=n+2+Cn(r*.01,9.1,2)*14*Ue(40,160,o);if(c<l)return-1.5+au(s*.1,r*.1)*.4;if(c<u){let p=(c-l)/(u-l);return e*(.12*p+.88*Math.pow(p,2.1))+h*7*Math.sin(Math.PI*p)}let d=c-u;return e+1+Ue(30,190,d)*64*ge(.35+Cn(s*.006+1.3,r*.006,2)*1.3,0,1)};case"strait":return(s,r)=>{let o=Math.abs(r),a=n+6+Ue(60,330,o)*60+Cn(r*.006,7.7,2)*50*Ue(40,300,o),c=Math.abs(s),l=Cn(s*.008,r*.008,2);if(c<a-40)return-22;if(c<a)return Cs(-22,1.6,Ue(a-40,a,c));let h=c-a;return 1.6+Ue(0,16,h)*(e-1.2)+Ue(20,280,h)*Math.max(0,22+l*56)};case"valley":return(s,r)=>{let o=12*Math.sin(r*.012+1)*Ue(20,120,Math.abs(r)),a=Math.abs(s-o),c=Cn(s*.012,r*.012,2);if(a<6.5)return-.9;if(a<9)return Cs(-.9,.5,Ue(6.5,9,a));if(a<n+6){let h=(a-6.5)/(n+6-6.5);return .5+(e-.4)*Math.pow(Ue(0,1,h),1.25)+c*3*Math.sin(Math.PI*h)}let l=a-n-6;return e+.3+Ue(0,220,l)*Math.max(0,20+c*32)};case"lake":default:return(s,r)=>{let o=Math.abs(r),a=n-3+Ue(50,230,o)*(70+Cn(r*.01,3.1,2)*30)+Cn(r*.008,1.7,2)*12*Ue(20,120,o),c=Math.abs(s),l=Cn(s*.01,r*.01,2);if(c<a-30)return-12+l*3;if(c<a)return Cs(-12,e-.7,Ue(a-30,a,c));let h=c-a;return e-.7+Ue(0,30,h)*1.4+Ue(40,300,h)*Math.max(0,12+l*24)}}}function kf(i,t,e){let n=[];for(let r=0;r<=t;r++)n.push(-i+2*i*r/t);for(let r of e)Math.abs(r)<i-.5&&n.push(r);n.sort((r,o)=>r-o);let s=[];for(let r of n)(!s.length||r-s[s.length-1]>.05)&&s.push(r);return s}function zf(i,t){let e=i.length-2;if(t<=i[0])return 0;if(t>=i[e+1])return e;let n=0,s=e;for(;n<s;){let r=n+s+1>>1;i[r]<=t?n=r:s=r-1}return n}var Sc=(i,t)=>{let e=0;for(;e+1<i.length&&i[e+1]<=t;)e++;return e},gu=class{constructor(t,e,n,s){this.xs=t,this.zs=e,this.nx=t.length,this.nz=e.length;let r=this.H=new Float64Array(this.nx*this.nz),o=1/0;for(let a=0;a<this.nz;a++)for(let c=0;c<this.nx;c++){let l=n(t[c],e[a]);for(let h of s)Math.abs(l-h)<.002&&(l=h+.003);r[a*this.nx+c]=l,o=Math.min(o,l)}this.levels=s.slice(),o<this.levels[0]&&(this.levels[0]=o-.01)}h(t,e){return this.H[e*this.nx+t]}lin(t,e){let{xs:n,zs:s}=this;t=ge(t,n[0],n[this.nx-1]),e=ge(e,s[0],s[this.nz-1]);let r=zf(n,t),o=zf(s,e),a=(t-n[r])/(n[r+1]-n[r]),c=(e-s[o])/(s[o+1]-s[o]),l=this.h(r,o),h=this.h(r+1,o),u=this.h(r,o+1),d=this.h(r+1,o+1);return a>=c?l+(h-l)*a+(d-h)*c:l+(d-u)*a+(u-l)*c}q(t){let e=this.levels;return t<e[0]?e[0]:e[Sc(e,t)]}at(t,e){return this.q(this.lin(t,e))}};function Hf(i,t,e){let n=[];for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],a=e?r[2]>=t:r[2]<t,c=e?o[2]>=t:o[2]<t;if(a&&n.push(r),a!==c){let l=(t-r[2])/(o[2]-r[2]);n.push([r[0]+(o[0]-r[0])*l,r[1]+(o[1]-r[1])*l,t])}}return n}function dy(i,t,e){let n=[],s=[],r=[],o=i.levels,a=(g,v,m,f)=>{n.push(g[0],g[1],g[2],v[0],v[1],v[2],m[0],m[1],m[2]),s.push(f.r,f.g,f.b,f.r,f.g,f.b,f.r,f.g,f.b)},c=(g,v,m)=>{for(let f=1;f+1<g.length;f++){let E=g[0],y=g[f],_=g[f+1],b=(y[1]-E[1])*(_[0]-E[0])-(y[0]-E[0])*(_[1]-E[1]);Math.abs(b)<1e-9||(b>0?a([E[0],v,E[1]],[y[0],v,y[1]],[_[0],v,_[1]],m):a([E[0],v,E[1]],[_[0],v,_[1]],[y[0],v,y[1]],m))}},l=(g,v,m,f)=>{let E=[];for(let P=0;P<3;P++){let D=g[P],B=g[(P+1)%3];if(D[2]<v!=B[2]<v){let H=(v-D[2])/(B[2]-D[2]);E.push([D[0]+(B[0]-D[0])*H,D[1]+(B[1]-D[1])*H])}}if(E.length!==2)return;let[y,_]=E,b=g[0];for(let P of g)P[2]<b[2]&&(b=P);let w=(y[0]+_[0])/2,A=(y[1]+_[1])/2,S=_[0]-y[0];-(_[1]-y[1])*(b[0]-w)+S*(b[1]-A)<0&&([y,_]=[_,y]);let M=t("wall",m,w,A,f);a([y[0],m,y[1]],[_[0],m,_[1]],[_[0],f,_[1]],M),a([y[0],m,y[1]],[_[0],f,_[1]],[y[0],f,y[1]],M),f>e&&r.push(y[0],f+.04,y[1],_[0],f+.04,_[1])},h=g=>{let v=Math.min(g[0][2],g[1][2],g[2][2]),m=Math.max(g[0][2],g[1][2],g[2][2]),f=Sc(o,v),E=Sc(o,m);for(let y=f;y<=E;y++){let _=g;if(y>f&&(_=Hf(_,o[y],!0)),y<E&&(_=Hf(_,o[y+1],!1)),_.length>=3){let b=0,w=0;for(let A of _)b+=A[0],w+=A[1];c(_,o[y],t("top",o[y],b/_.length,w/_.length))}y<E&&l(g,o[y+1],o[y],o[y+1])}},{xs:u,zs:d}=i;for(let g=0;g<i.nz-1;g++)for(let v=0;v<i.nx-1;v++){let m=[u[v],d[g],i.h(v,g)],f=[u[v+1],d[g],i.h(v+1,g)],E=[u[v],d[g+1],i.h(v,g+1)],y=[u[v+1],d[g+1],i.h(v+1,g+1)];h([m,f,y]),h([m,y,E])}let p=new Oe;return p.setAttribute("position",new re(n,3)),p.setAttribute("color",new re(s,3)),p.computeVertexNormals(),{geo:p,lip:r}}function fy(i,t,e){let n=i.levels,s=[];for(let r=0;r<t.length;r++){let o=e(r);if(r>0){let a=e(r-1),c=o>a,l=n.filter(h=>h>Math.min(a,o)&&h<=Math.max(a,o));c||l.reverse();for(let h of l){let u=(h-a)/(o-a),d=t[r-1]+(t[r]-t[r-1])*u,p=i.q(h-1e-4);s.push([d,c?p:h],[d,c?h:p])}}s.push([t[r],i.q(o)])}return s}function py(i,t,e,n){let s=[];for(let[r,o]of i)Math.abs(r-t)<.001?s.push([r,o],[r,Math.max(o,n)]):Math.abs(r-e)<.001?s.push([r,Math.max(o,n)],[r,o]):r>t&&r<e?s.push([r,Math.max(o,n)]):s.push([r,o]);return s}function my(i,{X:t,Z:e,base:n,waterY:s,rimW:r,road:o}){let a=[],c=[],l=[],h=[],u=i.xs,d=i.zs,p=[{cs:u,h:m=>i.h(m,i.nz-1),p:(m,f)=>[m,f,e],n:[0,0,1]},{cs:u,h:m=>i.h(m,0),p:(m,f)=>[m,f,-e],n:[0,0,-1]},{cs:d,h:m=>i.h(i.nx-1,m),p:(m,f)=>[t,f,m],n:[1,0,0],road:!0},{cs:d,h:m=>i.h(0,m),p:(m,f)=>[-t,f,m],n:[-1,0,0],road:!0}],g=(m,f,E,y,_,b,w)=>{let A=[E[0]-f[0],E[1]-f[1],E[2]-f[2]],S=[_[0]-f[0],_[1]-f[1],_[2]-f[2]],x=[A[1]*S[2]-A[2]*S[1],A[2]*S[0]-A[0]*S[2],A[0]*S[1]-A[1]*S[0]],P=x[0]*b[0]+x[1]*b[1]+x[2]*b[2]<0?[f,y,E,f,_,y]:[f,E,y,f,y,_];for(let D of P)m.push(D[0],D[1],D[2]);if(w)for(let D of P)w.push((D[0]+D[2])/8,D[1])};for(let m of p){let f=fy(i,m.cs,m.h);m.road&&o&&(f=py(f,-o.half,o.half,o.y));let E=(b,w)=>[b[0]+m.n[0]*w,b[1],b[2]+m.n[2]*w];for(let b=1;b<f.length;b++){let[w,A]=f[b-1],[S,x]=f[b];S-w>1e-4&&(g(a,m.p(w,A),m.p(S,x),m.p(S,n),m.p(w,n),m.n,c),A<s-.001&&x<s-.001&&g(l,m.p(w,s),m.p(S,s),m.p(S,x),m.p(w,A),m.n))}let y=f.map(([b,w])=>[b,Math.max(w,s)]),_=r/2;for(let b=1;b<y.length;b++){let[w,A]=y[b-1],[S,x]=y[b],M=S-w,P=x-A,D=Math.hypot(M,P);if(D<1e-4)continue;let B=M/D,H=P/D,W=[w-B*_,A-H*_],G=[S+B*_,x+H*_],Q=-H*_,Y=B*_;g(h,E(m.p(W[0]+Q,W[1]+Y),.08),E(m.p(G[0]+Q,G[1]+Y),.08),E(m.p(G[0]-Q,G[1]-Y),.08),E(m.p(W[0]-Q,W[1]-Y),.08),m.n)}}let v=(m,f)=>{let E=new Oe;return E.setAttribute("position",new re(m,3)),f&&E.setAttribute("uv",new re(f,2)),E.computeVertexNormals(),E};return{side:v(a,c),water:l.length?v(l):null,rim:v(h)}}var gy=new gs(1,1,6,1).translate(0,.5,0),Vf=new Re(1,1,1).translate(0,.5,0),_y=new fo(1,0),xy=(()=>{let i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,4,1],[3,2,5],[0,1,2],[0,2,3]],e=[];for(let s of t)for(let r of s)e.push(...i[r]);let n=new Oe;return n.setAttribute("position",new re(e,3)),n.computeVertexNormals(),n})(),$o=(i={})=>new He({color:16777215,roughness:.82,metalness:.05,flatShading:!0,...i});function Xo(i,t,e,n=$o()){if(!e.length)return null;let s=new Li(t,n,e.length),r=new Ae,o=new dn,a=new wn,c=new St;return e.forEach((l,h)=>{a.set(l.rx||0,l.ry||0,l.rz||0),o.setFromEuler(a),r.compose(new L(l.x,l.y,l.z),o,new L(l.sx,l.sy,l.sz)),s.setMatrixAt(h,r),s.setColorAt(h,c.set(l.c))}),s.castShadow=s.receiveShadow=!0,i.add(s),s}function Gf(i){let t=i.map(({w:e,h:n,d:s,x:r=0,y:o=0,z:a=0,c,ry:l=0,sz:h=1})=>{let u=new Re(e,n,s);l&&u.rotateY(l),h!==1&&u.scale(1,1,h),u.translate(r,o,a);let d=new St(c),p=new Float32Array(u.attributes.position.count*3);for(let g=0;g<p.length;g+=3)d.toArray(p,g);return u.setAttribute("color",new tn(p,3)),u});return ou(t)}var Wf=(i,t,e,n)=>{let s=n.x-e.x,r=n.z-e.z,o=ge(((i-e.x)*s+(t-e.z)*r)/(s*s+r*r||1),0,1);return Math.hypot(i-e.x-s*o,t-e.z-r*o)};function wc(i,{count:t,accept:e,seed:n,size:s=[6,10],area:r}){let{F:o,X:a,Z:c,W:l}=i,h=ns(n),u=[],d=0;for(;u.length<t&&d<t*40;){d++;let p=(h()-.5)*2*(r?.[0]??a-8),g=(h()-.5)*2*(r?.[1]??c-8),v=o.at(p,g),m=1.6;if(o.at(p+m,g)!==v||o.at(p-m,g)!==v||o.at(p,g+m)!==v||o.at(p,g-m)!==v||Math.abs(g)<l/2+10||i.avoid&&Wf(p,g,i.avoid[0],i.avoid[1])<16||!e(p,g,v,h))continue;let f=s[0]+h()*(s[1]-s[0]),E=.92+h()*.16;u.push({x:p,y:v-.2,z:g,sx:f*.3,sy:f,sz:f*.3,ry:h()*3,c:new St(Ge.tree).multiplyScalar(E)})}return Xo(i.scene,gy,u)}function vy(i){let{scene:t,S:e,bankY:n,W:s,X:r,Z:o,rnd:a,clip:c}=i,l=e/2,h=[],u=[{x0:l+13,d:15,h:[11,18]},{x0:l+13+15+9,d:17,h:[14,26]},{x0:l+13+15+9+17+9,d:16,h:[12,30]}];for(let m of[-1,1])for(let f of u){if(f.x0+f.d>r-3)continue;let E=-o+4,y=0;for(;E<o-8;){let _=13+a()*11,b=Math.min(E+_,o-4);if(E<s/2+8&&b>-s/2-8){E=s/2+8,y=0;continue}if(b-E>6){let w=f.h[0]+a()*(f.h[1]-f.h[0]),A=.86+a()*.26;h.push({x:m*(f.x0+f.d/2),y:n,z:(E+b)/2,sx:f.d,sy:w,sz:b-E-1.2,c:new St(Ge.block).multiplyScalar(A)})}y++,E=b+(y%3===0?8:1.2)}}Xo(t,Vf,h,$o({roughness:.9}));let d=new Un({color:new St(Ge.rim)});for(let m of[-1,1]){let f=new Nt(new Re(.22,.22,2*o),d);f.position.set(m*(l+.3),n+.02,0),t.add(f)}let p=$o({vertexColors:!0,clippingPlanes:c,clipShadows:!0}),g=new Nt(Gf([{w:4.2,h:1.1,d:15,y:.25,c:Ge.light},{w:4.2/Math.SQRT2,h:1.1,d:4.2/Math.SQRT2,ry:Math.PI/4,sz:1.6,y:.25,z:7.5,c:Ge.light},{w:3.3,h:1.3,d:9.5,y:1.4,z:-.8,c:Ge.hull}]),p);g.castShadow=!0,g.position.x=-l*.36,t.add(g);let v=2*o+40;return m=>{g.position.z=o+20-(m*3.2+60)%v,g.rotation.y=Math.PI}}function yy(i){let{scene:t,F:e,S:n,bankY:s,rnd:r}=i;wc(i,{count:46,seed:11,size:[8,13],accept:(c,l,h)=>h>=s&&Math.abs(c)>n/2+8});let o=[],a=0;for(;o.length<14&&a<600;){a++;let c=(r()-.5)*n*.8,l=(r()-.5)*260,h=e.at(c,l);if(h>-.5||Math.abs(l)<10)continue;let u=1.4+r()*2.2;o.push({x:c,y:Math.max(h,-1.4)+u*.25,z:l,sx:u,sy:u*.75,sz:u*.9,rx:r()*3,ry:r()*6,c:new St(Ge.rock).multiplyScalar(.9+r()*.25)})}return Xo(t,_y,o),null}function My(i){let{bankY:t}=i;return wc(i,{count:34,seed:21,size:[9,14],accept:(e,n,s)=>s>=t&&s<t+30}),null}function by(i){let{scene:t,F:e,S:n,Z:s,clip:r}=i,o=n/2+30,a=-72,c=e.at(o,a),l=new Nt(new Wn(1.8,2.8,24,12).translate(0,12,0),$o({color:6121337,flatShading:!1}));l.position.set(o,c,a),l.castShadow=!0,t.add(l);let h=new Nt(new Wn(1.5,1.5,2.4,12),new Un({color:new St(11126015).multiplyScalar(1.2)}));h.position.set(o,c+25.4,a),t.add(h);let u=$o({vertexColors:!0,clippingPlanes:r,clipShadows:!0}),d=(v,m)=>{let f=v*.16,E=[{w:f,h:4,d:v,y:.6,c:Ge.hull},{w:f/Math.SQRT2,h:4,d:f/Math.SQRT2,ry:Math.PI/4,sz:1.9,y:.6,z:v/2,c:Ge.hull},{w:f*.92,h:7,d:6,y:5.6,z:-v*.4,c:Ge.light}];m&&E.push({w:f*.82,h:4.6,d:v*.62,y:4.9,z:v*.08,c:5792890});let y=new Nt(Gf(E),u);return y.castShadow=!0,t.add(y),y},p=[{m:d(66,!0),x:-14,speed:5,off:0},{m:d(36,!1),x:54,speed:-7,off:380}],g=2*s+220;return v=>{for(let m of p){let f=((v*m.speed+m.off)%g+g)%g-g/2;m.m.position.set(m.x,0,f),m.m.rotation.y=m.speed>0?0:Math.PI}}}function Sy(i){let{scene:t,F:e,S:n,rnd:s,bankY:r}=i,o=[],a=[],c=0;for(;o.length<15&&c<900;){c++;let l=n/2+46+s()*130,h=34+s()*140,u=6+s()*3,d=9+s()*4,p=e.at(l,h),g=Math.max(u,d)*.75;if(e.at(l+g,h+g)!==p||e.at(l-g,h-g)!==p||e.at(l+g,h-g)!==p||e.at(l-g,h+g)!==p||o.some(f=>Math.hypot(f.x-l,f.z-h)<15))continue;if(i.avoid){let[f,E]=i.avoid,y={x:E.x+(f.x-E.x)*1.9,z:E.z+(f.z-E.z)*1.9};if(Wf(l,h,E,y)<g+14||Math.hypot(l-(E.x+(f.x-E.x)*1.42),h-(E.z+(f.z-E.z)*1.42))<120)continue}let v=(s()-.5)*.5+(s()>.5?Math.PI/2:0),m=.9+s()*.2;o.push({x:l,y:p,z:h,sx:u,sy:4,sz:d,ry:v,c:new St(Ge.light).multiplyScalar(.5*m)}),a.push({x:l,y:p+4,z:h,sx:u+.8,sy:3,sz:d+.6,ry:v,c:new St(Ge.roof).multiplyScalar(m)})}return Xo(t,Vf,o),Xo(t,xy,a),wc(i,{count:40,seed:41,size:[7,11],accept:(l,h,u)=>u>=r-8&&Math.abs(l)>24&&!(l>n/2+30&&h>20&&h<190)}),null}function wy(i){let{bankY:t}=i;return wc(i,{count:64,seed:51,size:[8,13],accept:(e,n,s)=>s>=t-.5}),null}var Ey={canal:vy,river:yy,gorge:My,strait:by,valley:Sy,lake:wy};function Ty(i,t,e,n,s,r){let o=Nf().clone(),a=vc().clone();o.needsUpdate=a.needsUpdate=!0;let c=r-(n/2+.5);o.repeat.set(c/12,1),a.repeat.set(c/9,1);let l=new He({map:o,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=Math.max(8,Math.round(c/2.5)),u=[],d=[],p=[],g=s/2+.6,v=new St(2304308),m=new St(Ge.rock).multiplyScalar(.92),f=(A,S,x,M,P)=>{let D=[S[0]-A[0],S[1]-A[1],S[2]-A[2]],B=[x[0]-A[0],x[1]-A[1],x[2]-A[2]],H=[D[1]*B[2]-D[2]*B[1],D[2]*B[0]-D[0]*B[2],D[0]*B[1]-D[1]*B[0]],W=H[0]*M[0]+H[1]*M[1]+H[2]*M[2]<0?[A,x,S]:[A,S,x];for(let G of W)d.push(G[0],G[1],G[2]),p.push(P.r,P.g,P.b)},E=(A,S,x,M,P,D)=>{f(A,S,x,P,D),f(A,x,M,P,D)},y=(A,S,x)=>{let M=S-t.at(A,x*(g+1.5)),P=x*(g+ge(M*1.05,.8,10));return[A,Math.min(S-.4,t.at(A,P)-.3),P]};for(let A of[-1,1]){let S=A*(n/2+.5),x=new En(c,s-2.2,h,1);x.rotateX(-Math.PI/2);let M=x.attributes.position;for(let H=0;H<M.count;H++){let W=S+A*(M.getX(H)+c/2);M.setX(H,W),M.setY(H,e(W)-.06)}if(A<0){let H=x.index.array;for(let W=0;W<H.length;W+=3)[H[W+1],H[W+2]]=[H[W+2],H[W+1]]}x.computeVertexNormals(),u.push(x);for(let H=0;H<h;H++){let W=S+A*c*H/h,G=S+A*c*(H+1)/h,Q=e(W)-.12,Y=e(G)-.12;E([W,Q,g],[G,Y,g],[G,Y,-g],[W,Q,-g],[0,1,0],v);for(let ft of[1,-1])E([W,Q,ft*g],[G,Y,ft*g],y(G,Y,ft),y(W,Q,ft),[0,.6,ft],m)}let P=e(S)-.12,D=y(S,P,1),B=y(S,P,-1);E([S,P,g],[S,P,-g],B,D,[-A,0,0],m)}let _=new Nt(ou(u),l);_.receiveShadow=!0,i.add(_);let b=new Oe;b.setAttribute("position",new re(d,3)),b.setAttribute("color",new re(p,3)),b.computeVertexNormals();let w=new Nt(b,new He({vertexColors:!0,roughness:.92,metalness:.02,flatShading:!0}));return w.receiveShadow=w.castShadow=!0,i.add(w),{setSurface(A){l.map=A==="rail"?a:o,l.color.set(A==="rail"?10133674:16777215),l.needsUpdate=!0}}}var Pr={top:16185337,horizon:14673388};function _u({top:i=Pr.top,horizon:t=Pr.horizon}={}){let e=new Ne({uniforms:{cTop:{value:new St(i)},cHor:{value:new St(t)}},vertexShader:`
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
      }`,side:qe,depthWrite:!1,fog:!1}),n=new Nt(new wo(5e3,32,16),e);return n.frustumCulled=!1,n.renderOrder=-10,n}var mu=new WeakMap;function Ay(i){if(!mu.has(i)){let t=new Qi(i);mu.set(i,t.fromScene(new Tr,.04).texture),t.dispose()}return mu.get(i)}function $f(i,t){let e=i.scene,n={...hy[e.kind],...e.look||{}},s=e.span,r=e.deckY,o=n.W,a=e.bankY,c=e.waterY,{X:l,Z:h}=n,u=s/2,d=new si;t.localClippingEnabled=!0;let p=Math.hypot(l,h);d.background=new St(Ge.bg),d.add(_u()),d.fog=new ms(Pr.horizon,p*(e.fogNear??1.5),p*(e.fogFar??4.2)),d.environment=Ay(t),d.environmentIntensity=.25;let g=yc().clone();g.needsUpdate=!0;let v=Math.max(40,Math.round(p/6/10)*10),m=p*14;g.repeat.set(m/v,m/v);let f=new Nt(new En(m,m),new He({map:g,roughness:.95,metalness:0,color:16777215}));f.rotation.x=-Math.PI/2,f.position.y=n.base-.05,f.receiveShadow=!0,d.add(f);let E=pr.degToRad(e.sun.azimuth),y=pr.degToRad(e.sun.elevation),_=new L(Math.cos(y)*Math.sin(E),Math.sin(y),Math.cos(y)*Math.cos(E)),b=new Di(16774114,e.sun.intensity??2.5),w=p*.9+20;b.position.copy(_).multiplyScalar(w*2),b.target.position.set(0,0,0),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),Object.assign(b.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:1,far:w*4}),b.shadow.bias=-5e-4,b.shadow.normalBias=Math.max(.4,w/400),b.shadow.intensity=.55,d.add(b,b.target);let A=new Di(15002871,.8);A.position.set(-Math.sin(E)*140,70,-Math.cos(E)*140),d.add(A),d.add(new vs(16777215,12831959,.9));let S=uy(e.kind,s,a),x=o/2+3.5,M=u+Math.max(28,s*.36+4),P=I=>Cs(r-.45,Math.max(1.2,S(I,0))-.3,Ue(M,M+112,Math.abs(I))),D=(I,T)=>{let V=S(I,T),K=Math.abs(I);if(K>u){let ot=(1-Ue(x,x+18,Math.abs(T)))*Ue(u+.5,u+7,K);ot>0&&(V=Cs(V,P(I),ot))}return V},B=I=>P(I)+.42,H=[u,-u,u+.2,-u-.2,u+.5,-u-.5,u+7,-u-7];if(n.denseX)for(let I=-n.denseX;I<=n.denseX;I+=1.5)H.push(I);let W=[o/2+.6,-o/2-.6,x,-x,x+9,-x-9,x+18,-x-18],G=new gu(kf(l,n.nx,H),kf(h,n.nz,W),D,n.levels),Q=new St(Ge.bed),Y=new St(Ge.land),ft=new St(Ge.high),Tt=new St(Ge.rock),Pt=Math.max(12,n.levels[n.levels.length-1]-a)*.6,qt=new St,ue=(I,T,V,K,ot)=>{if(I==="top")return T<c?qt.copy(Q).lerp(Y,.25*Ue(-8,0,T)).clone():qt.copy(Y).lerp(ft,Ue(a,a+Pt,T)).clone();if(ot<=c)return qt.copy(Q).multiplyScalar(1.2).clone();let J=Sc(n.levels,T)%2?.94:1.04;return qt.copy(Tt).multiplyScalar(J).clone()},{geo:Me,lip:me}=dy(G,ue,c+.1),j=new Nt(Me,new He({vertexColors:!0,roughness:.92,metalness:.02}));j.castShadow=j.receiveShadow=!0,d.add(j);let ht=new Oe;ht.setAttribute("position",new re(me,3)),d.add(new ao(ht,new ir({color:6254736,transparent:!0,opacity:.5})));let Ct=my(G,{X:l,Z:h,base:n.base,waterY:c,rimW:ge(p/420,.3,1.1),road:{half:o/2+.6,y:B(l)-.12}}),Gt=Uf().clone();Gt.needsUpdate=!0;{let I=Ct.side.attributes.uv;for(let T=0;T<I.count;T++)I.setY(T,I.getY(T)/n.strata)}let Lt=new Nt(Ct.side,new He({color:Ge.side,map:Gt,roughness:.95}));Lt.receiveShadow=!1,d.add(Lt),d.add(new Nt(Ct.rim,new Un({color:new St(Ge.rim)})));let se=Of({x0:-l+.02,x1:l-.02,z0:-h+.02,z1:h-.02,y:c,color:Ge.water,sheen:13163756,line:16777215,opacity:.9,flowSpeed:n.flow.speed,density:n.flow.density,lane:n.flow.lane,sides:Ct.water});d.add(se);let _e=new L(...e.cam.pos),U=new L(...e.cam.target);Math.abs(_e.x)<l&&Math.abs(_e.z)<h&&(_e.y=Math.max(_e.y,G.at(_e.x,_e.z)+10));let ct=[new vn(new L(0,0,1),h-.3),new vn(new L(0,0,-1),h-.3)],st=ns(s*7+3),tt=Ey[e.kind]({scene:d,F:G,S:s,D:r,W:o,X:l,Z:h,bankY:a,rnd:st,clip:ct,avoid:[_e,U]}),et=Ty(d,G,B,s,o,l),_t=new Se;d.add(_t);let ut=new bc(d),dt=null,Zt=I=>G.at(I,0),Yt={kind:"location",id:i.id,loc:i,scene:d,S:s,D:r,W:o,X:l,Z:h,waterY:c,bankY:a,exposure:e.exposure,traffic:ut,get bridge(){return dt},cam:{pos:_e,target:U},view:e.view?{pos:new L(...e.view.pos),target:new L(...e.view.target)}:null,heightAt:(I,T)=>G.at(I,T),groundAt:Zt,setBridge(I,T=1,V){return this.clearBridge(),dt=Mc(I,{S:s,D:r,W:o,spans:T,groundAt:Zt,heightAt:Yt.heightAt,waterY:c,bankY:a,color:V}),_t.add(dt.group),this.applySpan(),dt},applySpan(){dt&&(we.uSpanA.value=dt.spanA,we.uSpanB.value=dt.spanB,we.uSpans.value=dt.spans)},clearBridge(){ut.clear(),dt&&(_t.remove(dt.group),dt.dispose(),dt=null)},setSurface(I){et.setSurface(I),dt?.setSurface(I)},surfaceAt(I){return Math.abs(I)<=(dt?.deckEnd??s/2+1)?dt?dt.surfaceY(I)-xf(I):r:B(I)-.08},startTraffic(I){let T=Math.min(s*.7+60,220);ut.start(I,{from:-s/2-T*.5,to:s/2+T*.5,W:o,surfaceAt:V=>Yt.surfaceAt(V)})},update(I,T){se.userData.update(T),tt&&tt(T),ut.update(I)}};return Yt}var Xf={beam:12,truss:10,frame:22,arch:24,tiedarch:10,cantilever:12,cable:14,suspension:14,bascule:8,pontoon:2.4},Ry={beam:2},Lr=90,xu=9;function Cy(i,t){let e=Xf[i];return{S:Lr,D:e,W:xu,spans:Ry[i]||1,groundAt:()=>0,waterY:.4,bankY:e-.8,color:t,showroom:!0}}function qf(i){let t=new si;t.background=new St(Pr.top),t.add(_u()),t.fog=new ms(Pr.horizon,260,620);let e=new Qi(i);t.environment=e.fromScene(new Tr,.04).texture,t.environmentIntensity=.35,e.dispose();let n=new Di(16774114,2.6);n.position.set(120,160,90),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:10,far:600}),n.shadow.bias=-4e-4,n.shadow.normalBias=.4,t.add(n);let s=new Di(15002871,.9);s.position.set(-140,60,-120),t.add(s),t.add(new vs(16777215,12831959,1));let r=yc().clone();r.needsUpdate=!0,r.repeat.set(40,40);let o=new Nt(new En(1600,1600),new He({map:r,roughness:.95,metalness:0,color:16777215}));o.rotation.x=-Math.PI/2,o.position.y=-.6,o.receiveShadow=!0,t.add(o);let a=new He({color:15330544,roughness:.8,metalness:0}),c=new He({color:9214637,roughness:.6}),l=new He({color:10337494,roughness:.5,metalness:0}),h=new He({color:11120826,roughness:.9}),u=new Nt(new Re(Lr+2,.6,70),l);u.position.set(0,.1,0),t.add(u);let d=new Se;t.add(d);let p=new Se;t.add(p);let g=null,v=12;function m(E,y){d.traverse(_=>_.geometry?.dispose()),d.clear();for(let _ of[-1,1]){let w=E-.85,A=new Nt(new Re(70,w+.6,70),a);A.position.set(_*(Lr/2+70/2),(w-.6)/2,0),A.receiveShadow=A.castShadow=!0,d.add(A);let S=new Nt(new Re(.25,.25,70),c);S.position.set(_*(Lr/2),w+.05,0),d.add(S);let x=y-.05,M=Lr/2+70,P=new Nt(new Re(M-x,.7,xu-.1),h);P.position.set(_*(x+M)/2,E-.47,0),P.receiveShadow=!0,d.add(P)}}return{kind:"showroom",scene:t,S:Lr,W:xu,exposure:.95,get D(){return v},get bridge(){return g},cam:{pos:new L(103,56,127),target:new L(0,12,0)},setBridge(E,y){return g&&(p.remove(g.group),g.dispose()),v=Xf[E],g=Mc(E,Cy(E,y)),m(v,g.deckEnd),p.add(g.group),this.applySpan(),g},applySpan(){g&&(we.uSpanA.value=g.spanA,we.uSpanB.value=g.spanB,we.uSpans.value=g.spans)},update(){}}}var qo=null,Yo={volume:.7,ui:!0,calc:!0};function Yf(i){Object.assign(Yo,i)}function Iy(){if(!qo){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;qo=new i}return qo.state==="suspended"&&qo.resume().catch(()=>{}),qo}function Ec(i,t,e,n,s,r="sine"){let o=i.createOscillator(),a=i.createGain(),c=i.currentTime+e;o.type=r,o.frequency.setValueAtTime(t,c),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(s*Yo.volume,c+.008),a.gain.exponentialRampToValueAtTime(1e-4,c+n),o.connect(a).connect(i.destination),o.start(c),o.stop(c+n+.02)}function Tc(i){if(Yo.volume<=0||!(i==="click"?Yo.ui:Yo.calc))return;let t=Iy();t&&(i==="click"?Ec(t,1320,0,.05,.08,"triangle"):i==="ok"?[660,880,1320].forEach((e,n)=>Ec(t,e,n*.11,.35,.12)):i==="warn"?[740,740].forEach((e,n)=>Ec(t,e,n*.18,.16,.1,"triangle")):i==="fail"&&[220,165].forEach((e,n)=>Ec(t,e,n*.22,.4,.14,"sawtooth")))}var at=(i,t=document)=>t.querySelector(i),Ls=(i,t=document)=>[...t.querySelectorAll(i)],Dr=(i,t,e)=>i+(t-i)*e,Zo=(i,t,e)=>Math.min(e,Math.max(t,i)),Zf="mostostroy-progress-v4",lp="mostostroy-theory-v1";function Kf(){try{let i=JSON.parse(localStorage.getItem(lp))||{},t=e=>Zn.some(n=>n.id===e);return{read:(i.read||[]).filter(t),quiz:Object.fromEntries(Object.entries(i.quiz||{}).filter(([e])=>t(e)))}}catch{return{read:[],quiz:{}}}}var Py=new St(1,.03,.02),Jf=new St(.1,1,.45),Ly=new St(1,.62,.05),jf=new St(.25,.85,1),Ac=["I","II","III","IV","V","VI","VII","VIII"],vu=i=>`${String(i+1).padStart(2,"0")}.`,Qf=(i,t=3)=>`<span class="stars">${Array.from({length:t},(e,n)=>le("star",n<i?"on":"off")).join("")}</span>`,Dy=i=>`<span class="diff">${[1,2,3,4].map(t=>`<i class="${t<=i?"on":""}"></i>`).join("")}</span>`,tp=i=>`${i>1?Math.max(101,Math.round(i*100)):Math.round(i*100)}%`,Uy=i=>i>1?"var(--fail)":i>.8?"var(--warn)":"var(--ok)",je=(i,t,e="",{cls:n="",bar:s=null}={})=>`<div class="prop ${n} ${String(t).replace(/<[^>]*>/g,"").length>7?"long":""}"><span class="pl">${i}</span><span class="pv">${t}${s===null?"":`<i style="width:${Math.round(Zo(s,.04,1)*100)}%"></i>`}</span><span class="pu">${e}</span></div>`,ep=(...i)=>`<div class="rows-head">${i.map(t=>`<span>${t}</span>`).join("")}</div>`,Ny=i=>`<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${i}</span></div>`,Rc={pos:new L(-34,22,132),target:new L(6,34,0)},np="krymsky",ip=i=>i.rail?"rail":i.id,is={x:2.5,top:6.2,bottom:11,a:3,dim:1.5},sp={menu:"01",locations:"02",library:"03",theory:"04",build:"05"},rp=["\u0421\u0431\u043E\u0440 \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u043A","\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0441\u0447\u0451\u0442","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u041F\u0440\u043E\u0433\u0438\u0431 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C","\u0412\u0435\u0442\u0435\u0440 \u0438 \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0430","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B"],Fy=["\u041A\u0435\u0439\u0441","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430","\u0420\u0430\u0441\u0447\u0451\u0442"],yu=[{id:"control",name:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",icon:"set-control",desc:"\u041A\u0430\u043C\u0435\u0440\u0430, \u043C\u044B\u0448\u044C \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",rows:[{id:"rotBtn",k:"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:["\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430"]},{id:"panBtn",k:"\u0421\u0434\u0432\u0438\u0433 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:i=>[i.rotBtn?"\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u043A\u043D\u043E\u043F\u043A\u0430"]},{k:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431",type:"text",v:"\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438"},{id:"sens",k:"\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",type:"range"},{id:"invertY",k:"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",type:"check"}],info:["\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u0443\u0440\u0441\u043E\u0440, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044C \u0438 \u043C\u043E\u0441\u0442 \u0441\u043E \u0432\u0441\u0435\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.","\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u043A\u0430\u043C\u0435\u0440\u0443 \u043A \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438."]},{id:"graphics",name:"\u0413\u0440\u0430\u0444\u0438\u043A\u0430",icon:"set-graphics",desc:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E, \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0442\u0435\u043D\u0438",rows:[{id:"quality",k:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438",type:"select",opts:["\u0421\u0440\u0435\u0434\u043D\u0435\u0435","\u0412\u044B\u0441\u043E\u043A\u043E\u0435","\u0423\u043B\u044C\u0442\u0440\u0430"]},{id:"aa",k:"\u0421\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435",type:"select",opts:["\u0412\u044B\u043A\u043B","MSAA 2\xD7","MSAA 4\xD7"]},{id:"shadows",k:"\u0422\u0435\u043D\u0438",type:"select",opts:["\u041D\u0438\u0437\u043A\u0438\u0435","\u0421\u0440\u0435\u0434\u043D\u0438\u0435","\u0412\u044B\u0441\u043E\u043A\u0438\u0435"]},{id:"autoRotate",k:"\u0410\u0432\u0442\u043E\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"check"},{id:"hints",k:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438 \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435",type:"check"}],info:["\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438","\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u2014 \u0434\u043B\u044F \u043D\u043E\u0443\u0442\u0431\u0443\u043A\u043E\u0432 \u0438 \u0441\u043B\u0430\u0431\u044B\u0445 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442.","\u0412\u044B\u0441\u043E\u043A\u043E\u0435 \u2014 \u0447\u0451\u0442\u043A\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0431\u0435\u0437 \u043B\u0438\u0448\u043D\u0435\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438.","\u0423\u043B\u044C\u0442\u0440\u0430 \u2014 \u0440\u0435\u043D\u0434\u0435\u0440 \u0432 \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0438, \u0441\u0430\u043C\u044B\u0435 \u0433\u043B\u0430\u0434\u043A\u0438\u0435 \u043A\u0440\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439."]},{id:"audio",name:"\u0417\u0432\u0443\u043A",icon:"set-sound",desc:"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0438 \u0441\u0438\u0433\u043D\u0430\u043B\u044B",rows:[{id:"volume",k:"\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C",type:"range"},{id:"uiSound",k:"\u0417\u0432\u0443\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",type:"check"},{id:"calcSound",k:"\u0421\u0438\u0433\u043D\u0430\u043B\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430",type:"check"}],info:["\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","\u0420\u0435\u0433\u0443\u043B\u0438\u0440\u0443\u0435\u0442 \u0432\u0441\u0435 \u0437\u0432\u0443\u043A\u0438 \u0438\u0433\u0440\u044B: \u0449\u0435\u043B\u0447\u043A\u0438 \u043A\u043D\u043E\u043F\u043E\u043A \u0438 \u0441\u0438\u0433\u043D\u0430\u043B\u044B \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430 \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u2014 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u043A\u043A\u043E\u0440\u0434 \u043F\u0440\u0438 \u0443\u0441\u043F\u0435\u0445\u0435 \u0438 \u043D\u0438\u0437\u043A\u0438\u0439 \u0433\u0443\u0434\u043E\u043A \u043F\u0440\u0438 \u043E\u0442\u043A\u0430\u0437\u0435 \u043C\u043E\u0441\u0442\u0430."]},{id:"about",name:"\u041E\u0431 \u0438\u0433\u0440\u0435",icon:"set-about",desc:"\u0410\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F, \u044F\u0437\u044B\u043A \u0438 \u0432\u0435\u0440\u0441\u0438\u044F",rows:[{k:"\u0410\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F",type:"text",v:"7\u201311 \u043A\u043B\u0430\u0441\u0441\u044B, \u0432\u0443\u0437\u044B"},{k:"\u042F\u0437\u044B\u043A",type:"text",v:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},{k:"\u0412\u0435\u0440\u0441\u0438\u044F",type:"text",v:"3.0"}],info:["\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439","\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \u0434\u043B\u044F \u0443\u0447\u0430\u0449\u0438\u0445\u0441\u044F 7\u201311 \u043A\u043B\u0430\u0441\u0441\u043E\u0432 \u0438 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0435\u0439.","\u0420\u0430\u0441\u0447\u0451\u0442 \u2014 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u0430\u044F \u0443\u0447\u0435\u0431\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C."]}],op="mostostroy-settings-v2",Mu={rotBtn:0,panBtn:0,sens:.6,invertY:!1,quality:1,aa:2,shadows:2,autoRotate:!0,hints:!0,volume:.7,uiSound:!0,calcSound:!0},ap=(i,t)=>typeof i.opts=="function"?i.opts(t):i.opts,Oy=[["\u041F\u0440\u043E\u043B\u0451\u0442","\u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438 \u043C\u043E\u0441\u0442\u0430."],["\u0420\u0430\u0441\u043F\u043E\u0440","\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0438\u043B\u0430, \u0441 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0430\u0440\u043A\u0430 \u0434\u0430\u0432\u0438\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430."],["\u041F\u0438\u043B\u043E\u043D","\u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u043F\u043E\u0440\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043A\u0440\u0435\u043F\u044F\u0442\u0441\u044F \u0432\u0430\u043D\u0442\u044B \u0438\u043B\u0438 \u043A\u0430\u0431\u0435\u043B\u0438."],["\u041F\u0440\u043E\u0433\u0438\u0431","\u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439."],["\u0417\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u0432\u043E \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438."],["\u0421\u0442\u0432\u043E\u0440","\u043B\u0438\u043D\u0438\u044F, \u043F\u043E \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u0440\u0435\u043A\u0443."]];function cp(i,{demo:t=!1}={}){Af();try{for(let C of['500 1em "Fira Sans Condensed"','600 1em "Fira Sans Condensed"','700 1em "Fira Sans Condensed"','800 1em "Fira Sans Condensed"','italic 500 1em "Fira Sans Condensed"','400 1em "Fira Sans"','500 1em "Fira Sans"','600 1em "Fira Sans"','400 1em "Fira Mono"','500 1em "Fira Mono"'])document.fonts.load(C,"A\u0411").catch(()=>{})}catch{}let e=at("#ui"),n=at("#fade"),s=null,r={screen:null,locId:"krymsky",bridgeId:null,loadId:"trucks",intensity:"mid",libBridge:"suspension",libForces:!1,theoryId:"forces",phase:"setup",result:null,stressMap:!1,quiz:t?{history:_c("history").quiz.answer}:Kf().quiz,read:new Set(t?["history"]:Kf().read),progress:t?{ped:3,mck:2}:d(),pickFor:null,libExplode:!1,backTo:"menu",setCat:"graphics",prefs:t?{...Mu}:p(),draft:null},o=new Map,a=null,c=C=>(o.has(C)||o.set(C,$f(on(C),i.renderer)),o.get(C)),l=()=>a||(a=qf(i.renderer)),h={mode:"none",t0:0},u=!1;function d(){try{return JSON.parse(localStorage.getItem(Zf))||{}}catch{return{}}}function p(){try{return{...Mu,...JSON.parse(localStorage.getItem(op))}}catch{return{...Mu}}}function g(){let C=r.prefs;i.configure({quality:C.quality,samples:[0,2,4][C.aa],shadowSize:[512,1024,2048][C.shadows],autoRotate:C.autoRotate,rotateButton:C.rotBtn?"right":"left",panButton:C.panBtn?"middle":"other",sensitivity:C.sens,invertY:C.invertY}),Yf({volume:t?0:C.volume,ui:C.uiSound,calc:C.calcSound}),document.body.classList.toggle("no-hints",!C.hints)}function v(){if(!t)try{localStorage.setItem(Zf,JSON.stringify(r.progress))}catch{}}let m=()=>Object.values(r.progress).reduce((C,z)=>C+z,0),f=()=>m()<6?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440-\u0441\u0442\u0430\u0436\u0451\u0440":m()<12?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440 II \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0438\u043D\u0436\u0435\u043D\u0435\u0440",E=(C='go" data-to="menu')=>`<button class="txt-btn" data-act="${C}">${le("back")}\u041D\u0430\u0437\u0430\u0434<kbd>Esc</kbd></button>`,y=(C,z)=>`<button class="txt-btn primary" ${C}>${z}${le("next")}</button>`,_=`<div class="view-hint"><b>\u0412\u0438\u0434 \u0410</b>${le("orbit")}\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</div>`;e.innerHTML=`
    <div id="sheet" aria-hidden="true"></div>
    <div class="screen" id="scr-menu">
      <div class="scrim"></div>
      <div class="menu-center">
        <div class="menu-kicker">\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \xB7 \u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B</div>
        <div class="menu-head"><div class="wordmark menu-word">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>${Ny("\u0422\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0432 \u043D\u0430 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0438\u0445 \u043A\u0435\u0439\u0441\u0430\u0445")}</div>
        <nav class="menu-list">
          <button class="menu-item" data-act="go" data-to="locations">\u041A\u0435\u0439\u0441\u044B<span class="mi-note">${qn.length} ${Kn(qn.length,["\u043A\u0435\u0439\u0441","\u043A\u0435\u0439\u0441\u0430","\u043A\u0435\u0439\u0441\u043E\u0432"])}</span></button>
          <button class="menu-item" data-act="go" data-to="library">\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u043C\u043E\u0441\u0442\u043E\u0432<span class="mi-note">${mn.length} ${Kn(mn.length,["\u0442\u0438\u043F","\u0442\u0438\u043F\u0430","\u0442\u0438\u043F\u043E\u0432"])}</span></button>
          <button class="menu-item" data-act="go" data-to="theory">\u0422\u0435\u043E\u0440\u0438\u044F<span class="mi-note">${Zn.length} ${Kn(Zn.length,["\u0433\u043B\u0430\u0432\u0430","\u0433\u043B\u0430\u0432\u044B","\u0433\u043B\u0430\u0432"])}</span></button>
          <button class="menu-item" data-act="settings">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438<span class="mi-note">\u2014</span></button>
        </nav>
      </div>
      <div class="tblock tb-menu"><div class="corner-logo">${Vo}</div><div class="corner bl" id="menu-stats"></div></div>
    </div>

    <div class="screen" id="scr-locations">
      <div class="side-l rows scroll" id="loc-list"></div>
      <div class="side-r props" id="loc-details"></div>
      ${_}
      <div class="foot">${E()}${y('data-act="pick-start"',"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430")}</div>
    </div>

    <div class="screen" id="scr-library">
      <div class="side-l rows scroll" id="lib-list"></div>
      <div class="side-r props" id="lib-details"></div>
      <div class="explode-labels" id="explode-labels"></div>
      ${_}
      <div class="foot">${E()}<span id="lib-primary">${y('data-act="lib-theory"',"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u0432 \u0442\u0435\u043E\u0440\u0438\u0438")}</span></div>
    </div>

    <div class="screen" id="scr-theory">
      <div class="veil"></div>
      <div class="ch-col scroll" id="th-list"></div>
      <div class="article scroll" id="th-article"></div>
      <div class="side-r props" id="th-side"></div>
      <div class="foot">${E("back")}${y('data-act="chapter" data-id="" id="th-next"',"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0433\u043B\u0430\u0432\u0430")}</div>
    </div>

    <div class="screen" id="scr-build">
      <div class="vignette" id="vignette"></div>
      <svg class="hud-frame" id="hud-frame" aria-hidden="true"></svg>
      <button class="menu-tab" data-act="go" data-to="menu">${le("back")}\u041C\u0435\u043D\u044E<kbd>Esc</kbd></button>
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

    <nav class="tabs hidden" id="tabs" aria-label="\u0420\u0430\u0437\u0434\u0435\u043B\u044B">${[["locations","\u041A\u0435\u0439\u0441\u044B"],["library","\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u043C\u043E\u0441\u0442\u043E\u0432"],["theory","\u0422\u0435\u043E\u0440\u0438\u044F"]].map(([C,z])=>`<button class="sheet-tab" data-act="go" data-to="${C}"><i>${sp[C]}</i><span>${z}</span></button>`).join("")}</nav>

    <header class="head hidden" id="head">
      <button class="logo-btn" data-act="go" data-to="menu" title="\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E">${Vo}</button>
      <div class="crumbs" id="crumbs"></div>
      <div class="tb-sheet">\u041B\u0438\u0441\u0442<b id="tb-sheet"></b></div>
    </header>

    <div class="toast" id="toast"></div>
    <div class="modal-wrap" id="settings">
      <header class="head">
        <div class="corner-logo">${Vo}</div>
        <div class="crumbs"><span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438</span><b id="set-crumb"></b></div>
        <div class="tb-sheet">\u041B\u0438\u0441\u0442<b>06 / 06</b></div>
      </header>
      <div class="set-cats" id="set-cats"></div>
      <div class="set-body"><div class="set-rows" id="set-rows"></div><div class="set-info" id="set-info"></div></div>
      <div class="foot">${E("settings-close")}${y('data-act="settings-apply"',"\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C")}</div>
    </div>
    <div class="notice-wrap" id="notice"><div class="notice risk fail" id="notice-card"></div></div>
    <div class="modal-wrap" id="analysis">
      <header class="head">
        <div class="corner-logo">${Vo}</div>
        <div class="crumbs" id="an-crumbs"></div>
        <div class="tb-sheet">\u041B\u0438\u0441\u0442<b>07 / 07</b></div>
      </header>
      <div class="an-body" id="an-body"></div>
      <div class="foot">${E("analysis-close")}${y('data-act="analysis-next"',"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0435\u0439\u0441")}</div>
    </div>`,s=at("#vignette");let b=[[/(^|[\s(«>])([А-Яа-яЁё]) (?=\S)/g,"$1$2\xA0"],[/(\S) (—|–) /g,"$1\xA0$2 "],[/([А-Яа-яЁё])\/([А-Яа-яЁё])/g,"$1/\u2060$2"]],w=C=>{let z=document.createTreeWalker(C,NodeFilter.SHOW_TEXT);for(let X=z.nextNode();X;X=z.nextNode()){let F=X.data;for(let[Z,xt]of b)F=F.replace(Z,xt);F=F.replace(b[0][0],b[0][1]),F!==X.data&&(X.data=F)}if(C.querySelectorAll)for(let X of C.querySelectorAll("[data-act]:not(button):not(a):not([tabindex])"))X.tabIndex=0,X.setAttribute("role","button")};w(document.body),new MutationObserver(C=>{for(let z of C)for(let X of z.addedNodes){let F=X.nodeType===3?X.parentNode:X.nodeType===1?X:null;F?.isConnected&&w(F)}}).observe(document.body,{childList:!0,subtree:!0}),e.addEventListener("keydown",C=>{(C.key==="Enter"||C.key===" ")&&C.target.matches?.("[data-act]:not(button):not(a)")&&(C.preventDefault(),C.target.click())}),e.addEventListener("click",C=>{let z=C.target.closest("[data-act]");if(!z||u||Pt)return;let X=z.dataset;switch(Tc("click"),X.act){case"go":j(X.to,{tab:z.classList.contains("sheet-tab")});break;case"back":j(r.backTo||"menu");break;case"loc":st(X.id);break;case"build":j("build");break;case"pick-start":r.pickFor=r.locId,j("library");break;case"pick":T(r.libBridge);break;case"pick-cancel":r.pickFor=null,tt();break;case"notice-close":K();break;case"notice-go":K(),ot(r.pickFor||r.locId,X.id);break;case"lib-explode":I();break;case"analysis":Fr();break;case"analysis-close":at("#analysis").classList.remove("show"),document.activeElement?.blur();break;case"analysis-next":at("#analysis").classList.remove("show"),Ds();break;case"lib":_t(X.id);break;case"lib-forces":J();break;case"lib-theory":j("theory",{chapter:Rn(r.libBridge).theory});break;case"chapter":Ot(X.id);break;case"quiz":kt(+X.i);break;case"bridge":zt(X.id);break;case"load":ee(X.id);break;case"intensity":Ce(X.id);break;case"calc":be();break;case"edit":hi();break;case"retry":be();break;case"stress":Nr();break;case"res-theory":j("theory",{chapter:X.id});break;case"next-loc":Ds();break;case"settings":mt();break;case"settings-close":r.draft=null,at("#settings").classList.remove("show"),document.activeElement?.blur();break;case"settings-apply":if(!r.draft)break;if(r.prefs={...r.draft},r.draft=null,g(),!t)try{localStorage.setItem(op,JSON.stringify(r.prefs))}catch{}at("#settings").classList.remove("show"),document.activeElement?.blur(),S("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u044B","check");break;case"set-cat":r.setCat=X.id,Rt();break;case"set-cycle":case"set-check":{if(!r.draft)break;let F=yu.find(xt=>xt.id===r.setCat).rows[+X.i],Z=r.draft;F.type==="check"?Z[F.id]=!Z[F.id]:Z[F.id]=(Z[F.id]+1)%ap(F,Z).length,Rt();break}}}),window.addEventListener("keydown",C=>{t||C.key!=="Escape"||C.repeat||u||Pt||(at('#notice.show [data-act="notice-close"]')||at('#analysis.show [data-act="analysis-close"]')||at('#settings.show [data-act="settings-close"]')||at(".screen.active .foot .txt-btn:not(.primary)")||at(".screen.active .menu-tab"))?.click()}),at("#set-rows").addEventListener("pointerdown",C=>{let z=C.target.closest(".set-row[data-range]");if(!z)return;let X=at(".range",z),F=Ut=>{let te=X.getBoundingClientRect(),jt=Math.round(Zo((Ut-te.left)/te.width,0,1)*20)/20;r.draft[z.dataset.range]=jt,at("i",X).style.width=at("b",X).style.left=`${jt*100}%`,at(".rv",z).textContent=`${Math.round(jt*100)}%`};F(C.clientX),z.setPointerCapture(C.pointerId);let Z=Ut=>F(Ut.clientX),xt=()=>{z.removeEventListener("pointermove",Z),z.removeEventListener("pointerup",xt),z.removeEventListener("pointercancel",xt)};z.addEventListener("pointermove",Z),z.addEventListener("pointerup",xt),z.addEventListener("pointercancel",xt)});let A=0;function S(C,z="info",X=2.6){let F=at("#toast"),Z=++A;F.innerHTML=`${le(z)}${C}`,F.classList.add("show"),Je(X,()=>{}).then(()=>Z===A&&F.classList.remove("show"))}async function x(C,z=.35){let X=+(n.style.opacity||getComputedStyle(n).opacity);await Je(z,F=>n.style.opacity=String(Dr(X,C,F)))}let M=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)||16,P=C=>C.offsetLeft+C.offsetWidth,D=C=>{let z=C&&at(".props-body",C);z&&(z.classList.remove("clip"),z.classList.toggle("clip",z.scrollHeight>z.clientHeight+1))};function B(){return{L:P(at("#build-left")),R:at("#build-right").offsetLeft}}function H(){let C=window.innerWidth,z=C/2,X=0,F=r.screen;if(F==="locations"||F==="library"){let Z=F==="locations"?"loc":"lib";z=(P(at(`#${Z}-list`))+at(`#${Z}-details`).offsetLeft)/2}else if(F==="build"){let{L:Z,R:xt}=B();z=(Z+xt)/2,X=window.innerHeight*.05,at("#scr-build").style.setProperty("--cx",`${z}px`),document.body.style.setProperty("--hud-cx",`${z}px`),Y()}i.setShift(z-C/2,X)}let W=new $e;function G(C=1,z=i.world){let X=z.cam,F=z.bridge;if(!F||r.screen!=="build")return{pos:X.pos.clone(),target:X.target.clone()};let Z=window.innerWidth,xt=window.innerHeight,Ut=M(),{L:te,R:jt}=B(),R=((jt-te)/2-is.x*Ut)*.9/(Z/2),O=xt*.05,q=(xt/2-O-(is.top+.8)*Ut)/(xt/2),$=new fn().setFromObject(F.group),N=[];for(let ce of[$.min.x,$.max.x])for(let Vt of[$.min.y,$.max.y])for(let ve of[$.min.z,$.max.z])N.push(new L(ce,Vt,ve));let nt=W;nt.fov=i.camera.fov,nt.aspect=Z/xt,nt.near=i.camera.near,nt.far=i.camera.far,nt.updateProjectionMatrix();let vt=X.pos.clone().sub(X.target),Et=X.target.clone(),Mt=ce=>{nt.position.copy(Et).addScaledVector(vt,ce),nt.lookAt(Et),nt.updateMatrixWorld()},Ht=ce=>{Mt(ce);for(let Vt of N){let ve=Vt.clone().project(nt);if(ve.z>1||Math.abs(ve.x)>R||ve.y>q)return!1}return!0},bt=()=>{let ce=.75,Vt=2.4;if(Ht(ce))return ce;for(let ve=0;ve<14;ve++){let de=(ce+Vt)/2;Ht(de)?Vt=de:ce=de}return Vt},Ft=new L(0,z.D??($.min.y+$.max.y)/2,0),ie=(xt/2-O-.38*xt)/(xt/2),xe=vt.length(),De=1;for(let ce=0;ce<3;ce++){De=bt();let Vt=Et.y,ve=-xe,de=xe;for(let cn=0;cn<18;cn++){let ui=(ve+de)/2;Et.y=Vt+ui,Mt(De),Ft.clone().project(nt).y>ie?ve=ui:de=ui}Et.y=Vt+(ve+de)/2}De=bt();let Ee=Et.clone().addScaledVector(vt,De*C);return z.heightAt&&(Ee.y=Math.max(Ee.y,z.heightAt(Ee.x,Ee.z)+6)),{pos:Ee,target:Et.clone()}}function Q(C){let z=new L(0,C.D*.75,0),X=C.bridge;if(!X)return{pos:C.cam.pos.clone(),target:z};let F=window.innerWidth,Z=window.innerHeight,xt=M(),te=((at("#lib-details").offsetLeft-P(at("#lib-list")))/2-1.5*xt)/(F/2),jt=(Z/2-13*xt)/(Z/2),ne=new fn().setFromObject(X.group),R=[];for(let Et of[ne.min.x,ne.max.x])for(let Mt of[ne.min.y,ne.max.y])for(let Ht of[ne.min.z,ne.max.z])R.push(new L(Et,Mt,Ht));let O=W;O.fov=i.camera.fov,O.aspect=F/Z,O.near=i.camera.near,O.far=i.camera.far,O.updateProjectionMatrix();let q=C.cam.pos.clone().sub(z),$=new L(0,1,0),N=Et=>{for(let Mt=0;Mt<16;Mt++){O.position.copy(z).addScaledVector(q.clone().applyAxisAngle($,Mt/16*Math.PI*2),Et),O.lookAt(z),O.updateMatrixWorld();for(let Ht of R){let bt=Ht.clone().project(O);if(bt.z>1||Math.abs(bt.x)>te||bt.y>jt)return!1}}return!0},nt=1,vt=3;if(N(nt))vt=nt;else for(let Et=0;Et<14;Et++){let Mt=(nt+vt)/2;N(Mt)?vt=Mt:nt=Mt}return{pos:z.clone().addScaledVector(q,vt),target:z}}function Y(){let C=at("#hud-frame"),z=window.innerWidth,X=window.innerHeight,F=M(),{L:Z,R:xt}=B(),Ut=Z+is.x*F,te=xt-is.x*F,jt=is.top*F,ne=X-is.bottom*F;if(te-Ut<10*F){C.innerHTML="";return}let R=(Ut+te)/2,O=(jt+ne)/2,q=is.a*F,$=ne+is.dim*F,N=bt=>bt.toFixed(1),nt=(bt,Ft,ie,xe)=>`M${N(bt+ie*q)} ${N(Ft)}H${N(bt)}V${N(Ft+xe*q)}`,vt=bt=>`M${N(bt-5)} ${N($+5)}L${N(bt+5)} ${N($-5)}`,Et=`L = ${$t(on(r.locId).span)} \u043C`,Mt=(Et.length*.55+1.6)*F,Ht=r.phase==="result"&&r.result?r.result.status:"";C.setAttribute("viewBox",`0 0 ${z} ${X}`),C.innerHTML=(Ht?`<rect class="fr st" x="${N(Ut)}" y="${N(jt)}" width="${N(te-Ut)}" height="${N(ne-jt)}"/>`:"")+`<path class="fl st" d="${nt(Ut,jt,1,1)}${nt(te,jt,-1,1)}${nt(Ut,ne,1,-1)}${nt(te,ne,-1,-1)}"/><path class="ax" d="M${N(R)} ${N(jt-.6*F)}V${N(jt+2.6*F)}M${N(R)} ${N(ne-2.6*F)}V${N(ne+.6*F)}M${N(Ut-.6*F)} ${N(O)}H${N(Ut+2.6*F)}M${N(te-2.6*F)} ${N(O)}H${N(te+.6*F)}"/><path class="dl st" d="M${N(Ut)} ${N(ne+.5*F)}V${N($+.6*F)}M${N(te)} ${N(ne+.5*F)}V${N($+.6*F)}M${N(Ut)} ${N($)}H${N(R-Mt/2)}M${N(R+Mt/2)} ${N($)}H${N(te)}${vt(Ut)}${vt(te)}"/><text class="dt st" x="${N(R)}" y="${N($+.32*F)}" text-anchor="middle">${Et}</text>`,C.setAttribute("class",`hud-frame ${Ht}`)}let ft=0,Tt=0,Pt=!1;function qt(){ft++,h.mode="none";let C=we;C.uGlow.value=0,C.uDefAmp.value=0,C.uShake.value=0,C.uScanX.value=-1e5,C.uReveal.value=1e5,C.uScanColor.value.copy(jf),s.className="vignette",s.style.opacity=""}function ue(C){let z=new fn().setFromObject(C.group);return{min:z.min.x,max:z.max.x}}async function Me(C,z=1.5){let X=ft,F=ue(C);we.uReveal.value=F.min,await Je(z,Z=>X===ft&&(we.uReveal.value=Dr(F.min-2,F.max+4,Z)),Mn.inOut),X===ft&&(we.uReveal.value=1e5)}function me(...C){let z=C.pop();at("#crumbs").innerHTML=`<span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 ${C.join(" \xB7 ")}</span><b>${z}</b>`}async function j(C,z={}){if(C===r.screen&&!z.force){C==="theory"&&z.chapter&&Ot(z.chapter);return}let X=++Tt,F=r.screen;C==="theory"&&F==="build"&&r.phase==="result"?r.returnResult=!0:C!=="build"&&(r.returnResult=!1),r.screen=C,C==="theory"&&F!=="theory"&&(r.backTo=!z.tab&&["library","build","locations"].includes(F)?F:"menu"),at("#settings").classList.remove("show"),at("#analysis").classList.remove("show"),K(),C!=="library"&&r.libExplode&&ut(!1,!0),["library","build","theory"].includes(C)||(r.pickFor=null);let Z={menu:o.get(np),locations:o.get(r.locId),build:o.get(r.locId),library:a}[C];if(!(F!==null&&C!=="theory"&&(!Z||Z!==i.world)&&(Pt=!0,await x(1,.3),X!==Tt))){if(Ls(".screen").forEach(xt=>xt.classList.toggle("active",xt.id===`scr-${C}`)),at("#head").classList.toggle("hidden",!["locations","library","theory"].includes(C)),at("#tabs").classList.toggle("hidden",!["locations","library","theory"].includes(C)),Ls("#tabs .sheet-tab").forEach(xt=>xt.classList.toggle("active",xt.dataset.to===C)),at("#tb-sheet").textContent=`${sp[C]??"\u2014"} / 07`,se(),C!=="build"&&(r.phase="setup",qt(),we.uViz.value=0),C==="menu")_e(),await Ct("menu",F,X);else if(C==="locations")U(),await Ct("locations",F,X);else if(C==="library")tt(),await Ct("library",F,X);else if(C==="theory"){r.theoryId=z.chapter||r.theoryId,Bt(),Pt=!1;let xt=+getComputedStyle(n).opacity;xt>0&&(n.style.opacity=String(xt),x(0,.4)),i.setInteractive(!1),i.setOrbit(.03)}else if(C==="build"){let xt=r.returnResult&&F==="theory"&&r.result&&r.bridgeId;r.returnResult=!1,Kt(),await Ct("build",F,X),xt&&X===Tt&&ht()}H()}}function ht(){let C=r.result,z=Yn(r.loadId);r.phase="result",at("#build-left").classList.add("locked"),at("#build-right").classList.add("away"),pt(),In(C,on(r.locId),Rn(r.bridgeId),z),at("#result").classList.remove("hidden"),at("#risk").classList.remove("hidden"),h.mode=C.status,h.t0=Ve.now-5,we.uDefAmp.value=r.resultAmp||0,i.world.startTraffic(ip(z)),C.status==="fail"&&(i.world.traffic.speedK=0),H()}async function Ct(C,z,X=Tt){let F,Z;if(C==="menu")F=c(np),F.setBridge("suspension",1,Rn("suspension").color),F.setSurface("road"),F.startTraffic("cars"),Z=Rc;else if(C==="locations")F=c(r.locId),F.clearBridge(),Z=F.view||{pos:F.cam.pos.clone().sub(F.cam.target).multiplyScalar(1.12).add(F.cam.target),target:F.cam.target};else if(C==="library"){F=l();let Ut=Rn(r.libBridge);F.setBridge(Ut.id,Ut.color),we.uViz.value=r.libForces?2:0,Z=Q(F)}else{if(F=c(r.locId),r.bridgeId){let Ut=Rn(r.bridgeId);F.setBridge(Ut.id,Oi(F.loc,Ut).spans,Ut.color)}else F.clearBridge();F.setSurface(Yn(r.loadId).rail?"rail":"road"),Z=G(1,F)}if(i.world===F)F.applySpan?.(),i.flyTo(Z.pos,Z.target,1.6),+n.style.opacity>0&&x(0,.4);else if(Pt=!0,z!==null&&+n.style.opacity<1&&await x(1,.3),X!==Tt||(i.setWorld(F,Z),Gt(F,Z,C),H(),i.snapShift(),await x(0,.6),Pt=!1,X!==Tt))return;Gt(F,Z,C)}function Gt(C,z,X){i.setOrbit(X==="library"?.07:X==="locations"?.025:0),i.setSway(X==="menu"?.14:0,46),i.setInteractive(X!=="menu"&&!t),Lt(C,z,X==="build")}function Lt(C,z,X=!0){let F=C.X?Math.min(C.X,C.Z)*.45:40;i.setLimits({pos:z.pos,target:z.target,arc:X?1.22:0,radius:F})}function se(){_e()}function _e(){let C=Object.keys(r.progress).length,z='<span class="sep">/</span>';at("#menu-stats").innerHTML=`<span class="nw">${f()}</span>${z}<span class="nw">\u0417\u0432\u0451\u0437\u0434\u044B <b>${m()}/${qn.length*3}</b></span>${z}<span class="nw">\u041A\u0435\u0439\u0441\u044B <b>${C}/${qn.length}</b></span>${z}<span class="nw">\u0422\u0435\u043E\u0440\u0438\u044F <b>${r.read.size}/${Zn.length}</b></span>`}function U(){me("\u041A\u0435\u0439\u0441\u044B","\u0412\u044B\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430");let C=0;at("#loc-list").innerHTML=ep("\u041F\u043E\u0437.","\u041A\u0435\u0439\u0441","L, \u043C \xB7 \u043E\u0446\u0435\u043D\u043A\u0430")+nu.map(z=>{let X=qn.filter(F=>F.purpose===z.id);return`<div class="rows-group">${le(z.icon)}<span>${z.name}</span><i>${X.length}</i></div>${X.map(F=>`
      <div class="row ${F.id===r.locId?"active":""}" data-act="loc" data-id="${F.id}">
        <span class="row-ic">${le(F.icon)}</span>
        <div class="row-main">
          <div class="row-num">${vu(C++)}</div>
          <div class="row-title">${F.name}</div>
          <div class="row-place">${F.place}</div>
          <div class="row-desc"><div><p class="caps">${F.brief}</p></div></div>
        </div>
        <div class="row-meta"><span>${$t(F.span)} <span class="nc">\u043C</span></span>${Qf(r.progress[F.id]||0)}</div>
      </div>`).join("")}`}).join(""),ct()}function ct(){let C=on(r.locId),z=Yn(C.load),X=C.maxPiers===0?`${le("warning")}\u043D\u0435\u043B\u044C\u0437\u044F`:`\u0434\u043E ${C.maxPiers}`,F=(r.progress[C.id]||0)>0;at("#loc-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041A\u0435\u0439\u0441 \xB7 ${iu(C.purpose).name}</div>
        <h2 class="props-title">${C.name}</h2>
        <div class="props-sub props-split"><span>${C.place}</span><span class="nw">\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C${Dy(C.difficulty)}</span></div>
      </div>
      <div class="props-body">
        <div class="sec">\u0417\u0430\u0434\u0430\u0447\u0430</div>
        <p class="txt">${C.task}</p>
        <div class="sec">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        ${je(z.name,$t(z.q*z.dyn,1),"\u043A\u041D/\u043C",{cls:"hi long"})}
        <p class="q-note">${C.loadInfo}</p>
        <div class="sec">\u0423\u0441\u043B\u043E\u0432\u0438\u044F</div>
        ${je("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",$t(C.span),"\u043C")}
        ${je("\u041F\u0440\u043E\u043C\u0435\u0436\u0443&shy;\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",X,"",{cls:C.maxPiers===0?"bad":""})}
        ${je("\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",C.fairway?$t(C.fairway):"\u043D\u0435\u0442",C.fairway?"\u043C":"")}
        ${je("\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F",ci[C.ground].short)}
        ${je("\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440",$t(C.wind),"\u043C/\u0441")}
        ${je("\u0413\u043E\u0434 \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438",String(C.year))}
        <div class="sec">\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F \u0432 \u041C\u043E\u0441\u043A\u0432\u0435</div>
        ${F?`<p class="txt"><b>${C.real.name}</b> \xB7 ${C.real.year}</p>`:`<p class="txt muted">${le("lock")}\u041E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u2014 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0435\u0448\u0438\u0442\u0435 \u043A\u0435\u0439\u0441 \u0441\u0430\u043C\u0438.</p>`}
      </div>`,D(at("#loc-details"))}async function st(C){C===r.locId&&i.world?.id===C||(r.locId=C,r.bridgeId=null,Ls("#loc-list .row").forEach(z=>z.classList.toggle("active",z.dataset.id===C)),ct(),await Ct("locations",r.screen))}function tt(){let C=r.pickFor&&on(r.pickFor),z=0;at("#lib-list").innerHTML=(C?`<div class="pick-banner"><div><small>\u0412\u044B\u0431\u043E\u0440 \u0442\u0438\u043F\u0430 \u0434\u043B\u044F \u043A\u0435\u0439\u0441\u0430</small><b>${C.name}</b></div><button class="pb-x" data-act="pick-cancel" title="\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0432\u044B\u0431\u043E\u0440\u0430">${le("close")}</button></div>`:"")+ep("\u041F\u043E\u0437.","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0438\u0433\u0440\u0435")+su.map(X=>{let F=mn.filter(Z=>Z.group===X.id);return`<div class="rows-group" title="${X.note}"><span>${X.name}</span><i>${F.length}</i></div>${F.map(Z=>`
      <div class="row ${Z.id===r.libBridge?"active":""}" data-act="lib" data-id="${Z.id}">
        <span class="row-ic">${le(Z.icon)}</span>
        <div class="row-main">
          <div class="row-num">${vu(z++)}</div>
          <div class="row-title">${Z.name}</div>
          <div class="row-desc"><div><p class="caps">${Z.summary}</p></div></div>
        </div>
        <div class="row-meta"><span>${Z.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${$t(Z.maxSpan)} <span class="nc">\u043C</span>`}</span></div>
      </div>`).join("")}`}).join(""),at("#lib-primary").innerHTML=C?y('data-act="pick"',"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u043B\u044F \u043A\u0435\u0439\u0441\u0430"):y('data-act="lib-theory"',"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u0432 \u0442\u0435\u043E\u0440\u0438\u0438"),et()}function et(){let C=Rn(r.libBridge),z=mn.indexOf(C);me(r.pickFor?`\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \xB7 ${on(r.pickFor).name}`:"\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u043C\u043E\u0441\u0442\u043E\u0432",C.name);let X=C.floating?1:Math.log10(C.maxSpan/30)/Math.log10(2e3/30);at("#lib-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0422\u0438\u043F ${vu(z).slice(0,2)} / ${String(mn.length).padStart(2,"0")} \xB7 ${su.find(F=>F.id===C.group).name}</div>
        <h2 class="props-title sm">${C.full}</h2>
        <div class="props-sub">${C.material}</div>
        <div class="check-row ${r.libForces?"on":""}" data-act="lib-forces"><span class="box">${le("check")}</span>\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439<span class="cr-note">\u0441\u043B\u043E\u0439</span></div>
        <div class="check-row ${r.libExplode?"on":""}" data-act="lib-explode" id="cr-explode"><span class="box">${le("check")}</span>\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0441\u0442\u0430<span class="cr-note">\u043F\u043E \u0441\u043B\u043E\u044F\u043C</span></div>
        <div class="legend-in ${r.libForces?"":"hidden"}" id="lib-legend">
          <span><i class="sw c"></i>\u0421\u0436\u0430\u0442\u0438\u0435</span>
          <span><i class="sw t"></i>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>
          <span><i class="sw b"></i>\u0418\u0437\u0433\u0438\u0431</span>
          <span><i class="sw n"></i>\u0411\u0435\u0437 \u0443\u0441\u0438\u043B\u0438\u0439</span>
        </div>
      </div>
      <div class="props-body">
        <div class="sec">\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438</div>
        ${je("\u041F\u0440\u0435\u0434\u0435\u043B \u043F\u0440\u043E\u043B\u0451\u0442\u0430",C.floating?"\u043B\u044E\u0431\u043E\u0439":$t(C.maxSpan),C.floating?"":"\u043C",{bar:X})}
        ${je("\u041D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C",$t(C.capacity),"\u043A\u041D/\u043C",{bar:C.capacity/90})}
        ${je("\u0412\u0435\u0442\u0440\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",$t(C.windLimit),"\u043C/\u0441",{bar:C.windLimit/50})}
        ${je("\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",$t(C.seismicLimit,Number.isInteger(C.seismicLimit)?0:1),Kn(C.seismicLimit,Sr),{bar:C.seismicLimit/9})}
        ${je("\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C 1 \u043C",$t(C.costPerM),"\u043C\u043B\u043D \u20BD",{bar:C.costPerM/Math.max(...mn.map(F=>F.costPerM))})}
        <div class="sec">\u0414\u043E\u0441\u0442\u043E\u0438\u043D\u0441\u0442\u0432\u0430</div>
        <ul class="plist">${C.pros.map(F=>`<li>${F}</li>`).join("")}</ul>
        <div class="sec">\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F</div>
        <ul class="plist minus">${C.cons.map(F=>`<li>${F}</li>`).join("")}</ul>
        <div class="sec">\u0412 \u041C\u043E\u0441\u043A\u0432\u0435</div>
        <p class="txt">${C.moscow||"\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u0442\u0430\u043A\u043E\u0439 \u043C\u043E\u0441\u0442 \u043D\u0435 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442\u0441\u044F."}</p>
        <div class="sec">\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u0432 \u043C\u0438\u0440\u0435</div>
        <p class="txt">${C.examples.join(" \xB7 ")}</p>
      </div>`,D(at("#lib-details"))}async function _t(C){r.libBridge=C,Ls("#lib-list .row").forEach(xt=>xt.classList.toggle("active",xt.dataset.id===C)),et();let z=l(),X=Rn(C),F=z.setBridge(C,X.color);r.libExplode&&(F.explode?.(1),dt());let Z=Q(z);i.flyTo(Z.pos,Z.target,1.2),Lt(z,Z,!1),await Me(F,1.3)}function ut(C,z=!1){r.libExplode=C,at("#cr-explode")?.classList.toggle("on",C);let X=l().bridge;if(!X?.explode)return;let F=X.explodeK??0;z?X.explode(C?1:0):Je(1.1,Z=>X.explode(Dr(F,C?1:0,Z)),Mn.inOut),dt(),at("#explode-labels").classList.toggle("show",C)}function dt(){let C=l().bridge;at("#explode-labels").innerHTML=(C?.layerAnchors?.()||[]).map((z,X)=>`<div class="xl" data-layer="${z.id}"><i>${X+1}</i>${z.name}</div>`).join("")}let Zt=new L;function Yt(){let C=l().bridge;if(!C?.layerAnchors)return;let z=Ls("#explode-labels .xl");C.layerAnchors().forEach((X,F)=>{let Z=z[F];if(!Z)return;Zt.copy(X.pos).project(i.camera);let xt=Math.max((Zt.x+1)/2*window.innerWidth,P(at("#lib-list"))+Z.offsetWidth+12);Z.style.transform=`translate(calc(${xt}px - 100%), ${(1-Zt.y)/2*window.innerHeight}px)`})}function I(){ut(!r.libExplode)}function T(C){let z=on(r.pickFor),X=Rn(C),F=es(z,X,Yn(z.load));F.status==="fail"?V(z,X,F):ot(z.id,C)}function V(C,z,X){let F=X.checks.filter(Z=>Z.u>1).sort((Z,xt)=>xt.u-Z.u).slice(0,3).map(Z=>`<li><b>${Z.name}.</b> ${Z.fail}</li>`).join("");at("#notice-card").innerHTML=`<div class="cf">
      <div class="r-tag">${le("close")}\u042D\u0442\u043E\u0442 \u043C\u043E\u0441\u0442 \u043D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442</div>
      <div class="r-title">${z.full}</div>
      <div class="n-case">\u041A\u0435\u0439\u0441: ${C.name}</div>
      <h4>\u041F\u043E\u0447\u0435\u043C\u0443</h4><ul>${F}</ul>
      <div class="n-btns"><button class="txt-btn" data-act="notice-go" data-id="${z.id}">\u0412\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0438\u0441\u043F\u044B\u0442\u0430\u0442\u044C</button><button class="txt-btn primary" data-act="notice-close">${le("back")}\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0439 \u0442\u0438\u043F</button></div>
    </div>`,at("#notice").classList.add("show"),Tc("fail")}function K(){at("#notice")?.classList.remove("show")}function ot(C,z){r.locId=C,r.bridgeId=z,r.lastLoc=null,j("build",{force:r.screen==="build"})}function J(){r.libForces=!r.libForces,we.uViz.value=r.libForces?2:0,at("#lib-details .check-row")?.classList.toggle("on",r.libForces),at("#lib-legend")?.classList.toggle("hidden",!r.libForces),D(at("#lib-details"))}function Bt(){at("#th-list").innerHTML=Zn.map((C,z)=>`
      <div class="ch-tile ${C.id===r.theoryId?"active":""}" data-act="chapter" data-id="${C.id}">
        ${r.read.has(C.id)?`<span class="ch-done">${le("check")}</span>`:""}
        ${le(C.icon)}
        <div class="ch-num">\u0413\u043B\u0430\u0432\u0430 ${Ac[z]}</div>
        <div class="ch-name">${C.title}</div>
      </div>`).join(""),yt()}function yt(){let C=_c(r.theoryId),z=Zn.indexOf(C);me("\u0422\u0435\u043E\u0440\u0438\u044F",`\u0413\u043B\u0430\u0432\u0430 ${Ac[z]}`),at("#th-article").innerHTML=`
      <div class="article-head"><div class="ch">\u0413\u043B\u0430\u0432\u0430 ${Ac[z]}</div><h1>${C.title}</h1></div>
      <div class="article-body" style="counter-reset: chn ${z+1} h3">
        <div class="meta"><span>${C.minutes} \u043C\u0438\u043D \u0447\u0442\u0435\u043D\u0438\u044F</span><span>${r.read.has(C.id)?"\u0413\u043B\u0430\u0432\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u0432\u0435\u0442\u044C\u0442\u0435 \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441 \u0441\u043F\u0440\u0430\u0432\u0430"}</span></div>
        <p class="lead">${C.lead}</p>${C.body}
      </div>`,at("#th-article").scrollTop=0;let X=Zn[(z+1)%Zn.length];at("#th-next").dataset.id=X.id;let F=C.quiz,Z=r.quiz[C.id];at("#th-side").innerHTML=`
      <div class="props-head"><div class="kicker">\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0431\u044F</div><h2 class="props-title">\u0422\u0435\u0441\u0442</h2><div class="props-sub">\u0413\u043B\u0430\u0432\u0430 ${Ac[z]} \xB7 \u043E\u0434\u0438\u043D \u0432\u043E\u043F\u0440\u043E\u0441</div></div>
      <div class="props-body">
        <div class="quiz-q">${F.q}</div>
        <div class="quiz-opts ${Z===F.answer?"done":""}">${F.options.map((xt,Ut)=>{let te="";return Z!==void 0&&(te=Ut===Z?Z===F.answer?"right":"wrong":""),`<div class="opt ${te}" data-act="quiz" data-i="${Ut}"><span class="dot"></span>${xt}</div>`}).join("")}</div>
        <div class="quiz-res">${Z===void 0?"":Z===F.answer?`<span class="ok">${le("check")}\u0412\u0435\u0440\u043D\u043E \u2014 \u0433\u043B\u0430\u0432\u0430 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u0430</span>`:`<span class="no">${le("close")}\u041D\u0435\u0432\u0435\u0440\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0447\u0438\u0442\u0430\u0439\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043E\u0442\u0432\u0435\u0442</span>`}</div>
        <div class="sec">\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u043D\u044F\u0442\u0438\u044F</div>
        <div class="gloss">${Oy.map(([xt,Ut])=>`<div><b>${xt}</b>${Ut}</div>`).join("")}</div>
      </div>`}function Ot(C){r.theoryId=C,Bt()}function kt(C){let z=_c(r.theoryId);if(r.quiz[z.id]===z.quiz.answer)return;if(r.quiz[z.id]=C,C===z.quiz.answer&&r.read.add(z.id),!t)try{localStorage.setItem(lp,JSON.stringify({read:[...r.read],quiz:r.quiz}))}catch{}let X=at("#th-article"),F=X.scrollTop;Bt(),X.scrollTop=F}function mt(){r.draft={...r.prefs},Rt(),at("#settings").classList.add("show")}function Rt(){let C=yu.find(Z=>Z.id===r.setCat),z=r.draft||r.prefs;at("#set-crumb").textContent=C.name,at("#set-cats").innerHTML=yu.map(Z=>`<div class="set-cat ${Z.id===C.id?"active":""}" data-act="set-cat" data-id="${Z.id}"><div class="cat-ic">${le(Z.icon)}</div><div class="cat-t">${Z.name}</div><p class="caps">${Z.desc}</p></div>`).join(""),at("#set-rows").innerHTML=C.rows.map((Z,xt)=>{let Ut=Z.id?z[Z.id]:Z.v,te,jt="";return Z.type==="select"?(te=`<span>${ap(Z,z)[Ut]}</span><span class="caret"></span>`,jt=`data-act="set-cycle" data-i="${xt}"`):Z.type==="range"?(te=`<span class="range"><i style="width:${Ut*100}%"></i><b style="left:${Ut*100}%"></b></span><span class="rv">${Math.round(Ut*100)}%</span>`,jt=`data-range="${Z.id}"`):Z.type==="check"?(te=`<span>${Ut?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"}</span><span class="box ${Ut?"on":""}">${le("check")}</span>`,jt=`data-act="set-check" data-i="${xt}"`):te=`<span>${Ut}</span>`,`<div class="set-row" ${jt}><div class="sl">${Z.k}</div><div class="sv">${te}</div></div>`}).join("");let[X,...F]=C.info;at("#set-info").innerHTML=`<div class="kicker">\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435 \xB7 \u043F\u0440\u043E \u044D\u0442\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443</div><h3>${X}</h3>${F.map(Z=>`<p class="caps">${Z}</p>`).join("")}`}function Kt(){let C=on(r.locId);r.loadId=C.load,r.intensity="mid",r.lastLoc=C.id,r.phase="setup",r.stressMap=!1,qt(),we.uViz.value=0,at("#result").classList.add("hidden"),at("#risk").classList.add("hidden"),at("#stress-legend").classList.add("hidden"),at("#build-left").classList.remove("locked"),at("#build-right").classList.remove("away"),pt()}let Wt=()=>r.bridgeId?r.phase==="setup"?3:4:2;function It(){let C=Wt();at("#hud-top").innerHTML=`<div class="hud-loc">${on(r.locId).name}</div><div class="stages">${Fy.map((z,X)=>{let F=X+1;return`<div class="stage-seg ${F<C||F===4&&r.phase==="result"?"done":F===C?"cur":""}"><i></i><span>${z}</span></div>`}).join("")}</div>`}function Jt(){It();let C=on(r.locId),z=`<span class="cb">${le("check")}</span>`,X,F;if(r.phase==="setup"){let Z=r.bridgeId&&Rn(r.bridgeId),xt=Yn(r.loadId),Ut=Mr.find(R=>R.id===r.intensity);X=`\u042D\u0442\u0430\u043F ${Wt()}`;let te=[["done",`\u041A\u0435\u0439\u0441: <b>${C.name}</b>`,'data-act="go" data-to="locations"'],[Z?"done":"cur",Z?`\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430: <b>${Z.name}</b>`:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430"],["done",`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430: <b>${xt.short}</b>`],[Z?"cur":"","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0440\u0430\u0441\u0447\u0451\u0442"]],jt=Z&&es(C,Z,xt,r.intensity,!1),ne=jt&&jt.status==="fail"?`<div class="pre-warn">${le("warning")}<div><b>\u041D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442:</b> ${jt.worst.fail}</div></div>`:"";F=`<ul class="tasks">${te.map(([R,O,q=""])=>`<li class="${R}" ${q}>${z}<span>${O}</span></li>`).join("")}</ul>${ne}
        <div class="stage-task"><div class="kicker">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div><p class="txt">${C.task}</p></div>`}else{X=r.phase==="calc"?"\u042D\u0442\u0430\u043F 4 \xB7 \u0420\u0430\u0441\u0447\u0451\u0442":"\u042D\u0442\u0430\u043F 4 \xB7 \u0418\u0442\u043E\u0433";let Z=r.phase==="result";F=`<ul class="tasks">${rp.map(xt=>`<li class="cs ${Z?"done":""}">${z}<span>${xt}</span></li>`).join("")}</ul>`,Z&&r.result&&(F+=`<div class="stage-res">\u0418\u0442\u043E\u0433<b class="st-${r.result.status}">${r.result.short||wr[r.result.status].short}</b></div>`)}at("#stepper").innerHTML=`<div class="tab"><i>2.</i>${X}</div><div class="cf">${F}</div>`,r.screen==="build"&&Y()}function k(){at("#scr-build").style.setProperty("--tools",mn.length),at("#bridge-grid").innerHTML=mn.map(C=>`<div class="tool ${C.id===r.bridgeId?"active":""}" data-act="bridge" data-id="${C.id}" data-name="${C.name}">${le(C.icon)}</div>`).join(""),gt()}function gt(){let C=r.bridgeId&&Rn(r.bridgeId),z=at("#tool-name");z.className=`tool-name ${C?"":"none"}`,z.innerHTML=C?`<div class="tn">${C.name}</div><div class="kicker ts">${C.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${$t(C.maxSpan)} <span class="nc">\u043C</span>`}</div>`:'<div class="tn">\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D</div>'}function wt(){let C=on(r.locId),z=(X,F,Z)=>`<div class="hud-chip">${le(X)}<div>${F}<b>${Z}</b></div></div>`;at("#hud-chips").innerHTML=z("wind","\u0412\u0435\u0442\u0435\u0440",`${$t(C.wind)} <span class="nc">\u043C/\u0441</span>`)+z("quake","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?`${C.seismic} <span class="nc">${Kn(C.seismic,Sr)}</span>`:"\u043D\u0435\u0442")+z("ground","\u0413\u0440\u0443\u043D\u0442",ci[C.ground].short),at("#hud-chips").classList.toggle("hidden",r.phase!=="setup")}function Dt(){let C=r.bridgeId&&Rn(r.bridgeId),z=Yn(r.loadId),X=Mr.find(xt=>xt.id===r.intensity),F=(xt,Ut)=>`<div class="ctrl-side ${xt}">${Ut}</div>`,Z;if(r.phase==="setup")Z=F("l",C?`\u041C\u043E\u0441\u0442 <b>${C.name}</b>`:"\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D")+`<div class="ctrl-main"><button class="hud-btn primary big" id="btn-calc" data-act="calc" ${C?"":"disabled"}>${le("calc")}\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C</button></div>`+F("r",`<span class="nc">q</span> = <b>${$t(z.q*z.dyn*X.k,1)}</b> <span class="nc">\u043A\u041D/\u043C</span>`);else if(r.phase==="calc")Z=F("l",`${C.name} \xB7 ${z.short}`)+'<div class="ctrl-main"><div class="prog"><div class="prog-top"><span id="calc-title">\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438</span><b id="calc-pct">0%</b></div><div class="bar"><i id="calc-bar" style="width:0"></i></div></div></div>'+F("r",'<span class="nc">u</span> = <span class="u-val" id="g-val">0%</span>');else{let xt=r.result,Ut=xt.status==="fail",te=(jt,ne,R,O="")=>`<button class="hud-btn" data-act="${jt}" ${O}>${le(ne)}${R}</button>`;Z=`<div class="ctrl-main">${Ut?"":te("edit","back","\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442")}${te("stress","stress","\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439",'id="btn-stress"')}${te("analysis","book","\u0420\u0430\u0437\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430")}${te("res-theory","info","\u0422\u0435\u043E\u0440\u0438\u044F",`data-id="${xt.worst.theory}"`)}${Ut?`<button class="hud-btn primary" data-act="edit">${le("back")}\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442</button>`:`<button class="hud-btn primary" data-act="next-loc">\u0414\u0430\u043B\u0435\u0435${le("next")}</button>`}</div>`}at("#ctrl").innerHTML=Z}function pt(){Jt(),k(),rt(),wt(),Dt(),at("#place-hint").classList.toggle("hidden",!!r.bridgeId)}function rt(){let C=on(r.locId),z=Yn(r.loadId),X=z.q*z.dyn;at("#build-right").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</h2>
        <div class="props-sub">${iu(C.purpose).name} \u043C\u043E\u0441\u0442 \xB7 ${z.name}</div>
      </div>
      <div class="props-body">
        <div class="load-card">${le(z.icon)}<div><b>${z.short}</b><span>${z.note}</span></div></div>
        <div class="sec">\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        ${je('\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 <span class="nc">q</span>',$t(X,1),"\u043A\u041D/\u043C",{cls:"hi"})}
        <p class="q-note">${C.loadInfo}</p>
        <div class="sec">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0437\u0430\u0434\u0430\u0447\u0438</div>
        ${je("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",$t(C.span),"\u043C")}
        ${je("\u041F\u0440\u043E\u043C\u0435\u0436\u0443&shy;\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",C.maxPiers?`\u0434\u043E ${C.maxPiers}`:`${le("warning")}\u043D\u0435\u043B\u044C\u0437\u044F`,"",{cls:C.maxPiers?"":"bad"})}
        ${je("\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",C.fairway?$t(C.fairway):"\u043D\u0435\u0442",C.fairway?"\u043C":"")}
        ${je("\u0413\u0440\u0443\u043D\u0442",ci[C.ground].short)}
        ${je("\u0412\u0435\u0442\u0435\u0440",$t(C.wind),"\u043C/\u0441")}
        ${je("\u0413\u043E\u0434 \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438",String(C.year))}
      </div>`}async function zt(C){if(r.phase!=="setup")return;r.bridgeId=C,Ls("#bridge-grid .tool").forEach(xt=>xt.classList.toggle("active",xt.dataset.id===C)),gt(),Jt(),Dt(),at("#place-hint").classList.add("hidden"),rt();let z=i.world,X=Rn(C),F=z.setBridge(C,Oi(z.loc,X).spans,X.color);z.setSurface(Yn(r.loadId).rail?"rail":"road");let Z=G();i.flyTo(Z.pos,Z.target,1.4),Lt(z,Z),await Me(F,1.6)}function ee(C){r.phase==="setup"&&(r.loadId=C,i.world.setSurface?.(Yn(C).rail?"rail":"road"),rt(),Jt(),Dt())}function Ce(C){r.phase==="setup"&&(r.intensity=C,rt(),Jt(),Dt())}async function be(){if(!r.bridgeId||u)return;u=!0,e.classList.add("is-busy");let C=on(r.locId),z=Rn(r.bridgeId),X=Yn(r.loadId),F=es(C,z,X,r.intensity),Z=i.world,xt=Z.bridge;r.phase="calc",r.result=F,r.stressMap=!1,qt(),we.uViz.value=0,Z.traffic.clear(),at("#result").classList.add("hidden"),at("#risk").classList.add("hidden"),at("#stress-legend").classList.add("hidden"),at("#build-left").classList.add("locked"),at("#build-right").classList.add("away"),Jt(),wt(),Dt(),H();let Ut=Ls("#stepper .cs"),te=at("#calc-bar"),jt=at("#calc-pct"),ne=at("#calc-title"),R=at("#g-val"),O=bt=>{te.style.width=`${(bt*100).toFixed(1)}%`,jt.textContent=`${Math.round(bt*100)}%`;let Ft=bt*rp.length;Ut.forEach((ie,xe)=>{ie.classList.toggle("done",xe<Math.floor(Ft)||bt>=1),ie.classList.toggle("run",xe===Math.floor(Ft)&&bt<1)})},q=bt=>{R.textContent=tp(bt),R.style.color=Uy(bt)},$=G(.95),N=$.pos;i.setOrbit(0),i.flyTo(N,$.target,2.4),Lt(i.world,$);let nt=ue(xt);for(let bt=0;bt<2;bt++)await Je(1.35,Ft=>{we.uScanX.value=Dr(nt.min-6,nt.max+6,Ft),O((bt+Ft)/2*.45),q(F.maxU*.25*((bt+Ft)/2))},Mn.linear);we.uScanX.value=-1e5,ne.textContent="\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439",Z.startTraffic(ip(X));let vt=(xt.spanB-xt.spanA)/xt.spans,Et=F.checks.find(bt=>bt.id==="stiffness").u,Mt=Math.min(Et,1)*vt*.006,Ht=Zo(F.maxU-.5,.7,2.6)*vt*.028;if(await Je(3.2,bt=>{we.uDefAmp.value=Mt*Math.min(1,bt*1.4),O(.45+.55*bt),q(F.maxU*(.25+.75*Mn.inOut(bt)))},Mn.linear),O(1),q(F.maxU),ne.textContent="\u0420\u0430\u0441\u0447\u0451\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",r.phase="result",Jt(),Tc(F.status),F.status==="fail"){h.mode="fail",h.t0=Ve.now,at("#vignette").className="vignette fail";let bt=ft;Je(1.8,Ft=>bt===ft&&(we.uDefAmp.value=Dr(Mt,Ht,Ft)),Mn.outBack),r.resultAmp=Ht}else r.resultAmp=Mt,h.mode=F.status,h.t0=Ve.now,at("#vignette").className=`vignette ${F.status==="ok"?"ok":""}`;F.stars>(r.progress[C.id]||0)&&(r.progress[C.id]=F.stars,v(),se()),await Je(.5,()=>{}),In(F,C,z,X),Dt(),at("#result").classList.remove("hidden"),at("#risk").classList.remove("hidden"),H(),u=!1,e.classList.remove("is-busy")}function Jn(C,z,X,F){let Z=[],xt=C.worst,Ut="";xt.id==="span"?Ut=z.maxPiers===0?"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430, \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":"\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":xt.id==="strength"?Ut=F.id==="rail"&&X.railFactor<.9?"\u0414\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432 \u043D\u0443\u0436\u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0441\u0445\u0435\u043C\u0430.":"\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E.":xt.id==="stiffness"?Ut="\u041D\u0443\u0436\u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F.":xt.id==="wind"?Ut="\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u0432\u0435\u0442\u0440\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C\u044E \u2014 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0438\u0445 \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435.":xt.id==="seismic"?Ut="\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u0441\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C\u044E.":xt.id==="ground"?Ut=X.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u0433\u043E\u0434\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u044B \u043D\u0430 \u043C\u0430\u043B\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u0435.":X.needsRock?"\u0410\u0440\u043A\u0435 \u043D\u0443\u0436\u043D\u044B \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0431\u0435\u0437 \u0440\u0430\u0441\u043F\u043E\u0440\u0430, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 \u0430\u0440\u043A\u0430 \u0441 \u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439.":X.thrust?"\u0421\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442 \u0438 \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":"\u0422\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u043C\u044B\u0432\u0430\u0435\u0442 \u043E\u043F\u043E\u0440\u044B \u2014 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435.":xt.id==="fairway"&&(Ut=X.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0440\u0443\u0441\u043B\u043E \u2014 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0430\u0434 \u0441\u0443\u0434\u043E\u0432\u044B\u043C \u0445\u043E\u0434\u043E\u043C.":"\u041D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0430\u0434 \u0432\u0441\u0435\u043C \u0441\u0443\u0434\u043E\u0432\u044B\u043C \u0445\u043E\u0434\u043E\u043C, \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u043D\u0451\u043C."),Ut&&Z.push(Ut);let te=mn.filter(jt=>jt.id!==X.id).map(jt=>({b:jt,r:es(z,jt,F,r.intensity,!1)})).filter(jt=>jt.r.status!=="fail").sort((jt,ne)=>ne.r.stars-jt.r.stars||jt.r.cost-ne.r.cost);return te.length?Z.push(`\u041F\u0440\u043E\u0439\u0434\u0443\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443: ${te.slice(0,3).map(jt=>jt.b.name.toLowerCase()).join(", ")}.`):Z.push("\u0421 \u0442\u0430\u043A\u043E\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439 \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0451\u0442 \u043D\u0438 \u043E\u0434\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u043B\u0435\u0433\u0447\u0435."),r.intensity!=="low"&&es(z,X,F,"low",!1).status!=="fail"&&Z.push("\u0418\u043B\u0438 \u0441\u043D\u0438\u0437\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u2014 \u043F\u0440\u0438 \u043D\u0438\u0437\u043A\u043E\u0439 \u044D\u0442\u043E\u0442 \u043C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442."),Z}function In(C,z,X,F){let Z={label:C.title||wr[C.status].label,short:C.short||wr[C.status].short},xt=[...C.checks].sort((ne,R)=>R.u-ne.u),Ut=C.checks.filter(ne=>ne.u<=1).length,te=C.checks.length;at("#result").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title st-${C.status}"><span class="st-tag">${le(C.status==="fail"?"close":C.status==="warn"?"warning":"check")}</span>${Z.short}</h2>
        <div class="props-sub">${X.full}<br><b>${z.name}</b></div>
      </div>
      <div class="sum"><div class="sum-row"><span>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ${Ut} \u0438\u0437 ${te}</span><span>[${Math.round(Ut/te*100)}%]</span></div><div class="bar"><i style="width:${Ut/te*100}%;background:${Ut===te?"var(--ok)":"var(--text-2)"}"></i></div></div>
      <div class="props-body">${xt.map(ne=>{let R=ne.u>1?"fail":ne.u>.8?"warn":"ok";return`<div class="chk ${R}"><div class="chk-row">${le(R==="fail"?"close":R==="warn"?"warning":"check")}${ne.name}<span class="pct">${tp(ne.u)}</span></div><div class="bar"><i style="width:${Math.min(100,ne.u/1.25*100)}%"></i></div><div class="chk-txt">${R==="fail"?ne.fail:ne.text}</div></div>`}).join("")}</div>`;let jt=at("#risk");jt.className=`risk ${C.status}`,C.status==="fail"?jt.innerHTML=`<div class="cf"><div class="r-tag">${le("close")}\u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F</div>
        <div class="r-title">${Z.label}</div>
        <h4>\u0427\u0442\u043E \u043C\u043E\u0436\u043D\u043E \u0441\u0434\u0435\u043B\u0430\u0442\u044C</h4><ul>${Jn(C,z,X,F).map(ne=>`<li>${ne}</li>`).join("")}</ul></div>`:jt.innerHTML=`<div class="cf"><div class="r-tag">${le(C.status==="ok"?"check":"warning")}\u0417\u0430\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435</div>${C.status==="ok"?'<div class="stamp">\u041F\u0440\u0438\u043D\u044F\u0442\u043E</div>':""}
        <div class="r-title">${Z.label}</div>
        ${Qf(C.stars)}
        <p>${C.verdict}</p>
        <div class="proto">${le("map")}<div><small>\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438</small><b>${z.real.name}</b> \xB7 ${z.real.year}</div></div>
        <div class="kpi3">
          <div><div class="v">${$t(C.safety,2)}</div><div class="k">\u0417\u0430\u043F\u0430\u0441 K</div></div>
          <div><div class="v">${$t(C.q,1)}</div><div class="k"><span class="nc">q, \u043A\u041D/\u043C</span></div></div>
          <div><div class="v">${If(C.cost).replace(" \u20BD","")}</div><div class="k">\u0421\u043C\u0435\u0442\u0430, \u20BD</div></div>
        </div></div>`,D(at("#result"))}function Nr(){r.stressMap=!r.stressMap,we.uViz.value=r.stressMap?1:0,we.uStressScale.value=Zo(r.result?.maxU??.6,.35,1.4),at("#stress-legend").classList.toggle("hidden",!r.stressMap),at("#btn-stress")?.classList.toggle("on",r.stressMap)}function hi(){r.phase="setup",r.stressMap=!1,qt(),we.uViz.value=0,i.world.traffic.clear(),at("#result").classList.add("hidden"),at("#risk").classList.add("hidden"),at("#stress-legend").classList.add("hidden"),at("#build-left").classList.remove("locked"),at("#build-right").classList.remove("away"),pt();let C=G();i.flyTo(C.pos,C.target,1.6),Lt(i.world,C),H()}function Ds(){let C=qn.findIndex(z=>z.id===r.locId);r.locId=qn[(C+1)%qn.length].id,r.bridgeId=null,r.pickFor=null,j("locations")}function Fr(){let C=on(r.locId),z=Yn(C.load),X=mn.map(F=>{let Z=es(C,F,z,"mid",!1),xt=C.ideal.includes(F.id)&&Z.status!=="fail",Ut=Z.status==="fail"?"fail":xt?"best":"ok",te=Z.status==="fail"?Z.worst.fail:xt?"\u0422\u0430\u043A \u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u0432 \u041C\u043E\u0441\u043A\u0432\u0435.":C.notes?.[F.id]||Z.verdict,jt=Ut==="fail"?`${le("close")}\u041D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442`:Ut==="best"?`${le("check")}\u041B\u0443\u0447\u0448\u0438\u0439 \u0432\u044B\u0431\u043E\u0440`:`${le("warning")}\u0425\u0443\u0436\u0435`;return`<div class="an-row ${Ut} ${F.id===r.bridgeId?"mine":""}"><span class="an-ic">${le(F.icon)}</span><div class="an-name">${F.name}${F.id===r.bridgeId?"<small>\u0432\u0430\u0448 \u0432\u044B\u0431\u043E\u0440</small>":""}</div><div class="an-tag">${jt}</div><div class="an-why">${te}</div></div>`}).join("");at("#an-crumbs").innerHTML=`<span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 \u0420\u0430\u0437\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430</span><b>${C.name}</b>`,at("#an-body").innerHTML=`
      <div class="an-proto">
        <div class="kicker">\u041A\u0430\u043A \u0440\u0435\u0448\u0438\u043B\u0438 \u0432 \u041C\u043E\u0441\u043A\u0432\u0435</div>
        <h2>${C.real.name}</h2>
        <div class="an-year">${C.place}</div>
        <p>${C.real.text}</p>
        <div class="sec">\u0427\u0442\u043E \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u043B\u043E \u0432\u044B\u0431\u043E\u0440</div>
        <p class="txt">${C.brief}</p>
        <div class="sec">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        <p class="txt">${C.loadInfo}</p>
      </div>
      <div class="an-table">
        <div class="kicker">\u0422\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F \u0432 \u0443\u0441\u043B\u043E\u0432\u0438\u044F\u0445 \u043A\u0435\u0439\u0441\u0430</div>
        <div class="an-head"><span></span><span>\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430</span><span>\u0418\u0442\u043E\u0433</span><span>\u041F\u043E\u0447\u0435\u043C\u0443</span></div>
        ${X}
      </div>`,at("#analysis").classList.add("show")}function jo(C,z){r.libExplode&&r.screen==="library"&&Yt();let X=we,F=i.world?.bridge;if(F?.halo&&(F.halo.visible=X.uGlow.value>.05,X.uInflate.value=Zo(i.world.S*.0045,.22,.9)),h.mode==="fail"){s.style.opacity=(.775+.225*Math.sin(z*5.24)).toFixed(3),X.uGlowColor.value.copy(Py),X.uGlow.value=1.5+.8*Math.sin(z*6),X.uShake.value=.3+.2*Math.max(0,1-(z-h.t0)/2);let Z=i.world?.traffic;Z&&(Z.speedK=Math.max(0,Z.speedK-C*.7))}else if(h.mode==="warn")X.uGlowColor.value.copy(Ly),X.uGlow.value=.45+.25*Math.sin(z*3.5);else if(h.mode==="ok"){let Z=z-h.t0;if(X.uGlowColor.value.copy(Jf),X.uGlow.value=.18+1.3*Math.exp(-Z*1.1),Z<1.6&&i.world?.bridge){let xt=ue(i.world.bridge);X.uScanColor.value.copy(Jf),X.uScanX.value=Dr(xt.min-6,xt.max+6,Z/1.6)}else X.uScanX.value>-1e4&&(X.uScanX.value=-1e5,X.uScanColor.value.copy(jf))}r.stressMap&&h.mode!=="none"&&(X.uGlow.value*=h.mode==="fail"?.2:0)}let ss=0;return window.addEventListener("resize",()=>{H(),D(at("#loc-details")),D(at("#lib-details")),clearTimeout(ss),ss=setTimeout(()=>{if(t||u||Pt)return;let C;if(r.screen==="build")C=G(r.phase==="setup"?1:.95);else if(r.screen==="library")C=Q(i.world);else return;i.flyTo(C.pos,C.target,.6),Lt(i.world,C,r.screen==="build")},250)}),g(),Rt(),{state:r,go:j,update:jo,getWorld:c,getRoom:l,selectLocation:st,chooseBridge:zt,chooseLoad:ee,setIntensity:Ce,runCalc:be,toggleStress:Nr,toggleForces:J,selectLibBridge:_t,toggleExplode:I,pickBridge:T,openAnalysis:Fr,buildCase:ot,openChapter:Ot,answerQuiz:kt,backToSetup:hi,toast:S,fadeTo:x,resetFx:qt,isBusy:()=>u,openSettings:mt}}var hp={pos:new L(-70,26,118),target:new L(-4,34,0)},up={pos:new L(36,30,150),target:new L(0,38,0)},Si=i=>document.querySelector(i),By='<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="M6 3.5 25.5 17l-8.6 1.4 4.9 9.3-3.6 1.9-4.9-9.4L6.6 26z" fill="#fff" stroke="#0b1626" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="ripple"></span>',ky="[data-act]",zy=[1,2,3,4,5,6,7].map(i=>`M${20+i*235} 20v10M${20+i*235} 1060v-10`).join(""),Hy=`<svg class="tc-frame" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true"><rect x="20" y="20" width="1880" height="1040"/><path class="tk" d="${zy}"/><path class="ax" d="M20 900H1900M1500 20V1060"/></svg><div class="tc-corner tl"><small>\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441</small>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div><div class="tc-corner bl"><small>\u0413\u043E\u0434</small>2026</div><div class="tc-corner br"><small>\u041B\u0438\u0441\u0442</small><b id="tc-num">00</b></div>`,Vy=i=>`<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${i}</span></div>`;function dp(i,t,{capture:e=!1}={}){let n={done:!1,events:[]},s=S=>n.events.push({t:+Ve.now.toFixed(3),type:S});document.body.insertAdjacentHTML("beforeend",`<div id="cursor">${By}</div><div id="caption"><div class="cap"><span class="num"><small>\u0412\u0438\u0434</small><b></b></span><span class="txt"></span></div></div><div id="titlecard"><div class="shade"></div>${Hy}<div class="tc"></div></div>`),document.body.classList.add("demo");let r=Si("#cursor"),o=r.querySelector(".ripple"),a={x:window.innerWidth*.62,y:window.innerHeight*.7},c=null,l=()=>{r.style.transform=`translate(${a.x-6}px, ${a.y-4}px)`;let S=document.elementFromPoint(a.x,a.y)?.closest(ky)||null;S!==c&&(c?.classList.remove("is-hover"),S?.classList.add("is-hover"),c=S)},h=S=>{let x=typeof S=="string"?Si(S):S;if(!x)throw new Error(`demo: \u043D\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 ${S}`);let M=x.getBoundingClientRect();return{el:x,x:M.left+M.width*.5,y:M.top+M.height*.55}};async function u(){r.style.display="block",r.style.opacity="0",l(),await Je(.4,S=>r.style.opacity=String(S))}async function d(){await Je(.3,S=>r.style.opacity=String(1-S)),r.style.display="none",c?.classList.remove("is-hover"),c=null}async function p(S,x=.9){let M=typeof S=="object"&&"x"in S?S:h(S),P=a.x,D=a.y,B=M.x-P,H=M.y-D,W=Math.min(80,Math.hypot(B,H)*.15);await Je(x,G=>{let Q=Math.sin(Math.PI*G)*W;a.x=P+B*G+-H/(Math.hypot(B,H)||1)*Q,a.y=D+H*G+B/(Math.hypot(B,H)||1)*Q,l()},Mn.inOut)}async function g(S,{move:x=.85,pause:M=.25}={}){S&&await p(S,x),await ae(M);let P=document.elementFromPoint(a.x,a.y)?.closest("[data-act]");if(S){let D=typeof S=="string"?Si(S):S;if(D&&P!==D&&!D.contains(P)&&!P?.contains(D))throw new Error(`demo: \u043A\u043B\u0438\u043A \u043C\u0438\u043C\u043E ${typeof S=="string"?S:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}`)}c?.classList.add("is-press"),Je(.45,D=>{o.style.opacity=String(1-D),o.style.transform=`scale(${.4+D*1.1})`},Mn.out),await ae(.12),c?.classList.remove("is-press"),s("click"),P?.click(),await ae(.1)}async function v(S,x){let M=Si("#caption");M.classList.contains("show")&&(M.classList.remove("show"),await ae(.35)),M.querySelector(".num b").textContent=x??"",M.querySelector(".num").style.display=x?"":"none",M.querySelector(".txt").textContent=S,M.classList.add("show")}let m=()=>Si("#caption").classList.remove("show");async function f(S,x,M="00"){let P=Si("#titlecard");P.querySelector(".tc").innerHTML=S,Si("#tc-num").textContent=M,P.classList.add("show"),s("title"),x&&(await ae(x),P.classList.remove("show"))}async function E(S,x=.1,M=30){let P=Ve.now;for(;!S()&&Ve.now-P<M;)await ae(x)}async function y(S,x,M){let P=Si(S),D=P.scrollTop;await Je(M,B=>P.scrollTop=D+(x-D)*B,Mn.inOut)}let _=Si("#ui"),b=S=>_.style.opacity=String(S),w=(S,x,M="")=>`<div class="tc-kicker">${S}</div><div class="tc-head"><h1 class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</h1>${Vy(x)}</div>${M}`;async function A(){b(0),i.go("menu"),await ae(.2),t.jumpTo(hp.pos,hp.target),t.setOrbit(.03),await f(w("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \xB7 \u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B","\u0422\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0432 \u043D\u0430 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0438\u0445 \u043A\u0435\u0439\u0441\u0430\u0445"),4.6),t.flyTo(Rc.pos,Rc.target,2.2),t.setSway(.14,46),await ae(.5),await Je(.8,S=>b(S)),await ae(.6),await u(),await p('#scr-menu .menu-item[data-to="library"]',1),await ae(.6),await g('#scr-menu .menu-item[data-to="locations"]',{move:.6}),v("\u041A\u0435\u0439\u0441\u044B: \u043C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u043E \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044E","01"),await ae(1.4),await g('#loc-list .row[data-id="mck"]'),await ae(2.2),await g('#loc-list .row[data-id="krymsky"]'),await ae(1.6),v("\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0430\u0434\u0430\u043D\u0430 \u043C\u0430\u0441\u0441\u043E\u0439: \u043F\u043E\u0442\u043E\u043A \u043C\u0430\u0448\u0438\u043D, \u0441\u043E\u0441\u0442\u0430\u0432, \u0442\u043E\u043B\u043F\u0430","01"),await p("#loc-details .q-note",1),await ae(2),m(),await g("#scr-locations .txt-btn.primary"),v("\u041A\u0430\u0442\u0430\u043B\u043E\u0433: \u0442\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0432 \u043F\u043E \u0433\u0440\u0443\u043F\u043F\u0430\u043C","02"),await ae(1.4),await g('#lib-list .row[data-id="beam"]'),await ae(1.8),await g("#lib-primary .txt-btn"),v("\u041D\u0435 \u0442\u043E\u0442 \u043C\u043E\u0441\u0442 \u2014 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u0441 \u043F\u0440\u0438\u0447\u0438\u043D\u0430\u043C\u0438","03"),await ae(1.2),await p("#notice-card ul",.9),await ae(2.2),await g('#notice [data-act="notice-go"]'),await ae(1.2),v("\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u0440\u0430\u0441\u0447\u0451\u0442\u043E\u043C","04"),await g("#btn-calc"),await p({x:window.innerWidth*.5,y:window.innerHeight*.62},1),await E(()=>i.state.phase==="result"&&!i.isBusy()),s("fail"),v("\u0411\u0430\u043B\u043A\u0430 \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 168 \u043C \u2014 \u043E\u0442\u043A\u0430\u0437 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D \u043A\u0440\u0430\u0441\u043D\u044B\u043C","04"),await ae(2.6),await p("#result .chk.fail",1),await ae(1.4),await g("#ctrl .hud-btn.primary"),v("\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442: \u043E\u0434\u0438\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435","05"),await ae(1),await g('#bridge-grid .tool[data-id="suspension"]'),await ae(2.2),await g("#btn-calc"),await p({x:window.innerWidth*.48,y:window.innerHeight*.66},1),await E(()=>i.state.phase==="result"&&!i.isBusy()),s("success"),v("\u0422\u0430\u043A \u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442 (1938)","05"),await ae(1.2),await p("#risk .proto",1),await ae(1.8),await g('#ctrl [data-act="analysis"]'),v("\u0420\u0430\u0437\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430: \u043F\u043E\u0447\u0435\u043C\u0443 \u0434\u0440\u0443\u0433\u0438\u0435 \u0441\u0445\u0435\u043C\u044B \u0445\u0443\u0436\u0435","06"),await ae(1.2),await p("#an-body .an-row.best",1),await ae(1.6),await p('#an-body .an-row[class*="fail"]:last-child',1),await ae(1.8),await g('#analysis [data-act="analysis-close"]'),await ae(.6),m(),await g("#scr-build .menu-tab",{move:.8}),await ae(1),await g('#scr-menu .menu-item[data-to="library"]',{move:.7}),await ae(1),await g('#lib-list .row[data-id="cable"]'),await ae(2),await g("#cr-explode"),v("\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0441\u0442\u0430: \u043E\u043F\u043E\u0440\u044B, \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F, \u043F\u0440\u043E\u0435\u0437\u0434, \u0432\u0430\u043D\u0442\u044B","07"),await ae(3.4),await g("#cr-explode"),await ae(1.4),await g('#tabs .sheet-tab[data-to="theory"]'),v("\u0422\u0435\u043E\u0440\u0438\u044F: \u0433\u043B\u0430\u0432\u0430 \xAB\u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B\xBB","08"),await ae(.8),await g('#th-list .ch-tile[data-id="moscow"]'),await ae(.8),await p("#th-article",.6),await y("#th-article",520,2.6),await ae(.4),await g('#th-side .opt[data-i="0"]'),await ae(1.4),await d(),m(),await Je(.8,S=>b(1-S)),i.go("menu"),await ae(1),t.setOrbit(.025),t.flyTo(up.pos,up.target,6,Mn.out),await f(w("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \xB7 \u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B","\u041F\u043E\u0441\u0442\u0440\u043E\u0438\u043C \u043C\u043E\u0441\u0442, \u0438\u0437\u0443\u0447\u0430\u044F \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u0435\u0439\u0441\u044B",`<div class="feats">
           <span class="feat"><b>${qn.length}</b>\u043A\u0435\u0439\u0441\u043E\u0432</span>
           <span class="feat"><b>${mn.length}</b>\u0442\u0438\u043F\u043E\u0432 \u043C\u043E\u0441\u0442\u043E\u0432</span>
           <span class="feat"><b>${Zn.length}</b>\u0433\u043B\u0430\u0432 \u0442\u0435\u043E\u0440\u0438\u0438</span>
           <span class="feat"><b>4</b>\u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F</span>
         </div>`),0,"09"),await ae(5),Si("#titlecard").classList.remove("show"),await i.fadeTo(1,1.2),await ae(.5),s("end"),n.done=!0}return A().catch(S=>{console.error(S),n.done=!0,n.error=String(S)}),n}var Ko=new URLSearchParams(location.search),pp=Ko.has("demo"),fp=Ko.has("capture"),Jo=new mc(document.getElementById("scene")),Ur=cp(Jo,{demo:pp||Ko.has("preset")}),Cc=null;function Gy(i){eu(i),Ur.update(i,Ve.now),Jo.step(i,Ve.now)}function Wy(i){for(let t of document.getAnimations()){if(!t.__cap){t.__cap=!0,t.pause(),t.currentTime=0;continue}let e=t.effect?.getComputedTiming().endTime??1/0,n=(t.currentTime||0)+i;Number.isFinite(e)&&n>=e?t.finish():t.currentTime=n}}async function $y(i,t=!0){return eu(i),await new Promise(e=>setTimeout(e,0)),await new Promise(e=>setTimeout(e,0)),Wy(i*1e3),Ur.update(i,Ve.now),Jo.step(i,Ve.now,t),{t:Ve.now,done:Cc?Cc.done:!0}}window.MOSTOSTROY={app:Ur,engine:Jo,clock:Ve,step:$y,get director(){return Cc}};async function Xy(){try{await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1500))])}catch{}if(pp)Cc=dp(Ur,Jo,{capture:fp});else{let i=Ko.get("screen"),t=Ko.get("loc");t&&on(t)&&(Ur.state.locId=t),Ur.go(i||"menu")}if(window.MOSTOSTROY.ready=!0,!fp){let i=performance.now(),t=e=>{let n=Math.min(.05,(e-i)/1e3);i=e,Gy(n),requestAnimationFrame(t)};requestAnimationFrame(t)}}Xy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
