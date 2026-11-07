(()=>{var vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fd=0,wh=1,pd=2;var Eh=1,cl=2,yi=3,ri=0,Ze=1,Yn=2,li=0,Di=1,Vo=2,Th=3,Ah=4,md=5,Ji=100,gd=101,xd=102,_d=103,vd=104,yd=200,Md=201,bd=202,Sd=203,Da=204,Ua=205,wd=206,Ed=207,Td=208,Ad=209,Rd=210,Cd=211,Id=212,Pd=213,Ld=214,hl=0,ul=1,dl=2,_s=3,fl=4,pl=5,ml=6,gl=7,xl=0,Dd=1,Ud=2,Bi=0,_l=1,vl=2,yl=3,_r=4,Ml=5,bl=6,Sl=7;var Rh=300,As=301,Rs=302,wl=303,El=304,Go=306,ji=1e3,Ki=1001,Na=1002,Cn=1003,Nd=1004;var Wo=1005;var oi=1006,Tl=1007;var is=1008;var ci=1009,Ch=1010,Ih=1011,vr=1012,Al=1013,ss=1014,hi=1015,Pn=1016,Rl=1017,Cl=1018,yr=1020,Ph=35902,Lh=35899,Dh=1021,Uh=1022,Zn=1023,nr=1026,Mr=1027,Il=1028,Pl=1029,Nh=1030,Ll=1031;var Dl=1033,$o=33776,Xo=33777,qo=33778,Yo=33779,Ul=35840,Nl=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Hl=37808,Vl=37809,Gl=37810,Wl=37811,$l=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Kl=37817,Jl=37818,jl=37819,Ql=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,oc=36285,ac=36286;var lo=2300,Fa=2301,La=2302,fh=2400,ph=2401,mh=2402;var Fd=3200,lc=3201;var cc=0,Od=1,zi="",ln="srgb",vs="srgb-linear",co="linear",Ie="srgb";var gs=7680;var gh=519,Bd=512,zd=513,kd=514,Fh=515,Hd=516,Vd=517,Gd=518,Wd=519,xh=35044;var Oh="300 es",si=2e3,ho=2001;var gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fu=1234567,so=Math.PI/180,ir=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Bh(i,t){return(i%t+t)%t}function Ip(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pp(i,t,e){return i!==t?(e-i)/(t-i):0}function ro(i,t,e){return(1-e)*i+e*t}function Lp(i,t,e,n){return ro(i,t,1-Math.exp(-e*n))}function Dp(i,t=1){return t-Math.abs(Bh(i,t*2)-t)}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Fp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Op(i,t){return i+Math.random()*(t-i)}function Bp(i){return i*(.5-Math.random())}function zp(i){i!==void 0&&(Fu=i);let t=Fu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(i){return i*so}function Hp(i){return i*ir}function Vp(i){return(i&i-1)===0&&i!==0}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $p(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var br={DEG2RAD:so,RAD2DEG:ir,generateUUID:Cs,clamp:ue,euclideanModulo:Bh,mapLinear:Ip,inverseLerp:Pp,lerp:ro,damp:Lp,pingpong:Dp,smoothstep:Up,smootherstep:Np,randInt:Fp,randFloat:Op,randFloatSpread:Bp,seededRandom:zp,degToRad:kp,radToDeg:Hp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:$p,normalize:bn,denormalize:tr},ot=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==m){let g=1-a,f=c*d+l*p+h*m+u*_,S=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let b=Math.sqrt(v),E=Math.atan2(b,f*S);g=Math.sin(g*E)/b,a=Math.sin(a*E)/b}let x=a*S;if(c=c*g+d*x,l=l*g+p*x,h=h*g+m*x,u=u*g+_*x,g===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*p-l*d,t[e+1]=c*m+h*d+l*u-a*p,t[e+2]=l*m+h*p+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new L,Ou=new qe,le=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=s[0],g=s[3],f=s[6],S=s[1],v=s[4],x=s[7],b=s[2],E=s[5],A=s[8];return r[0]=o*_+a*S+c*b,r[3]=o*g+a*v+c*E,r[6]=o*f+a*x+c*A,r[1]=l*_+h*S+u*b,r[4]=l*g+h*v+u*E,r[7]=l*f+h*x+u*A,r[2]=d*_+p*S+m*b,r[5]=d*g+p*v+m*E,r[8]=d*f+p*x+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,m=e*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hc.makeScale(t,e)),this}rotate(t){return this.premultiply(Hc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new le;function zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=uo("canvas");return i.style.display="block",i}var Bu={};function sr(i){i in Bu||(Bu[i]=!0,console.warn(i))}function Xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:t,whitePoint:n,transfer:co,toXYZ:zu,fromXYZ:ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:zu,fromXYZ:ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var be=Xp();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=uo("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,rr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vc(s[o].image)):r.push(Vc(s[o]))}else r=Vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,Gc=new L,wn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=oi,o=is,a=Zn,c=ci,l=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Cs(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Rh;wn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],_=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(p+1)/2,b=(f+1)/2,E=(h+d)/4,A=(u+_)/4,w=(m+g)/4;return v>x&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=A/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=w/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new wn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fo=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),ca.subVectors(this.max,Zr),Vs.subVectors(t.a,Zr),Gs.subVectors(t.b,Zr),Ws.subVectors(t.c,Zr),Gi.subVectors(Gs,Vs),Wi.subVectors(Ws,Gs),ds.subVectors(Vs,Ws);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return!Wc(e,Vs,Gs,Ws,ca)||(e=[1,0,0,0,1,0,0,0,1],!Wc(e,Vs,Gs,Ws,ca))?!1:(ha.crossVectors(Gi,Wi),e=[ha.x,ha.y,ha.z],Wc(e,Vs,Gs,Ws,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,la=new rn,Vs=new L,Gs=new L,Ws=new L,Gi=new L,Wi=new L,ds=new L,Zr=new L,ca=new L,ha=new L,fs=new L;function Wc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=t.dot(fs),l=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Zp=new rn,Kr=new L,$c=new L,Ui=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add($c)),this.expandByPoint(Kr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ri=new L,Xc=new L,ua=new L,$i=new L,qc=new L,da=new L,Yc=new L,ys=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ua),a=$i.dot(this.direction),c=-$i.dot(ua),l=$i.lengthSq(),h=Math.abs(1-o*o),u,d,p,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xc).addScaledVector(ua,d),p}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){qc.subVectors(e,t),da.subVectors(n,t),Yc.crossVectors(qc,da);let o=this.direction.dot(Yc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,t);let c=a*this.direction.dot(da.crossVectors($i,da));if(c<0)return null;let l=a*this.direction.dot(qc.cross($i));if(l<0||c+l>o)return null;let h=-a*$i.dot(Yc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,m,_,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,m,_,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+m*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,m=l*h,_=l*u;e[0]=d+_*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,m=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,p=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kp,t,Jp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Xi.crossVectors(n,Fn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Xi.crossVectors(n,Fn)),Xi.normalize(),fa.crossVectors(Fn,Xi),s[0]=Xi.x,s[4]=fa.x,s[8]=Fn.x,s[1]=Xi.y,s[5]=fa.y,s[9]=Fn.y,s[2]=Xi.z,s[6]=fa.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],g=n[10],f=n[14],S=n[3],v=n[7],x=n[11],b=n[15],E=s[0],A=s[4],w=s[8],y=s[12],M=s[1],I=s[5],D=s[9],B=s[13],V=s[2],W=s[6],G=s[10],Q=s[14],Y=s[3],dt=s[7],Rt=s[11],Dt=s[15];return r[0]=o*E+a*M+c*V+l*Y,r[4]=o*A+a*I+c*W+l*dt,r[8]=o*w+a*D+c*G+l*Rt,r[12]=o*y+a*B+c*Q+l*Dt,r[1]=h*E+u*M+d*V+p*Y,r[5]=h*A+u*I+d*W+p*dt,r[9]=h*w+u*D+d*G+p*Rt,r[13]=h*y+u*B+d*Q+p*Dt,r[2]=m*E+_*M+g*V+f*Y,r[6]=m*A+_*I+g*W+f*dt,r[10]=m*w+_*D+g*G+f*Rt,r[14]=m*y+_*B+g*Q+f*Dt,r[3]=S*E+v*M+x*V+b*Y,r[7]=S*A+v*I+x*W+b*dt,r[11]=S*w+v*D+x*G+b*Rt,r[15]=S*y+v*B+x*Q+b*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],_=t[7],g=t[11],f=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+g*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],_=t[13],g=t[14],f=t[15],S=u*g*l-_*d*l+_*c*p-a*g*p-u*c*f+a*d*f,v=m*d*l-h*g*l-m*c*p+o*g*p+h*c*f-o*d*f,x=h*_*l-m*u*l+m*a*p-o*_*p-h*a*f+o*u*f,b=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,E=e*S+n*v+s*x+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=S*A,t[1]=(_*d*r-u*g*r-_*s*p+n*g*p+u*s*f-n*d*f)*A,t[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*f+n*c*f)*A,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*A,t[4]=v*A,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*A,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*f-e*c*f)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*A,t[8]=x*A,t[9]=(m*u*r-h*_*r-m*n*p+e*_*p+h*n*f-e*u*f)*A,t[10]=(o*_*r-m*a*r+m*n*l-e*_*l-o*n*f+e*a*f)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*A,t[12]=b*A,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*A,t[14]=(m*a*s-o*_*s-m*n*c+e*_*c+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,m=r*u,_=o*h,g=o*u,f=a*u,S=c*l,v=c*h,x=c*u,b=n.x,E=n.y,A=n.z;return s[0]=(1-(_+f))*b,s[1]=(p+x)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(d+f))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(m+v)*A,s[9]=(g-S)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);let l=1/r,h=1/o,u=1/a;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=si,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===si)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ho)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=si,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===si)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ho)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new L,ni=new Te,Kp=new L(0,0,0),Jp=new L(1,1,1),Xi=new L,fa=new L,Fn=new L,Hu=new Te,Vu=new qe,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jp=0,Gu=new L,Xs=new qe,Ci=new Te,pa=new L,Jr=new L,Qp=new L,tm=new qe,Wu=new L(1,0,0),$u=new L(0,1,0),Xu=new L(0,0,1),qu={type:"added"},em={type:"removed"},qs={type:"childadded",child:null},Zc={type:"childremoved",child:null},Ye=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new gn,n=new qe,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new le}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Jr,pa,this.up):Ci.lookAt(pa,Jr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),qs.child=t,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new L(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new L,Ii=new L,Kc=new L,Pi=new L,Ys=new L,Zs=new L,Yu=new L,Jc=new L,jc=new L,Qc=new L,th=new De,eh=new De,nh=new De,Zi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ii.subVectors(s,e),Ii.subVectors(n,e),Kc.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Ii),c=ii.dot(Kc),l=Ii.dot(Ii),h=Ii.dot(Kc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(t,e,n,s){return ii.subVectors(n,e),Ii.subVectors(t,e),ii.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ys.subVectors(s,n),Zs.subVectors(r,n),Jc.subVectors(t,n);let c=Ys.dot(Jc),l=Zs.dot(Jc);if(c<=0&&l<=0)return e.copy(n);jc.subVectors(t,s);let h=Ys.dot(jc),u=Zs.dot(jc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ys,o);Qc.subVectors(t,r);let p=Ys.dot(Qc),m=Zs.dot(Qc);if(m>=0&&p<=m)return e.copy(r);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Zs,a);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Yu.subVectors(r,s),a=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Yu,a);let f=1/(g+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Bh(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ih(o,r,t+1/3),this.g=ih(o,r,t),this.b=ih(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return be.workingToColorSpace(mn.copy(this),t),Math.round(ue(mn.r*255,0,255))*65536+Math.round(ue(mn.g*255,0,255))*256+Math.round(ue(mn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=ln){be.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(ma);let n=ro(qi.h,ma.h,e),s=ro(qi.s,ma.s,e),r=ro(qi.l,ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new xt;xt.NAMES=qd;var nm=0,xi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Di,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bn=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new L,ga=new ot,im=0,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=bn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),s=bn(s,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xh&&(t.usage=this.usage),t}};var mo=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var go=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},sm=0,qn=new Te,sh=new Ye,Ks=new L,On=new rn,jr=new rn,nn=new L,Be=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?go:mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(On.min,jr.min),On.expandByPoint(nn),nn.addVectors(On.max,jr.max),On.expandByPoint(nn)):(On.expandByPoint(jr.min),On.expandByPoint(jr.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(t,l),nn.add(Ks)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new L,c[w]=new L;let l=new L,h=new L,u=new L,d=new ot,p=new ot,m=new ot,_=new L,g=new L;function f(w,y,M){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,y),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),a[w].add(_),a[y].add(_),a[M].add(_),c[w].add(g),c[y].add(g),c[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,y=S.length;w<y;++w){let M=S[w],I=M.start,D=M.count;for(let B=I,V=I+D;B<V;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new L,x=new L,b=new L,E=new L;function A(w){b.fromBufferAttribute(s,w),E.copy(b);let y=a[w];v.copy(y),v.sub(b.multiplyScalar(b.dot(y))).normalize(),x.crossVectors(E,y);let I=x.dot(c[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,I)}for(let w=0,y=S.length;w<y;++w){let M=S[w],I=M.start,D=M.count;for(let B=I,V=I+D;B<V;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[m++]=l[p++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zu=new Te,ps=new ys,xa=new Ui,Ku=new L,_a=new L,va=new L,ya=new L,rh=new L,Ma=new L,Ju=new L,ba=new L,Ut=class extends Ye{constructor(t=new Be,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(rh.fromBufferAttribute(u,t),o?Ma.addScaledVector(rh,h):Ma.addScaledVector(rh.sub(e),h))}e.add(Ma)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(xa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(xa,Ku)===null||ps.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=o[g.materialIndex],S=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let x=S,b=v;x<b;x+=3){let E=a.getX(x),A=a.getX(x+1),w=a.getX(x+2);s=Sa(this,f,t,n,l,h,u,E,A,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let S=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);s=Sa(this,o,t,n,l,h,u,S,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],f=o[g.materialIndex],S=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=S,b=v;x<b;x+=3){let E=x,A=x+1,w=x+2;s=Sa(this,f,t,n,l,h,u,E,A,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){let S=g,v=g+1,x=g+2;s=Sa(this,o,t,n,l,h,u,S,v,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function rm(i,t,e,n,s,r,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ri,a),c===null)return null;ba.copy(a),ba.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ba);return l<e.near||l>e.far?null:{distance:l,point:ba.clone(),object:i}}function Sa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,_a),i.getVertexPosition(c,va),i.getVertexPosition(l,ya);let h=rm(i,t,e,n,_a,va,ya,Ju);if(h){let u=new L;Zi.getBarycoord(Ju,_a,va,ya,u),s&&(h.uv=Zi.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Zi.getNormal(_a,va,ya,d.normal),h.face=d,h.barycoord=u}return h}var Me=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(_,g,f,S,v,x,b,E,A,w,y){let M=x/A,I=b/w,D=x/2,B=b/2,V=E/2,W=A+1,G=w+1,Q=0,Y=0,dt=new L;for(let Rt=0;Rt<G;Rt++){let Dt=Rt*I-B;for(let Zt=0;Zt<W;Zt++){let fe=Zt*M-D;dt[_]=fe*S,dt[g]=Dt*v,dt[f]=V,l.push(dt.x,dt.y,dt.z),dt[_]=0,dt[g]=0,dt[f]=E>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Zt/A),u.push(1-Rt/w),Q+=1}}for(let Rt=0;Rt<w;Rt++)for(let Dt=0;Dt<A;Dt++){let Zt=d+Dt+W*Rt,fe=d+Dt+W*(Rt+1),Se=d+(Dt+1)+W*(Rt+1),ge=d+(Dt+1)+W*Rt;c.push(Zt,fe,ge),c.push(fe,Se,ge),Y+=6}a.addGroup(p,Y,y),p+=Y,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var ui={clone:Is,merge:xn},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},xo=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new L,ju=new ot,Qu=new ot,Xe=class extends xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,ju,Qu),e.subVectors(Qu,ju)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,js=1,ka=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Js,js,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Js,js,t,e);r.layers=this.layers,this.add(r);let o=new Xe(Js,js,t,e);o.layers=this.layers,this.add(o);let a=new Xe(Js,js,t,e);a.layers=this.layers,this.add(a);let c=new Xe(Js,js,t,e);c.layers=this.layers,this.add(c);let l=new Xe(Js,js,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},_o=class extends wn{constructor(t=[],e=As,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ha=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:li});r.uniforms.tEquirect.value=e;let o=new Ut(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=oi),new ka(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ee=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),f=this._getHandJoint(l,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ms=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ai=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Va=class extends wn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Cn,h=Cn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Te,td=new Te,wa=[],ed=new rn,hm=new Te,Qr=new Ut,to=new Ui,In=class extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),ed.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),to.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(to)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),t.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),td.multiplyMatrices(n,Qs),Qr.matrixWorld=td,Qr.raycast(t,wa);for(let o=0,a=wa.length;o<a;o++){let c=wa[o];c.instanceId=r,c.object=this,e.push(c)}wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(s*this.count),s,this.count,Il,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oh=new L,um=new L,dm=new le,Sn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oh.subVectors(n,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(oh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dm.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Ui,fm=new ot(.5,.5),Ea=new L,lr=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,o=new Sn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],_=r[9],g=r[10],f=r[11],S=r[12],v=r[13],x=r[14],b=r[15];if(s[0].setComponents(l-o,p-h,f-m,b-S).normalize(),s[1].setComponents(l+o,p+h,f+m,b+S).normalize(),s[2].setComponents(l+a,p+u,f+_,b+v).normalize(),s[3].setComponents(l-a,p-u,f-_,b-v).normalize(),n)s[4].setComponents(c,d,g,x).normalize(),s[5].setComponents(l-c,p-d,f-g,b-x).normalize();else if(s[4].setComponents(l-c,p-d,f-g,b-x).normalize(),e===si)s[5].setComponents(l+c,p+d,f+g,b+x).normalize();else if(e===ho)s[5].setComponents(c,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=fm.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cr=class extends xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ga=new L,Wa=new L,nd=new Te,eo=new ys,Ta=new Ui,ah=new L,id=new L,$a=class extends Ye{constructor(t=new Be,e=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ga.fromBufferAttribute(e,s-1),Wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Wa);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;nd.copy(s).invert(),eo.copy(t.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=l){let f=h.getX(_),S=h.getX(_+1),v=Aa(this,t,eo,c,f,S,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(p),f=Aa(this,t,eo,c,_,g,m-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=l){let f=Aa(this,t,eo,c,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){let _=Aa(this,t,eo,c,m-1,p,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Aa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ga,Wa,ah,id)>n)return;ah.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ah);if(!(l<t.near||l>t.far))return{distance:l,point:id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sd=new L,rd=new L,vo=class extends $a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)sd.fromBufferAttribute(e,s),rd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sd.distanceTo(rd);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yo=class extends wn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mo=class extends wn{constructor(t,e,n=ss,s,r,o,a=Cn,c=Cn,l,h=nr,u=1){if(h!==nr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bo=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},So=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,m=n*2+r,_=s+1,g=new L,f=new L;for(let S=0;S<=m;S++){let v=0,x=0,b=0,E=0;if(S<=n){let y=S/n,M=y*Math.PI/2;x=-h-t*Math.cos(M),b=t*Math.sin(M),E=-t*Math.cos(M),v=y*u}else if(S<=n+r){let y=(S-n)/r;x=-h+y*e,b=t,E=0,v=u+y*d}else{let y=(S-n-r)/n,M=y*Math.PI/2;x=h+t*Math.sin(M),b=t*Math.cos(M),E=t*Math.sin(M),v=u+d+y*u}let A=Math.max(0,Math.min(1,v/p)),w=0;S===0?w=.5/s:S===m&&(w=-.5/s);for(let y=0;y<=s;y++){let M=y/s,I=M*Math.PI*2,D=Math.sin(I),B=Math.cos(I);f.x=-b*B,f.y=x,f.z=b*D,a.push(f.x,f.y,f.z),g.set(-b*B,E,b*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(M+w,A)}if(S>0){let y=(S-1)*_;for(let M=0;M<s;M++){let I=y+M,D=y+M+1,B=S*_+M,V=S*_+M+1;o.push(I,D,B),o.push(D,V,B)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var cn=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,_=[],g=n/2,f=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function S(){let x=new L,b=new L,E=0,A=(e-t)/n;for(let w=0;w<=r;w++){let y=[],M=w/r,I=M*(e-t)+t;for(let D=0;D<=s;D++){let B=D/s,V=B*c+a,W=Math.sin(V),G=Math.cos(V);b.x=I*W,b.y=-M*n+g,b.z=I*G,u.push(b.x,b.y,b.z),x.set(W,A,G).normalize(),d.push(x.x,x.y,x.z),p.push(B,1-M),y.push(m++)}_.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){let M=_[y][w],I=_[y+1][w],D=_[y+1][w+1],B=_[y][w+1];(t>0||y!==0)&&(h.push(M,I,B),E+=3),(e>0||y!==r-1)&&(h.push(I,D,B),E+=3)}l.addGroup(f,E,0),f+=E}function v(x){let b=m,E=new ot,A=new L,w=0,y=x===!0?t:e,M=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let V=D/s*c+a,W=Math.cos(V),G=Math.sin(V);A.x=y*G,A.y=g*M,A.z=y*W,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=W*.5+.5,E.y=G*.5*M+.5,p.push(E.x,E.y),m++}for(let D=0;D<s;D++){let B=b+D,V=I+D;x===!0?h.push(V,V+1,B):h.push(V+1,V,B),w+=3}l.addGroup(f,w,x===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ni=class i extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hr=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let v=new L,x=new L,b=new L;for(let E=0;E<e.length;E+=3)p(e[E+0],v),p(e[E+1],x),p(e[E+2],b),c(v,x,b,S)}function c(S,v,x,b){let E=b+1,A=[];for(let w=0;w<=E;w++){A[w]=[];let y=S.clone().lerp(x,w/E),M=v.clone().lerp(x,w/E),I=E-w;for(let D=0;D<=I;D++)D===0&&w===E?A[w][D]=y:A[w][D]=y.clone().lerp(M,D/I)}for(let w=0;w<E;w++)for(let y=0;y<2*(E-w)-1;y++){let M=Math.floor(y/2);y%2===0?(d(A[w][M+1]),d(A[w+1][M]),d(A[w][M])):(d(A[w][M+1]),d(A[w+1][M+1]),d(A[w+1][M]))}}function l(S){let v=new L;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(S),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let S=new L;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let x=g(S)/2/Math.PI+.5,b=f(S)/Math.PI+.5;o.push(x,1-b)}m(),u()}function u(){for(let S=0;S<o.length;S+=6){let v=o[S+0],x=o[S+2],b=o[S+4],E=Math.max(v,x,b),A=Math.min(v,x,b);E>.9&&A<.1&&(v<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),b<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function p(S,v){let x=S*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function m(){let S=new L,v=new L,x=new L,b=new L,E=new ot,A=new ot,w=new ot;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),w.set(o[M+4],o[M+5]),b.copy(S).add(v).add(x).divideScalar(3);let I=g(b);_(E,M+0,S,I),_(A,M+2,v,I),_(w,M+4,x,I)}}function _(S,v,x,b){b<0&&S.x===1&&(o[v]=S.x-1),x.x===0&&x.z===0&&(o[v]=b/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},wo=class i extends hr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new Te;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ue(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends ur{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ra=new L,lh=new Hh,ch=new Hh,hh=new Hh,dr=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),l=Ra);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),lh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),ch.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),hh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ch.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),hh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(lh.calc(c),ch.calc(c),hh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function pm(i,t){let e=1-i;return e*e*t}function mm(i,t){return 2*(1-i)*i*t}function gm(i,t){return i*i*t}function oo(i,t,e,n){return pm(i,t)+mm(i,e)+gm(i,n)}function xm(i,t){let e=1-i;return e*e*e*t}function _m(i,t){let e=1-i;return 3*e*e*i*t}function vm(i,t){return 3*(1-i)*i*i*t}function ym(i,t){return i*i*i*t}function ao(i,t,e,n,s){return xm(i,t)+_m(i,e)+vm(i,n)+ym(i,s)}var Eo=class extends zn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends zn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,s.x,r.x,o.x,a.x),ao(t,s.y,r.y,o.y,a.y),ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends zn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends zn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends zn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends zn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,s.x,r.x,o.x),oo(t,s.y,r.y,o.y),oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(od(a,c.x,l.x,h.x,u.x),od(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:dr,CubicBezierCurve:Eo,CubicBezierCurve3:qa,EllipseCurve:ur,LineCurve:To,LineCurve3:Ya,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Ro,SplineCurve:Co}),Ka=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Za[s.type]().fromJSON(s))}return this}},bs=class extends Ka{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new To(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ao(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Eo(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new ur(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends bs{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bs().fromJSON(s))}return this}};function Mm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Tm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let p=i[d],m=i[d+1];p<a&&(a=p),m<c&&(c=m),p>h&&(h=p),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Io(r,o,e,a,c,l,0),o}function Yd(i,t,e,n,s){let r;if(s===Om(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ad(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ad(o/n|0,i[o],i[o+1],r);return r&&fr(r,r.next)&&(Lo(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Pm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Sm(i,n,s,r):bm(i)){t.push(c.i,i.i,l.i),Lo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=wm(Ss(i),t),Io(i,t,e,n,s,r,2)):o===2&&Em(i,t,e,n,s,r):Io(Ss(i),t,e,n,s,r,1);break}}}function bm(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&io(s,a,r,c,o,l,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),f=_h(p,m,t,e,n),S=_h(_,g,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=f&&x&&x.z<=S;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&io(a,h,c,u,l,d,v.x,v.y)&&Ve(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&io(a,h,c,u,l,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&io(a,h,c,u,l,d,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=S;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&io(a,h,c,u,l,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fr(n,s)&&Kd(n,e,e.next,s)&&Po(n,s)&&Po(s,n)&&(t.push(n.i,e.i,s.i),Lo(e),Lo(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function Em(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Um(o,a)){let c=Jd(o,a);o=Ss(o,o.next),c=Ss(c,c.next),Io(o,t,e,n,s,r,0),Io(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Tm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Yd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Dm(l))}s.sort(Am);for(let r=0;r<s.length;r++)e=Rm(s[r],e);return e}function Am(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rm(i,t){let e=Cm(i,t);if(!e)return t;let n=Jd(e,i);return Ss(n,n.next),Ss(e,e.next)}function Cm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(fr(i,e))return e;do{if(fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Zd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Po(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Im(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Im(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Pm(i,t,e,n){let s=i;do s.z===0&&(s.z=_h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Zd(i,t,e,n,s,r,o,a)}function Um(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Nm(i,t)&&(Po(i,t)&&Po(t,i)&&Fm(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||fr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fr(i,t){return i.x===t.x&&i.y===t.y}function Kd(i,t,e,n){let s=Ia(Ve(i,t,e)),r=Ia(Ve(i,t,n)),o=Ia(Ve(e,n,i)),a=Ia(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Ca(i,e,t)||r===0&&Ca(i,n,t)||o===0&&Ca(e,i,n)||a===0&&Ca(e,t,n))}function Ca(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ia(i){return i>0?1:i<0?-1:0}function Nm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Po(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Fm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jd(i,t){let e=vh(i.i,i.x,i.y),n=vh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ad(i,t,e,n){let s=vh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Om(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yh=class{static triangulate(t,e,n=2){return Mm(t,e,n)}},xs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ld(t),cd(n,t);let o=t.length;e.forEach(ld);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,cd(n,e[c]);let a=yh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ld(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qi=class i extends Be{constructor(t=new Fi([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Bm,v,x=!1,b,E,A,w;f&&(v=f.getSpacedPoints(h),x=!0,d=!1,b=f.computeFrenetFrames(h,!1),E=new L,A=new L,w=new L),d||(g=0,p=0,m=0,_=0);let y=a.extractPoints(l),M=y.shape,I=y.holes;if(!xs.isClockWise(M)){M=M.reverse();for(let ct=0,st=I.length;ct<st;ct++){let et=I[ct];xs.isClockWise(et)&&(I[ct]=et.reverse())}}function B(ct){let et=10000000000000001e-36,tt=ct[0];for(let St=1;St<=ct.length;St++){let ut=St%ct.length,gt=ct[ut],kt=gt.x-tt.x,Kt=gt.y-tt.y,P=kt*kt+Kt*Kt,T=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(tt.x),Math.abs(tt.y)),H=et*T*T;if(P<=H){ct.splice(ut,1),St--;continue}tt=gt}}B(M),I.forEach(B);let V=I.length,W=M;for(let ct=0;ct<V;ct++){let st=I[ct];M=M.concat(st)}function G(ct,st,et){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(st,et)}let Q=M.length;function Y(ct,st,et){let tt,St,ut,gt=ct.x-st.x,kt=ct.y-st.y,Kt=et.x-ct.x,P=et.y-ct.y,T=gt*gt+kt*kt,H=gt*P-kt*Kt;if(Math.abs(H)>Number.EPSILON){let K=Math.sqrt(T),lt=Math.sqrt(Kt*Kt+P*P),J=st.x-kt/K,zt=st.y+gt/K,bt=et.x-P/lt,Ht=et.y+Kt/lt,Vt=((bt-J)*P-(Ht-zt)*Kt)/(gt*P-kt*Kt);tt=J+gt*Vt-ct.x,St=zt+kt*Vt-ct.y;let pt=tt*tt+St*St;if(pt<=2)return new ot(tt,St);ut=Math.sqrt(pt/2)}else{let K=!1;gt>Number.EPSILON?Kt>Number.EPSILON&&(K=!0):gt<-Number.EPSILON?Kt<-Number.EPSILON&&(K=!0):Math.sign(kt)===Math.sign(P)&&(K=!0),K?(tt=-kt,St=gt,ut=Math.sqrt(T)):(tt=gt,St=kt,ut=Math.sqrt(T/2))}return new ot(tt/ut,St/ut)}let dt=[];for(let ct=0,st=W.length,et=st-1,tt=ct+1;ct<st;ct++,et++,tt++)et===st&&(et=0),tt===st&&(tt=0),dt[ct]=Y(W[ct],W[et],W[tt]);let Rt=[],Dt,Zt=dt.concat();for(let ct=0,st=V;ct<st;ct++){let et=I[ct];Dt=[];for(let tt=0,St=et.length,ut=St-1,gt=tt+1;tt<St;tt++,ut++,gt++)ut===St&&(ut=0),gt===St&&(gt=0),Dt[tt]=Y(et[tt],et[ut],et[gt]);Rt.push(Dt),Zt=Zt.concat(Dt)}let fe;if(g===0)fe=xs.triangulateShape(W,I);else{let ct=[],st=[];for(let et=0;et<g;et++){let tt=et/g,St=p*Math.cos(tt*Math.PI/2),ut=m*Math.sin(tt*Math.PI/2)+_;for(let gt=0,kt=W.length;gt<kt;gt++){let Kt=G(W[gt],dt[gt],ut);Xt(Kt.x,Kt.y,-St),tt===0&&ct.push(Kt)}for(let gt=0,kt=V;gt<kt;gt++){let Kt=I[gt];Dt=Rt[gt];let P=[];for(let T=0,H=Kt.length;T<H;T++){let K=G(Kt[T],Dt[T],ut);Xt(K.x,K.y,-St),tt===0&&P.push(K)}tt===0&&st.push(P)}}fe=xs.triangulateShape(ct,st)}let Se=fe.length,ge=m+_;for(let ct=0;ct<Q;ct++){let st=d?G(M[ct],Zt[ct],ge):M[ct];x?(A.copy(b.normals[0]).multiplyScalar(st.x),E.copy(b.binormals[0]).multiplyScalar(st.y),w.copy(v[0]).add(A).add(E),Xt(w.x,w.y,w.z)):Xt(st.x,st.y,0)}for(let ct=1;ct<=h;ct++)for(let st=0;st<Q;st++){let et=d?G(M[st],Zt[st],ge):M[st];x?(A.copy(b.normals[ct]).multiplyScalar(et.x),E.copy(b.binormals[ct]).multiplyScalar(et.y),w.copy(v[ct]).add(A).add(E),Xt(w.x,w.y,w.z)):Xt(et.x,et.y,u/h*ct)}for(let ct=g-1;ct>=0;ct--){let st=ct/g,et=p*Math.cos(st*Math.PI/2),tt=m*Math.sin(st*Math.PI/2)+_;for(let St=0,ut=W.length;St<ut;St++){let gt=G(W[St],dt[St],tt);Xt(gt.x,gt.y,u+et)}for(let St=0,ut=I.length;St<ut;St++){let gt=I[St];Dt=Rt[St];for(let kt=0,Kt=gt.length;kt<Kt;kt++){let P=G(gt[kt],Dt[kt],tt);x?Xt(P.x,P.y+v[h-1].y,v[h-1].x+et):Xt(P.x,P.y,u+et)}}}j(),ht();function j(){let ct=s.length/3;if(d){let st=0,et=Q*st;for(let tt=0;tt<Se;tt++){let St=fe[tt];Nt(St[2]+et,St[1]+et,St[0]+et)}st=h+g*2,et=Q*st;for(let tt=0;tt<Se;tt++){let St=fe[tt];Nt(St[0]+et,St[1]+et,St[2]+et)}}else{for(let st=0;st<Se;st++){let et=fe[st];Nt(et[2],et[1],et[0])}for(let st=0;st<Se;st++){let et=fe[st];Nt(et[0]+Q*h,et[1]+Q*h,et[2]+Q*h)}}n.addGroup(ct,s.length/3-ct,0)}function ht(){let ct=s.length/3,st=0;Pt(W,st),st+=W.length;for(let et=0,tt=I.length;et<tt;et++){let St=I[et];Pt(St,st),st+=St.length}n.addGroup(ct,s.length/3-ct,1)}function Pt(ct,st){let et=ct.length;for(;--et>=0;){let tt=et,St=et-1;St<0&&(St=ct.length-1);for(let ut=0,gt=h+g*2;ut<gt;ut++){let kt=Q*ut,Kt=Q*(ut+1),P=st+tt+kt,T=st+St+kt,H=st+St+Kt,K=st+tt+Kt;ae(P,T,H,K)}}}function Xt(ct,st,et){c.push(ct),c.push(st),c.push(et)}function Nt(ct,st,et){_e(ct),_e(st),_e(et);let tt=s.length/3,St=S.generateTopUV(n,s,tt-3,tt-2,tt-1);U(St[0]),U(St[1]),U(St[2])}function ae(ct,st,et,tt){_e(ct),_e(st),_e(tt),_e(st),_e(et),_e(tt);let St=s.length/3,ut=S.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);U(ut[0]),U(ut[1]),U(ut[3]),U(ut[1]),U(ut[2]),U(ut[3])}function _e(ct){s.push(c[ct*3+0]),s.push(c[ct*3+1]),s.push(c[ct*3+2])}function U(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Za[s.type]().fromJSON(s)),new i(n,t.options)}},Bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(d,1-m),new ot(_,1-f)]:[new ot(a,1-c),new ot(h,1-u),new ot(p,1-m),new ot(g,1-f)]}};function zm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var pr=class i extends hr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Do=class i extends Be{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new ot,p=new L,m=new L,_=new L,g=0,f=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,p.x=f*1,p.y=-g,p.z=f*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:g=t[S+1].x-t[S].x,f=t[S+1].y-t[S].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(m)}for(let S=0;S<=e;S++){let v=n+S*h*s,x=Math.sin(v),b=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*b,o.push(u.x,u.y,u.z),d.x=S/e,d.y=E/(t.length-1),a.push(d.x,d.y);let A=c[3*E+0]*x,w=c[3*E+1],y=c[3*E+0]*b;l.push(A,w,y)}}for(let S=0;S<e;S++)for(let v=0;v<t.length-1;v++){let x=v+S*t.length,b=x,E=x+t.length,A=x+t.length+1,w=x+1;r.push(b,E,w),r.push(A,w,E)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},mr=class i extends hr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},En=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],m=[],_=[],g=[];for(let f=0;f<h;f++){let S=f*d-o;for(let v=0;v<l;v++){let x=v*u-r;m.push(x,-S,0),_.push(0,0,1),g.push(v/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let S=0;S<a;S++){let v=S+l*f,x=S+l*(f+1),b=S+1+l*(f+1),E=S+1+l*f;p.push(v,x,E),p.push(x,b,E)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Uo=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,p=[],m=[],_=[],g=[];for(let f=0;f<=n;f++){let S=[],v=f/n,x=0;f===0&&o===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let E=b/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(E+x,1-v),S.push(l++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let v=h[f][S+1],x=h[f][S],b=h[f+1][S],E=h[f+1][S+1];(f!==0||o>0)&&p.push(v,x,E),(f!==n-1||c<Math.PI)&&p.push(x,b,E)}this.setIndex(p),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var No=class i extends Be{constructor(t=new Ro(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new ot,h=new L,u=[],d=[],p=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function _(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),S(),f()}function g(v){h=t.getPointAt(v/e,h);let x=o.normals[v],b=o.binormals[v];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,w=Math.sin(A),y=-Math.cos(A);c.x=y*x.x+w*b.x,c.y=y*x.y+w*b.y,c.z=y*x.z+w*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let b=(s+1)*(v-1)+(x-1),E=(s+1)*v+(x-1),A=(s+1)*v+x,w=(s+1)*(v-1)+x;m.push(b,E,w),m.push(E,A,w)}}function S(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)l.x=v/e,l.y=x/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Za[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Fo=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ae=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oo=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gr=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=t,a=2*e-n;break;case mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ph:o=t,c=2*n-e;break;case mh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,f=-d*g+2*d*_-d*m,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-p)*g+(1.5+p)*_+.5*m,x=p*g-p*_;for(let b=0;b!==a;++b)r[b]=f*o[h+b]+S*o[l+b]+v*o[c+b]+x*o[u+b];return r}},Qa=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},tl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&km(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Fa;var ts=class extends kn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=lo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="color";var nl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)qe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Bo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends kn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=lo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jd=new rl,ol=class{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Es=class extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},uh=new Te,hd=new L,ud=new L,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ud),e.updateMatrixWorld(),uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var dd=new Te,no=new L,dh=new L,Mh=class extends al{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),n.position.copy(no),dh.copy(n.position),dh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dh),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd,n.coordinateSystem,n.reversedDepth)}},zo=class extends xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ts=class extends xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bh=class extends al{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ll=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},ko=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Vh="\\[\\]\\.:\\/",Hm=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",Vm="[^"+Vh.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Wm=/(WCOD+)?/.source.replace("WCOD",Vm),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),qm=new RegExp("^"+Gm+Wm+$m+Xm+"$"),Ym=["material","materials","bones","map"],Sh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(t){let e=qm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Sh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S1=new Float32Array(1);var _i=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ho=class extends gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wh(i,t,e,n){let s=Zm(n);switch(e){case Dh:return i*t;case Il:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case Uh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case $o:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Fl:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(i){switch(i){case ci:case Ch:return{byteLength:1,components:1};case vr:case Ih:case Pn:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case ss:case Al:case hi:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function n0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],_=u[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:S0,color_pars_vertex:w0,color_vertex:E0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:I0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:N0,envmap_common_pars_fragment:F0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:Z0,envmap_vertex:z0,fog_vertex:k0,fog_pars_vertex:H0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:$0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:K0,lights_toon_pars_fragment:J0,lights_phong_fragment:j0,lights_phong_pars_fragment:Q0,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:dg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:_g,morphtarget_vertex:vg,normal_fragment_begin:yg,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Ig,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:zg,shadowmap_vertex:kg,shadowmask_pars_fragment:Hg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Wg,skinnormal_vertex:$g,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:Zg,transmission_fragment:Kg,transmission_pars_fragment:Jg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:_x,meshlambert_frag:vx,meshmatcap_vert:yx,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:wx,meshphong_frag:Ex,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Ux,sprite_frag:Nx},Ct={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Mi={basic:{uniforms:xn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:xn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new xt(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:xn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:xn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:xn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new xt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:xn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:xn([Ct.points,Ct.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:xn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:xn([Ct.common,Ct.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:xn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:xn([Ct.sprite,Ct.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:xn([Ct.common,Ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:xn([Ct.lights,Ct.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Mi.physical={uniforms:xn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var hc={r:0,b:0,g:0},Ps=new gn,Fx=new Te;function Ox(i,t,e,n,s,r,o){let a=new xt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function m(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1,b=m(v);b===null?f(a,c):b&&b.isColor&&(f(b,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,x){let b=m(x);b&&(b.isCubeTexture||b.mapping===Go)?(h===void 0&&(h=new Ut(new Me(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Is(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(x.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(Ps)),h.material.toneMapped=be.getTransfer(b.colorSpace)!==Ie,(u!==b||d!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ut(new En(2,2),new ze({name:"BackgroundMaterial",uniforms:Is(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=be.getTransfer(b.colorSpace)!==Ie,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(hc,kh(i)),n.buffers.color.setClear(hc.r,hc.g,hc.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:_,addToRenderList:g,dispose:S}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,I,D,B,V){let W=!1,G=u(B,D,I);r!==G&&(r=G,l(r.object)),W=p(M,B,D,V),W&&m(M,B,D,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(M,I,D,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,I,D){let B=D.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let W=V[I.id];W===void 0&&(W={},V[I.id]=W);let G=W[B];return G===void 0&&(G=d(c()),W[B]=G),G}function d(M){let I=[],D=[],B=[];for(let V=0;V<e;V++)I[V]=0,D[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,I,D,B){let V=r.attributes,W=I.attributes,G=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let Rt=V[Y],Dt=W[Y];if(Dt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Dt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Dt=M.instanceColor)),Rt===void 0||Rt.attribute!==Dt||Dt&&Rt.data!==Dt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function m(M,I,D,B){let V={},W=I.attributes,G=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let Rt=W[Y];Rt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Rt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Rt=M.instanceColor));let Dt={};Dt.attribute=Rt,Rt&&Rt.data&&(Dt.data=Rt.data),V[Y]=Dt,G++}r.attributes=V,r.attributesNum=G,r.index=B}function _(){let M=r.newAttributes;for(let I=0,D=M.length;I<D;I++)M[I]=0}function g(M){f(M,0)}function f(M,I){let D=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;D[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),V[M]!==I&&(i.vertexAttribDivisor(M,I),V[M]=I)}function S(){let M=r.newAttributes,I=r.enabledAttributes;for(let D=0,B=I.length;D<B;D++)I[D]!==M[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function v(M,I,D,B,V,W,G){G===!0?i.vertexAttribIPointer(M,I,D,V,W):i.vertexAttribPointer(M,I,D,B,V,W)}function x(M,I,D,B){_();let V=B.attributes,W=D.getAttributes(),G=I.defaultAttributeValues;for(let Q in W){let Y=W[Q];if(Y.location>=0){let dt=V[Q];if(dt===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){let Rt=dt.normalized,Dt=dt.itemSize,Zt=t.get(dt);if(Zt===void 0)continue;let fe=Zt.buffer,Se=Zt.type,ge=Zt.bytesPerElement,j=Se===i.INT||Se===i.UNSIGNED_INT||dt.gpuType===Al;if(dt.isInterleavedBufferAttribute){let ht=dt.data,Pt=ht.stride,Xt=dt.offset;if(ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<Y.locationSize;Nt++)f(Y.location+Nt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)g(Y.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Nt=0;Nt<Y.locationSize;Nt++)v(Y.location+Nt,Dt/Y.locationSize,Se,Rt,Pt*ge,(Xt+Dt/Y.locationSize*Nt)*ge,j)}else{if(dt.isInstancedBufferAttribute){for(let ht=0;ht<Y.locationSize;ht++)f(Y.location+ht,dt.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ht=0;ht<Y.locationSize;ht++)g(Y.location+ht);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let ht=0;ht<Y.locationSize;ht++)v(Y.location+ht,Dt/Y.locationSize,Se,Rt,Dt*ge,Dt/Y.locationSize*ht*ge,j)}}else if(G!==void 0){let Rt=G[Q];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(Y.location,Rt);break;case 3:i.vertexAttrib3fv(Y.location,Rt);break;case 4:i.vertexAttrib4fv(Y.location,Rt);break;default:i.vertexAttrib1fv(Y.location,Rt)}}}}S()}function b(){w();for(let M in n){let I=n[M];for(let D in I){let B=I[D];for(let V in B)h(B[V].object),delete B[V];delete I[D]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let D in I){let B=I[D];for(let V in B)h(B[V].object),delete B[V];delete I[D]}delete n[M.id]}function A(M){for(let I in n){let D=n[I];if(D[M.id]===void 0)continue;let B=D[M.id];for(let V in B)h(B[V].object),delete B[V];delete D[M.id]}}function w(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function zx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let w=A===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ci&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hi&&!w)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:b,maxSamples:E}}function Hx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Sn,a=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,v=S*4,x=f.clippingState||null;c.value=x,x=h(m,d,v,p);for(let b=0;b!==v;++b)x[b]=e[b];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let f=p+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Vx(i){let t=new WeakMap;function e(o,a){return a===wl?o.mapping=As:a===El&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wl||a===El)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ha(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var wr=4,Qd=[.125,.215,.35,.446,.526,.582],Us=20,$h=new Ts,tf=new xt,Xh=null,qh=0,Yh=0,Zh=!1,Ds=(1+Math.sqrt(5))/2,Sr=1/Ds,ef=[new L(-Ds,Sr,0),new L(Ds,Sr,0),new L(-Sr,0,Ds),new L(Sr,0,Ds),new L(0,Ds,-Sr),new L(0,Ds,Sr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Gx=new L,rs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gx}=r;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xh,qh,Yh),this._renderer.xr.enabled=Zh,t.scissorTest=!1,uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Pn,format:Zn,colorSpace:vs,depthBuffer:!1},s=nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wx(r)),this._blurMaterial=$x(r,t,e)}return s}_compileMaterial(t){let e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,$h)}_sceneToCubeUV(t,e,n,s,r){let c=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(tf),u.toneMapping=Bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Bn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new Ut(new Me,_),f=!1,S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,f=!0):(_.color.copy(tf),f=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let b=this._cubeSize;uc(s,x*b,v>2?b:0,b,b),u.setRenderTarget(s),f&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;uc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,$h)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ef[(s-r-1)%ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ut(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Us-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Us;g>Us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Us}`);let f=[],S=0;for(let A=0;A<Us;++A){let w=A/_,y=Math.exp(-w*w/2);f.push(y),A===0?S+=y:A<g&&(S+=2*y)}for(let A=0;A<f.length;A++)f[A]=f[A]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let x=this._sizeLods[s],b=3*x*(s>v-wr?s-v+wr:0),E=4*(this._cubeSize-x);uc(e,b,E,3*x,2*x),c.setRenderTarget(e),c.render(u,$h)}};function Wx(i){let t=[],e=[],n=[],s=i,r=i-wr+1+Qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-wr?c=Qd[o-i+wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,_=3,g=2,f=1,S=new Float32Array(_*m*p),v=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,w=E>2?0:-1,y=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];S.set(y,_*m*E),v.set(d,g*m*E);let M=[E,E,E,E,E,E];x.set(M,f*m*E)}let b=new Be;b.setAttribute("position",new Ge(S,_)),b.setAttribute("uv",new Ge(v,g)),b.setAttribute("faceIndex",new Ge(x,f)),t.push(b),s>wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nf(i,t,e){let n=new sn(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $x(i,t,e){let n=new Float32Array(Us),s=new L(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function sf(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function rf(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function Xx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wl||c===El,h=c===As||c===Rs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new rs(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new rs(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yx(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,m=u.attributes.position,_=0;if(p!==null){let S=p.array;_=p.version;for(let v=0,x=S.length;v<x;v+=3){let b=S[v+0],E=S[v+1],A=S[v+2];d.push(b,E,E,A,A,b)}}else if(m!==void 0){let S=m.array;_=m.version;for(let v=0,x=S.length/3-1;v<x;v+=3){let b=v+0,E=v+1,A=v+2;d.push(b,E,E,A,A,b)}}else return;let g=new(zh(d)?go:mo)(d,1);g.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,d*o,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function u(d,p,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,m);let f=0;for(let S=0;S<m;S++)f+=p[S]*_[S];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,t,e){let n=new WeakMap,s=new De;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*b*4*u),A=new fo(E,x,b,u);A.type=hi,A.needsUpdate=!0;let w=v*4;for(let M=0;M<u;M++){let I=g[M],D=f[M],B=S[M],V=x*b*4*M;for(let W=0;W<I.count;W++){let G=W*w;p===!0&&(s.fromBufferAttribute(I,W),E[V+G+0]=s.x,E[V+G+1]=s.y,E[V+G+2]=s.z,E[V+G+3]=0),m===!0&&(s.fromBufferAttribute(D,W),E[V+G+4]=s.x,E[V+G+5]=s.y,E[V+G+6]=s.z,E[V+G+7]=0),_===!0&&(s.fromBufferAttribute(B,W),E[V+G+8]=s.x,E[V+G+9]=s.y,E[V+G+10]=s.z,E[V+G+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new ot(x,b)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var wf=new wn,of=new Mo(1,1),Ef=new fo,Tf=new za,Af=new _o,af=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),Je(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),Je(e,n)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),Je(e,n)}}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(of.compareFunction=Fh,r=of):r=wf,e.setTexture2D(t||r,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tf,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Af,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ef,s)}function __(i){switch(i){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function v_(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function M_(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function b_(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function S_(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w_(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E_(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function T_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function R_(i,t){i.uniform3iv(this.addr,t)}function C_(i,t){i.uniform4iv(this.addr,t)}function I_(i,t){i.uniform1uiv(this.addr,t)}function P_(i,t){i.uniform2uiv(this.addr,t)}function L_(i,t){i.uniform3uiv(this.addr,t)}function D_(i,t){i.uniform4uiv(this.addr,t)}function U_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wf,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tf,r[o])}function F_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Af,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ef,r[o])}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return b_;case 35674:return S_;case 35675:return w_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}var Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function z_(i,t,e){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),o=Kh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){df(e,l===void 0?new Jh(a,i,t):new jh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qh(a),df(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);z_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ff(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k_=37297,H_=0;function V_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pf=new le;function G_(i){be._getMatrix(pf,be.workingColorSpace,i);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+V_(i.getShaderSource(t),a)}else return r}function W_(i,t){let e=G_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $_(i,t){let e;switch(t){case _l:e="Linear";break;case vl:e="Reinhard";break;case yl:e="Cineon";break;case _r:e="ACESFilmic";break;case bl:e="AgX";break;case Sl:e="Neutral";break;case Ml:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new L;function X_(){be.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function Y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Zo(i){return i!==""}function gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(K_,j_)}var J_=new Map;function j_(i,t){let e=me[t];if(e===void 0){let n=J_.get(t);if(n!==void 0)e=me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(Q_,tv)}function tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ev(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function nv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rs:t="ENVMAP_MODE_REFRACTION";break}return t}function sv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xl:t="ENVMAP_BLENDING_MULTIPLY";break;case Dd:t="ENVMAP_BLENDING_MIX";break;case Ud:t="ENVMAP_BLENDING_ADD";break}return t}function rv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ov(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ev(e),l=nv(e),h=iv(e),u=sv(e),d=rv(e),p=q_(e),m=Y_(r),_=s.createProgram(),g,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zo).join(`
`),f.length>0&&(f+=`
`)):(g=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),f=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?me.tonemapping_pars_fragment:"",e.toneMapping!==Bi?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),o=tu(o),o=gf(o,e),o=xf(o,e),a=tu(a),a=gf(a,e),a=xf(a,e),o=_f(o),a=_f(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=S+g+o,x=S+f+a,b=ff(s,s.VERTEX_SHADER,v),E=ff(s,s.FRAGMENT_SHADER,x);s.attachShader(_,b),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(E)||"",W=D.trim(),G=B.trim(),Q=V.trim(),Y=!0,dt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,E);else{let Rt=mf(s,b,"vertex"),Dt=mf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+Rt+`
`+Dt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||Q==="")&&(dt=!1);dt&&(I.diagnostics={runnable:Y,programLog:W,vertexShader:{log:G,prefix:g},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(b),s.deleteShader(E),w=new Er(s,_),y=Z_(s,_)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,k_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=E,this}var av=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nu(t),e.set(t,n)),n}},nu=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};function lv(i,t,e,n,s,r,o){let a=new po,c=new eu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,I,D,B){let V=D.fog,W=B.geometry,G=y.isMeshStandardMaterial?D.environment:null,Q=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),Y=Q&&Q.mapping===Go?Q.image.height:null,dt=m[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let Rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Dt=Rt!==void 0?Rt.length:0,Zt=0;W.morphAttributes.position!==void 0&&(Zt=1),W.morphAttributes.normal!==void 0&&(Zt=2),W.morphAttributes.color!==void 0&&(Zt=3);let fe,Se,ge,j;if(dt){let we=Mi[dt];fe=we.vertexShader,Se=we.fragmentShader}else fe=y.vertexShader,Se=y.fragmentShader,c.update(y),ge=c.getVertexShaderID(y),j=c.getFragmentShaderID(y);let ht=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Xt=B.isInstancedMesh===!0,Nt=B.isBatchedMesh===!0,ae=!!y.map,_e=!!y.matcap,U=!!Q,ct=!!y.aoMap,st=!!y.lightMap,et=!!y.bumpMap,tt=!!y.normalMap,St=!!y.displacementMap,ut=!!y.emissiveMap,gt=!!y.metalnessMap,kt=!!y.roughnessMap,Kt=y.anisotropy>0,P=y.clearcoat>0,T=y.dispersion>0,H=y.iridescence>0,K=y.sheen>0,lt=y.transmission>0,J=Kt&&!!y.anisotropyMap,zt=P&&!!y.clearcoatMap,bt=P&&!!y.clearcoatNormalMap,Ht=P&&!!y.clearcoatRoughnessMap,Vt=H&&!!y.iridescenceMap,pt=H&&!!y.iridescenceThicknessMap,It=K&&!!y.sheenColorMap,Jt=K&&!!y.sheenRoughnessMap,qt=!!y.specularMap,Lt=!!y.specularColorMap,Qt=!!y.specularIntensityMap,z=lt&&!!y.transmissionMap,mt=lt&&!!y.thicknessMap,Tt=!!y.gradientMap,Ft=!!y.alphaMap,ft=y.alphaTest>0,rt=!!y.alphaHash,Gt=!!y.extensions,ie=Bi;y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Le={shaderID:dt,shaderType:y.type,shaderName:y.name,vertexShader:fe,fragmentShader:Se,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&B._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&B.instanceColor!==null,instancingMorph:Xt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:vs,alphaToCoverage:!!y.alphaToCoverage,map:ae,matcap:_e,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:Y,aoMap:ct,lightMap:st,bumpMap:et,normalMap:tt,displacementMap:d&&St,emissiveMap:ut,normalMapObjectSpace:tt&&y.normalMapType===Od,normalMapTangentSpace:tt&&y.normalMapType===cc,metalnessMap:gt,roughnessMap:kt,anisotropy:Kt,anisotropyMap:J,clearcoat:P,clearcoatMap:zt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Ht,dispersion:T,iridescence:H,iridescenceMap:Vt,iridescenceThicknessMap:pt,sheen:K,sheenColorMap:It,sheenRoughnessMap:Jt,specularMap:qt,specularColorMap:Lt,specularIntensityMap:Qt,transmission:lt,transmissionMap:z,thicknessMap:mt,gradientMap:Tt,opaque:y.transparent===!1&&y.blending===Di&&y.alphaToCoverage===!1,alphaMap:Ft,alphaTest:ft,alphaHash:rt,combine:y.combine,mapUv:ae&&_(y.map.channel),aoMapUv:ct&&_(y.aoMap.channel),lightMapUv:st&&_(y.lightMap.channel),bumpMapUv:et&&_(y.bumpMap.channel),normalMapUv:tt&&_(y.normalMap.channel),displacementMapUv:St&&_(y.displacementMap.channel),emissiveMapUv:ut&&_(y.emissiveMap.channel),metalnessMapUv:gt&&_(y.metalnessMap.channel),roughnessMapUv:kt&&_(y.roughnessMap.channel),anisotropyMapUv:J&&_(y.anisotropyMap.channel),clearcoatMapUv:zt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:bt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ht&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&_(y.sheenRoughnessMap.channel),specularMapUv:qt&&_(y.specularMap.channel),specularColorMapUv:Lt&&_(y.specularColorMap.channel),specularIntensityMapUv:Qt&&_(y.specularIntensityMap.channel),transmissionMapUv:z&&_(y.transmissionMap.channel),thicknessMapUv:mt&&_(y.thicknessMap.channel),alphaMapUv:Ft&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(tt||Kt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(ae||Ft),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pt,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ae&&y.map.isVideoTexture===!0&&be.getTransfer(y.map.colorSpace)===Ie,decodeVideoTextureEmissive:ut&&y.emissiveMap.isVideoTexture===!0&&be.getTransfer(y.emissiveMap.colorSpace)===Ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yn,flipSided:y.side===Ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Gt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&y.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function f(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(S(M,y),v(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function v(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let M=m[y.type],I;if(M){let D=Mi[M];I=ui.clone(D.uniforms)}else I=y.uniforms;return I}function b(y,M){let I;for(let D=0,B=h.length;D<B;D++){let V=h[D];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new ov(i,M,y,r),h.push(I)),I}function E(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function A(y){c.remove(y)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:w}}function cv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,m,_,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=_,f.group=g),t++,f}function a(u,d,p,m,_,g){let f=o(u,d,p,m,_,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,m,_,g){let f=o(u,d,p,m,_,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||hv),n.length>1&&n.sort(d||yf),s.length>1&&s.sort(d||yf)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function uv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mf,i.set(n,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new xt};break;case"SpotLight":e={position:new L,direction:new L,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pv=0;function mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gv(i){let t=new dv,e=fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Te,o=new Te;function a(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,S=0,v=0,x=0,b=0,E=0,A=0;l.sort(mv);for(let y=0,M=l.length;y<M;y++){let I=l[y],D=I.color,B=I.intensity,V=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*B,u+=D.g*B,d+=D.b*B;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],B);A++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,Y=e.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=G,p++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(D).multiplyScalar(B),G.distance=V,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let Q=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,Q.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){let Y=e.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=W,x++}_++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(D).multiplyScalar(B),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=G,g++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Q=I.shadow,Y=e.get(I);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=G,m++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(B),G.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[f]=G,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==p||w.pointLength!==m||w.spotLength!==_||w.rectAreaLength!==g||w.hemiLength!==f||w.numDirectionalShadows!==S||w.numPointShadows!==v||w.numSpotShadows!==x||w.numSpotMaps!==b||w.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,w.directionalLength=p,w.pointLength=m,w.spotLength=_,w.rectAreaLength=g,w.hemiLength=f,w.numDirectionalShadows=S,w.numPointShadows=v,w.numSpotShadows=x,w.numSpotMaps=b,w.numLightProbes=A,n.version=pv++)}function c(l,h){let u=0,d=0,p=0,m=0,_=0,g=h.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let v=l[f];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function bf(i){let t=new gv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function xv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bf(i),t.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function yv(i,t,e){let n=new lr,s=new ot,r=new ot,o=new De,a=new gr({depthPacking:lc}),c=new Ja,l={},h=e.maxTextureSize,u={[ri]:Ze,[Ze]:ri,[Yn]:Yn},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let f=this.type;this.render=function(E,A,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(li),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=f!==yi&&this.type===yi,V=f===yi&&this.type!==yi;for(let W=0,G=E.length;W<G;W++){let Q=E[W],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let dt=Y.getFrameExtents();if(s.multiply(dt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,Y.mapSize.y=r.y)),Y.map===null||B===!0||V===!0){let Dt=this.type!==yi?{minFilter:Cn,magFilter:Cn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new sn(s.x,s.y,Dt),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Rt=Y.getViewportCount();for(let Dt=0;Dt<Rt;Dt++){let Zt=Y.getViewport(Dt);o.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),D.viewport(o),Y.updateMatrices(Q,Dt),n=Y.getFrustum(),x(A,w,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===yi&&S(Y,w),Y.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(y,M,I)};function S(E,A){let w=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new sn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,w,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,w,p,_,null)}function v(E,A,w,y){let M=null,I=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=w.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=M.uuid,B=A.uuid,V=l[D];V===void 0&&(V={},l[D]=V);let W=V[B];W===void 0&&(W=M.clone(),V[B]=W,A.addEventListener("dispose",b)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,y===yi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=w}return M}function x(E,A,w,y,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===yi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let B=t.update(E),V=E.material;if(Array.isArray(V)){let W=B.groups;for(let G=0,Q=W.length;G<Q;G++){let Y=W[G],dt=V[Y.materialIndex];if(dt&&dt.visible){let Rt=v(E,dt,y,M);E.onBeforeShadow(i,E,A,w,B,Rt,Y),i.renderBufferDirect(w,null,B,Rt,E,Y),E.onAfterShadow(i,E,A,w,B,Rt,Y)}}}else if(V.visible){let W=v(E,V,y,M);E.onBeforeShadow(i,E,A,w,B,W,null),i.renderBufferDirect(w,null,B,W,E,null),E.onAfterShadow(i,E,A,w,B,W,null)}}let D=E.children;for(let B=0,V=D.length;B<V;B++)x(D[B],A,w,y,M)}function b(E){E.target.removeEventListener("dispose",b);for(let w in l){let y=l[w],M=E.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var Mv={[hl]:ul,[dl]:ml,[fl]:gl,[_s]:pl,[ul]:hl,[ml]:dl,[gl]:fl,[pl]:_s};function bv(i,t){function e(){let z=!1,mt=new De,Tt=null,Ft=new De(0,0,0,0);return{setMask:function(ft){Tt!==ft&&!z&&(i.colorMask(ft,ft,ft,ft),Tt=ft)},setLocked:function(ft){z=ft},setClear:function(ft,rt,Gt,ie,Le){Le===!0&&(ft*=ie,rt*=ie,Gt*=ie),mt.set(ft,rt,Gt,ie),Ft.equals(mt)===!1&&(i.clearColor(ft,rt,Gt,ie),Ft.copy(mt))},reset:function(){z=!1,Tt=null,Ft.set(-1,0,0,0)}}}function n(){let z=!1,mt=!1,Tt=null,Ft=null,ft=null;return{setReversed:function(rt){if(mt!==rt){let Gt=t.get("EXT_clip_control");rt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),mt=rt;let ie=ft;ft=null,this.setClear(ie)}},getReversed:function(){return mt},setTest:function(rt){rt?ht(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(rt){Tt!==rt&&!z&&(i.depthMask(rt),Tt=rt)},setFunc:function(rt){if(mt&&(rt=Mv[rt]),Ft!==rt){switch(rt){case hl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=rt}},setLocked:function(rt){z=rt},setClear:function(rt){ft!==rt&&(mt&&(rt=1-rt),i.clearDepth(rt),ft=rt)},reset:function(){z=!1,Tt=null,Ft=null,ft=null,mt=!1}}}function s(){let z=!1,mt=null,Tt=null,Ft=null,ft=null,rt=null,Gt=null,ie=null,Le=null;return{setTest:function(we){z||(we?ht(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(we){mt!==we&&!z&&(i.stencilMask(we),mt=we)},setFunc:function(we,ti,Un){(Tt!==we||Ft!==ti||ft!==Un)&&(i.stencilFunc(we,ti,Un),Tt=we,Ft=ti,ft=Un)},setOp:function(we,ti,Un){(rt!==we||Gt!==ti||ie!==Un)&&(i.stencilOp(we,ti,Un),rt=we,Gt=ti,ie=Un)},setLocked:function(we){z=we},setClear:function(we){Le!==we&&(i.clearStencil(we),Le=we)},reset:function(){z=!1,mt=null,Tt=null,Ft=null,ft=null,rt=null,Gt=null,ie=null,Le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,S=null,v=null,x=null,b=null,E=null,A=new xt(0,0,0),w=0,y=!1,M=null,I=null,D=null,B=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=Q>=2);let dt=null,Rt={},Dt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),fe=new De().fromArray(Dt),Se=new De().fromArray(Zt);function ge(z,mt,Tt,Ft){let ft=new Uint8Array(4),rt=i.createTexture();i.bindTexture(z,rt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Tt;Gt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(mt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return rt}let j={};j[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(_s),et(!1),tt(wh),ht(i.CULL_FACE),ct(li);function ht(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Pt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Xt(z,mt){return u[z]!==mt?(i.bindFramebuffer(z,mt),u[z]=mt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Nt(z,mt){let Tt=p,Ft=!1;if(z){Tt=d.get(mt),Tt===void 0&&(Tt=[],d.set(mt,Tt));let ft=z.textures;if(Tt.length!==ft.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,Gt=ft.length;rt<Gt;rt++)Tt[rt]=i.COLOR_ATTACHMENT0+rt;Tt.length=ft.length,Ft=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(Tt)}function ae(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let _e={[Ji]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};_e[_d]=i.MIN,_e[vd]=i.MAX;let U={[yd]:i.ZERO,[Md]:i.ONE,[bd]:i.SRC_COLOR,[Da]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(z,mt,Tt,Ft,ft,rt,Gt,ie,Le,we){if(z===li){_===!0&&(Pt(i.BLEND),_=!1);return}if(_===!1&&(ht(i.BLEND),_=!0),z!==md){if(z!==g||we!==y){if((f!==Ji||x!==Ji)&&(i.blendEquation(i.FUNC_ADD),f=Ji,x=Ji),we)switch(z){case Di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,v=null,b=null,E=null,A.set(0,0,0),w=0,g=z,y=we}return}ft=ft||mt,rt=rt||Tt,Gt=Gt||Ft,(mt!==f||ft!==x)&&(i.blendEquationSeparate(_e[mt],_e[ft]),f=mt,x=ft),(Tt!==S||Ft!==v||rt!==b||Gt!==E)&&(i.blendFuncSeparate(U[Tt],U[Ft],U[rt],U[Gt]),S=Tt,v=Ft,b=rt,E=Gt),(ie.equals(A)===!1||Le!==w)&&(i.blendColor(ie.r,ie.g,ie.b,Le),A.copy(ie),w=Le),g=z,y=!1}function st(z,mt){z.side===Yn?Pt(i.CULL_FACE):ht(i.CULL_FACE);let Tt=z.side===Ze;mt&&(Tt=!Tt),et(Tt),z.blending===Di&&z.transparent===!1?ct(li):ct(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ft=z.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function tt(z){z!==fd?(ht(i.CULL_FACE),z!==I&&(z===wh?i.cullFace(i.BACK):z===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),I=z}function St(z){z!==D&&(G&&i.lineWidth(z),D=z)}function ut(z,mt,Tt){z?(ht(i.POLYGON_OFFSET_FILL),(B!==mt||V!==Tt)&&(i.polygonOffset(mt,Tt),B=mt,V=Tt)):Pt(i.POLYGON_OFFSET_FILL)}function gt(z){z?ht(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function kt(z){z===void 0&&(z=i.TEXTURE0+W-1),dt!==z&&(i.activeTexture(z),dt=z)}function Kt(z,mt,Tt){Tt===void 0&&(dt===null?Tt=i.TEXTURE0+W-1:Tt=dt);let Ft=Rt[Tt];Ft===void 0&&(Ft={type:void 0,texture:void 0},Rt[Tt]=Ft),(Ft.type!==z||Ft.texture!==mt)&&(dt!==Tt&&(i.activeTexture(Tt),dt=Tt),i.bindTexture(z,mt||j[z]),Ft.type=z,Ft.texture=mt)}function P(){let z=Rt[dt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(z){fe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),fe.copy(z))}function Jt(z){Se.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Se.copy(z))}function qt(z,mt){let Tt=l.get(mt);Tt===void 0&&(Tt=new WeakMap,l.set(mt,Tt));let Ft=Tt.get(z);Ft===void 0&&(Ft=i.getUniformBlockIndex(mt,z.name),Tt.set(z,Ft))}function Lt(z,mt){let Ft=l.get(mt).get(z);c.get(mt)!==Ft&&(i.uniformBlockBinding(mt,Ft,z.__bindingPointIndex),c.set(mt,Ft))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},dt=null,Rt={},u={},d=new WeakMap,p=[],m=null,_=!1,g=null,f=null,S=null,v=null,x=null,b=null,E=null,A=new xt(0,0,0),w=0,y=!1,M=null,I=null,D=null,B=null,V=null,fe.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Pt,bindFramebuffer:Xt,drawBuffers:Nt,useProgram:ae,setBlending:ct,setMaterial:st,setFlipSided:et,setCullFace:tt,setLineWidth:St,setPolygonOffset:ut,setScissorTest:gt,activeTexture:kt,bindTexture:Kt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Vt,texImage3D:pt,updateUBOMapping:qt,uniformBlockBinding:Lt,texStorage2D:bt,texStorage3D:Ht,texSubImage2D:K,texSubImage3D:lt,compressedTexSubImage2D:J,compressedTexSubImage3D:zt,scissor:It,viewport:Jt,reset:Qt}}function Sv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return p?new OffscreenCanvas(P,T):uo("canvas")}function _(P,T,H){let K=1,lt=Kt(P);if((lt.width>H||lt.height>H)&&(K=H/Math.max(lt.width,lt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor(K*lt.width),zt=Math.floor(K*lt.height);u===void 0&&(u=m(J,zt));let bt=T?m(J,zt):u;return bt.width=J,bt.height=zt,bt.getContext("2d").drawImage(P,0,0,J,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+J+"x"+zt+")."),bt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function g(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,T,H,K,lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=T;if(T===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),T===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let zt=lt?co:be.getTransfer(K);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=zt===Ie?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(P,T){let H;return P?T===null||T===ss||T===yr?H=i.DEPTH24_STENCIL8:T===hi?H=i.DEPTH32F_STENCIL8:T===vr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ss||T===yr?H=i.DEPTH_COMPONENT24:T===hi?H=i.DEPTH_COMPONENT32F:T===vr&&(H=i.DEPTH_COMPONENT16),H}function b(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Cn&&P.minFilter!==oi?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){let T=P.target;T.removeEventListener("dispose",E),w(T),T.isVideoTexture&&h.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),M(T)}function w(P){let T=n.get(P);if(T.__webglInit===void 0)return;let H=P.source,K=d.get(H);if(K){let lt=K[T.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&y(P),Object.keys(K).length===0&&d.delete(H)}n.remove(P)}function y(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let H=P.source,K=d.get(H);delete K[T.__cacheKey],o.memory.textures--}function M(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let lt=0;lt<T.__webglFramebuffer[K].length;lt++)i.deleteFramebuffer(T.__webglFramebuffer[K][lt]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=P.textures;for(let K=0,lt=H.length;K<lt;K++){let J=n.get(H[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(P)}let I=0;function D(){I=0}function B(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function V(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function W(P,T){let H=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function G(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){j(H,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Q(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){j(H,P,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function Y(P,T){let H=n.get(P);if(P.version>0&&H.__version!==P.version){ht(H,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let dt={[ji]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},Rt={[Cn]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[Wo]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},Dt={[Bd]:i.NEVER,[Wd]:i.ALWAYS,[zd]:i.LESS,[Fh]:i.LEQUAL,[kd]:i.EQUAL,[Gd]:i.GEQUAL,[Hd]:i.GREATER,[Vd]:i.NOTEQUAL};function Zt(P,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===oi||T.magFilter===Tl||T.magFilter===Wo||T.magFilter===is||T.minFilter===oi||T.minFilter===Tl||T.minFilter===Wo||T.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,dt[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,dt[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,dt[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Rt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Rt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Cn||T.minFilter!==Wo&&T.minFilter!==is||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function fe(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));let K=T.source,lt=d.get(K);lt===void 0&&(lt={},d.set(K,lt));let J=V(T);if(J!==P.__cacheKey){lt[J]===void 0&&(lt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),lt[J].usedTimes++;let zt=lt[P.__cacheKey];zt!==void 0&&(lt[P.__cacheKey].usedTimes--,zt.usedTimes===0&&y(T)),P.__cacheKey=J,P.__webglTexture=lt[J].texture}return H}function Se(P,T,H){return Math.floor(Math.floor(P/H)/T)}function ge(P,T,H,K){let J=P.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,K,T.data);else{J.sort((pt,It)=>pt.start-It.start);let zt=0;for(let pt=1;pt<J.length;pt++){let It=J[zt],Jt=J[pt],qt=It.start+It.count,Lt=Se(Jt.start,T.width,4),Qt=Se(It.start,T.width,4);Jt.start<=qt+1&&Lt===Qt&&Se(Jt.start+Jt.count-1,T.width,4)===Lt?It.count=Math.max(It.count,Jt.start+Jt.count-It.start):(++zt,J[zt]=Jt)}J.length=zt+1;let bt=i.getParameter(i.UNPACK_ROW_LENGTH),Ht=i.getParameter(i.UNPACK_SKIP_PIXELS),Vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let pt=0,It=J.length;pt<It;pt++){let Jt=J[pt],qt=Math.floor(Jt.start/4),Lt=Math.ceil(Jt.count/4),Qt=qt%T.width,z=Math.floor(qt/T.width),mt=Lt,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Qt,z,mt,Tt,H,K,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function j(P,T,H){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let lt=fe(P,T),J=T.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+H);let zt=n.get(J);if(J.version!==zt.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);let bt=be.getPrimaries(be.workingColorSpace),Ht=T.colorSpace===zi?null:be.getPrimaries(T.colorSpace),Vt=T.colorSpace===zi||bt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let pt=_(T.image,!1,s.maxTextureSize);pt=kt(T,pt);let It=r.convert(T.format,T.colorSpace),Jt=r.convert(T.type),qt=v(T.internalFormat,It,Jt,T.colorSpace,T.isVideoTexture);Zt(K,T);let Lt,Qt=T.mipmaps,z=T.isVideoTexture!==!0,mt=zt.__version===void 0||lt===!0,Tt=J.dataReady,Ft=b(T,pt);if(T.isDepthTexture)qt=x(T.format===Mr,T.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,qt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,qt,pt.width,pt.height,0,It,Jt,null));else if(T.isDataTexture)if(Qt.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,Ft,qt,Qt[0].width,Qt[0].height);for(let ft=0,rt=Qt.length;ft<rt;ft++)Lt=Qt[ft],z?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Lt.width,Lt.height,It,Jt,Lt.data):e.texImage2D(i.TEXTURE_2D,ft,qt,Lt.width,Lt.height,0,It,Jt,Lt.data);T.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,Ft,qt,pt.width,pt.height),Tt&&ge(T,pt,It,Jt)):e.texImage2D(i.TEXTURE_2D,0,qt,pt.width,pt.height,0,It,Jt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,qt,Qt[0].width,Qt[0].height,pt.depth);for(let ft=0,rt=Qt.length;ft<rt;ft++)if(Lt=Qt[ft],T.format!==Zn)if(It!==null)if(z){if(Tt)if(T.layerUpdates.size>0){let Gt=Wh(Lt.width,Lt.height,T.format,T.type);for(let ie of T.layerUpdates){let Le=Lt.data.subarray(ie*Gt/Lt.data.BYTES_PER_ELEMENT,(ie+1)*Gt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,ie,Lt.width,Lt.height,1,It,Le)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Lt.width,Lt.height,pt.depth,It,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,qt,Lt.width,Lt.height,pt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Lt.width,Lt.height,pt.depth,It,Jt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,qt,Lt.width,Lt.height,pt.depth,0,It,Jt,Lt.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,Ft,qt,Qt[0].width,Qt[0].height);for(let ft=0,rt=Qt.length;ft<rt;ft++)Lt=Qt[ft],T.format!==Zn?It!==null?z?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Lt.width,Lt.height,It,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,qt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Lt.width,Lt.height,It,Jt,Lt.data):e.texImage2D(i.TEXTURE_2D,ft,qt,Lt.width,Lt.height,0,It,Jt,Lt.data)}else if(T.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,qt,pt.width,pt.height,pt.depth),Tt)if(T.layerUpdates.size>0){let ft=Wh(pt.width,pt.height,T.format,T.type);for(let rt of T.layerUpdates){let Gt=pt.data.subarray(rt*ft/pt.data.BYTES_PER_ELEMENT,(rt+1)*ft/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,pt.width,pt.height,1,It,Jt,Gt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,It,Jt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,pt.width,pt.height,pt.depth,0,It,Jt,pt.data);else if(T.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,Ft,qt,pt.width,pt.height,pt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,It,Jt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,qt,pt.width,pt.height,pt.depth,0,It,Jt,pt.data);else if(T.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,Ft,qt,pt.width,pt.height);else{let ft=pt.width,rt=pt.height;for(let Gt=0;Gt<Ft;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,qt,ft,rt,0,It,Jt,null),ft>>=1,rt>>=1}}else if(Qt.length>0){if(z&&mt){let ft=Kt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Ft,qt,ft.width,ft.height)}for(let ft=0,rt=Qt.length;ft<rt;ft++)Lt=Qt[ft],z?Tt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,It,Jt,Lt):e.texImage2D(i.TEXTURE_2D,ft,qt,It,Jt,Lt);T.generateMipmaps=!1}else if(z){if(mt){let ft=Kt(pt);e.texStorage2D(i.TEXTURE_2D,Ft,qt,ft.width,ft.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Jt,pt)}else e.texImage2D(i.TEXTURE_2D,0,qt,It,Jt,pt);g(T)&&f(K),zt.__version=J.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ht(P,T,H){if(T.image.length!==6)return;let K=fe(P,T),lt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let J=n.get(lt);if(lt.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+H);let zt=be.getPrimaries(be.workingColorSpace),bt=T.colorSpace===zi?null:be.getPrimaries(T.colorSpace),Ht=T.colorSpace===zi||zt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Vt=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,It=[];for(let rt=0;rt<6;rt++)!Vt&&!pt?It[rt]=_(T.image[rt],!0,s.maxCubemapSize):It[rt]=pt?T.image[rt].image:T.image[rt],It[rt]=kt(T,It[rt]);let Jt=It[0],qt=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),Qt=v(T.internalFormat,qt,Lt,T.colorSpace),z=T.isVideoTexture!==!0,mt=J.__version===void 0||K===!0,Tt=lt.dataReady,Ft=b(T,Jt);Zt(i.TEXTURE_CUBE_MAP,T);let ft;if(Vt){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Qt,Jt.width,Jt.height);for(let rt=0;rt<6;rt++){ft=It[rt].mipmaps;for(let Gt=0;Gt<ft.length;Gt++){let ie=ft[Gt];T.format!==Zn?qt!==null?z?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt,0,0,ie.width,ie.height,qt,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt,Qt,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt,0,0,ie.width,ie.height,qt,Lt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt,Qt,ie.width,ie.height,0,qt,Lt,ie.data)}}}else{if(ft=T.mipmaps,z&&mt){ft.length>0&&Ft++;let rt=Kt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Qt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(pt){z?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,It[rt].width,It[rt].height,qt,Lt,It[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Qt,It[rt].width,It[rt].height,0,qt,Lt,It[rt].data);for(let Gt=0;Gt<ft.length;Gt++){let Le=ft[Gt].image[rt].image;z?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt+1,0,0,Le.width,Le.height,qt,Lt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt+1,Qt,Le.width,Le.height,0,qt,Lt,Le.data)}}else{z?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,qt,Lt,It[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Qt,qt,Lt,It[rt]);for(let Gt=0;Gt<ft.length;Gt++){let ie=ft[Gt];z?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt+1,0,0,qt,Lt,ie.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Gt+1,Qt,qt,Lt,ie.image[rt])}}}g(T)&&f(i.TEXTURE_CUBE_MAP),J.__version=lt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Pt(P,T,H,K,lt,J){let zt=r.convert(H.format,H.colorSpace),bt=r.convert(H.type),Ht=v(H.internalFormat,zt,bt,H.colorSpace),Vt=n.get(T),pt=n.get(H);if(pt.__renderTarget=T,!Vt.__hasExternalTextures){let It=Math.max(1,T.width>>J),Jt=Math.max(1,T.height>>J);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,J,Ht,It,Jt,T.depth,0,zt,bt,null):e.texImage2D(lt,J,Ht,It,Jt,0,zt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ut(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,lt,pt.__webglTexture,0,St(T)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,lt,pt.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let K=T.depthTexture,lt=K&&K.isDepthTexture?K.type:null,J=x(T.stencilBuffer,lt),zt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=St(T);ut(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,J,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,P)}else{let K=T.textures;for(let lt=0;lt<K.length;lt++){let J=K[lt],zt=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),Ht=v(J.internalFormat,zt,bt,J.colorSpace),Vt=St(T);H&&ut(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Ht,T.width,T.height):ut(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,Ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let lt=K.__webglTexture,J=St(T);if(T.depthTexture.format===nr)ut(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(T.depthTexture.format===Mr)ut(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function ae(P){let T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",lt)};K.addEventListener("dispose",lt),T.__depthDisposeCallback=lt}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?Nt(T.__webglFramebuffer[0],P):Nt(T.__webglFramebuffer,P)}else if(H){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),Xt(T.__webglDepthbuffer[K],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,J)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Xt(T.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(P,T,H){let K=n.get(P);T!==void 0&&Pt(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ae(P)}function U(P){let T=P.texture,H=n.get(P),K=n.get(T);P.addEventListener("dispose",A);let lt=P.textures,J=P.isWebGLCubeRenderTarget===!0,zt=lt.length>1;if(zt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[bt]=[];for(let Ht=0;Ht<T.mipmaps.length;Ht++)H.__webglFramebuffer[bt][Ht]=i.createFramebuffer()}else H.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let bt=0;bt<T.mipmaps.length;bt++)H.__webglFramebuffer[bt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(zt)for(let bt=0,Ht=lt.length;bt<Ht;bt++){let Vt=n.get(lt[bt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ut(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let bt=0;bt<lt.length;bt++){let Ht=lt[bt];H.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[bt]);let Vt=r.convert(Ht.format,Ht.colorSpace),pt=r.convert(Ht.type),It=v(Ht.internalFormat,Vt,pt,Ht.colorSpace,P.isXRRenderTarget===!0),Jt=St(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,It,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,H.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,T);for(let bt=0;bt<6;bt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ht=0;Ht<T.mipmaps.length;Ht++)Pt(H.__webglFramebuffer[bt][Ht],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ht);else Pt(H.__webglFramebuffer[bt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(T)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let bt=0,Ht=lt.length;bt<Ht;bt++){let Vt=lt[bt],pt=n.get(Vt),It=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(It=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,pt.__webglTexture),Zt(It,Vt),Pt(H.__webglFramebuffer,P,Vt,i.COLOR_ATTACHMENT0+bt,It,0),g(Vt)&&f(It)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,K.__webglTexture),Zt(bt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ht=0;Ht<T.mipmaps.length;Ht++)Pt(H.__webglFramebuffer[Ht],P,T,i.COLOR_ATTACHMENT0,bt,Ht);else Pt(H.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,bt,0);g(T)&&f(bt),e.unbindTexture()}P.depthBuffer&&ae(P)}function ct(P){let T=P.textures;for(let H=0,K=T.length;H<K;H++){let lt=T[H];if(g(lt)){let J=S(P),zt=n.get(lt).__webglTexture;e.bindTexture(J,zt),f(J),e.unbindTexture()}}}let st=[],et=[];function tt(P){if(P.samples>0){if(ut(P)===!1){let T=P.textures,H=P.width,K=P.height,lt=i.COLOR_BUFFER_BIT,J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(P),bt=T.length>1;if(bt)for(let Vt=0;Vt<T.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Ht=P.texture.mipmaps;Ht&&Ht.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Vt=0;Vt<T.length;Vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Vt]);let pt=n.get(T[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,lt,i.NEAREST),c===!0&&(st.length=0,et.length=0,st.push(i.COLOR_ATTACHMENT0+Vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(st.push(J),et.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Vt=0;Vt<T.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Vt]);let pt=n.get(T[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function St(P){return Math.min(s.maxSamples,P.samples)}function ut(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function gt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function kt(P,T){let H=P.colorSpace,K=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==vs&&H!==zi&&(be.getTransfer(H)===Ie?(K!==Zn||lt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=Y,this.rebindTextures=_e,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ut}function wv(i,t){function e(n,s=zi){let r,o=be.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ih)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===ss)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===Zn)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===Mr)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===$o||n===Xo||n===qo||n===Yo)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Nl||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hl||n===Vl||n===Gl||n===Wl||n===$l||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Ev,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",g=new iu,f={},S=e.getContextAttributes(),v=null,x=null,b=[],E=[],A=new ot,w=null,y=new Xe;y.viewport=new De;let M=new Xe;M.viewport=new De;let I=[y,M],D=new ll,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=b[j];return ht===void 0&&(ht=new or,b[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=b[j];return ht===void 0&&(ht=new or,b[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=b[j];return ht===void 0&&(ht=new or,b[j]=ht),ht.getHandSpace()};function W(j){let ht=E.indexOf(j.inputSource);if(ht===-1)return;let Pt=b[ht];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,l||o),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<b.length;j++){let ht=E[j];ht!==null&&(E[j]=null,b[j].disconnect(ht))}B=null,V=null,g.reset();for(let j in f)delete f[j];t.setRenderTarget(v),p=null,d=null,u=null,s=null,x=null,ge.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Xt=null,Nt=null;S.depth&&(Nt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=S.stencil?Mr:nr,Xt=S.stencil?yr:ss);let ae={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ae),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new sn(d.textureWidth,d.textureHeight,{format:Zn,type:ci,depthTexture:new Mo(d.textureWidth,d.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new sn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(j){for(let ht=0;ht<j.removed.length;ht++){let Pt=j.removed[ht],Xt=E.indexOf(Pt);Xt>=0&&(E[Xt]=null,b[Xt].disconnect(Pt))}for(let ht=0;ht<j.added.length;ht++){let Pt=j.added[ht],Xt=E.indexOf(Pt);if(Xt===-1){for(let ae=0;ae<b.length;ae++)if(ae>=E.length){E.push(Pt),Xt=ae;break}else if(E[ae]===null){E[ae]=Pt,Xt=ae;break}if(Xt===-1)break}let Nt=b[Xt];Nt&&Nt.connect(Pt)}}let Y=new L,dt=new L;function Rt(j,ht,Pt){Y.setFromMatrixPosition(ht.matrixWorld),dt.setFromMatrixPosition(Pt.matrixWorld);let Xt=Y.distanceTo(dt),Nt=ht.projectionMatrix.elements,ae=Pt.projectionMatrix.elements,_e=Nt[14]/(Nt[10]-1),U=Nt[14]/(Nt[10]+1),ct=(Nt[9]+1)/Nt[5],st=(Nt[9]-1)/Nt[5],et=(Nt[8]-1)/Nt[0],tt=(ae[8]+1)/ae[0],St=_e*et,ut=_e*tt,gt=Xt/(-et+tt),kt=gt*-et;if(ht.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(kt),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Nt[10]===-1)j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Kt=_e+gt,P=U+gt,T=St-kt,H=ut+(Xt-kt),K=ct*U/P*Kt,lt=st*U/P*Kt;j.projectionMatrix.makePerspective(T,H,K,lt,Kt,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Dt(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,Pt=j.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),D.near=M.near=y.near=ht,D.far=M.far=y.far=Pt,(B!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,V=D.far),D.layers.mask=j.layers.mask|6,y.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let Xt=j.parent,Nt=D.cameras;Dt(D,Xt);for(let ae=0;ae<Nt.length;ae++)Dt(Nt[ae],Xt);Nt.length===2?Rt(D,y,M):D.projectionMatrix.copy(y.projectionMatrix),Zt(j,D,Xt)};function Zt(j,ht,Pt){Pt===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ir*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return f[j]};let fe=null;function Se(j,ht){if(h=ht.getViewerPose(l||o),m=ht,h!==null){let Pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Xt=!1;Pt.length!==D.cameras.length&&(D.cameras.length=0,Xt=!0);for(let U=0;U<Pt.length;U++){let ct=Pt[U],st=null;if(p!==null)st=p.getViewport(ct);else{let tt=u.getViewSubImage(d,ct);st=tt.viewport,U===0&&(t.setRenderTargetTextures(x,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(x))}let et=I[U];et===void 0&&(et=new Xe,et.layers.enable(U),et.viewport=new De,I[U]=et),et.matrix.fromArray(ct.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ct.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(st.x,st.y,st.width,st.height),U===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Xt===!0&&D.cameras.push(et)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let U=u.getDepthInformation(Pt[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(Nt&&Nt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<Pt.length;U++){let ct=Pt[U].camera;if(ct){let st=f[ct];st||(st=new bo,f[ct]=st);let et=u.getCameraImage(ct);st.sourceTexture=et}}}}for(let Pt=0;Pt<b.length;Pt++){let Xt=E[Pt],Nt=b[Pt];Xt!==null&&Nt!==void 0&&Nt.update(Xt,ht,l||o)}fe&&fe(j,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let ge=new Sf;ge.setAnimationLoop(Se),this.setAnimationLoop=function(j){fe=j},this.dispose=function(){}}},Ls=new gn,Av=new Te;function Rv(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,kh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,S,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,S,v):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ze&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ze&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=t.get(f),v=S.envMap,x=S.envMapRotation;v&&(g.envMap.value=v,Ls.copy(x),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Ls)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,S,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=v*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,S){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let S=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){let x=v.program;n.uniformBlockBinding(S,x)}function l(S,v){let x=s[S.id];x===void 0&&(m(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",g));let b=v.program;n.updateUBOMapping(S,b);let E=t.render.frame;r[S.id]!==E&&(d(S),r[S.id]=E)}function h(S){let v=u();S.__bindingPointIndex=v;let x=i.createBuffer(),b=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=s[S.id],x=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=x.length;E<A;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,M=w.length;y<M;y++){let I=w[y];if(p(I,E,y,b)===!0){let D=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],V=0;for(let W=0;W<B.length;W++){let G=B[W],Q=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,D+V,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,v,x,b){let E=S.value,A=v+"_"+x;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{let w=b[A];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return b[A]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function m(S){let v=S.uniforms,x=0,b=16;for(let A=0,w=v.length;A<w;A++){let y=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,I=y.length;M<I;M++){let D=y[M],B=Array.isArray(D.value)?D.value:[D.value];for(let V=0,W=B.length;V<W;V++){let G=B[V],Q=_(G),Y=x%b,dt=Y%Q.boundary,Rt=Y+dt;x+=dt,Rt!==0&&b-Rt<Q.storage&&(x+=b-Rt),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=Q.storage}}}let E=x%b;return E>0&&(x+=b-E),S.__size=x,S.__cache={},this}function _(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function g(S){let v=S.target;v.removeEventListener("dispose",g);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var fc=class{constructor(t={}){let{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,f=null,S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=ln;let E=0,A=0,w=null,y=-1,M=null,I=new De,D=new De,B=null,V=new xt(0),W=0,G=e.width,Q=e.height,Y=1,dt=null,Rt=null,Dt=new De(0,0,G,Q),Zt=new De(0,0,G,Q),fe=!1,Se=new lr,ge=!1,j=!1,ht=new Te,Pt=new L,Xt=new De,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function _e(){return w===null?Y:1}let U=n;function ct(R,F){return e.getContext(R,F)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){let F="webgl2";if(U=ct(F,R),U===null)throw ct(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let st,et,tt,St,ut,gt,kt,Kt,P,T,H,K,lt,J,zt,bt,Ht,Vt,pt,It,Jt,qt,Lt,Qt;function z(){st=new qx(U),st.init(),qt=new wv(U,st),et=new kx(U,st,t,qt),tt=new bv(U,st),et.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),St=new Kx(U),ut=new cv,gt=new Sv(U,st,tt,ut,et,qt,St),kt=new Vx(x),Kt=new Xx(x),P=new n0(U),Lt=new Bx(U,P),T=new Yx(U,P,St,Lt),H=new jx(U,T,P,St),pt=new Jx(U,et,gt),bt=new Hx(ut),K=new lv(x,kt,Kt,st,et,Lt,bt),lt=new Rv(x,ut),J=new uv,zt=new xv(st),Vt=new Ox(x,kt,Kt,tt,H,p,c),Ht=new yv(x,H,et),Qt=new Cv(U,St,et,tt),It=new zx(U,st,St),Jt=new Zx(U,st,St),St.programs=K.programs,x.capabilities=et,x.extensions=st,x.properties=ut,x.renderLists=J,x.shadowMap=Ht,x.state=tt,x.info=St}z();let mt=new su(x,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(G,Q,!1))},this.getSize=function(R){return R.set(G,Q)},this.setSize=function(R,F,q=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,Q=F,e.width=Math.floor(R*Y),e.height=Math.floor(F*Y),q===!0&&(e.style.width=R+"px",e.style.height=F+"px"),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(G*Y,Q*Y).floor()},this.setDrawingBufferSize=function(R,F,q){G=R,Q=F,Y=q,e.width=Math.floor(R*q),e.height=Math.floor(F*q),this.setViewport(0,0,R,F)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Dt)},this.setViewport=function(R,F,q,$){R.isVector4?Dt.set(R.x,R.y,R.z,R.w):Dt.set(R,F,q,$),tt.viewport(I.copy(Dt).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(Zt)},this.setScissor=function(R,F,q,$){R.isVector4?Zt.set(R.x,R.y,R.z,R.w):Zt.set(R,F,q,$),tt.scissor(D.copy(Zt).multiplyScalar(Y).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){tt.setScissorTest(fe=R)},this.setOpaqueSort=function(R){dt=R},this.setTransparentSort=function(R){Rt=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,q=!0){let $=0;if(R){let N=!1;if(w!==null){let nt=w.texture.format;N=nt===Dl||nt===Ll||nt===Pl}if(N){let nt=w.texture.type,yt=nt===ci||nt===ss||nt===vr||nt===yr||nt===Rl||nt===Cl,At=Vt.getClearColor(),wt=Vt.getClearAlpha(),Wt=At.r,Et=At.g,Bt=At.b;yt?(m[0]=Wt,m[1]=Et,m[2]=Bt,m[3]=wt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Wt,_[1]=Et,_[2]=Bt,_[3]=wt,U.clearBufferiv(U.COLOR,0,_))}else $|=U.COLOR_BUFFER_BIT}F&&($|=U.DEPTH_BUFFER_BIT),q&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Vt.dispose(),J.dispose(),zt.dispose(),ut.dispose(),kt.dispose(),Kt.dispose(),H.dispose(),Lt.dispose(),Qt.dispose(),K.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Un),mt.removeEventListener("sessionend",Xr),pi.stop()};function Tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=St.autoReset,F=Ht.enabled,q=Ht.autoUpdate,$=Ht.needsUpdate,N=Ht.type;z(),St.autoReset=R,Ht.enabled=F,Ht.autoUpdate=q,Ht.needsUpdate=$,Ht.type=N}function ft(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function rt(R){let F=R.target;F.removeEventListener("dispose",rt),Gt(F)}function Gt(R){ie(R),ut.remove(R)}function ie(R){let F=ut.get(R).programs;F!==void 0&&(F.forEach(function(q){K.releaseProgram(q)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,q,$,N,nt){F===null&&(F=Nt);let yt=N.isMesh&&N.matrixWorld.determinant()<0,At=Z(R,F,q,$,N);tt.setMaterial($,yt);let wt=q.index,Wt=1;if($.wireframe===!0){if(wt=T.getWireframeAttribute(q),wt===void 0)return;Wt=2}let Et=q.drawRange,Bt=q.attributes.position,re=Et.start*Wt,ve=(Et.start+Et.count)*Wt;nt!==null&&(re=Math.max(re,nt.start*Wt),ve=Math.min(ve,(nt.start+nt.count)*Wt)),wt!==null?(re=Math.max(re,0),ve=Math.min(ve,wt.count)):Bt!=null&&(re=Math.max(re,0),ve=Math.min(ve,Bt.count));let Fe=ve-re;if(Fe<0||Fe===1/0)return;Lt.setup(N,$,At,q,wt);let Ce,he=It;if(wt!==null&&(Ce=P.get(wt),he=Jt,he.setIndex(Ce)),N.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*_e()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if(N.isLine){let $t=$.linewidth;$t===void 0&&($t=1),tt.setLineWidth($t*_e()),N.isLineSegments?he.setMode(U.LINES):N.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else N.isPoints?he.setMode(U.POINTS):N.isSprite&&he.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))he.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let $t=N._multiDrawStarts,ye=N._multiDrawCounts,pe=N._multiDrawCount,fn=wt?P.get(wt).bytesPerElement:1,mi=ut.get($).currentProgram.getUniforms();for(let Nn=0;Nn<pe;Nn++)mi.setValue(U,"_gl_DrawID",Nn),he.render($t[Nn]/fn,ye[Nn])}else if(N.isInstancedMesh)he.renderInstances(re,Fe,N.count);else if(q.isInstancedBufferGeometry){let $t=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ye=Math.min(q.instanceCount,$t);he.renderInstances(re,Fe,ye)}else he.render(re,Fe)};function Le(R,F,q){R.transparent===!0&&R.side===Yn&&R.forceSinglePass===!1?(R.side=Ze,R.needsUpdate=!0,k(R,F,q),R.side=ri,R.needsUpdate=!0,k(R,F,q),R.side=Yn):k(R,F,q)}this.compile=function(R,F,q=null){q===null&&(q=R),f=zt.get(q),f.init(F),v.push(f),q.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),R!==q&&R.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let $=new Set;return R.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let nt=N.material;if(nt)if(Array.isArray(nt))for(let yt=0;yt<nt.length;yt++){let At=nt[yt];Le(At,q,N),$.add(At)}else Le(nt,q,N),$.add(nt)}),f=v.pop(),$},this.compileAsync=function(R,F,q=null){let $=this.compile(R,F,q);return new Promise(N=>{function nt(){if($.forEach(function(yt){ut.get(yt).currentProgram.isReady()&&$.delete(yt)}),$.size===0){N(R);return}setTimeout(nt,10)}st.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let we=null;function ti(R){we&&we(R)}function Un(){pi.stop()}function Xr(){pi.start()}let pi=new Sf;pi.setAnimationLoop(ti),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(R){we=R,mt.setAnimationLoop(R),R===null?pi.stop():pi.start()},mt.addEventListener("sessionstart",Un),mt.addEventListener("sessionend",Xr),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(F),F=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,F,w),f=zt.get(R,v.length),f.init(F),v.push(f),ht.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Se.setFromProjectionMatrix(ht,si,F.reversedDepth),j=this.localClippingEnabled,ge=bt.init(this.clippingPlanes,j),g=J.get(R,S.length),g.init(),S.push(g),mt.enabled===!0&&mt.isPresenting===!0){let nt=x.xr.getDepthSensingMesh();nt!==null&&ks(nt,F,-1/0,x.sortObjects)}ks(R,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(dt,Rt),ae=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ae&&Vt.addToRenderList(g,R),this.info.render.frame++,ge===!0&&bt.beginShadows();let q=f.state.shadowsArray;Ht.render(q,R,F),ge===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,N=g.transmissive;if(f.setupLights(),F.isArrayCamera){let nt=F.cameras;if(N.length>0)for(let yt=0,At=nt.length;yt<At;yt++){let wt=nt[yt];aa($,N,R,wt)}ae&&Vt.render(R);for(let yt=0,At=nt.length;yt<At;yt++){let wt=nt[yt];qr(g,R,wt,wt.viewport)}}else N.length>0&&aa($,N,R,F),ae&&Vt.render(R),qr(g,R,F);w!==null&&A===0&&(gt.updateMultisampleRenderTarget(w),gt.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(x,R,F),Lt.resetDefaultState(),y=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],ge===!0&&bt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function ks(R,F,q,$){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Se.intersectsSprite(R)){$&&Xt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);let yt=H.update(R),At=R.material;At.visible&&g.push(R,yt,At,q,Xt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Se.intersectsObject(R))){let yt=H.update(R),At=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xt.copy(R.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Xt.copy(yt.boundingSphere.center)),Xt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(At)){let wt=yt.groups;for(let Wt=0,Et=wt.length;Wt<Et;Wt++){let Bt=wt[Wt],re=At[Bt.materialIndex];re&&re.visible&&g.push(R,yt,re,q,Xt.z,Bt)}}else At.visible&&g.push(R,yt,At,q,Xt.z,null)}}let nt=R.children;for(let yt=0,At=nt.length;yt<At;yt++)ks(nt[yt],F,q,$)}function qr(R,F,q,$){let N=R.opaque,nt=R.transmissive,yt=R.transparent;f.setupLightsView(q),ge===!0&&bt.setGlobalState(x.clippingPlanes,q),$&&tt.viewport(I.copy($)),N.length>0&&hs(N,F,q),nt.length>0&&hs(nt,F,q),yt.length>0&&hs(yt,F,q),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function aa(R,F,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new sn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Pn:ci,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:be.workingColorSpace}));let nt=f.state.transmissionRenderTarget[$.id],yt=$.viewport||I;nt.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);let At=x.getRenderTarget(),wt=x.getActiveCubeFace(),Wt=x.getActiveMipmapLevel();x.setRenderTarget(nt),x.getClearColor(V),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),ae&&Vt.render(q);let Et=x.toneMapping;x.toneMapping=Bi;let Bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),ge===!0&&bt.setGlobalState(x.clippingPlanes,$),hs(R,q,$),gt.updateMultisampleRenderTarget(nt),gt.updateRenderTargetMipmap(nt),st.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ve=0,Fe=F.length;ve<Fe;ve++){let Ce=F[ve],he=Ce.object,$t=Ce.geometry,ye=Ce.material,pe=Ce.group;if(ye.side===Yn&&he.layers.test($.layers)){let fn=ye.side;ye.side=Ze,ye.needsUpdate=!0,C(he,q,$,$t,ye,pe),ye.side=fn,ye.needsUpdate=!0,re=!0}}re===!0&&(gt.updateMultisampleRenderTarget(nt),gt.updateRenderTargetMipmap(nt))}x.setRenderTarget(At,wt,Wt),x.setClearColor(V,W),Bt!==void 0&&($.viewport=Bt),x.toneMapping=Et}function hs(R,F,q){let $=F.isScene===!0?F.overrideMaterial:null;for(let N=0,nt=R.length;N<nt;N++){let yt=R[N],At=yt.object,wt=yt.geometry,Wt=yt.group,Et=yt.material;Et.allowOverride===!0&&$!==null&&(Et=$),At.layers.test(q.layers)&&C(At,F,q,wt,Et,Wt)}}function C(R,F,q,$,N,nt){R.onBeforeRender(x,F,q,$,N,nt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),N.onBeforeRender(x,F,q,$,R,nt),N.transparent===!0&&N.side===Yn&&N.forceSinglePass===!1?(N.side=Ze,N.needsUpdate=!0,x.renderBufferDirect(q,F,$,N,R,nt),N.side=ri,N.needsUpdate=!0,x.renderBufferDirect(q,F,$,N,R,nt),N.side=Yn):x.renderBufferDirect(q,F,$,N,R,nt),R.onAfterRender(x,F,q,$,N,nt)}function k(R,F,q){F.isScene!==!0&&(F=Nt);let $=ut.get(R),N=f.state.lights,nt=f.state.shadowsArray,yt=N.state.version,At=K.getParameters(R,N.state,nt,F,q),wt=K.getProgramCacheKey(At),Wt=$.programs;$.environment=R.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(R.isMeshStandardMaterial?Kt:kt).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",rt),Wt=new Map,$.programs=Wt);let Et=Wt.get(wt);if(Et!==void 0){if($.currentProgram===Et&&$.lightsStateVersion===yt)return O(R,At),Et}else At.uniforms=K.getUniforms(R),R.onBeforeCompile(At,x),Et=K.acquireProgram(At,wt),Wt.set(wt,Et),$.uniforms=At.uniforms;let Bt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=bt.uniform),O(R,At),$.needsLights=Ot(R),$.lightsStateVersion=yt,$.needsLights&&(Bt.ambientLightColor.value=N.state.ambient,Bt.lightProbe.value=N.state.probe,Bt.directionalLights.value=N.state.directional,Bt.directionalLightShadows.value=N.state.directionalShadow,Bt.spotLights.value=N.state.spot,Bt.spotLightShadows.value=N.state.spotShadow,Bt.rectAreaLights.value=N.state.rectArea,Bt.ltc_1.value=N.state.rectAreaLTC1,Bt.ltc_2.value=N.state.rectAreaLTC2,Bt.pointLights.value=N.state.point,Bt.pointLightShadows.value=N.state.pointShadow,Bt.hemisphereLights.value=N.state.hemi,Bt.directionalShadowMap.value=N.state.directionalShadowMap,Bt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Bt.spotShadowMap.value=N.state.spotShadowMap,Bt.spotLightMatrix.value=N.state.spotLightMatrix,Bt.spotLightMap.value=N.state.spotLightMap,Bt.pointShadowMap.value=N.state.pointShadowMap,Bt.pointShadowMatrix.value=N.state.pointShadowMatrix),$.currentProgram=Et,$.uniformsList=null,Et}function X(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=Er.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function O(R,F){let q=ut.get(R);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Z(R,F,q,$,N){F.isScene!==!0&&(F=Nt),gt.resetTextureUnits();let nt=F.fog,yt=$.isMeshStandardMaterial?F.environment:null,At=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:vs,wt=($.isMeshStandardMaterial?Kt:kt).get($.envMap||yt),Wt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Et=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,ve=!!q.morphAttributes.color,Fe=Bi;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Fe=x.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,he=Ce!==void 0?Ce.length:0,$t=ut.get($),ye=f.state.lights;if(ge===!0&&(j===!0||R!==M)){let Mn=R===M&&$.id===y;bt.setState($,R,Mn)}let pe=!1;$.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==ye.state.version||$t.outputColorSpace!==At||N.isBatchedMesh&&$t.batching===!1||!N.isBatchedMesh&&$t.batching===!0||N.isBatchedMesh&&$t.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&$t.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&$t.instancing===!1||!N.isInstancedMesh&&$t.instancing===!0||N.isSkinnedMesh&&$t.skinning===!1||!N.isSkinnedMesh&&$t.skinning===!0||N.isInstancedMesh&&$t.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&$t.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&$t.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&$t.instancingMorph===!1&&N.morphTexture!==null||$t.envMap!==wt||$.fog===!0&&$t.fog!==nt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==bt.numPlanes||$t.numIntersection!==bt.numIntersection)||$t.vertexAlphas!==Wt||$t.vertexTangents!==Et||$t.morphTargets!==Bt||$t.morphNormals!==re||$t.morphColors!==ve||$t.toneMapping!==Fe||$t.morphTargetsCount!==he)&&(pe=!0):(pe=!0,$t.__version=$.version);let fn=$t.currentProgram;pe===!0&&(fn=k($,F,N));let mi=!1,Nn=!1,Yr=!1,He=fn.getUniforms(),$n=$t.uniforms;if(tt.useProgram(fn.program)&&(mi=!0,Nn=!0,Yr=!0),$.id!==y&&(y=$.id,Nn=!0),mi||M!==R){tt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),He.setValue(U,"projectionMatrix",R.projectionMatrix),He.setValue(U,"viewMatrix",R.matrixWorldInverse);let Rn=He.map.cameraPosition;Rn!==void 0&&Rn.setValue(U,Pt.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&He.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&He.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Nn=!0,Yr=!0)}if(N.isSkinnedMesh){He.setOptional(U,N,"bindMatrix"),He.setOptional(U,N,"bindMatrixInverse");let Mn=N.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),He.setValue(U,"boneTexture",Mn.boneTexture,gt))}N.isBatchedMesh&&(He.setOptional(U,N,"batchingTexture"),He.setValue(U,"batchingTexture",N._matricesTexture,gt),He.setOptional(U,N,"batchingIdTexture"),He.setValue(U,"batchingIdTexture",N._indirectTexture,gt),He.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&He.setValue(U,"batchingColorTexture",N._colorsTexture,gt));let Xn=q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&pt.update(N,q,fn),(Nn||$t.receiveShadow!==N.receiveShadow)&&($t.receiveShadow=N.receiveShadow,He.setValue(U,"receiveShadow",N.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&($n.envMap.value=wt,$n.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&($n.envMapIntensity.value=F.environmentIntensity),Nn&&(He.setValue(U,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&vt($n,Yr),nt&&$.fog===!0&&lt.refreshFogUniforms($n,nt),lt.refreshMaterialUniforms($n,$,Y,Q,f.state.transmissionRenderTarget[R.id]),Er.upload(U,X($t),$n,gt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Er.upload(U,X($t),$n,gt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&He.setValue(U,"center",N.center),He.setValue(U,"modelViewMatrix",N.modelViewMatrix),He.setValue(U,"normalMatrix",N.normalMatrix),He.setValue(U,"modelMatrix",N.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Mn=$.uniformsGroups;for(let Rn=0,zc=Mn.length;Rn<zc;Rn++){let us=Mn[Rn];Qt.update(us,fn),Qt.bind(us,fn)}}return fn}function vt(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function Ot(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,F,q){let $=ut.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ut.get(R.texture).__webglTexture=F,ut.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let q=ut.get(R);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let ee=U.createFramebuffer();this.setRenderTarget=function(R,F=0,q=0){w=R,E=F,A=q;let $=!0,N=null,nt=!1,yt=!1;if(R){let wt=ut.get(R);if(wt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(wt.__webglFramebuffer===void 0)gt.setupRenderTarget(R);else if(wt.__hasExternalTextures)gt.rebindTextures(R,ut.get(R.texture).__webglTexture,ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Bt=R.depthTexture;if(wt.__boundDepthTexture!==Bt){if(Bt!==null&&ut.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);let Et=ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Et[F])?N=Et[F][q]:N=Et[F],nt=!0):R.samples>0&&gt.useMultisampledRTT(R)===!1?N=ut.get(R).__webglMultisampledFramebuffer:Array.isArray(Et)?N=Et[q]:N=Et,I.copy(R.viewport),D.copy(R.scissor),B=R.scissorTest}else I.copy(Dt).multiplyScalar(Y).floor(),D.copy(Zt).multiplyScalar(Y).floor(),B=fe;if(q!==0&&(N=ee),tt.bindFramebuffer(U.FRAMEBUFFER,N)&&$&&tt.drawBuffers(R,N),tt.viewport(I),tt.scissor(D),tt.setScissorTest(B),nt){let wt=ut.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,q)}else if(yt){let wt=F;for(let Wt=0;Wt<R.textures.length;Wt++){let Et=ut.get(R.textures[Wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Wt,Et.__webglTexture,q,wt)}}else if(R!==null&&q!==0){let wt=ut.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,q)}y=-1},this.readRenderTargetPixels=function(R,F,q,$,N,nt,yt,At=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){tt.bindFramebuffer(U.FRAMEBUFFER,wt);try{let Wt=R.textures[At],Et=Wt.format,Bt=Wt.type;if(!et.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-$&&q>=0&&q<=R.height-N&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+At),U.readPixels(F,q,$,N,qt.convert(Et),qt.convert(Bt),nt))}finally{let Wt=w!==null?ut.get(w).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,F,q,$,N,nt,yt,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt)if(F>=0&&F<=R.width-$&&q>=0&&q<=R.height-N){tt.bindFramebuffer(U.FRAMEBUFFER,wt);let Wt=R.textures[At],Et=Wt.format,Bt=Wt.type;if(!et.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,nt.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+At),U.readPixels(F,q,$,N,qt.convert(Et),qt.convert(Bt),0);let ve=w!==null?ut.get(w).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,ve);let Fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xd(U,Fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,nt),U.deleteBuffer(re),U.deleteSync(Fe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,q=0){let $=Math.pow(2,-q),N=Math.floor(R.image.width*$),nt=Math.floor(R.image.height*$),yt=F!==null?F.x:0,At=F!==null?F.y:0;gt.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,yt,At,N,nt),tt.unbindTexture()};let jt=U.createFramebuffer(),se=U.createFramebuffer();this.copyTextureToTexture=function(R,F,q=null,$=null,N=0,nt=null){nt===null&&(N!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=N,N=0):nt=0);let yt,At,wt,Wt,Et,Bt,re,ve,Fe,Ce=R.isCompressedTexture?R.mipmaps[nt]:R.image;if(q!==null)yt=q.max.x-q.min.x,At=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Wt=q.min.x,Et=q.min.y,Bt=q.isBox3?q.min.z:0;else{let Xn=Math.pow(2,-N);yt=Math.floor(Ce.width*Xn),At=Math.floor(Ce.height*Xn),R.isDataArrayTexture?wt=Ce.depth:R.isData3DTexture?wt=Math.floor(Ce.depth*Xn):wt=1,Wt=0,Et=0,Bt=0}$!==null?(re=$.x,ve=$.y,Fe=$.z):(re=0,ve=0,Fe=0);let he=qt.convert(F.format),$t=qt.convert(F.type),ye;F.isData3DTexture?(gt.setTexture3D(F,0),ye=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(gt.setTexture2DArray(F,0),ye=U.TEXTURE_2D_ARRAY):(gt.setTexture2D(F,0),ye=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let pe=U.getParameter(U.UNPACK_ROW_LENGTH),fn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mi=U.getParameter(U.UNPACK_SKIP_PIXELS),Nn=U.getParameter(U.UNPACK_SKIP_ROWS),Yr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Et),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt);let He=R.isDataArrayTexture||R.isData3DTexture,$n=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let Xn=ut.get(R),Mn=ut.get(F),Rn=ut.get(Xn.__renderTarget),zc=ut.get(Mn.__renderTarget);tt.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,zc.__webglFramebuffer);for(let us=0;us<wt;us++)He&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(R).__webglTexture,N,Bt+us),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ut.get(F).__webglTexture,nt,Fe+us)),U.blitFramebuffer(Wt,Et,yt,At,re,ve,yt,At,U.DEPTH_BUFFER_BIT,U.NEAREST);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(N!==0||R.isRenderTargetTexture||ut.has(R)){let Xn=ut.get(R),Mn=ut.get(F);tt.bindFramebuffer(U.READ_FRAMEBUFFER,jt),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,se);for(let Rn=0;Rn<wt;Rn++)He?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xn.__webglTexture,N,Bt+Rn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Xn.__webglTexture,N),$n?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mn.__webglTexture,nt,Fe+Rn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mn.__webglTexture,nt),N!==0?U.blitFramebuffer(Wt,Et,yt,At,re,ve,yt,At,U.COLOR_BUFFER_BIT,U.NEAREST):$n?U.copyTexSubImage3D(ye,nt,re,ve,Fe+Rn,Wt,Et,yt,At):U.copyTexSubImage2D(ye,nt,re,ve,Wt,Et,yt,At);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $n?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(ye,nt,re,ve,Fe,yt,At,wt,he,$t,Ce.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(ye,nt,re,ve,Fe,yt,At,wt,he,Ce.data):U.texSubImage3D(ye,nt,re,ve,Fe,yt,At,wt,he,$t,Ce):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,nt,re,ve,yt,At,he,$t,Ce.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,nt,re,ve,Ce.width,Ce.height,he,Ce.data):U.texSubImage2D(U.TEXTURE_2D,nt,re,ve,yt,At,he,$t,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mi),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yr),nt===0&&F.generateMipmaps&&U.generateMipmap(ye),tt.unbindTexture()},this.initRenderTarget=function(R){ut.get(R).__webglFramebuffer===void 0&&gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?gt.setTextureCube(R,0):R.isData3DTexture?gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?gt.setTexture2DArray(R,0):gt.setTexture2D(R,0),tt.unbindTexture()},this.resetState=function(){E=0,A=0,w=null,tt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Rf={type:"change"},au={type:"start"},If={type:"end"},mc=new ys,Cf=new Sn,Iv=Math.cos(70*br.DEG2RAD),je=new L,Ln=2*Math.PI,Ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ou=1e-6,gc=class extends Ho{constructor(t,e=null){super(t,e),this.state=Ne.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vi.ROTATE,MIDDLE:vi.DOLLY,RIGHT:vi.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new qe,this._lastTargetPosition=new L,this._quat=new qe().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _i,this._sphericalDelta=new _i,this._scale=1,this._panOffset=new L,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new L,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lv.bind(this),this._onPointerDown=Pv.bind(this),this._onPointerUp=Dv.bind(this),this._onContextMenu=kv.bind(this),this._onMouseWheel=Fv.bind(this),this._onKeyDown=Ov.bind(this),this._onTouchStart=Bv.bind(this),this._onTouchMove=zv.bind(this),this._onMouseDown=Uv.bind(this),this._onMouseMove=Nv.bind(this),this._interceptControlDown=Hv.bind(this),this._interceptControlUp=Vv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rf),this.update(),this.state=Ne.NONE}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=je.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(mc.origin.copy(this.object.position),mc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mc.direction))<Iv?this.object.lookAt(this.target):(Cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),mc.intersectPlane(Cf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ou||this._lastTargetPosition.distanceToSquared(this.target)>ou?(this.dispatchEvent(Rf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ln/60*this.autoRotateSpeed*t:Ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Pv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Lv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Dv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(If),this.state=Ne.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Uv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ne.DOLLY;break;case vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}break;case vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(au)}function Nv(i){switch(this.state){case Ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Fv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ne.NONE||(i.preventDefault(),this.dispatchEvent(au),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(If))}function Ov(i){this.enabled!==!1&&this._handleKeyDown(i)}function Bv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ne.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ne.TOUCH_PAN;break;default:this.state=Ne.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ne.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ne.TOUCH_DOLLY_ROTATE;break;default:this.state=Ne.NONE}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(au)}function zv(i){switch(this._trackPointer(i),this.state){case Ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ne.NONE}}function kv(i){this.enabled!==!1&&i.preventDefault()}function Hv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gv=new Ts(-1,1,1,-1,0,1),lu=class extends Be{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},Wv=new lu,os=class{constructor(t){this._mesh=new Ut(Wv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xc=class extends Hn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ui.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new os(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ko=class extends Hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_c=class extends Hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var vc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xc(Ar),this.copyPass.material.blending=li,this.clock=new ko}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ko!==void 0&&(o instanceof Ko?n=!0:o instanceof _c&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yc=class extends Hn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Pf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Rr=class i extends Hn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:Pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new sn(r,o,{type:Pn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new sn(r,o,{type:Pn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Pf;this.highPassUniforms=ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ot(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ui.clone(Ar.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:Ar.vertexShader,fragmentShader:Ar.fragmentShader,blending:Vo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xt,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new os(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ze({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Rr.BlurDirectionX=new ot(1,0);Rr.BlurDirectionY=new ot(0,1);var Jo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Mc=class extends Hn{constructor(){super(),this.uniforms=ui.clone(Jo.uniforms),this.material=new Fo({name:Jo.name,uniforms:this.uniforms,vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader}),this._fsQuad=new os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},be.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_l?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ml&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Re={uTime:{value:0},uDefAmp:{value:0},uSpanA:{value:-50},uSpanB:{value:50},uSpans:{value:1},uShake:{value:0},uGlowColor:{value:new xt(1,.1,.05)},uGlow:{value:0},uScanX:{value:-1e5},uScanColor:{value:new xt(.25,.85,1)},uScanWidth:{value:4},uViz:{value:0},uReveal:{value:1e5},uInflate:{value:.4},uStressScale:{value:.6}};function Lf(i){let t=Re,e=t.uSpanA.value,n=t.uSpanB.value,s=(i-e)/(n-e);if(s<=0||s>=1)return 0;let r=s*t.uSpans.value;return t.uDefAmp.value*Math.sin(Math.PI*(r-Math.floor(r)))}var Df=`
uniform float uTime, uDefAmp, uSpanA, uSpanB, uSpans, uShake;
varying vec3 vBWorld;
varying float vObjY;
float bSpanT(float x){
  float t = (x - uSpanA) / (uSpanB - uSpanA);
  if (t <= 0.0 || t >= 1.0) return -1.0;
  return fract(t * uSpans);
}
`,Uf=`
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
`,$v=`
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
`,Xv=`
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
`,qv=`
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
`,Yv={c:-1,t:1,b:2,n:0},Nf=new ze({uniforms:Re,transparent:!0,depthWrite:!1,blending:Di,vertexShader:`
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
    }`}),Ff=(()=>{let i=new gr({depthPacking:lc});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Re),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Df).replace("#include <project_vertex>",Uf),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uReveal;
varying vec3 vBWorld;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`)},i.customProgramCacheKey=()=>"bridge-depth-v1",i})();function Vn(i={}){let t=new Ae({color:i.color??13421772,metalness:i.metalness??.2,roughness:i.roughness??.6,map:i.map||null,side:i.side??ri});t.userData.bridge=!0;let e={uStressBase:{value:i.sb??.3},uStressPeak:{value:i.sp??.6},uRole:{value:Yv[i.role??"n"]},uHalfH:{value:i.halfH??1}};return t.userData.local=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,Re,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Df).replace("#include <project_vertex>",Uf),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+$v).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vBWorld.x > uReveal) discard;`).replace("#include <color_fragment>",Xv).replace("#include <emissivemap_fragment>",qv)},t.customProgramCacheKey=()=>"bridge-v1",t}var We={now:0,frame:0},bc=[],cu=new Set;function ce(i){return new Promise(t=>bc.push({t:We.now+Math.max(0,i),resolve:t}))}var Tn={linear:i=>i,inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,out:i=>1-Math.pow(1-i,3),in:i=>i*i*i,outBack:i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)};function Qe(i,t,e=Tn.inOut){return new Promise(n=>{let s={start:We.now,duration:Math.max(1e-4,i),fn:t,easing:e,resolve:n};cu.add(s),t(e(0))})}function hu(i){We.now+=i,We.frame++;for(let t of[...cu]){let e=Math.min(1,(We.now-t.start)/t.duration);t.fn(t.easing(e)),e>=1&&(cu.delete(t),t.resolve())}for(let t=bc.length-1;t>=0;t--)bc[t].t<=We.now&&bc.splice(t,1)[0].resolve()}var Sc=class{constructor(t,{quality:e="high"}={}){this.canvas=t;let n=this.renderer=new fc({canvas:t,antialias:!1,powerPreference:"high-performance"});this.quality=e==="high"?1:0,n.setPixelRatio(this.pixelRatio()),n.shadowMap.enabled=!0,n.shadowMap.type=cl,n.toneMapping=_r,n.toneMappingExposure=.6,n.outputColorSpace=ln,this.camera=new Xe(42,16/9,.5,12e3),this.camera.position.set(80,40,80),this.target=new L,this.controls=new gc(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.49,this.controls.enabled=!1,this.controls.addEventListener("start",()=>{this.userControl=!0});let s=this.controls._rotateUp.bind(this.controls);this.controls._rotateUp=o=>s(this.invertY?-o:o),this.invertY=!1,this.autoRotate=!0,this.shadowSize=2048;let r=new ot;n.getDrawingBufferSize(r),this.rt=new sn(r.x||1,r.y||1,{type:Pn,samples:4}),this.composer=new vc(n,this.rt),this.renderPass=new yc(new ai,this.camera),this.bloom=new Rr(new ot(256,256),.6,.5,2.6),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(new Mc),this.world=null,this.orbitSpeed=0,this.shift=0,this.shiftTarget=0,this.shiftY=0,this.shiftYTarget=0,this.sway=null,this.userControl=!1,this.flying=!1,this.flySeq=0,this.resize(),window.addEventListener("resize",()=>this.resize())}pixelRatio(){let t=window.devicePixelRatio||1;return[Math.min(t,1.5)*.75,Math.min(t,1.5),Math.min(t*1.5,2)][this.quality]}configure({quality:t,samples:e,shadowSize:n,autoRotate:s,rotateButton:r,panButton:o,sensitivity:a,invertY:c}){let l=vi,h=this.controls;h.mouseButtons={LEFT:null,MIDDLE:l.DOLLY,RIGHT:null},h.mouseButtons[r==="right"?"RIGHT":"LEFT"]=l.ROTATE,h.mouseButtons[o==="middle"?"MIDDLE":r==="right"?"LEFT":"RIGHT"]=l.PAN,h.rotateSpeed=.4+a,h.panSpeed=.4+a,h.zoomSpeed=.4+a,this.invertY=c,this.autoRotate=s,t!==this.quality&&(this.quality=t,this.renderer.setPixelRatio(this.pixelRatio()),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.resize());for(let u of[this.composer.renderTarget1,this.composer.renderTarget2])u.samples!==e&&(u.samples=e,u.dispose());n!==this.shadowSize&&(this.shadowSize=n,this.applyShadows())}applyShadows(){this.world?.scene.traverse(t=>{!t.isLight||!t.castShadow||t.shadow.mapSize.x===this.shadowSize||(t.shadow.mapSize.set(this.shadowSize,this.shadowSize),t.shadow.map?.dispose(),t.shadow.map=null)})}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.camera.aspect=t/e,this.applyShift()}applyShift(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;Math.abs(this.shift)<.5&&Math.abs(this.shiftY)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(t,e,-this.shift,this.shiftY,t,e),this.camera.updateProjectionMatrix()}setShift(t,e=0){this.shiftTarget=t,this.shiftYTarget=e}snapShift(){this.shift=this.shiftTarget,this.shiftY=this.shiftYTarget,this.applyShift()}setWorld(t,{pos:e,target:n}={}){this.world=t,this.renderPass.scene=t.scene,this.renderer.toneMappingExposure=t.exposure??.6,t.applySpan?.(),this.applyShadows(),this.jumpTo(e||t.cam.pos,n||t.cam.target)}jumpTo(t,e){this.flySeq++,this.flying=!1,this.camera.position.copy(t),this.target.copy(e),this.controls.target.copy(e),this.camera.lookAt(e),this.userControl=!1,this.sway&&(this.sway.base=null)}flyTo(t,e,n=2,s=Tn.inOut){let r=this.camera.position.clone(),o=this.target.clone(),a=t.clone(),c=e.clone(),l=new _i().setFromVector3(r.clone().sub(o)),h=new _i().setFromVector3(a.clone().sub(c)),u=h.theta-l.theta;u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2);let d=++this.flySeq;return this.flying=!0,this.userControl=!1,this.sway&&(this.sway.base=null),Qe(n,p=>{if(d!==this.flySeq)return;this.target.lerpVectors(o,c,p);let m=new _i(l.radius+(h.radius-l.radius)*p,l.phi+(h.phi-l.phi)*p,l.theta+u*p);this.camera.position.setFromSpherical(m).add(this.target),this.controls.target.copy(this.target),this.camera.lookAt(this.target),p>=1&&(this.flying=!1)},s)}setOrbit(t){this.orbitSpeed=t,t&&(this.sway=null)}setSway(t,e=40){this.sway=t?{amp:t,period:e,t:0,base:null}:null,t&&(this.orbitSpeed=0)}setInteractive(t){this.controls.enabled=t,t||(this.userControl=!1)}setLimits({pos:t=this.camera.position,target:e=this.target,arc:n=0,radius:s=1/0}={}){let r=this.controls,o=t.clone().sub(e),a=o.length();r.minDistance=a*.3,r.maxDistance=a*2.2;let c=Math.atan2(o.x,o.z);r.minAzimuthAngle=n?c-n:-1/0,r.maxAzimuthAngle=n?c+n:1/0,r.cursor.copy(e),r.maxTargetRadius=s}step(t,e,n=!0){if(Re.uTime.value=e,Math.abs(this.shiftTarget-this.shift)>.3||Math.abs(this.shiftYTarget-this.shiftY)>.3){let s=Math.min(1,t*6);this.shift+=(this.shiftTarget-this.shift)*s,this.shiftY+=(this.shiftYTarget-this.shiftY)*s,this.applyShift()}if(this.world&&this.world.update(t,e),this.sway&&this.autoRotate&&!this.flying&&!this.userControl){let s=this.sway;s.base||(s.base=this.camera.position.clone().sub(this.target),s.t=0),s.t+=t;let r=s.base.clone().applyAxisAngle(new L(0,1,0),s.amp*Math.sin(2*Math.PI*s.t/s.period));this.camera.position.copy(this.target).add(r),this.camera.lookAt(this.target)}if(this.orbitSpeed&&this.autoRotate&&!this.flying&&!this.userControl){let s=this.camera.position.clone().sub(this.target);s.applyAxisAngle(new L(0,1,0),this.orbitSpeed*t),this.camera.position.copy(this.target).add(s),this.camera.lookAt(this.target)}if(this.controls.enabled&&!this.flying){this.controls.update(),this.target.copy(this.controls.target);let s=this.world?.heightAt?.(this.camera.position.x,this.camera.position.z);s!==void 0&&this.camera.position.y<s+4&&(this.camera.position.y=s+4,this.camera.lookAt(this.target))}n&&this.composer.render(t)}};var bi=i=>Math.round(i*100)/100,_t=(i,t,e,n)=>`M${i} ${t}h${e}v${n}h${-e}z`,wc=(i,t,e,n,s)=>`M${i+s} ${t}h${e-2*s}a${s} ${s} 0 0 1 ${s} ${s}v${n-2*s}a${s} ${s} 0 0 1 ${-s} ${s}h${-(e-2*s)}a${s} ${s} 0 0 1 ${-s} ${-s}v${-(n-2*s)}a${s} ${s} 0 0 1 ${s} ${-s}z`,on=(i,t,e)=>`M${i-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0z`,Zv=(i,t=4,e=44,n=2.4,s=4)=>{let r=`M${t} ${i}`;for(let o=t,a=0;o<e-.01;o+=s,a++)r+=`q${s/2} ${a%2?n:-n} ${s} 0`;return r},Pe=i=>`<path fill-rule="evenodd" d="${i}"/>`,Cr=(...i)=>i.map(t=>`<path d="${t}"/>`).join(""),Oe=(i,t=2)=>`<path d="${i}" fill="none" stroke="currentColor" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,Bf=(i,t=4,e=44,n=3,s=2.4,r=4)=>Oe(Zv(i,t,e,s,r),n),Kv={home:'<path d="M3.5 10.5 12 3.8l8.5 6.7"/><path d="M5.5 9v10.7h4.6v-5.6h3.8v5.6h4.6V9"/>',map:'<path d="M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"/><path d="M9 4.5v13M15 6.6v13"/>',library:'<rect x="3.5" y="4.5" width="4" height="15"/><rect x="9" y="4.5" width="4" height="15"/><path d="m14.6 5.9 3.9-1.1 3.6 13.4-3.9 1.1z"/><path d="M3.5 8.5h4M9 8.5h4"/>',book:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5V20"/>',settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/><circle cx="12" cy="12" r="6.6"/>',play:'<circle cx="12" cy="12" r="9"/><path d="m10 8.3 5.6 3.7-5.6 3.7z" fill="currentColor"/>',pause:'<rect x="6.5" y="5.5" width="3.5" height="13"/><rect x="14" y="5.5" width="3.5" height="13"/>',rewind:'<path d="M11.5 6.5 4.5 12l7 5.5zM19.5 6.5 12.5 12l7 5.5z"/>',forward:'<path d="m12.5 6.5 7 5.5-7 5.5zM4.5 6.5l7 5.5-7 5.5z"/>',back:'<path d="M19 12H5.5M11 6l-6 6 6 6"/>',next:'<path d="M5 12h13.5M13 6l6 6-6 6"/>',exit:'<path d="M10.5 4.5h-6v15h6"/><path d="M9.5 12h11M16.5 8l4 4-4 4"/>',menu:'<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',"caret-down":'<path d="M7 9.5h10L12 15.5z" fill="currentColor"/>',checkbox:'<rect x="4.5" y="4.5" width="15" height="15"/>',"checkbox-on":'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.7 3.7h16.6v16.6H3.7zm3.6 8.6 1.6-1.6 2.3 2.3 4.9-4.9 1.6 1.6-6.5 6.5z"/>',radio:'<circle cx="12" cy="12" r="8"/>',"radio-on":'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>',calc:'<rect x="5" y="2.8" width="14" height="18.4" rx="1.5"/><rect x="8" y="5.8" width="8" height="3.6"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.6h.01M12 16.6h.01M15.5 16.6h.01" stroke-width="2.6"/>',check:'<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',warning:'<path d="M12 3.6 2.8 19.6h18.4z"/><path d="M12 9.5v4.6M12 16.9h.01"/>',fail:'<path d="M8.1 3h7.8L21 8.1v7.8L15.9 21H8.1L3 15.9V8.1z"/><path d="m9 9 6 6M15 9l-6 6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 3 3 5.4-6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01"/>',star:'<path d="m12 3.2 2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z"/>',wind:'<path d="M3 9h11.5a2.8 2.8 0 1 0-2.8-2.8M3 13h15.5a2.8 2.8 0 1 1-2.8 2.8M3 17h7"/>',quake:'<path d="M2.5 12h3.5l2-5 3 11 2.6-8 1.8 4H21.5"/>',flow:'<path d="M3 9c2 0 2-1.6 4-1.6S9 9 11 9s2-1.6 4-1.6S17 9 19 9"/><path d="M3 14c2 0 2-1.6 4-1.6S9 14 11 14s2-1.6 4-1.6S17 14 19 14"/><path d="m18 16.5 3 2-3 2"/><path d="M3 18.5h18"/>',span:'<path d="M3 6v12M21 6v12M6 12h12M8.6 9.2 5.8 12l2.8 2.8M15.4 9.2l2.8 2.8-2.8 2.8"/>',height:'<path d="M6 3h12M6 21h12M12 6v12M9.2 8.6 12 5.8l2.8 2.8M9.2 15.4 12 18.2l2.8-2.8"/>',ground:'<path d="M3 7.5h18M3 12h18M3 16.5h18"/><path d="M6 7.5v4.5M11 12v4.5M16 7.5v4.5M8 16.5v4M18 16.5v4"/>',ship:'<path d="M3 15.5h18l-2.4 4.2H5.4z"/><path d="M6 15.5V11h12v4.5M9 11V7.5h5V11M11.5 7.5V4"/>',pier:'<path d="M3 7h18M7 7v11M17 7v11M4 20h6M14 20h6"/>',cost:'<circle cx="12" cy="12" r="9"/><path d="M10 17V7.5h3.2a2.6 2.6 0 0 1 0 5.2H8.5M8.5 15h5"/>',stress:'<rect x="3" y="4" width="18" height="16"/><path d="M3 15c4 0 4-6 9-6s5 6 9 6"/><path d="M7.5 4v16M12 4v16M16.5 4v16" stroke-width="1" opacity=".55"/>',forces:'<path d="M2.5 12h5M7.5 12 5 9.5M7.5 12 5 14.5M21.5 12h-5M16.5 12l2.5-2.5M16.5 12l2.5 2.5"/><rect x="9" y="9.5" width="6" height="5"/>',orbit:'<ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><path d="m17.6 5.2 2.8 3-3.8.9"/><circle cx="12" cy="12" r="2"/>',reset:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"/><path d="M4.5 4.5V9H9"/>',user:'<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',hint:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.8.6 1.1 1.4 1.1 2.4V16h5v-.8c0-1 .3-1.8 1.1-2.4A6 6 0 0 0 12 3z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.4 2"/>',sound:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',layers:'<path d="m12 3.5 9 4.6-9 4.6-9-4.6z"/><path d="m3 12.2 9 4.6 9-4.6M3 16.2l9 4.6 9-4.6"/>',graph:'<path d="M3.5 20.5h17M5.5 17l4-5 3.5 3 5.5-8"/><path d="M15 7h3.5v3.5"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',chevron:'<path d="m9 6 6 6-6 6"/>',lock:'<rect x="5" y="10.5" width="14" height="10"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/>',trophy:'<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3 4M16.5 6h3a3 3 0 0 1-3 4M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>'},Of=(i,t,e=1)=>{let n=p=>bi(p*e),s=n(3.7),r=on(i,bi(t+s),s),o=bi(t+n(9)),a=bi(t+n(22)),c=bi(t+n(36)),l=n(4.6),h=n(2.6),u=n(.85),d=`M${bi(i-l)} ${bi(o+h)}a${h} ${h} 0 0 1 ${h} ${-h}h${bi(2*l-2*h)}a${h} ${h} 0 0 1 ${h} ${h}V${a}h${n(-.4)}V${c}h${n(-3.3)}V${bi(a+n(1.5))}h${bi(-2*u)}V${c}h${n(-3.3)}V${a}h${n(-.4)}z`;return r+d},Si=i=>`<g transform="translate(0 4)">${i}</g>`,ki=Oe("M2 25.5h5l3.2 10.5M46 25.5h-5l-3.2 10.5",1.5)+Oe("M10.2 36h27.6",1.5)+Bf(31.5,11.5,36.5,1.2,.8,2.5),uu={"br-beam":Si(ki+Pe(_t(5,22,38,2.4)+_t(16.6,24.4,2,11.6)+_t(29.4,24.4,2,11.6))),"br-truss":Si(ki+Pe(_t(5,22,38,2.4))+Oe("M6.5 22 11.5 11h25l5 11",2)+Oe("M11.5 11 16.5 22 21.5 11 26.5 22 31.5 11 36.5 22M16.5 11v11M21.5 11v11M26.5 11v11M31.5 11v11",1.2)),"br-cantilever":Si(ki+Pe(_t(5,22,38,2.4)+_t(14,24.4,2.2,11.6)+_t(31.8,24.4,2.2,11.6))+Oe("M5.5 22 15 7.5 24 19.5 33 7.5 42.5 22",2)+Oe("M15 7.5V22M33 7.5V22M10 15v7M19.6 14.3V22M28.4 14.3V22M38 15v7",1.2)),"br-frame":Si(ki+Pe(_t(5,22,38,2.4)+"M14.5 24.4h6l-1.5 2.2h-3zM27.5 24.4h6l-1.5 2.2h-3z")+Oe("M10.6 34.5 17.3 25.5M37.4 34.5 30.7 25.5",2.4)),"br-arch":Si(ki+Pe(_t(5,22,38,2.4))+Oe("M10 34Q24 14 38 34",2.4)+Oe("M13.5 29.63V24M17 26.5V24M31 26.5V24M34.5 29.62V24",1.3)),"br-tiedarch":Si(ki+Pe(_t(5,22,38,2.4))+Oe("M7 22Q24 -6 41 22",2.2)+Oe("M12 14.98V22M16 11.1V22M20 8.78V22M24 8V22M28 8.78V22M32 11.1V22M36 14.98V22",1.2)),"br-suspension":Si(ki+Pe(_t(5,22,38,2.4))+Oe("M13 5v31M35 5v31",2.2)+Oe("M3 21.5 13 7Q24 33 35 7l10 14.5",1.8)+Oe("M16.5 13.96V22M20 18.28V22M28 18.28V22M31.5 13.96V22",1.1)),"br-cable":Si(ki+Pe(_t(5,22,38,2.4))+Oe("M15 4v32M33 4v32",2.2)+Oe("M15 6 5.5 22M15 8.5 9.5 22M15 6 23 22M15 8.5 20 22M33 6 42.5 22M33 8.5 38.5 22M33 6 25 22M33 8.5 28 22",1.1)),"br-bascule":Si(ki+Pe(_t(4,22,10,2.4)+_t(34,22,10,2.4)+_t(10.5,24.4,3.5,11.6)+_t(34,24.4,3.5,11.6))+Oe("M14 22.5 21.5 9M34 22.5 26.5 9",2.6)+Oe("M7 22v-4.5h3.5V22M41 22v-4.5h-3.5V22",1.3)),"br-pontoon":Si(Oe("M2 22.5h5l3.2 13.5M46 22.5h-5l-3.2 13.5",1.5)+Oe("M10.2 36h27.6",1.5)+Pe(_t(9,25.4,30,1.8)+_t(10,27.6,7.4,2.6)+_t(20.3,27.6,7.4,2.6)+_t(30.6,27.6,7.4,2.6))+Oe("M6.5 22.5 9.5 26M41.5 22.5 38.5 26",1.6)+Bf(31.6,11.5,36.5,1.2,.8,2.5)),"lm-kremlin":Cr(_t(2,30,44,10),...[3,7,11,15,31,35,39,43].map(i=>_t(i,27.4,2,2.6)),_t(20,12,8,5.5),"M20 12 24 1.8 28 12z",_t(23.2,0,1.6,2.2))+Pe(_t(18.5,17,11,23)+"M26.2 21.6a2.2 2.2 0 1 0-4.4 0 2.2 2.2 0 1 0 4.4 0z"),"lm-msu":Cr(_t(19,15,10,25),_t(20.6,10,6.8,5.5),_t(22,6.5,4,4),"M23.1 6.5 24 0 24.9 6.5z",_t(9.5,25,6,15),"M11.6 25 12.5 18.5 13.4 25z",_t(32.5,25,6,15),"M34.6 25 35.5 18.5 36.4 25z",_t(2,31,7.5,9),_t(38.5,31,7.5,9),_t(15.5,29,3.5,11),_t(29,29,3.5,11)),"lm-cathedral":Cr(_t(7,25,34,15),"M5.5 25.5 16 19.5 26.5 25.5z","M21.5 25.5 32 19.5 42.5 25.5z",_t(17.5,17,13,8.5),"M17.2 17.4C16.6 11.6 21.4 9.6 24 4.2 26.6 9.6 31.4 11.6 30.8 17.4z",_t(23.3,.5,1.4,4.2),_t(9.5,19.5,3.5,6),"M9.2 19.7C9 17 10.4 16.4 11.25 14.6 12.1 16.4 13.5 17 13.3 19.7z",_t(35,19.5,3.5,6),"M34.7 19.7C34.5 17 35.9 16.4 36.75 14.6 37.6 16.4 39 17 38.8 19.7z"),"lm-city":Cr(_t(3,26,6,14),_t(10.5,12,6.5,28),"M10.5 12.2 17 8.5V12.2z",_t(18.5,6,6.5,34),_t(21.4,.5,.9,5.7),"M27 40V17.5l3.4-2.4 3.4 2.4V40z",_t(35.5,20,5.5,20),_t(42,28,4,12)),"lm-ras":Cr(_t(9,15,30,25),_t(6,12,7,28),_t(35,12,7,28),_t(4,36,40,4))+Oe("M13.5 12.2c1.6-4.4 4.4-4.4 6 0s4.4 4.4 6 0 4.4-4.4 6 0 3.3 2.2 4 0",1.8),"lm-bor":Cr(_t(10.6,16,1.6,24),"M5 17.5c0-4.6 3.2-7.5 6.4-7.5s6.4 2.9 6.4 7.5c-2 1.3-4.2 1.8-6.4 1.8S7 18.8 5 17.5z",_t(23.2,10,1.6,30),"M17.3 11.2c0-4.8 3.3-7.7 6.7-7.7s6.7 2.9 6.7 7.7c-2.1 1.4-4.4 1.9-6.7 1.9s-4.6-.5-6.7-1.9z",_t(35.8,18,1.6,22),"M30.4 19.2c0-4.3 3.1-7 6.2-7s6.2 2.7 6.2 7c-1.9 1.2-4 1.7-6.2 1.7s-4.3-.5-6.2-1.7z")+Oe("M2 40.5h44",1.5),"load-ped":Pe(Of(16.5,5,1)+Of(32,15,.78))+Oe("M21.6 24.5 27.6 27.6",1.8),"load-car":Pe("M4 31v-4.5c0-1.6 1-2.6 2.5-3l5-1 4.7-6.7c.7-1 1.8-1.6 3-1.6H30.5c1.2 0 2.2.5 3 1.3l6.2 6.6 3.3.9c1.3.4 2 1.4 2 2.7V31h-3.5a5.8 5.8 0 0 0-11.5 0H19.2a5.8 5.8 0 0 0-11.5 0zM18.3 21.6 21.2 17h4.5v4.6zM27.8 17h3.1l4.4 4.6h-7.5z"+on(13.45,31,4.3)+on(13.45,31,1.5)+on(35.95,31,4.3)+on(35.95,31,1.5)),"load-truck":Pe(wc(3,9,27,22.5,1.2)+"M32 15.5h6.2c1.2 0 2.2.6 2.8 1.6l3.6 6.2c.3.6.4 1.2.4 1.8v6.4H32zM34.4 18h3.6l3 5.4h-6.6z"+on(10,35.8,3.8)+on(10,35.8,1.3)+on(19.5,35.8,3.8)+on(19.5,35.8,1.3)+on(38.5,35.8,3.8)+on(38.5,35.8,1.3)),"load-train":Pe("M14 4.5h20c3 0 5 2 5 5V33c0 2.5-1.8 4-4 4H13c-2.2 0-4-1.5-4-4V9.5c0-3 2-5 5-5z"+wc(12.8,9.5,10.4,10.5,1.2)+wc(24.8,9.5,10.4,10.5,1.2)+on(15.5,29,2.3)+on(32.5,29,2.3)+_t(20,28,8,2.2)+"M14.5 38.5h4.3l-3.5 5H11zM33.5 38.5h-4.3l3.5 5H37z"+_t(5,43.5,38,2.6)),"th-history":Pe("M3 7h42v14h-3.4v-4.4a3 3 0 0 0-6 0V21h-3.6v-4.4a3 3 0 0 0-6 0V21h-4.2v-4.4a3 3 0 0 0-6 0V21H12.4v-4.4a3 3 0 0 0-6 0V21H3zM3 23h42v21h-3.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34a5.2 5.2 0 0 0-10.4 0v10h-2.2V34A5.2 5.2 0 0 0 6.2 34v10H3z"),"th-types":Pe(_t(3,6,19,4)+_t(6.2,12,3.4,9)+_t(15.4,12,3.4,9)+_t(26,6,19,3.6)+"M26.5 21.5c1.4-7 4.4-10.6 9-10.6s7.6 3.6 9 10.6h-3.8c-1-4.2-2.6-6.6-5.2-6.6s-4.2 2.4-5.2 6.6z"+_t(3,36.5,19,3.6)+_t(26,38,19,3.6))+Pe(_t(6.2,26.5,3,16)+_t(15.8,26.5,3,16))+Oe("M3.5 33 7.7 27.5Q12.5 40.5 17.3 27.5l4.2 5.5",2.2)+Oe("M27.5 38 31 28.5h9l3.5 9.5M31 28.5l4.5 9.5 4.5-9.5",2.8),"th-forces":Pe(_t(15.5,17.5,17,14)+"M2 23h5.5v-4l6 5.5-6 5.5v-4H2zM46 23h-5.5v-4l-6 5.5 6 5.5v-4h5.5zM22.5 2.5h3v6.5h4l-5.5 6.5L18.5 9h4zM22.5 46.5h3V40h4l-5.5-6.5-5.5 6.5h4z"),"th-loads":Pe("M3 30q21 4.5 42 0v4q-21 4.5-42 0zM6.5 36.5 2.5 43h8zM41.5 36.5l-4 6.5h8zM14 29.5 17 15h14l3 14.5z"+on(24,10,5)+on(24,10,2.3)),"th-materials":Pe("M3 6h18v5.5h-6.5v25H21V42H3v-5.5h6.5v-25H3z"+_t(25,6,9.2,5.9)+_t(35.8,6,9.2,5.9)+_t(25,13.5,4.4,5.9)+_t(31,13.5,8,5.9)+_t(40.6,13.5,4.4,5.9)+_t(25,21,9.2,5.9)+_t(35.8,21,9.2,5.9)+_t(25,28.5,4.4,5.9)+_t(31,28.5,8,5.9)+_t(40.6,28.5,4.4,5.9)+_t(25,36,9.2,6)+_t(35.8,36,9.2,6)),"th-calc":Pe("M9 4h20v11h10v29H9zM31 5.5V13h7.5z"+_t(13.5,9.5,11,2.4)+_t(13.5,15,11,2.4)+_t(13.5,20.5,21,2.4)+"M13.5 32 21 39.5 34.5 26l-3-3L21 33.5 16.5 29z"),"set-control":Pe(wc(15,8,18,32,9)+_t(22.6,12.5,2.8,8)+_t(15,21.5,18,1.6))+Pe("M2.5 24 9 18.5v11zM45.5 24 39 18.5v11z"),"set-graphics":Pe(_t(4,7,40,27)+_t(8,11,32,19))+Pe("M11 27.5l8.5-9.5 6 6.5 4-4.5 7.5 7.5z"+on(33,15.5,2.4))+Pe("M20 34h8l2 5H18z"+_t(13,39,22,3)),"set-sound":Pe("M4 18h7.5L22 9.5v29L11.5 30H4z")+Pe(_t(26.5,20,3.2,8)+_t(31.8,15,3.2,18)+_t(37.1,10,3.2,28)+_t(42.4,17,3.2,14)),"set-about":Pe(on(24,24,20)+_t(21.4,20.5,5.2,16)+on(24,13.5,3.1))},Jv={...Kv,...uu},zf=i=>i in uu;function oe(i,t=""){let e=zf(i);return`<svg class="ic ${e?"ic-game":""} ${t}"${e?"":' fill="none" stroke-width="1.6"'} aria-hidden="true"><use href="#i-${i}"/></svg>`}function kf(){let i=Object.entries(Jv).map(([e,n])=>zf(e)?`<symbol id="i-${e}" viewBox="0 0 48 48" fill="currentColor" stroke="none">${n}</symbol>`:`<symbol id="i-${e}" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${n}</symbol>`).join(""),t=document.createElement("div");t.style.display="none",t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg">${i}</svg>`,document.body.prepend(t)}var jo=`<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <path fill="currentColor" fill-rule="evenodd" d="M13 6.5 16.25 3.5 19.5 6.5V48H13zM44.5 6.5 47.75 3.5 51 6.5V48h-6.5zM14.95 11h2.6v8h-2.6zM46.45 11h2.6v8h-2.6z"/>
  <path fill="currentColor" d="M2 36h60v7H2zM2 48h60v4.5H2zM9 56.5h46V60H9z"/>
  <path fill="none" stroke="currentColor" stroke-width="4.2" stroke-linejoin="round" d="M4 37Q10.5 25 16.25 8Q32 58 47.75 8Q53.5 25 60 37"/>
  <path fill="none" stroke="currentColor" stroke-width="2.2" d="M22.3 23.5v13M27 29.5v7M32 31.5v5M37 29.5v7M41.7 23.5v13"/>
</svg>`,Hf=`<svg class="skyline" viewBox="0 0 348 58" fill="currentColor" aria-hidden="true">${["lm-kremlin","lm-cathedral","lm-msu","lm-ras","lm-city","lm-bor"].map((n,s)=>`<svg x="${s*60}" y="2" width="48" height="48" viewBox="0 0 48 48">${uu[n]}</svg>`).join("")}<path d="M0 50.5H348" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 55.5c6-2.4 12 2.4 18 0s12-2.4 18 0M70 55.5c6-2.4 12 2.4 18 0M150 55.5c6-2.4 12 2.4 18 0s12-2.4 18 0M250 55.5c6-2.4 12 2.4 18 0" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>`;var fi={rock:{name:"\u0421\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u0441\u043A\u0430\u043B\u0430",acc:"\u0441\u043A\u0430\u043B\u0443"},gravel:{name:"\u041F\u0435\u0441\u043A\u0438 \u0438 \u0433\u0440\u0430\u0432\u0438\u0439",short:"\u043F\u0435\u0441\u043A\u0438",acc:"\u043F\u0435\u0441\u043A\u0438 \u0438 \u0433\u0440\u0430\u0432\u0438\u0439"},clay:{name:"\u0421\u0443\u0433\u043B\u0438\u043D\u043E\u043A",short:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A",acc:"\u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A"},silt:{name:"\u0421\u043B\u0430\u0431\u044B\u0439 \u043F\u043E\u0439\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442",short:"\u043F\u043E\u0439\u043C\u0430",acc:"\u0441\u043B\u0430\u0431\u044B\u0439 \u043F\u043E\u0439\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442"}},du=[{id:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439",icon:"load-ped"},{id:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0439",icon:"load-train"},{id:"metro",name:"\u041C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442",icon:"load-train"},{id:"auto",name:"\u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u044B\u0439",icon:"load-car"}],Vf={flow:{speed:1.2,density:.22,lane:1.6},rocks:0},Kn=[{id:"ped",purpose:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u043A\u0430\u043D\u0430\u043B",place:"\u0412\u043E\u0434\u043E\u043E\u0442\u0432\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B",year:2010,icon:"lm-kremlin",difficulty:1,span:42,height:6,flow:.3,wind:20,seismic:0,ground:"gravel",maxPiers:1,fairway:18,waves:.2,load:"ped",ideal:["beam"],brief:"\u0423\u0437\u043A\u0438\u0439 \u043A\u0430\u043D\u0430\u043B \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u041C\u043E\u0441\u043A\u0432\u044B \u043C\u0435\u0436\u0434\u0443 \u0433\u0440\u0430\u043D\u0438\u0442\u043D\u044B\u043C\u0438 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438. \u041F\u043E \u043D\u0435\u043C\u0443 \u0445\u043E\u0434\u044F\u0442 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430 \u2014 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0443 \u0440\u0443\u0441\u043B\u0430 \u043D\u0443\u0436\u043D\u043E \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439.",task:"\u0421\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435 \u043B\u0451\u0433\u043A\u0438\u043C \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u043C \u043C\u043E\u0441\u0442\u043E\u043C.",loadInfo:"\u0422\u043E\u043B\u043F\u0430 \u2014 400 \u043A\u0433 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u044B\u0439 \u043C\u0435\u0442\u0440 \u043D\u0430\u0441\u0442\u0438\u043B\u0430 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 1,5 \u043C: q = 400 \xD7 1,5 \xD7 9,81 \u2248 6 \u043A\u041D/\u043C.",real:{name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u0412\u043E\u0434\u043E\u043E\u0442\u0432\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B",year:"1990\u20132000-\u0435",text:"\u0427\u0435\u0440\u0435\u0437 \u0412\u043E\u0434\u043E\u043E\u0442\u0432\u043E\u0434\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u043E \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u2014 \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041B\u0443\u0436\u043A\u043E\u0432 \u043C\u043E\u0441\u0442 (1994). \u041F\u0440\u043E\u043B\u0451\u0442\u044B \u0437\u0434\u0435\u0441\u044C \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435, \u0430 \u043A\u0430\u0442\u0435\u0440\u0430\u043C \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u044B \u0440\u0443\u0441\u043B\u0430, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043B\u043E\u0436\u043D\u044B\u0435 \u0431\u043E\u043B\u044C\u0448\u0435\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u044B\u0435 \u0441\u0445\u0435\u043C\u044B \u043D\u0435 \u043D\u0443\u0436\u043D\u044B."},notes:{truss:"\u0424\u0435\u0440\u043C\u0430 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u2014 \u0434\u043B\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043E\u0432 \u043E\u043D\u0430 \u0438\u0437\u0431\u044B\u0442\u043E\u0447\u043D\u0430 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0432\u0438\u0434 \u043D\u0430 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u0441 \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u043C\u0438 \u043F\u043B\u0435\u0447\u0430\u043C\u0438 \u0434\u043B\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 42 \u043C \u2014 \u043D\u0435\u043E\u043F\u0440\u0430\u0432\u0434\u0430\u043D\u043D\u043E \u0442\u044F\u0436\u0435\u043B\u043E \u0438 \u0434\u043E\u0440\u043E\u0433\u043E.",frame:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u0435\u043D \u0443\u043F\u043E\u0440 \u0432 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0435 \u2014 \u044D\u0442\u043E \u0441\u043B\u043E\u0436\u043D\u0435\u0435 \u0438 \u0434\u043E\u0440\u043E\u0436\u0435 \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u0431\u0430\u043B\u043A\u0438.",arch:"\u0410\u0440\u043A\u0430 \u043A\u0440\u0430\u0441\u0438\u0432\u0430, \u043D\u043E \u0434\u043B\u044F 42 \u043C \u0438 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043E\u043D\u0430 \u0434\u043E\u0440\u043E\u0436\u0435 \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u0431\u0430\u043B\u043A\u0438.",tiedarch:"\u0410\u0440\u043A\u0430 \u043D\u0430\u0434 \u043D\u0430\u0441\u0442\u0438\u043B\u043E\u043C \u0434\u043B\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u2014 \u043B\u0438\u0448\u043D\u0438\u0439 \u043C\u0435\u0442\u0430\u043B\u043B \u0438 \u043B\u0438\u0448\u043D\u0438\u0435 \u0434\u0435\u043D\u044C\u0433\u0438.",suspension:"\u041F\u0438\u043B\u043E\u043D\u044B \u0438 \u0430\u043D\u043A\u0435\u0440\u044B \u0432\u0438\u0441\u044F\u0447\u0435\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0440\u0430\u0434\u0438 42 \u043C \u2014 \u043D\u0435\u043E\u043F\u0440\u0430\u0432\u0434\u0430\u043D\u043D\u043E \u0434\u043E\u0440\u043E\u0433\u043E.",cable:"\u041F\u0438\u043B\u043E\u043D\u044B \u0438 \u0432\u0430\u043D\u0442\u044B \u0440\u0430\u0434\u0438 42 \u043C \u2014 \u043D\u0435\u043E\u043F\u0440\u0430\u0432\u0434\u0430\u043D\u043D\u043E \u0434\u043E\u0440\u043E\u0433\u043E."},reject:{bascule:"\u041F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u043F\u043E\u0434 \u043C\u043E\u0441\u0442\u043E\u043C \u2014 \u0440\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0441 \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u0430\u043C\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043D\u0443\u0436\u0435\u043D."},scene:{kind:"canal",trees:"round",landmarks:[{type:"kremlin",x:-76,z:-98,s:.74},{type:"church",x:62,z:-62}],span:46,deckY:6.2,waterY:0,bankY:4.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[20,18,68],target:[0,4.5,0]},view:{pos:[180,134,240],target:[0,0,0]}}},{id:"mck",purpose:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u0447\u0435\u0440\u0435\u0437 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443",place:"\u041E\u043A\u0440\u0443\u0436\u043D\u0430\u044F \u0436\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \xB7 1907",year:1907,icon:"lm-ras",difficulty:2,span:135,height:12,flow:.4,wind:20,seismic:0,ground:"gravel",maxPiers:0,fairway:60,waves:.2,load:"rail",ideal:["tiedarch"],brief:"\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u0430\u044F \u0436\u0435\u043B\u0435\u0437\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u0432\u043E\u043A\u0440\u0443\u0433 \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443. \u0420\u0443\u0441\u043B\u043E \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u043E\u0435 \u2014 \u043E\u043F\u043E\u0440\u044B \u0432 \u0432\u043E\u0434\u0443 \u043D\u0435 \u0441\u0442\u0430\u0432\u044F\u0442. \u041F\u0443\u0442\u0438 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0442 \u043A \u0440\u0435\u043A\u0435 \u043F\u043E \u043D\u0435\u0432\u044B\u0441\u043E\u043A\u0438\u043C \u043D\u0430\u0441\u044B\u043F\u044F\u043C, \u0430 \u043F\u043E \u043C\u043E\u0441\u0442\u0443 \u043F\u043E\u0439\u0434\u0443\u0442 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u0433\u0440\u0443\u0437\u043E\u0432\u044B\u0435 \u0441\u043E\u0441\u0442\u0430\u0432\u044B.",task:"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0440\u0443\u0441\u043B\u043E \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 135 \u043C \u0434\u043B\u044F \u0433\u0440\u0443\u0437\u043E\u0432\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432, \u043D\u0435 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044F \u043D\u0430\u0441\u044B\u043F\u0438.",loadInfo:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0441\u043E\u0441\u0442\u0430\u0432 \u043C\u0430\u0441\u0441\u043E\u0439 5 000 \u0442 \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u043E\u043A\u043E\u043B\u043E 1 \u043A\u043C \u043F\u0443\u0442\u0438: q = 5 000 \u0442 \xD7 9,81 / 1 000 \u043C \u2248 49 \u043A\u041D/\u043C. \u041F\u043E\u0435\u0437\u0434 \u0440\u0430\u0441\u043A\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u043F\u0440\u043E\u043B\u0451\u0442 \u2014 \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1.",real:{name:"\u0410\u043D\u0434\u0440\u0435\u0435\u0432\u0441\u043A\u0438\u0439 \u0438 \u041A\u0440\u0430\u0441\u043D\u043E\u043B\u0443\u0436\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442\u044B",year:"1907",text:"\u041C\u043E\u0441\u0442\u044B \u041E\u043A\u0440\u0443\u0436\u043D\u043E\u0439 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0433\u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0430 \u041B. \u0414. \u041F\u0440\u043E\u0441\u043A\u0443\u0440\u044F\u043A\u043E\u0432\u0430 \u0438 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440\u0430 \u0410. \u041D. \u041F\u043E\u043C\u0435\u0440\u0430\u043D\u0446\u0435\u0432\u0430: \u0440\u0443\u0441\u043B\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u043B\u0430 \u0441\u0435\u0440\u043F\u043E\u0432\u0438\u0434\u043D\u0430\u044F \u0441\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C 135 \u043C, \u043F\u043E\u0434\u043D\u044F\u0442\u0430\u044F \u043D\u0430\u0434 \u043F\u0443\u0442\u044F\u043C\u0438. \u0412 1999\u20132001 \u0433\u043E\u0434\u0430\u0445 \u0441\u0442\u0430\u0440\u044B\u0435 \u0430\u0440\u043A\u0438 \u0437\u0430\u043C\u0435\u043D\u0438\u043B\u0438 \u043D\u043E\u0432\u044B\u043C\u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438, \u0430 \u0441\u0430\u043C\u0438 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0432\u0435\u0437\u043B\u0438 \u043F\u043E \u0440\u0435\u043A\u0435 \u043D\u0430 \u0431\u0430\u0440\u0436\u0430\u0445: \u0438\u0437 \u0410\u043D\u0434\u0440\u0435\u0435\u0432\u0441\u043A\u043E\u0439 \u0441\u0434\u0435\u043B\u0430\u043B\u0438 \u041F\u0443\u0448\u043A\u0438\u043D\u0441\u043A\u0438\u0439 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439 \u043C\u043E\u0441\u0442, \u0438\u0437 \u041A\u0440\u0430\u0441\u043D\u043E\u043B\u0443\u0436\u0441\u043A\u043E\u0439 \u2014 \u043C\u043E\u0441\u0442 \u0411\u043E\u0433\u0434\u0430\u043D\u0430 \u0425\u043C\u0435\u043B\u044C\u043D\u0438\u0446\u043A\u043E\u0433\u043E \u0443 \u041A\u0438\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u0432\u043E\u043A\u0437\u0430\u043B\u0430."},notes:{truss:"\u0424\u0435\u0440\u043C\u0430 \u043D\u0430 135 \u043C \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043F\u043E\u0447\u0442\u0438 \u043D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435: \u0434\u043B\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u0442\u0430\u043A\u043E\u0439 \u0434\u043B\u0438\u043D\u044B \u043E\u043D\u0430 \u0442\u044F\u0436\u0435\u043B\u0435\u0435 \u0438 \u0432\u044B\u0448\u0435 \u0430\u0440\u043A\u0438.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u043E\u0439 \u0444\u0435\u0440\u043C\u0435 \u043D\u0443\u0436\u043D\u044B \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u0435 \u043F\u043B\u0435\u0447\u0438 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430\u0445 \u2014 \u043C\u043E\u0441\u0442 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u0438\u043D\u043D\u0435\u0435, \u0442\u044F\u0436\u0435\u043B\u0435\u0435 \u0438 \u0434\u043E\u0440\u043E\u0436\u0435.",frame:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u0443\u043F\u043E\u0440 \u0432 \u0431\u0435\u0440\u0435\u0433\u0430 \u0438 \u043C\u0435\u0441\u0442\u043E \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u2014 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0442\u044C \u043D\u0430\u0441\u044B\u043F\u0438.",arch:"\u0410\u0440\u043A\u0435 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443 \u043D\u0443\u0436\u043D\u043E \u043C\u0435\u0441\u0442\u043E \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C: \u043D\u0430\u0441\u044B\u043F\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0433\u0438 \u043D\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0430\u0445 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0442\u044C \u043D\u0430 \u0434\u0435\u0441\u044F\u0442\u043E\u043A \u043C\u0435\u0442\u0440\u043E\u0432."},reject:{bascule:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u043B \u0431\u044B \u043F\u043E\u0435\u0437\u0434\u0430 \u043A\u043E\u043B\u044C\u0446\u0430 \u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u043C \u043F\u0440\u043E\u0445\u043E\u0434\u0435 \u0441\u0443\u0434\u043D\u0430."},scene:{kind:"river",look:Vf,trees:"round",landmarks:[{type:"ras",x:-74,z:-176,ry:.3,s:.66},{type:"stalinka",x:96,z:-70,ry:Math.PI/2},{type:"stalinka",x:100,z:-146,ry:Math.PI/2}],span:72,deckY:13,waterY:0,bankY:9,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[52,24,100],target:[0,8,0]},view:{pos:[232,174,290],target:[0,2,0]}}},{id:"luzhniki",purpose:"metro",name:"\u041C\u0435\u0442\u0440\u043E \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 \u043D\u0430 \u043E\u0434\u043D\u043E\u043C \u043C\u043E\u0441\u0442\u0443",place:"\u041B\u0443\u0436\u043D\u0438\u043A\u0438 \u2014 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B \xB7 1958",year:1958,icon:"lm-msu",difficulty:3,span:108,height:15,flow:.4,wind:20,seismic:0,ground:"gravel",maxPiers:0,fairway:60,waves:.2,load:"metro",ideal:["arch"],brief:"\u041B\u0438\u043D\u0438\u044F \u043C\u0435\u0442\u0440\u043E \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437-\u043F\u043E\u0434 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B\u0445 \u0433\u043E\u0440 \u0438 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443 \u0443 \u041B\u0443\u0436\u043D\u0438\u043A\u043E\u0432. \u041D\u0430\u0434 \u043C\u0435\u0442\u0440\u043E \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u2014 \u043C\u043E\u0441\u0442 \u043D\u0443\u0436\u0435\u043D \u0434\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u044B\u0439. \u0420\u0443\u0441\u043B\u043E \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u043E\u0435.",task:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u043C\u0435\u0442\u0440\u043E \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u0440\u0435\u043A\u0443 \u043D\u0430 \u0434\u0432\u0443\u0445 \u044F\u0440\u0443\u0441\u0430\u0445 \u043E\u0434\u043D\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430.",loadInfo:"\u041C\u0435\u0442\u0440\u043E\u043F\u043E\u0435\u0437\u0434 \u0438\u0437 8 \u0432\u0430\u0433\u043E\u043D\u043E\u0432 \u2248 400 \u0442 \u043D\u0430 160 \u043C \u043F\u0443\u0442\u0438 (25 \u043A\u041D/\u043C) \u0438 \u043F\u043E\u0442\u043E\u043A \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439 \u043D\u0430 \u0432\u0435\u0440\u0445\u043D\u0435\u043C \u044F\u0440\u0443\u0441\u0435 (\u2248 15 \u043A\u041D/\u043C): q \u2248 40 \u043A\u041D/\u043C, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1.",real:{name:"\u041B\u0443\u0436\u043D\u0435\u0446\u043A\u0438\u0439 \u043C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442",year:"1958",text:"\u0414\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u044B\u0439 \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442: \u043D\u0430\u0432\u0435\u0440\u0445\u0443 \u2014 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438, \u0432\u043D\u0438\u0437\u0443 \u2014 \u043C\u0435\u0442\u0440\u043E \u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F \xAB\u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B\xBB \u0441 \u0441\u0430\u043C\u043E\u0439 \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u043E\u0439 \u043C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E \u043C\u0435\u0442\u0440\u043E (282 \u043C). \u0413\u043B\u0430\u0432\u043D\u0430\u044F \u0430\u0440\u043A\u0430 \u2014 108 \u043C. \u041F\u0440\u0438 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0435 \u0431\u0435\u0442\u043E\u043D \u0434\u043B\u044F \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u044F \u0442\u0432\u0435\u0440\u0434\u0435\u043D\u0438\u044F \u0441\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u043B\u0438 \u0441 \u0434\u043E\u0431\u0430\u0432\u043A\u043E\u0439 \u0441\u043E\u043B\u0438 \u2014 \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0430 \u0431\u044B\u0441\u0442\u0440\u043E \u0437\u0430\u0440\u0436\u0430\u0432\u0435\u043B\u0430, \u0438 \u0432 1980-\u0445 \u043C\u043E\u0441\u0442 \u0437\u0430\u043A\u0440\u044B\u043B\u0438 \u043D\u0430 \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E; \u0441\u0442\u0430\u043D\u0446\u0438\u044E \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u0437\u0430\u043D\u043E\u0432\u043E \u0432 2002 \u0433\u043E\u0434\u0443."},notes:{truss:"\u0414\u0432\u0443\u0445\u044A\u044F\u0440\u0443\u0441\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0430, \u043D\u043E \u0441\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0440\u0435\u0448\u0451\u0442\u043A\u0430 \u0437\u0430\u0441\u043B\u043E\u043D\u0438\u043B\u0430 \u0431\u044B \u041B\u0443\u0436\u043D\u0438\u043A\u0438 \u0438 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B \u2014 \u0430\u0440\u043A\u0430 \u043F\u043E\u0434 \u043D\u0430\u0441\u0442\u0438\u043B\u043E\u043C \u043B\u0435\u0433\u0447\u0435 \u0432\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u043F\u0435\u0439\u0437\u0430\u0436.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u0434\u043B\u044F 108 \u043C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u0435\u0435 \u0430\u0440\u043A\u0438 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0432\u0438\u0434 \u043D\u0430 \u0412\u043E\u0440\u043E\u0431\u044C\u0451\u0432\u044B \u0433\u043E\u0440\u044B.",tiedarch:"\u0410\u0440\u043A\u0430 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u0437\u0434\u043E\u043C \u0437\u0430\u043D\u044F\u043B\u0430 \u0431\u044B \u043C\u0435\u0441\u0442\u043E \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u044F\u0440\u0443\u0441\u0430: \u043C\u0435\u0442\u0440\u043E \u0438 \u0434\u043E\u0440\u043E\u0433\u0443 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u0440\u0430\u0437\u043D\u043E\u0441\u0438\u0442\u044C \u043F\u043E \u0432\u044B\u0441\u043E\u0442\u0435 \u0435\u0449\u0451 \u0441\u0438\u043B\u044C\u043D\u0435\u0435.",cable:"\u0412\u0430\u043D\u0442\u043E\u0432\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0433\u0438\u0431\u0447\u0435 \u0430\u0440\u043A\u0438, \u0430 \u043F\u043E\u0435\u0437\u0434\u0430 \u043C\u0435\u0442\u0440\u043E \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0436\u0451\u0441\u0442\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430; \u0432 1958 \u0433\u043E\u0434\u0443 \u0442\u0430\u043A\u0438\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u0432 \u041C\u043E\u0441\u043A\u0432\u0435 \u0435\u0449\u0451 \u043D\u0435 \u0441\u0442\u0440\u043E\u0438\u043B\u0438."},reject:{bascule:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0441 \u043B\u0438\u043D\u0438\u0435\u0439 \u043C\u0435\u0442\u0440\u043E \u2014 \u043A\u0430\u0436\u0434\u0430\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u043B\u0430 \u0431\u044B \u043F\u043E\u0435\u0437\u0434\u0430."},scene:{kind:"river",look:Vf,trees:"round",landmarks:[{type:"msu",x:-92,z:-172,ry:.25,s:.52},{type:"stadium",x:96,z:-44,s:.72}],span:84,deckY:16.6,waterY:0,bankY:12.55,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[60,27,118],target:[0,12,0]},view:{pos:[262,196,330],target:[0,4,0]}}},{id:"krymsky",purpose:"auto",name:"\u0421\u0430\u0434\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0447\u0435\u0440\u0435\u0437 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443",place:"\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u0432\u0430\u043B \xB7 1938",year:1938,icon:"lm-cathedral",difficulty:3,span:168,height:10,flow:.4,wind:22,seismic:0,ground:"gravel",maxPiers:0,fairway:100,waves:.3,load:"trucks",ideal:["suspension"],brief:"\u0412 1930-\u0445 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443 \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u0434\u043B\u044F \u043A\u0440\u0443\u043F\u043D\u044B\u0445 \u0441\u0443\u0434\u043E\u0432 \u2014 \u043C\u043E\u0441\u0442\u044B \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u043F\u0435\u0440\u0435\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u043B\u0438 \u0441 \u0431\u043E\u043B\u044C\u0448\u0438\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u043C\u0438. \u0421\u0430\u0434\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0434\u043E\u043B\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u0440\u0435\u043A\u0443 \u0443 \u041A\u0440\u044B\u043C\u0441\u043A\u043E\u0433\u043E \u0432\u0430\u043B\u0430 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C, \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435, \u0430 \u043F\u0440\u043E\u0435\u0437\u0436\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u2014 \u043E\u0441\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0435\u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438.",task:"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0440\u0443\u0441\u043B\u043E 168 \u043C \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0441 \u043D\u0438\u0437\u043A\u043E\u0439 \u043F\u0440\u043E\u0435\u0437\u0436\u0435\u0439 \u0447\u0430\u0441\u0442\u044C\u044E \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",loadInfo:"\u041F\u043E\u0442\u043E\u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u043F\u043E 30 \u0442 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 20 \u043C \u0432 \u0434\u0432\u0443\u0445 \u043F\u043E\u043B\u043E\u0441\u0430\u0445: q = 2 \xD7 30 \u0442 \xD7 9,81 / 20 \u043C \u2248 30 \u043A\u041D/\u043C.",real:{name:"\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",year:"1938",text:"\u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u041C\u043E\u0441\u043A\u0432\u044B: \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0446\u0435\u043F\u0438 \u043F\u0435\u0440\u0435\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B-\u043F\u043E\u0440\u0442\u0430\u043B\u044B, \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u2014 168 \u043C \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435, \u0430 \u043F\u0440\u043E\u0435\u0437\u0436\u0430\u044F \u0447\u0430\u0441\u0442\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0435\u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438. \u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440 \u2014 \u0410. \u0412. \u0412\u043B\u0430\u0441\u043E\u0432. \u041C\u043E\u0441\u0442 \u0432\u0435\u0434\u0451\u0442 \u043A \u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u043C\u0443 \u043F\u0430\u0440\u043A\u0443 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u044B \u0438 \u043E\u0442\u0434\u044B\u0445\u0430."},notes:{cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u043D\u0430 168 \u043C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u0430: \u0440\u0435\u0448\u0451\u0442\u043A\u0430 \u0432\u044B\u0441\u043E\u0442\u043E\u0439 \u0441 \u0434\u043E\u043C \u0437\u0430\u0441\u043B\u043E\u043D\u0438\u043B\u0430 \u0431\u044B \u0432\u0438\u0434 \u043D\u0430 \u0446\u0435\u043D\u0442\u0440.",arch:"\u0410\u0440\u043A\u0435 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u0443 \u043D\u0443\u0436\u0435\u043D \u043F\u043E\u0434\u044A\u0451\u043C \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u2014 \u043F\u0440\u043E\u0435\u0437\u0436\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0421\u0430\u0434\u043E\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430 \u0438 \u043F\u043E\u0434\u0445\u043E\u0434\u044B \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C \u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u043C\u0438.",tiedarch:"\u0410\u0440\u043A\u0430 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0438\u043B\u0430\u0441\u044C \u0431\u044B, \u043D\u043E \u0432\u0438\u0441\u044F\u0447\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0434\u0430\u043B\u0430 \u043B\u0451\u0433\u043A\u0438\u0439 \u0441\u0438\u043B\u0443\u044D\u0442 \u0438 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u0440\u0438 \u0442\u043E\u0439 \u0436\u0435 \u043D\u0438\u0437\u043A\u043E\u0439 \u043F\u0440\u043E\u0435\u0437\u0436\u0435\u0439 \u0447\u0430\u0441\u0442\u0438.",frame:"\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u043D\u0443\u0436\u0435\u043D \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u043F\u043E\u0434\u044A\u0451\u043C \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0438 \u0443\u043F\u043E\u0440 \u0432 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u0443 \u043D\u0438\u0437\u043A\u0438\u0445 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u044B\u0445 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043D\u0438\u0445 \u043D\u0435\u0442."},reject:{bascule:"\u0421\u0430\u0434\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0434\u043B\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438: \u043F\u043E \u043D\u0435\u043C\u0443 \u0438\u0434\u0451\u0442 \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A \u043C\u0430\u0448\u0438\u043D."},scene:{kind:"canal",trees:"round",landmarks:[{type:"cathedral",x:-94,z:-112,s:.7},{type:"peter",x:18,z:-82,s:.9,water:!0},{type:"gorkyGate",x:86,z:-40,s:.85}],span:90,deckY:6.2,waterY:0,bankY:4.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[40,30,120],target:[0,6,0]},view:{pos:[200,150,270],target:[0,0,0]}}},{id:"ttk",purpose:"auto",name:"\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u0430 \u043D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0438 \u043F\u0443\u0442\u044F\u043C\u0438",place:"\u0422\u0440\u0435\u0442\u044C\u0435 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \xB7 2003",year:2003,icon:"lm-city",difficulty:2,span:420,height:8,flow:.2,wind:18,seismic:0,ground:"clay",maxPiers:12,fairway:0,waves:0,load:"trucks",ideal:["beam"],brief:"\u041D\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0434\u043E\u043B\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438, \u0440\u0443\u0447\u044C\u0451\u043C \u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u043C\u0438 \u043F\u0443\u0442\u044F\u043C\u0438 \u0431\u0435\u0437 \u0441\u0432\u0435\u0442\u043E\u0444\u043E\u0440\u043E\u0432. \u041E\u043F\u043E\u0440\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u043E\u0435\u0437\u0434\u0430\u043C\u0438. \u0413\u0440\u0443\u043D\u0442 \u2014 \u0441\u0443\u0433\u043B\u0438\u043D\u043E\u043A.",task:"\u041F\u043E\u0434\u043D\u044F\u0442\u044C \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C \u043D\u0430 \u044D\u0441\u0442\u0430\u043A\u0430\u0434\u0443 \u0434\u043B\u0438\u043D\u043E\u0439 420 \u043C.",loadInfo:"\u041F\u043E\u0442\u043E\u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u043F\u043E 30 \u0442 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 20 \u043C \u0432 \u0434\u0432\u0443\u0445 \u043F\u043E\u043B\u043E\u0441\u0430\u0445: q = 2 \xD7 30 \u0442 \xD7 9,81 / 20 \u043C \u2248 30 \u043A\u041D/\u043C.",real:{name:"\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u0422\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430",year:"2003",text:"\u0422\u0440\u0435\u0442\u044C\u0435 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E (\u043E\u0442\u043A\u0440\u044B\u0442\u043E \u0432 2003 \u0433\u043E\u0434\u0443) \u0432\u043E \u043C\u043D\u043E\u0433\u0438\u0445 \u043C\u0435\u0441\u0442\u0430\u0445 \u043F\u043E\u0434\u043D\u044F\u0442\u043E \u043D\u0430 \u044D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u2014 \u043C\u043D\u043E\u0433\u043E\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u044B\u0435 \u0431\u0430\u043B\u043E\u0447\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u043D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438, \u043F\u043B\u043E\u0449\u0430\u0434\u044F\u043C\u0438 \u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u043C\u0438 \u043F\u0443\u0442\u044F\u043C\u0438. \u041E\u043F\u043E\u0440\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432 \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u0435\u0441\u044F\u0442\u043A\u043E\u0432 \u043C\u0435\u0442\u0440\u043E\u0432, \u0430 \u0431\u0430\u043B\u043A\u0438 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442 \u0431\u044B\u0441\u0442\u0440\u043E \u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430\u0434\u043E\u043B\u0433\u043E."},notes:{truss:"\u0424\u0435\u0440\u043C\u044B \u2014 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432; \u043D\u0430\u0434 \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u043C\u0438 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0435\u0435 \u043F\u0440\u043E\u0441\u0442\u044B\u0435 \u0431\u0430\u043B\u043A\u0438.",cantilever:"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0435 \u0444\u0435\u0440\u043C\u044B \u043D\u0438 \u043A \u0447\u0435\u043C\u0443.",tiedarch:"\u0410\u0440\u043A\u0438 \u043D\u0430\u0434 \u043A\u0430\u0436\u0434\u044B\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0441\u043B\u043E\u0436\u043D\u0435\u0435 \u0438 \u0434\u043E\u0440\u043E\u0436\u0435 \u043F\u0440\u043E\u0441\u0442\u044B\u0445 \u0431\u0430\u043B\u043E\u043A \u2014 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043D\u0443\u0436\u043D\u044B.",suspension:"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u0434\u043E\u0440\u043E\u0433\u043E\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0435 \u043D\u0443\u0436\u0435\u043D.",cable:"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E \u2014 \u043F\u0438\u043B\u043E\u043D\u044B \u0438 \u0432\u0430\u043D\u0442\u044B \u043E\u043A\u0443\u043F\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u0445."},reject:{bascule:"\u041D\u0430\u0434 \u0443\u043B\u0438\u0446\u0430\u043C\u0438 \u0438 \u043F\u0443\u0442\u044F\u043C\u0438 \u043D\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0430 \u2014 \u0440\u0430\u0437\u0432\u043E\u0434\u0438\u0442\u044C \u043C\u043E\u0441\u0442 \u043D\u0435\u0437\u0430\u0447\u0435\u043C.",pontoon:"\u0417\u0434\u0435\u0441\u044C \u043D\u0435\u0442 \u0448\u0438\u0440\u043E\u043A\u043E\u0439 \u0432\u043E\u0434\u044B \u2014 \u043F\u043E\u043D\u0442\u043E\u043D\u0430\u043C \u043D\u0435 \u043D\u0430 \u0447\u0435\u043C \u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F."},scene:{kind:"cut",trees:"round",landmarks:[{type:"moscowCity",x:-150,z:-262,ry:.3,s:.72}],span:170,deckY:24,waterY:0,bankY:20,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[104,44,156],target:[0,20,0]},view:{pos:[508,340,597],target:[0,10,0]}}},{id:"zhivopisny",purpose:"auto",name:"\u0411\u043E\u043B\u044C\u0448\u0435\u043F\u0440\u043E\u043B\u0451\u0442\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u0439\u043C\u0443",place:"\u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u044B\u0439 \u0431\u043E\u0440 \xB7 2007",year:2007,icon:"lm-bor",difficulty:4,span:410,height:25,flow:.3,wind:24,seismic:0,ground:"silt",maxPiers:0,fairway:120,waves:.3,load:"trucks",ideal:["cable"],brief:"\u041C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u044C \u043D\u0430 \u0441\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u0435 \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u0440\u0435\u043A\u0443 \u0443 \u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u043E\u0433\u043E \u0431\u043E\u0440\u0430. \u0420\u0443\u0441\u043B\u043E \u0438 \u043F\u043E\u0439\u043C\u0430 \u0448\u0438\u0440\u043E\u043A\u0438\u0435, \u043E\u043F\u043E\u0440\u044B \u0432 \u0432\u043E\u0434\u0435 \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u0435 \u0445\u043E\u0442\u044F\u0442, \u0433\u0440\u0443\u043D\u0442\u044B \u043F\u043E\u0439\u043C\u044B \u0441\u043B\u0430\u0431\u044B\u0435. \u041D\u0443\u0436\u0435\u043D \u043E\u0434\u0438\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043E\u043A\u043E\u043B\u043E 410 \u043C.",task:"\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C 410 \u043C \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u0434\u043B\u044F \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439.",loadInfo:"\u041F\u043E\u0442\u043E\u043A \u0433\u0440\u0443\u0437\u043E\u0432\u0438\u043A\u043E\u0432 \u043F\u043E 30 \u0442 \u2014 \u043A\u0430\u0436\u0434\u044B\u0435 20 \u043C \u0432 \u0434\u0432\u0443\u0445 \u043F\u043E\u043B\u043E\u0441\u0430\u0445: q = 2 \xD7 30 \u0442 \xD7 9,81 / 20 \u043C \u2248 30 \u043A\u041D/\u043C.",real:{name:"\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",year:"2007",text:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u041C\u043E\u0441\u043A\u0432\u0443-\u0440\u0435\u043A\u0443 \u0443 \u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u043E\u0433\u043E \u0431\u043E\u0440\u0430: \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u2014 409,5 \u043C, \u0432\u0430\u043D\u0442\u044B \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u044B \u043A \u043F\u0438\u043B\u043E\u043D\u0443-\u0430\u0440\u043A\u0435, \u0432\u0435\u0440\u0448\u0438\u043D\u0430 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043D\u0430 105 \u043C \u043D\u0430\u0434 \u0440\u0435\u043A\u043E\u0439. \u041E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435 \u043D\u0435\u0442 \u2014 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0443 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442."},notes:{suspension:"\u0412\u0438\u0441\u044F\u0447\u0435\u043C\u0443 \u043C\u043E\u0441\u0442\u0443 \u043D\u0443\u0436\u043D\u044B \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0435 \u0430\u043D\u043A\u0435\u0440\u043D\u044B\u0435 \u043C\u0430\u0441\u0441\u0438\u0432\u044B, \u0432 \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0437\u0430\u0434\u0435\u043B\u044B\u0432\u0430\u044E\u0442 \u043A\u0430\u0431\u0435\u043B\u0438, \u2014 \u0432 \u0441\u043B\u0430\u0431\u043E\u043C \u0433\u0440\u0443\u043D\u0442\u0435 \u043F\u043E\u0439\u043C\u044B \u043E\u043D\u0438 \u043E\u0447\u0435\u043D\u044C \u0434\u043E\u0440\u043E\u0433\u0438.",cantilever:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u0430\u044F \u0444\u0435\u0440\u043C\u0430 \u043D\u0430 410 \u043C \u0432\u0435\u0441\u0438\u0442 \u0432 \u0440\u0430\u0437\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u0432\u0430\u043D\u0442\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u0438 \u0441\u0442\u043E\u0438\u0442 \u0434\u043E\u0440\u043E\u0436\u0435."},reject:{bascule:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 410 \u043C \u0438 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442 \u043F\u043E\u0442\u043E\u043A \u043C\u0430\u0448\u0438\u043D \u043F\u0440\u0438 \u043A\u0430\u0436\u0434\u043E\u0439 \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0435."},scene:{kind:"lake",trees:"pine",treeSide:-1,treeCount:340,landmarks:[{type:"panelTower",x:150,z:-96,ry:.4},{type:"panelTower",x:196,z:-160,ry:.2},{type:"panelTower",x:132,z:-214,ry:.5},{type:"panelTower",x:236,z:-64,ry:.3},{type:"panelTower",x:220,z:-246,ry:.15}],span:150,deckY:12.2,waterY:0,bankY:2.2,sun:{elevation:48,azimuth:50},exposure:.95,cam:{pos:[44,60,130],target:[0,8,0]},view:{pos:[388,259,470],target:[0,0,0]}}}],hn=i=>Kn.find(t=>t.id===i),fu=i=>du.find(t=>t.id===i);var pu=[{id:"beam",name:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0435",note:"\u041F\u0440\u043E\u043B\u0451\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431, \u043E\u043F\u043E\u0440\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435."},{id:"frame",name:"\u0420\u0430\u043C\u043D\u044B\u0435",note:"\u0420\u0438\u0433\u0435\u043B\u044C \u0436\u0451\u0441\u0442\u043A\u043E \u0441\u0432\u044F\u0437\u0430\u043D \u0441\u043E \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438 \u2014 \u0438\u0437\u0433\u0438\u0431 \u0434\u0435\u043B\u0438\u0442\u0441\u044F \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438."},{id:"arch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0435",note:"\u0410\u0440\u043A\u0430 \u0441\u0436\u0430\u0442\u0430 \u0438 \u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442 \u043E\u043F\u043E\u0440\u044B; \u0440\u0430\u0441\u043F\u043E\u0440 \u0431\u0435\u0440\u0443\u0442 \u0431\u0435\u0440\u0435\u0433\u0430 \u0438\u043B\u0438 \u0437\u0430\u0442\u044F\u0436\u043A\u0430."},{id:"hanging",name:"\u0412\u0438\u0441\u044F\u0447\u0438\u0435 \u0438 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0435",note:"\u041F\u0440\u043E\u043B\u0451\u0442 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D \u043A \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B\u043C \u043A\u0430\u0431\u0435\u043B\u044F\u043C \u0438\u043B\u0438 \u0432\u0430\u043D\u0442\u0430\u043C."},{id:"special",name:"\u041E\u0441\u043E\u0431\u044B\u0435",note:"\u041F\u043E\u0434\u0432\u0438\u0436\u043D\u044B\u0435 \u0438 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0435 \u043C\u043E\u0441\u0442\u044B \u0434\u043B\u044F \u043E\u0441\u043E\u0431\u044B\u0445 \u0443\u0441\u043B\u043E\u0432\u0438\u0439."}],_n=[{id:"beam",name:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439",full:"\u0411\u0430\u043B\u043E\u0447\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"beam",moscow:"\u042D\u0441\u0442\u0430\u043A\u0430\u0434\u044B \u0422\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u0446\u0430 (2003), \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u044B \u041C\u041A\u0410\u0414",icon:"br-beam",material:"\u041F\u0440\u0435\u0434\u043D\u0430\u043F\u0440\u044F\u0436\u0451\u043D\u043D\u044B\u0439 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 60\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:60,multiSpan:!0,capacity:75,windLimit:40,seismicLimit:8.5,railFactor:1,needsRock:!1,costPerM:8,color:12170410,summary:"\u0421\u0430\u043C\u0430\u044F \u043F\u0440\u043E\u0441\u0442\u0430\u044F \u0438 \u0440\u0430\u0441\u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0451\u043D\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430: \u0431\u0430\u043B\u043A\u0430 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445 \u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0438\u0437\u0433\u0438\u0431. \u0412\u0435\u0440\u0445 \u0431\u0430\u043B\u043A\u0438 \u0441\u0436\u0430\u0442, \u043D\u0438\u0437 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442.",pros:["\u0414\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u0441\u044F","\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0432\u0438\u0430\u0434\u0443\u043A\u043E\u0432 \u0441 \u043C\u043D\u043E\u0433\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"],cons:["\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440","\u041E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435 \u0443\u044F\u0437\u0432\u0438\u043C\u044B \u0434\u043B\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F"],examples:["\u0411\u043E\u043B\u044C\u0448\u0438\u043D\u0441\u0442\u0432\u043E \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u043E\u0432","\u0412\u0438\u0430\u0434\u0443\u043A\u0438 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u044B\u0445 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0435\u0439"],theory:"forces"},{id:"truss",name:"\u0424\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0444\u0435\u0440\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"beam",moscow:null,icon:"br-truss",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 160\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:160,multiSpan:!0,capacity:90,windLimit:45,seismicLimit:8,railFactor:1.05,needsRock:!1,costPerM:13,color:4157274,summary:"\u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u0438\u0437 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432: \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u0442\u0435\u0440\u0436\u0435\u043D\u044C \u043B\u0438\u0431\u043E \u0441\u0436\u0430\u0442, \u043B\u0438\u0431\u043E \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442. \u041B\u0451\u0433\u043A\u0430\u044F \u0438 \u043E\u0447\u0435\u043D\u044C \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u2014 \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430 \u0436\u0435\u043B\u0435\u0437\u043D\u044B\u0445 \u0434\u043E\u0440\u043E\u0433.",pros:["\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C \u2014 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u041C\u0430\u043B\u044B\u0439 \u0432\u0435\u0441 \u043F\u0440\u0438 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u043A\u0440\u0430\u0441\u043A\u0438 \u0438 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u044F","\u041C\u043D\u043E\u0433\u043E \u0443\u0437\u043B\u043E\u0432 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0439"],examples:["\u041C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0415\u043D\u0438\u0441\u0435\u0439 \u0432 \u041A\u0440\u0430\u0441\u043D\u043E\u044F\u0440\u0441\u043A\u0435 (1899)","\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u0412\u043E\u043B\u0433\u0443"],theory:"types"},{id:"cantilever",name:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439",full:"\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043D\u0441\u043E\u043B\u044C\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"beam",moscow:"\u041F\u0430\u0440\u044F\u0449\u0438\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0417\u0430\u0440\u044F\u0434\u044C\u0435 (2017) \u2014 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u043A\u043E\u043D\u0441\u043E\u043B\u044C \u0441 \u0432\u044B\u043D\u043E\u0441\u043E\u043C 70 \u043C \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439",icon:"br-cantilever",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 550\xA0\u043C",maxSpan:550,multiSpan:!1,capacity:85,windLimit:42,seismicLimit:7.5,railFactor:1,needsRock:!1,costPerM:18,color:10238762,summary:"\u0414\u0432\u0435 \u043A\u043E\u043D\u0441\u043E\u043B\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 \u043D\u0430\u0432\u0441\u0442\u0440\u0435\u0447\u0443 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0443 \u043E\u0442 \u043E\u043F\u043E\u0440 \u0438 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u043E\u0439 \u0432\u0441\u0442\u0430\u0432\u043A\u043E\u0439. \u041C\u043E\u0436\u043D\u043E \u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0431\u0435\u0437 \u043B\u0435\u0441\u043E\u0432 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.",pros:["\u041C\u043E\u043D\u0442\u0430\u0436 \u0431\u0435\u0437 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u043E\u043F\u043E\u0440 \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435","\u0412\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u0430"],cons:["\u041E\u0447\u0435\u043D\u044C \u043C\u0430\u0441\u0441\u0438\u0432\u043D\u044B\u0439 \u0438 \u0434\u043E\u0440\u043E\u0433\u043E\u0439","\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u0435\u043D \u043A \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0435"],examples:["\u0424\u043E\u0440\u0442-\u0411\u0440\u0438\u0434\u0436, \u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0438\u044F (1890)","\u041A\u0432\u0435\u0431\u0435\u043A\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u041A\u0430\u043D\u0430\u0434\u0430 (549\xA0\u043C)"],theory:"history"},{id:"frame",name:"\u0420\u0430\u043C\u043D\u044B\u0439",full:"\u0420\u0430\u043C\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438",group:"frame",moscow:null,icon:"br-frame",material:"\u0416\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D, \u0441\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 380\xA0\u043C",maxSpan:380,multiSpan:!1,capacity:80,windLimit:42,seismicLimit:8,railFactor:.95,needsRock:!1,thrust:.7,costPerM:14,color:10462618,summary:"\u0411\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0430 \u0441 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0443\u043F\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0432 \u0441\u043A\u043B\u043E\u043D\u044B. \u0421\u0442\u043E\u0439\u043A\u0438 \u0441\u0436\u0430\u0442\u044B \u0438 \u0443\u043A\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0430\u043B\u043A\u0438; \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u0440\u0430\u0441\u043F\u043E\u0440, \u043D\u043E \u043C\u0435\u043D\u044C\u0448\u0435, \u0447\u0435\u043C \u0443 \u0430\u0440\u043A\u0438.",pros:["\u041D\u0435\u0442 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435 \u2014 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0431\u0443\u0440\u043D\u044B\u0445 \u0440\u0435\u043A","\u0414\u0435\u0448\u0435\u0432\u043B\u0435 \u0430\u0440\u043A\u0438 \u043F\u0440\u0438 \u0441\u0440\u0435\u0434\u043D\u0438\u0445 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u0445"],cons:["\u041D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u043B\u043E\u043D\u044B \u0434\u043B\u044F \u0443\u043F\u043E\u0440\u0430 \u0441\u0442\u043E\u0435\u043A","\u041F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0443\u0436\u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0430 \u0434\u043B\u044F \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u0445 \u0441\u0442\u043E\u0435\u043A"],examples:["\u0412\u0438\u0430\u0434\u0443\u043A \u0421\u0444\u0430\u043B\u0430\u0441\u0441\u0430, \u0418\u0442\u0430\u043B\u0438\u044F (376\xA0\u043C)","\u0420\u0430\u043C\u043D\u044B\u0435 \u043F\u0443\u0442\u0435\u043F\u0440\u043E\u0432\u043E\u0434\u044B \u0433\u043E\u0440\u043E\u0434\u0441\u043A\u0438\u0445 \u043C\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043B\u0435\u0439"],theory:"forces"},{id:"arch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439",full:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 (\u0440\u0430\u0441\u043F\u043E\u0440\u043D\u0430\u044F \u0430\u0440\u043A\u0430)",group:"arch",moscow:"\u0411\u043E\u043B\u044C\u0448\u043E\u0439 \u041C\u043E\u0441\u043A\u0432\u043E\u0440\u0435\u0446\u043A\u0438\u0439 \u043C\u043E\u0441\u0442 (1938), \u041B\u0443\u0436\u043D\u0435\u0446\u043A\u0438\u0439 \u043C\u0435\u0442\u0440\u043E\u043C\u043E\u0441\u0442 (1958)",icon:"br-arch",material:"\u0421\u0442\u0430\u043B\u044C \u0438 \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D",spanRange:"\u0434\u043E 550\xA0\u043C",maxSpan:550,multiSpan:!1,capacity:80,windLimit:45,seismicLimit:9,railFactor:.95,needsRock:!0,costPerM:17,color:14275268,summary:"\u0410\u0440\u043A\u0430 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u0432 \u0441\u0436\u0430\u0442\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0440\u0430\u0441\u043F\u043E\u0440. \u041D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F.",pros:["\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435 \u0443\u0449\u0435\u043B\u044C\u044F \u0431\u0435\u0437 \u043E\u043F\u043E\u0440","\u0414\u043E\u043B\u0433\u043E\u0432\u0435\u0447\u0435\u043D \u0438 \u043A\u0440\u0430\u0441\u0438\u0432"],cons:["\u0422\u0440\u0435\u0431\u0443\u0435\u0442 \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u0431\u0435\u0440\u0435\u0433\u043E\u0432","\u0421\u043B\u043E\u0436\u043D\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436 \u0430\u0440\u043A\u0438"],examples:["\u041C\u043E\u0441\u0442 \u0412\u0430\u043D\u044C\u0441\u044F\u043D\u044C, \u041A\u0438\u0442\u0430\u0439 (420\xA0\u043C)","\u0420\u0438\u043C\u0441\u043A\u0438\u0439 \u0430\u043A\u0432\u0435\u0434\u0443\u043A \u041F\u043E\u043D-\u0434\u044E-\u0413\u0430\u0440"],theory:"forces"},{id:"tiedarch",name:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443",full:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443 (\u0441 \u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439)",noun:"\u0410\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0435\u0437\u0434\u043E\u0439 \u043F\u043E\u043D\u0438\u0437\u0443",group:"arch",moscow:"\u041F\u0443\u0448\u043A\u0438\u043D\u0441\u043A\u0438\u0439 \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0438 \u043C\u043E\u0441\u0442 \u0411\u043E\u0433\u0434\u0430\u043D\u0430 \u0425\u043C\u0435\u043B\u044C\u043D\u0438\u0446\u043A\u043E\u0433\u043E \u2014 \u0430\u0440\u043A\u0438 \u0436\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 1907 \u0433\u043E\u0434\u0430",icon:"br-tiedarch",material:"\u0421\u0442\u0430\u043B\u044C",spanRange:"\u0434\u043E 280\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:280,multiSpan:!0,capacity:85,windLimit:44,seismicLimit:8.5,railFactor:1,needsRock:!1,costPerM:16,color:5998256,summary:"\u0410\u0440\u043A\u0430 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u0437\u0436\u0435\u0439 \u0447\u0430\u0441\u0442\u044C\u044E, \u0430 \u043F\u0440\u043E\u0435\u0437\u0434 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D \u043A \u043D\u0435\u0439. \u0420\u0430\u0441\u043F\u043E\u0440 \u043E\u0431\u044B\u0447\u043D\u043E \u0437\u0430\u043C\u044B\u043A\u0430\u0435\u0442 \u0437\u0430\u0442\u044F\u0436\u043A\u0430 \u2014 \u0431\u0430\u043B\u043A\u0430 \u0432\u043D\u0438\u0437\u0443, \u043D\u0430\u0442\u044F\u043D\u0443\u0442\u0430\u044F \u043A\u0430\u043A \u0442\u0435\u0442\u0438\u0432\u0430 \u043B\u0443\u043A\u0430, \u2014 \u0438 \u043D\u0430 \u043E\u043F\u043E\u0440\u044B \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u0435.",pros:["\u041D\u0435 \u043D\u0443\u0436\u043D\u044B \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u0433\u043E\u0434\u0438\u0442\u0441\u044F \u0434\u043B\u044F \u0441\u043B\u0430\u0431\u044B\u0445 \u0433\u0440\u0443\u043D\u0442\u043E\u0432","\u041F\u0440\u043E\u043B\u0451\u0442\u044B \u043C\u043E\u0436\u043D\u043E \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u044F\u0434 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445"],cons:["\u0410\u0440\u043A\u0430 \u0438 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438 \u043D\u0430\u0434 \u0434\u043E\u0440\u043E\u0433\u043E\u0439 \u2014 \u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u043C\u043E\u043D\u0442\u0430\u0436","\u0414\u043E\u0440\u043E\u0436\u0435 \u0431\u0430\u043B\u043E\u0447\u043D\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0442\u043E\u0433\u043E \u0436\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430"],examples:["\u0410\u0440\u043E\u0447\u043D\u044B\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043C\u043E\u0441\u0442\u0430 \u0447\u0435\u0440\u0435\u0437 \u041A\u0435\u0440\u0447\u0435\u043D\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u043B\u0438\u0432 (227\xA0\u043C)","\u041C\u043E\u0441\u0442 \u0424\u0435\u043C\u0430\u0440\u043D\u0437\u0443\u043D\u0434, \u0413\u0435\u0440\u043C\u0430\u043D\u0438\u044F (248\xA0\u043C)"],theory:"forces"},{id:"suspension",name:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439",full:"\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u0441 \u043D\u0435\u0441\u0443\u0449\u0438\u043C\u0438 \u043A\u0430\u0431\u0435\u043B\u044F\u043C\u0438",group:"hanging",moscow:"\u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442 (1938) \u2014 \u0435\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0432\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442 \u041C\u043E\u0441\u043A\u0432\u044B, \u043F\u0440\u043E\u043B\u0451\u0442 168 \u043C",icon:"br-suspension",material:"\u0421\u0442\u0430\u043B\u044C, \u043A\u0430\u0431\u0435\u043B\u0438 \u0438\u0437 \u043F\u0440\u043E\u0432\u043E\u043B\u043E\u043A",spanRange:"\u0434\u043E 2\xA0000\xA0\u043C",maxSpan:2e3,multiSpan:!1,capacity:45,windLimit:50,seismicLimit:9,railFactor:.5,needsRock:!1,costPerM:32,color:12863532,summary:"\u0413\u043B\u0430\u0432\u043D\u044B\u0435 \u043A\u0430\u0431\u0435\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u044B \u0447\u0435\u0440\u0435\u0437 \u043F\u0438\u043B\u043E\u043D\u044B \u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0432 \u0430\u043D\u043A\u0435\u0440\u0430\u0445 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430\u0445; \u0431\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438 \u0432\u0438\u0441\u0438\u0442 \u043D\u0430 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0430\u0445.",pros:["\u0420\u0435\u043A\u043E\u0440\u0434\u043D\u044B\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u2014 \u0434\u043E 2\xA0\u043A\u043C","\u041D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u0443"],cons:["\u0413\u0438\u0431\u043A\u0438\u0439: \u043F\u043B\u043E\u0445\u043E \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432","\u041D\u0443\u0436\u043D\u0430 \u0430\u044D\u0440\u043E\u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0431\u0430\u043B\u043A\u0430 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u0438 \u2014 \u0438\u043D\u0430\u0447\u0435 \u0444\u043B\u0430\u0442\u0442\u0435\u0440"],examples:["\u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u0412\u043E\u0440\u043E\u0442\u0430, \u0421\u0428\u0410 (1\xA0280\xA0\u043C)","\u041C\u043E\u0441\u0442 \u0427\u0430\u043D\u0430\u043A\u043A\u0430\u043B\u0435-1915, \u0422\u0443\u0440\u0446\u0438\u044F (2\xA0023\xA0\u043C)"],theory:"calc"},{id:"cable",name:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439",full:"\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0434\u0432\u0443\u043C\u044F \u043F\u0438\u043B\u043E\u043D\u0430\u043C\u0438",group:"hanging",since:1955,sinceNote:"\u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u0435\u0449\u0451 \u043D\u0435 \u0441\u0442\u0440\u043E\u0438\u043B\u0438: \u043F\u0435\u0440\u0432\u044B\u0439 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442 \u2014 \u0421\u0442\u0440\u0451\u043C\u0441\u0443\u043D\u0434 \u0432 \u0428\u0432\u0435\u0446\u0438\u0438 (1955\u20131956).",moscow:"\u0416\u0438\u0432\u043E\u043F\u0438\u0441\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 (2007) \u2014 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 409,5 \u043C",icon:"br-cable",material:"\u0421\u0442\u0430\u043B\u044C, \u0432\u044B\u0441\u043E\u043A\u043E\u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u043A\u0430\u043D\u0430\u0442\u044B",spanRange:"\u0434\u043E 1\xA0100\xA0\u043C",maxSpan:1100,multiSpan:!1,capacity:60,windLimit:48,seismicLimit:9,railFactor:.85,needsRock:!1,costPerM:25,color:15659765,summary:"\u041F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u0432\u0435\u0448\u0435\u043D\u043E \u043A \u043F\u0438\u043B\u043E\u043D\u0430\u043C \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C\u0438 \u043A\u0430\u043D\u0430\u0442\u0430\u043C\u0438 \u2014 \u0432\u0430\u043D\u0442\u0430\u043C\u0438. \u0412\u0430\u043D\u0442\u044B \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u044B, \u043F\u0438\u043B\u043E\u043D\u044B \u0441\u0436\u0430\u0442\u044B.",pros:["\u0411\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u044B \u043F\u0440\u0438 \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u0438","\u0416\u0451\u0441\u0442\u0447\u0435 \u0432\u0438\u0441\u044F\u0447\u0435\u0433\u043E \u2014 \u043C\u0435\u043D\u044C\u0448\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u0439"],cons:["\u0412\u044B\u0441\u043E\u043A\u0438\u0435 \u043F\u0438\u043B\u043E\u043D\u044B","\u0414\u043E\u0440\u043E\u0433\u0438\u0435 \u043A\u0430\u043D\u0430\u0442\u044B \u0438 \u0438\u0445 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435"],examples:["\u0420\u0443\u0441\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u0412\u043B\u0430\u0434\u0438\u0432\u043E\u0441\u0442\u043E\u043A (1\xA0104\xA0\u043C)","\u041C\u043E\u0441\u0442 \u0421\u0443\u0442\u0443\u043D, \u041A\u0438\u0442\u0430\u0439 (1\xA0088\xA0\u043C)"],theory:"types"},{id:"bascule",name:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439",full:"\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u043C\u0438\u0441\u044F \u043A\u0440\u044B\u043B\u044C\u044F\u043C\u0438",group:"special",moscow:"\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u0440\u0430\u0437\u0432\u043E\u0434\u043D\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u043D\u0435\u0442: \u0441\u0443\u0434\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u043F\u043E\u0434 \u0432\u044B\u0441\u043E\u043A\u0438\u043C\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0430\u043C\u0438",icon:"br-bascule",material:"\u0421\u0442\u0430\u043B\u044C, \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B \u0438 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u0432\u0435\u0441\u044B",spanRange:"\u0434\u043E 70\xA0\u043C \u0432 \u043F\u0440\u043E\u043B\u0451\u0442\u0435",maxSpan:70,multiSpan:!0,capacity:65,windLimit:32,seismicLimit:7.5,railFactor:.9,needsRock:!1,movable:!0,costPerM:21,color:8219477,summary:"\u041A\u0440\u044B\u043B\u044C\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043E\u0441\u0435\u0439 \u043D\u0430 \u043E\u043F\u043E\u0440\u0430\u0445 \u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E\u0442\u0441\u044F, \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u044F \u0441\u0443\u0434\u0430 \u043B\u044E\u0431\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u044B. \u041F\u0440\u043E\u0442\u0438\u0432\u043E\u0432\u0435\u0441\u044B \u0432 \u043E\u043F\u043E\u0440\u0430\u0445 \u0443\u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0448\u0438\u0432\u0430\u044E\u0442 \u043A\u0440\u044B\u043B\u044C\u044F.",pros:["\u041D\u0438\u0437\u043A\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u0438 \u043F\u0440\u0438 \u044D\u0442\u043E\u043C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0441\u0443\u0434\u043E\u0432","\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0446\u0435\u043D\u0442\u0440\u043E\u0432 \u0433\u043E\u0440\u043E\u0434\u043E\u0432"],cons:["\u0421\u043B\u043E\u0436\u043D\u044B\u0435 \u043C\u0435\u0445\u0430\u043D\u0438\u0437\u043C\u044B, \u0434\u043E\u0440\u043E\u0433\u043E\u0435 \u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043F\u043E \u043C\u043E\u0441\u0442\u0443 \u043F\u0440\u0435\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0432\u0440\u0435\u043C\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438"],examples:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442, \u0421\u0430\u043D\u043A\u0442-\u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433 (1916)","\u0422\u0430\u0443\u044D\u0440\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442, \u041B\u043E\u043D\u0434\u043E\u043D (1894)"],theory:"types"},{id:"pontoon",name:"\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439",full:"\u041F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",group:"special",moscow:"\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u043D\u0430\u043F\u043B\u0430\u0432\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u0431\u044B\u0432\u0430\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u043C\u0438",icon:"br-pontoon",material:"\u0421\u0442\u0430\u043B\u044C, \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0435 \u043F\u043E\u043D\u0442\u043E\u043D\u044B",spanRange:"\u043B\u044E\u0431\u043E\u0439 \u2014 \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435",maxSpan:1e5,multiSpan:!1,floating:!0,capacity:24,windLimit:22,seismicLimit:9,railFactor:.3,needsRock:!1,costPerM:4,color:5925752,summary:"\u041D\u0430\u0441\u0442\u0438\u043B \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0445 \u043F\u043E\u043D\u0442\u043E\u043D\u0430\u0445, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u0438\u043B\u0430 \u0410\u0440\u0445\u0438\u043C\u0435\u0434\u0430. \u0421\u0442\u0440\u043E\u0438\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u043E, \u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u0432\u043E\u0434\u0435.",pros:["\u041E\u0447\u0435\u043D\u044C \u0434\u0451\u0448\u0435\u0432 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F","\u041D\u0435 \u043D\u0443\u0436\u043D\u044B \u043E\u043F\u043E\u0440\u044B \u043D\u0430 \u0441\u043B\u0430\u0431\u043E\u043C \u0434\u043D\u0435"],cons:["\u0411\u043E\u0438\u0442\u0441\u044F \u0442\u0435\u0447\u0435\u043D\u0438\u044F, \u0432\u043E\u043B\u043D \u0438 \u0432\u0435\u0442\u0440\u0430","\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E"],examples:["\u041C\u043E\u0441\u0442 \u042D\u0432\u0435\u0440\u0433\u0440\u0438\u043D-\u041F\u043E\u0439\u043D\u0442, \u0421\u0428\u0410","\u0412\u043E\u0435\u043D\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u041F\u041C\u041F"],theory:"types"}];var Dn=i=>_n.find(t=>t.id===i);var jv=[{id:"ped",name:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F",short:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u044B",icon:"load-ped",q:6,dyn:1,note:"\u0422\u043E\u043B\u043F\u0430 \u043B\u044E\u0434\u0435\u0439, 4\xA0\u043A\u041F\u0430 \u043D\u0430 \u0442\u0440\u043E\u0442\u0443\u0430\u0440"},{id:"cars",name:"\u041B\u0435\u0433\u043A\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442",short:"\u041B\u0435\u0433\u043A\u043E\u0432\u044B\u0435",icon:"load-car",q:18,dyn:1,note:"\u041F\u043E\u0442\u043E\u043A \u043B\u0435\u0433\u043A\u043E\u0432\u044B\u0445 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0435\u0439"},{id:"trucks",name:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u041014)",short:"\u0413\u0440\u0443\u0437\u043E\u0432\u044B\u0435",icon:"load-truck",q:30,dyn:1,note:"\u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u043E \u043C\u043E\u0442\u0438\u0432\u0430\u043C \u041014 (\u0421\u041F 35.13330)"},{id:"metro",name:"\u041C\u0435\u0442\u0440\u043E \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 (\u0434\u0432\u0430 \u044F\u0440\u0443\u0441\u0430)",short:"\u041C\u0435\u0442\u0440\u043E",icon:"load-train",q:40,dyn:1.1,rail:!0,note:"\u041C\u0435\u0442\u0440\u043E\u043F\u043E\u0435\u0437\u0434 \u0438\u0437 8 \u0432\u0430\u0433\u043E\u043D\u043E\u0432 \u2248 400\xA0\u0442 \u043D\u0430 160\xA0\u043C \u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 \u043D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u044F\u0440\u0443\u0441\u0435"},{id:"rail",name:"\u0416\u0435\u043B\u0435\u0437\u043D\u043E\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F (\u042114)",short:"\u041F\u043E\u0435\u0437\u0434",icon:"load-train",q:48,dyn:1.1,rail:!0,note:"\u0413\u0440\u0443\u0437\u043E\u0432\u043E\u0439 \u0441\u043E\u0441\u0442\u0430\u0432, \u0434\u0438\u043D\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 1,1"}],Ir=[{id:"low",name:"\u041D\u0438\u0437\u043A\u0430\u044F",k:.8},{id:"mid",name:"\u0421\u0440\u0435\u0434\u043D\u044F\u044F",k:1},{id:"high",name:"\u0412\u044B\u0441\u043E\u043A\u0430\u044F",k:1.25}],Jn=i=>jv.find(t=>t.id===i);var Qv=`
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
</svg>`,ty=`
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
</svg>`,ey=`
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
</svg>`,ny=`
<svg class="diagram" viewBox="0 0 560 170" role="img" aria-label="\u041A\u043E\u044D\u0444\u0444\u0438\u0446\u0438\u0435\u043D\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u044F">
  <rect x="30" y="49" width="500" height="8" fill="#444"/>
  <rect x="30" y="49" width="240" height="8" fill="var(--c-ok)"/>
  <rect x="30" y="109" width="500" height="8" fill="#444"/>
  <rect x="30" y="109" width="500" height="8" fill="var(--c-fail)"/>
  <line x1="430" y1="28" x2="430" y2="140" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="434" y="24" class="d-lbl">u = 1 (\u043F\u0440\u0435\u0434\u0435\u043B)</text>
  <text x="30" y="88" class="d-lbl">u = 0,6 \u2192 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 K \u2248 1,7</text>
  <text x="30" y="150" class="d-lbl">u = 1,25 \u2192 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438</text>
</svg>`,jn=[{id:"history",title:"\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F",icon:"th-history",minutes:6,lead:"\u041C\u043E\u0441\u0442\u044B \u2014 \u043E\u0434\u043D\u0438 \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u0434\u0440\u0435\u0432\u043D\u0438\u0445 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0445 \u0441\u043E\u043E\u0440\u0443\u0436\u0435\u043D\u0438\u0439. \u0418\u0445 \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432: \u0434\u0435\u0440\u0435\u0432\u043E, \u043A\u0430\u043C\u0435\u043D\u044C, \u0447\u0443\u0433\u0443\u043D, \u0441\u0442\u0430\u043B\u044C, \u0436\u0435\u043B\u0435\u0437\u043E\u0431\u0435\u0442\u043E\u043D.",body:`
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
      ${Qv}
      <p>\u041F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439 \u0431\u0430\u043B\u043A\u0430 \u043F\u0440\u043E\u0433\u0438\u0431\u0430\u0435\u0442\u0441\u044F. \u0412\u0435\u0440\u0445\u043D\u0438\u0435 \u0432\u043E\u043B\u043E\u043A\u043D\u0430 \u0443\u043A\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u2014 <span class="c-compress">\u0441\u0436\u0430\u0442\u0438\u0435</span>, \u043D\u0438\u0436\u043D\u0438\u0435 \u0443\u0434\u043B\u0438\u043D\u044F\u044E\u0442\u0441\u044F \u2014 <span class="c-tension">\u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>. \u0411\u0435\u0442\u043E\u043D \u0445\u043E\u0440\u043E\u0448\u043E \u0441\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u0436\u0430\u0442\u0438\u044E, \u043D\u043E \u043F\u043B\u043E\u0445\u043E \u2014 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u044E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432 \u043D\u0438\u0436\u043D\u044E\u044E \u0437\u043E\u043D\u0443 \u043A\u043B\u0430\u0434\u0443\u0442 \u0441\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u0430\u0440\u043C\u0430\u0442\u0443\u0440\u0443.</p>
      <h3>\u0410\u0440\u043A\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u0441\u0436\u0430\u0442\u0438\u0435</h3>
      ${ty}
      <p>\u0410\u0440\u043A\u0430 \xAB\u0440\u0430\u0441\u043F\u0438\u0440\u0430\u0435\u0442\xBB \u0431\u0435\u0440\u0435\u0433\u0430 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0438\u043B\u043E\u0439 \u2014 <b>\u0440\u0430\u0441\u043F\u043E\u0440\u043E\u043C</b>. \u041F\u043E\u044D\u0442\u043E\u043C\u0443 \u0440\u0430\u0441\u043F\u043E\u0440\u043D\u044B\u0435 \u0430\u0440\u043A\u0438 \u0441\u0442\u0430\u0432\u044F\u0442 \u043D\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0435, \u043B\u0443\u0447\u0448\u0435 \u0441\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435: \u043F\u043E\u0434 \u0440\u0430\u0441\u043F\u043E\u0440\u043E\u043C \u0441\u043B\u0430\u0431\u044B\u0439 \u0433\u0440\u0443\u043D\u0442 \u0441\u0434\u0432\u0438\u043D\u0435\u0442\u0441\u044F, \u0438 \u0430\u0440\u043A\u0430 \u0440\u0430\u0437\u0440\u0443\u0448\u0438\u0442\u0441\u044F. \u0415\u0441\u043B\u0438 \u0431\u0435\u0440\u0435\u0433\u0430 \u0441\u043B\u0430\u0431\u044B\u0435, \u0440\u0430\u0441\u043F\u043E\u0440 \u0437\u0430\u043C\u044B\u043A\u0430\u044E\u0442 <b>\u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439</b> \u2014 \u0440\u0430\u0441\u0442\u044F\u043D\u0443\u0442\u043E\u0439 \u0431\u0430\u043B\u043A\u043E\u0439 \u043C\u0435\u0436\u0434\u0443 \u043F\u044F\u0442\u0430\u043C\u0438 \u0430\u0440\u043A\u0438. \u0422\u0430\u043A \u0443\u0441\u0442\u0440\u043E\u0435\u043D \u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0441 \u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439.</p>
      <h3>\u041A\u0430\u0431\u0435\u043B\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0430 \u0440\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</h3>
      ${ey}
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
      ${ny}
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
      <div class="t-note"><b>\u0412 \u0438\u0433\u0440\u0435</b>\u041A\u0430\u0436\u0434\u044B\u0439 \u043A\u0435\u0439\u0441 \u2014 \u043E\u0434\u043D\u0430 \u0438\u0437 \u044D\u0442\u0438\u0445 \u0438\u0441\u0442\u043E\u0440\u0438\u0439. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u0435\u0439\u0441, \u043F\u043E\u0434\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u0438 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u0432\u044B\u0431\u043E\u0440 \u0441 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u043C \u0440\u0435\u0448\u0435\u043D\u0438\u0435\u043C \u0432 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u043A\u0435\u0439\u0441\u0430.</div>`,quiz:{q:"\u041F\u043E\u0447\u0435\u043C\u0443 \u0434\u043B\u044F \u041A\u0440\u044B\u043C\u0441\u043A\u043E\u0433\u043E \u043C\u043E\u0441\u0442\u0430 \u0432 1938 \u0433\u043E\u0434\u0443 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043B\u0438 \u0432\u0430\u043D\u0442\u043E\u0432\u0443\u044E \u0441\u0445\u0435\u043C\u0443?",options:["\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0445 \u043C\u043E\u0441\u0442\u043E\u0432 \u0442\u043E\u0433\u0434\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0441\u0442\u0440\u043E\u0438\u043B\u0438","\u0412\u0430\u043D\u0442\u043E\u0432\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u043D\u0435 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044E\u0442 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438","\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u0432\u0430\u043D\u0442\u043E\u0432\u044B\u0435 \u043C\u043E\u0441\u0442\u044B \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B"],answer:0}}],Ec=i=>jn.find(t=>t.id===i);var Yt=(i,t=0)=>Number(i).toLocaleString("ru-RU",{minimumFractionDigits:t,maximumFractionDigits:t}),de="\xA0",Tc=i=>Yt(i,i<1&&Math.round(i*100)%10!==0?2:1),Qn=(i,[t,e,n])=>{if(!Number.isInteger(i))return e;let s=Math.abs(i)%100,r=s%10;return s>10&&s<20?n:r===1?t:r>=2&&r<=4?e:n},Lr=["\u0431\u0430\u043B\u043B","\u0431\u0430\u043B\u043B\u0430","\u0431\u0430\u043B\u043B\u043E\u0432"],mu=i=>Yt(i,Number.isInteger(i)?0:1),Dr={ok:{label:"\u041C\u043E\u0441\u0442 \u043F\u0440\u043E\u0448\u0451\u043B \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435",short:"\u041D\u0430\u0434\u0451\u0436\u043D\u043E"},warn:{label:"\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442, \u043D\u043E \u043D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435",short:"\u041D\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0435"},fail:{label:"\u041C\u043E\u0441\u0442 \u043D\u0435 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443",short:"\u0420\u0430\u0437\u0440\u0443\u0448\u0435\u043D\u0438\u0435"}};function Hi(i,t){if(t.floating)return{spans:1,effSpan:0,piers:0};if(!t.multiSpan)return{spans:1,effSpan:i.span,piers:0};let e=Math.max(1,Math.ceil(i.span/(t.maxSpan*.85))),n=Math.min(i.maxPiers+1,e);return{spans:n,effSpan:i.span/n,piers:n-1}}var Pr=i=>i.noun||`${i.name} \u043C\u043E\u0441\u0442`,Qo=i=>i[0].toLowerCase()+i.slice(1),Gf={rock:.45,gravel:.8,clay:1.25,silt:1.7};function as(i,t,e,n="mid",s=!0){let r=Ir.find(w=>w.id===n)||Ir[1],o=Hi(i,t),a=t.floating?0:o.effSpan/t.maxSpan,c=e.rail?1/t.railFactor:1,l=e.q*e.dyn*r.k,h=l*c,u=t.capacity*(1.15-.35*Math.min(a,1.2))/Math.max(1,a),d=[];{let w=t.floating?.1:a,y;t.floating?y="\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043B\u0435\u0436\u0430\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435 \u2014 \u0434\u043B\u0438\u043D\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u043D\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0430.":o.spans>1?y=`${o.spans} ${Qn(o.spans,["\u043F\u0440\u043E\u043B\u0451\u0442","\u043F\u0440\u043E\u043B\u0451\u0442\u0430","\u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432"])} \u043F\u043E ${Yt(o.effSpan)}${de}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 ${Yt(t.maxSpan)}${de}\u043C.`:y=`\u041F\u0440\u043E\u043B\u0451\u0442 ${Yt(i.span)}${de}\u043C \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C ${Yt(t.maxSpan)}${de}\u043C.`;let M="";w>1&&(t.multiSpan?i.maxPiers===0?M=`\u0412 \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 ${Qo(Pr(t))} \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${Yt(t.maxSpan)}${de}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${Yt(i.span)}${de}\u043C \u2014 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E.`:M=`\u0414\u0430\u0436\u0435 \u0441 ${i.maxPiers} ${Qn(i.maxPiers,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u043E\u0439 \u043E\u043F\u043E\u0440\u043E\u0439","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438"])} \u043F\u0440\u043E\u043B\u0451\u0442 ${Yt(o.effSpan)}${de}\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0445 \u0432 \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 ${Yt(t.maxSpan)}${de}\u043C.`:M=`\u0412 \u0443\u0447\u0435\u0431\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438 ${Qo(Pr(t))} \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 ${Yt(t.maxSpan)}${de}\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${Yt(i.span)}${de}\u043C.`),d.push({id:"span",name:"\u0414\u043B\u0438\u043D\u0430 \u043F\u0440\u043E\u043B\u0451\u0442\u0430",u:w,text:y,fail:M,theory:"types"})}{let w=h/u,y=`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${Yt(l,1)}${de}\u043A\u041D/\u043C \xB7 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C ${Yt(u/c,1)}${de}\u043A\u041D/\u043C.`,M="";w>1&&(M=e.rail&&t.railFactor<=.5?`${Pr(t)} \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0433\u0438\u0431\u043A\u0438\u0439 \u0434\u043B\u044F \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043F\u043E\u0435\u0437\u0434\u043E\u0432: \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E.`:e.rail&&t.railFactor<.9?`${Pr(t)} \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D \u043D\u0430 \u0442\u0430\u043A\u0443\u044E \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u043E\u0442 \u043F\u043E\u0435\u0437\u0434\u043E\u0432: \u0434\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \u0442\u044F\u0436\u0451\u043B\u043E\u0433\u043E \u0441\u043E\u0441\u0442\u0430\u0432\u0430 \u043F\u0435\u0440\u0435\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0435 \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u0435.`:`\u041F\u043E\u0433\u043E\u043D\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 ${Yt(l,1)}${de}\u043A\u041D/\u043C \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u043D\u0435\u0441\u0443\u0449\u0443\u044E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043D\u043E\u0433\u043E \u0441\u0442\u0440\u043E\u0435\u043D\u0438\u044F (${Yt(u/c,1)}${de}\u043A\u041D/\u043C).`),d.push({id:"strength",name:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C",u:w,text:y,fail:M,theory:"loads"})}{let w=h/t.capacity*(.55+.6*Math.min(a,3))*(t.floating,1),y=e.rail?600:400,M=Math.round(y/Math.max(w,.05)),I=`\u041F\u0440\u043E\u0433\u0438\u0431 \u2248 L/${Yt(M)} \u043F\u0440\u0438 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u043C L/${y}.`,D=w>1?`\u041F\u0440\u043E\u0433\u0438\u0431 \u0432 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 (L/${Yt(M)}) \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E L/${y} \u2014 \u043C\u043E\u0441\u0442 \xAB\u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0435\u0442\xBB.`:"";d.push({id:"stiffness",name:"\u0416\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C (\u043F\u0440\u043E\u0433\u0438\u0431)",u:w,text:I,fail:D,theory:"calc"})}{let w=t.windLimit/(1+.25*Math.min(a,1.5)),y=i.wind/w,M=a<.05?`\u0412\u0435\u0442\u0435\u0440 ${Yt(i.wind)}${de}\u043C/\u0441 \xB7 \u043F\u0440\u0435\u0434\u0435\u043B \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u0438 ${Yt(w)}${de}\u043C/\u0441.`:`\u0412\u0435\u0442\u0435\u0440 ${Yt(i.wind)}${de}\u043C/\u0441 \xB7 \u0434\u043B\u044F \u043F\u0440\u043E\u043B\u0451\u0442\u0430 ${Yt(o.effSpan)}${de}\u043C \u043F\u0440\u0435\u0434\u0435\u043B \u2248${de}${Yt(w)}${de}\u043C/\u0441.`,I=y>1?`\u0412\u0435\u0442\u0435\u0440 ${Yt(i.wind)}${de}\u043C/\u0441 \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u0440\u0435\u0434\u0435\u043B\u0430 \u2248${de}${Yt(w)}${de}\u043C/\u0441 \u0434\u043B\u044F \u0442\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u2014 \u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F (\u0432\u0441\u043F\u043E\u043C\u043D\u0438\u0442\u0435 \u043C\u043E\u0441\u0442 \u0422\u0430\u043A\u043E\u043C\u0430-\u041D\u044D\u0440\u0440\u043E\u0443\u0437, 1940).`:"";d.push({id:"wind",name:"\u0412\u0435\u0442\u0440\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",u:y,text:M,fail:I,theory:"calc"})}{let w=i.seismic/t.seismicLimit,y=i.seismic?`\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C ${i.seismic}${de}${Qn(i.seismic,Lr)} \xB7 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 ${mu(t.seismicLimit)}${de}${Qn(t.seismicLimit,Lr)}.`:"\u0420\u0430\u0439\u043E\u043D \u043D\u0435\u0441\u0435\u0439\u0441\u043C\u0438\u0447\u0435\u043D.",M=w>1?`\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0437\u0435\u043C\u043B\u0435\u0442\u0440\u044F\u0441\u0435\u043D\u0438\u0435 \u0441\u0438\u043B\u043E\u0439 ${i.seismic}${de}${Qn(i.seismic,Lr)}.`:"";d.push({id:"seismic",name:"\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",u:w,text:y,fail:M,theory:"loads"})}{let w=.35,y=`\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u2014 ${fi[i.ground].short}.`,M="",I={rock:0,gravel:.1,clay:.15,silt:.25}[i.ground];if(t.floating){let D=Math.max(i.flow/1.2,i.waves/1,.2),B=i.height>15;w=B?Math.max(D,2.4):D,y=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${Tc(i.flow)}${de}\u043C/\u0441 \xB7 \u0432\u043E\u043B\u043D\u0430 ${Yt(i.waves,1)}${de}\u043C.`;let V=D>1?i.flow>1.2?`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${Tc(i.flow)}${de}\u043C/\u0441 \u0441\u043E\u0440\u0432\u0451\u0442 \u043F\u043E\u043D\u0442\u043E\u043D\u044B \u0441 \u044F\u043A\u043E\u0440\u0435\u0439`:`\u0412\u043E\u043B\u043D\u044B \u0432\u044B\u0441\u043E\u0442\u043E\u0439 ${Yt(i.waves,1)}${de}\u043C \u0440\u0430\u0437\u0440\u0443\u0448\u0430\u0442 \u043F\u043B\u0430\u0432\u0443\u0447\u0438\u0439 \u043D\u0430\u0441\u0442\u0438\u043B`:"";B&&V?M=`${V}, \u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0435 ${Yt(i.height)}${de}\u043C.`:B?M="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043B\u0435\u0436\u0438\u0442 \u043D\u0430 \u0432\u043E\u0434\u0435, \u0430 \u0434\u043E\u0440\u043E\u0433\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u043E\u0439\u0442\u0438 \u0432\u044B\u0441\u043E\u043A\u043E \u043D\u0430\u0434 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435\u043C.":V&&(M=`${V}.`)}else if(t.needsRock)w=Gf[i.ground],y=`\u0420\u0430\u0441\u043F\u043E\u0440 \u0430\u0440\u043A\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F \u043D\u0430 ${fi[i.ground].acc}.`,w>1&&(M=`\u0410\u0440\u043A\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430 \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0440\u0430\u0441\u043F\u043E\u0440 \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u043A\u0430\u043B\u0430, \u0430 \u0437\u0434\u0435\u0441\u044C ${fi[i.ground].name.toLowerCase()}.`);else if(t.thrust){w=Gf[i.ground]*t.thrust,y=`\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u0435 \u0441\u0442\u043E\u0439\u043A\u0438 \u0443\u043F\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u0432 ${fi[i.ground].acc}.`;let D=w>1,B=i.height<5;B&&(w=Math.max(w,1.6)),D&&B?M=`\u0421\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u043A\u043B\u043E\u043D\u044B \u0438 \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C ${fi[i.ground].name.toLowerCase()} \u0438 \u0434\u043E\u0440\u043E\u0433\u0430 \u043B\u0438\u0448\u044C \u0432 ${mu(i.height)}${de}\u043C \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.`:B?M=`\u041D\u0430\u043A\u043B\u043E\u043D\u043D\u044B\u043C \u0441\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C, \u0430 \u0437\u0434\u0435\u0441\u044C \u0434\u043E\u0440\u043E\u0433\u0430 \u043B\u0438\u0448\u044C \u0432 ${mu(i.height)}${de}\u043C \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439.`:D&&(M=`\u0421\u0442\u043E\u0439\u043A\u0438 \u0440\u0430\u043C\u044B \u043F\u0435\u0440\u0435\u0434\u0430\u044E\u0442 \u043D\u0430 \u0441\u043A\u043B\u043E\u043D\u044B \u0440\u0430\u0441\u043F\u043E\u0440 \u2014 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442, \u0430 \u0437\u0434\u0435\u0441\u044C ${fi[i.ground].name.toLowerCase()}.`)}else if(t.multiSpan&&Hi(i,t).piers>0){let D=Hi(i,t).piers;w=.35+i.flow/3+I*1.2,y=`${D} ${Qn(D,["\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u0430\u044F \u043E\u043F\u043E\u0440\u0430","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B","\u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0445 \u043E\u043F\u043E\u0440"])} \xB7 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 ${Tc(i.flow)}${de}\u043C/\u0441.`,w>1&&(M=`\u0422\u0435\u0447\u0435\u043D\u0438\u0435 ${Tc(i.flow)}${de}\u043C/\u0441 \u043F\u043E\u0434\u043C\u043E\u0435\u0442 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B \u0432 \u0440\u0443\u0441\u043B\u0435.`)}else w=({cable:.5,suspension:.5,cantilever:.45,bascule:.5,tiedarch:.4}[t.id]||.35)+I;d.push({id:"ground",name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B",u:w,text:y,fail:M,theory:"materials"})}if(i.fairway>0){let w,y="";if(t.floating)w=2,y="\u041F\u043E\u043D\u0442\u043E\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 \u0441\u0443\u0434\u043E\u0445\u043E\u0434\u0441\u0442\u0432\u043E.";else{let I=Hi(i,t).effSpan;w=i.fairway/I,w>1&&(y=`\u041E\u043F\u043E\u0440\u044B \u0441\u0443\u0436\u0430\u044E\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u0434\u043E ${Yt(I)}${de}\u043C \u043F\u0440\u0438 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0445 ${Yt(i.fairway)}${de}\u043C.`)}let M=`\u0422\u0440\u0435\u0431\u0443\u0435\u043C\u0430\u044F \u0448\u0438\u0440\u0438\u043D\u0430 \u0441\u0443\u0434\u043E\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u2014 ${Yt(i.fairway)}${de}\u043C.`;t.movable&&w<=1?M=`\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 ${Yt(Hi(i,t).effSpan)}${de}\u043C \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u2014 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0441\u0443\u0434\u0430 \u043B\u044E\u0431\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u044B.`:t.movable&&(y=`\u0420\u0430\u0437\u0432\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 (\u0434\u043E ${Yt(t.maxSpan)}${de}\u043C) \u043D\u0435 \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434 \u0448\u0438\u0440\u0438\u043D\u043E\u0439 ${Yt(i.fairway)}${de}\u043C.`),d.push({id:"fairway",name:"\u0421\u0443\u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442",u:w,text:M,fail:y,theory:"types"})}i.year&&t.since&&i.year<t.since&&d.push({id:"era",name:"\u0422\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0438 \u044D\u043F\u043E\u0445\u0438",u:2,text:"",fail:`\u0412 ${i.year} \u0433\u043E\u0434\u0443 ${t.sinceNote}`,theory:"history"}),i.reject?.[t.id]&&d.push({id:"case",name:"\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0437\u0430\u0434\u0430\u0447\u0438",u:1.6,text:"",fail:i.reject[t.id],theory:"types"});let p=Math.max(...d.map(w=>w.u)),m=p>1?"fail":p>.8?"warn":"ok",_=1/Math.max(p,.01),g=d.reduce((w,y)=>y.u>w.u?y:w,d[0]),f={ped:.6,cars:1,trucks:1.2,metro:1.5,rail:1.4}[e.id]??1,S=i.span*t.costPerM*f,v=i.ideal.includes(t.id),x=0;m!=="fail"&&(x=v&&m==="ok"?3:m==="ok"?2:1);let b;if(m==="fail")b=g.fail||"\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.";else if(m==="warn")b=`\u0412\u0441\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B, \u043D\u043E \u043F\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435 \xAB${g.name.toLowerCase()}\xBB \u0437\u0430\u043F\u0430\u0441 \u043F\u043E\u0447\u0442\u0438 \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043D: ${Math.round(g.u*100)}% \u043E\u0442 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0433\u043E.`;else if(v)b=`${t.full} \u2014 \u043E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438.`;else if(i.notes?.[t.id])b=`\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u043E\u043D \u0445\u0443\u0436\u0435: ${Qo(i.notes[t.id])}`;else if(!s)b="\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u0435\u0441\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435.";else{let w=_n.filter(y=>i.ideal.includes(y.id)).map(y=>({b:y,r:as(i,y,e,n,!1)})).filter(y=>y.r.status!=="fail").sort((y,M)=>y.r.cost-M.r.cost);w.length?w[0].r.cost<S?b=`\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0435\u0441\u0442\u044C \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0435\u0435 \u0438 \u0434\u0435\u0448\u0435\u0432\u043B\u0435 \u2014 ${Qo(Pr(w[0].b))}.`:b=`\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443, \u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u0440\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0435\u0435 ${Qo(Pr(w[0].b))}.`:b="\u041C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443. \u041E\u043F\u0442\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0435 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u0441\u0445\u0435\u043C\u044B \u0441 \u043D\u0435\u0439 \u043D\u0435 \u0441\u043F\u0440\u0430\u0432\u044F\u0442\u0441\u044F \u2014 \u0437\u0434\u0435\u0441\u044C \u044D\u0442\u043E \u0445\u043E\u0440\u043E\u0448\u0435\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u0435."}let E=Dr[m].label,A=Dr[m].short;return m==="fail"&&(g.id==="fairway"?(E="\u041C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",A="\u041D\u0435 \u0433\u043E\u0434\u0438\u0442\u0441\u044F"):["span","ground","era","case"].includes(g.id)&&(E="\u0421\u0445\u0435\u043C\u0430 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438",A="\u041D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442")),{status:m,title:E,short:A,stars:x,safety:_,maxU:p,checks:d,worst:g,verdict:b,cost:S,layout:Hi(i,t),q:l,capacity:u,ideal:v}}function Wf(i){return i>=1e3?`${Yt(i/1e3,1)} \u043C\u043B\u0440\u0434 \u20BD`:`${Yt(i)} \u043C\u043B\u043D \u20BD`}var Nr=class extends ai{constructor(){super();let t=new Me;t.deleteAttribute("uv");let e=new Ae({side:Ze}),n=new Ae,s=new zo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ut(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new In(t,n,6),a=new Ye;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ut(t,Ur(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ut(t,Ur(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ut(t,Ur(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ut(t,Ur(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ut(t,Ur(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Ut(t,Ur(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ur(i){return new Oo({color:0,emissive:16777215,emissiveIntensity:i})}function ta(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Be,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=$f(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);let m=$f(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function $f(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ge(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ls(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Vi=new Uint8Array(512);{let i=ls(1337),t=Array.from({length:256},(e,n)=>n);for(let e=255;e>0;e--){let n=Math.floor(i()*(e+1));[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)Vi[e]=t[e&255]}var Fr=(i,t,e)=>{let n=i&7,s=n<4?t:e,r=n<4?e:t;return(n&1?-s:s)+(n&2?-2*r:2*r)},Xf=i=>i*i*i*(i*(i*6-15)+10);function gu(i,t){let e=Math.floor(i)&255,n=Math.floor(t)&255;i-=Math.floor(i),t-=Math.floor(t);let s=Xf(i),r=Xf(t),o=Vi[e]+n,a=Vi[e+1]+n,c=Fr(Vi[o],i,t)+s*(Fr(Vi[a],i-1,t)-Fr(Vi[o],i,t)),l=Fr(Vi[o+1],i,t-1)+s*(Fr(Vi[a+1],i-1,t-1)-Fr(Vi[o+1],i,t-1));return(c+r*(l-c))*.35}function An(i,t,e=5,n=2,s=.5){let r=0,o=.5,a=1;for(let c=0;c<e;c++)r+=o*gu(i*a,t*a),a*=n,o*=s;return r}var Ue=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},xe=(i,t,e)=>Math.min(e,Math.max(t,i)),Ns=(i,t,e)=>i+(t-i)*e;function Or(i,t,e,{repeat:n=!0,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=t;let o=r.getContext("2d");e(o,i,t);let a=new yo(r);return n&&(a.wrapS=a.wrapT=ji),s&&(a.colorSpace=ln),a.anisotropy=4,a}function xu(i,t,e,n,s,r,o=2){let a=ls(r);for(let c=0;c<n;c++)i.fillStyle=s[Math.floor(a()*s.length)],i.globalAlpha=.05+a()*.12,i.fillRect(a()*t,a()*e,o,o);i.globalAlpha=1}var an={};function qf(){return an.road||(an.road=Or(512,256,(i,t,e)=>{i.fillStyle="#3a3d42",i.fillRect(0,0,t,e),xu(i,t,e,9e3,["#22252a","#55585e","#2c2f33"],3),i.fillStyle="#e9e6dc",i.fillRect(0,14,t,6),i.fillRect(0,e-20,t,6),i.fillStyle="#f2c94c";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-3,80,6)}))}function ea(){return an.rail||(an.rail=Or(512,256,(i,t,e)=>{i.fillStyle="#6b6258",i.fillRect(0,0,t,e),xu(i,t,e,16e3,["#4a433b","#8d8377","#3b352f","#a39a8e"],5,3);for(let n=6;n<t;n+=32)i.fillStyle="#4a3a2c",i.fillRect(n,56,16,144),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(n+13,56,3,144);i.fillStyle="#b8bcc2",i.fillRect(0,86,t,8),i.fillRect(0,162,t,8),i.fillStyle="#e4e7eb",i.fillRect(0,87,t,3),i.fillRect(0,163,t,3)}))}function _u(){return an.concrete||(an.concrete=Or(256,256,(i,t,e)=>{i.fillStyle="#cfcac0",i.fillRect(0,0,t,e),xu(i,t,e,7e3,["#9d978c","#e6e1d6","#b3ada2"],11,2),i.strokeStyle="rgba(0,0,0,.08)";for(let n=0;n<e;n+=64)i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke()}))}function Ac(){return an.grid||(an.grid=Or(512,512,(i,t,e)=>{i.fillStyle="#eef1f5",i.fillRect(0,0,t,e),i.strokeStyle="rgba(70,90,120,.14)",i.lineWidth=1;for(let n=0;n<=t;n+=32)i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,e),i.stroke(),i.beginPath(),i.moveTo(0,n+.5),i.lineTo(t,n+.5),i.stroke();i.strokeStyle="rgba(70,90,120,.3)",i.lineWidth=2,i.strokeRect(1,1,t-2,e-2)},{}))}function Yf(){return an.strata||(an.strata=Or(8,128,(i,t,e)=>{i.fillStyle="#e4e6e9",i.fillRect(0,0,t,e),i.fillStyle="#ffffff",i.fillRect(0,0,t,2),i.fillStyle="#b9bec6",i.fillRect(0,2,t,2),i.fillStyle="#d3d6db",i.fillRect(0,64,t,1)}))}function vu(){return an.lane||(an.lane=Or(512,256,(i,t,e)=>{i.fillStyle="#2c3038",i.fillRect(0,0,t,e),i.fillStyle="#c9ced8",i.fillRect(0,14,t,4),i.fillRect(0,e-18,t,4),i.fillStyle="#9aa1ad";for(let n=0;n<t;n+=128)i.fillRect(n+16,e/2-2,72,4)}))}var iy=new L(1,0,0),sy=new L(0,1,0),yu=new Me(1,1,1),Mu=new cn(1,1,1,10,1),it=(i,t,e)=>new L(i,t,e);function wi(i,t,e,n,s){if(!i.heightAt)return i.groundAt(t);let r=1/0;for(let o=0;o<=4;o++)for(let a=0;a<=2;a++)r=Math.min(r,i.heightAt(t-e+2*e*o/4,n+(s-n)*a/2));return r}function Wn(i){return i.castShadow=!0,i.receiveShadow=!0,i}function te(i,t,e,n,s,r,o=1){let a=new L().subVectors(e,t),c=a.length(),l;return o>1?l=new Ut(new Me(c,s,n,o,1,1),r):(l=new Ut(yu,r),l.scale.set(c,s,n)),l.position.addVectors(t,e).multiplyScalar(.5),l.quaternion.setFromUnitVectors(iy,a.normalize()),i.add(Wn(l)),l}function Fs(i,t,e,n,s,r=1){let o=new L().subVectors(e,t),a=o.length(),c;return r>1?c=new Ut(new cn(n,n,a,8,r),s):(c=new Ut(Mu,s),c.scale.set(n,a,n)),c.position.addVectors(t,e).multiplyScalar(.5),c.quaternion.setFromUnitVectors(sy,o.normalize()),i.add(Wn(c)),c}function vn(i,t,e,n,s,r,o,a,c=1){let l=new Ut(new Me(e-t,s-n,o-r,c,1,1),a);return l.position.set((t+e)/2,(n+s)/2,(r+o)/2),i.add(Wn(l)),l}function Zf(i,t,e,n,s=120){let r=new dr(t),o=new Ut(new No(r,s,e,8,!1),n);return i.add(Wn(o)),o}function Ei(i,t="steel"){let e=t==="steel",n=_u(),s={color:i,metalness:e?.55:.05,roughness:e?.42:.82,map:e?null:n},r=qf().clone(),o=ea().clone();r.needsUpdate=o.needsUpdate=!0;let a=(c,l)=>(c.userData.layer=l,c);return{roadMap:r,railMap:o,road:a(Vn({color:16777215,roughness:.9,map:r,role:"b",sb:.25,sp:.75,halfH:.3}),"deck"),slab:a(Vn({color:12104617,roughness:.85,map:n,role:"b",sb:.25,sp:.75,halfH:.35}),"deck"),curb:a(Vn({color:10131086,roughness:.8,map:n,role:"n"}),"deck"),rail:a(Vn({color:14212578,metalness:.5,roughness:.55,role:"n"}),"deck"),concrete:a(Vn({color:12433582,roughness:.88,map:n,role:"c",sb:.5,sp:.5}),"base"),comp:(c=.6,l=.6)=>Vn({...s,role:"c",sb:c,sp:l}),tens:(c=.6,l=.6,h=i)=>Vn({...s,color:h,role:"t",sb:c,sp:l}),bend:(c,l=.25,h=1)=>Vn({...s,role:"b",sb:l,sp:h,halfH:c}),neutral:()=>Vn({...s,role:"n"}),cable:(c=.6,l=.9)=>a(Vn({color:15330801,metalness:.8,roughness:.3,role:"t",sb:c,sp:l}),"cables")}}function Gn(i,t,e,n,s,r){let o=n-e,a=xe(Math.round(o/1.5),6,220),c=(e+n)/2,l=new Ut(new Me(o,.7,r,a,1,1),t.slab);l.position.set(c,s-.45,0),i.add(Wn(l));let h=new En(o,r-2.2,a,1);h.rotateX(-Math.PI/2);let u=h.attributes.uv;for(let f=0;f<u.count;f++)u.setX(f,u.getX(f)*o/12);let d=new Ut(h,t.road);d.position.set(c,s-.08,0),d.receiveShadow=!0,i.add(d),t.roadMap.repeat.set(1,1),t.railMap.repeat.set(12/9,1);for(let f of[-1,1]){let S=new Ut(new Me(o,.32,1.1,a,1,1),t.curb);S.position.set(c,s+.02,f*(r/2-.55)),i.add(Wn(S));for(let v of[.62,1.12]){let x=new Ut(new Me(o,.1,.1,a,1,1),t.rail);x.position.set(c,s+.18+v,f*(r/2-.1)),i.add(x)}}let p=Math.max(2,Math.floor(o/2.4)),m=new In(yu,t.rail,p*2),_=new Te,g=0;for(let f=0;f<p;f++){let S=e+(f+.5)*o/p;for(let v of[-1,1])_.compose(it(S,s+.75,v*(r/2-.1)),new qe,it(.1,1.2,.1)),m.setMatrixAt(g++,_)}m.castShadow=!0,i.add(m)}function Os(i,t,e,n,s,r,o=7){for(let a of[-1,1]){let c=a*(e/2-1),l=a*(e/2+o);vn(i,Math.min(c,l),Math.max(c,l),Math.min(r,n)-16,n-.8,-s/2-1.2,s/2+1.2,t.concrete)}}function Br(i,t,e,n,s,r,o,a){let l=r-1.1;for(let h of[-o*.27,o*.27]){let u=l-s;if(u<=.2)continue;let d=new Ut(Mu,t);d.scale.set(a,u,a),d.position.set(n,s+u/2,h),d.userData.layer="base",i.add(Wn(d))}if(vn(i,n-a*1.3,n+a*1.3,l,r,-o*.5,o*.5,e).userData.layer="base",r-s>22){let h=s+(l-s)*.5;vn(i,n-a*.6,n+a*.6,h-.5,h+.5,-o*.27,o*.27,e).userData.layer="base"}}function ry(i){let{S:t,D:e,W:n,spans:s}=i,r=new Ee,o=Ei(i.color,"concrete");o.slab=Vn({color:12104617,roughness:.85,map:_u(),role:"c",sb:.25,sp:.75}),o.slab.userData.layer="deck";let a=t/s,c=xe(a*.06,1.1,3.4),l=e-.8,h=o.bend(c/2,.25,1);for(let d of[-n*.3,0,n*.3]){let p=new Ut(new Me(t+2,c,1.1,s*24,1,1),h);p.position.set(0,l-c/2,d),r.add(Wn(p))}Gn(r,o,-t/2-1,t/2+1,e,n);let u=o.comp(.55,.55);for(let d=1;d<s;d++){let p=-t/2+d*a,m=xe(a*.03,.6,1.4);Br(r,u,o.concrete,p,wi(i,p,m,-n*.3,n*.3)-2,l-c,n,m)}return Os(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function oy(i){let{S:t,D:e,W:n,spans:s}=i,r=new Ee,o=Ei(i.color,"steel"),a=t/s,c=xe(a*.15,4.5,16),l=Math.max(6,2*Math.round(a/(c*1.1)/2)),h=a/l,u=n/2+.45,d=e-.55,p=d+c,m=o.comp(.35,1),_=o.tens(.35,1),g=o.comp(.5,.35),f=o.tens(.95,.3),S=o.neutral(),v=o.bend(.5,.3,.6),x=xe(c*.06,.5,.9);for(let b=0;b<s;b++){let E=-t/2+b*a;for(let w of[-u,u]){te(r,it(E,d,w),it(E+a,d,w),x,x*1.1,_,l*3),te(r,it(E+h,p,w),it(E+a-h,p,w),x*1.1,x*1.1,m,l*3),te(r,it(E,d,w),it(E+h,p,w),x*1.1,x*1.1,m,4),te(r,it(E+a,d,w),it(E+a-h,p,w),x*1.1,x*1.1,m,4);for(let y=1;y<l;y++)te(r,it(E+y*h,d,w),it(E+y*h,p,w),x*.7,x*.7,g,2);for(let y=1;y<l/2;y++)te(r,it(E+y*h,p,w),it(E+(y+1)*h,d,w),x*.6,x*.6,f,2),te(r,it(E+(l-y)*h,p,w),it(E+(l-y-1)*h,d,w),x*.6,x*.6,f,2)}for(let w=1;w<l;w++){let y=E+w*h;te(r,it(y,p,-u),it(y,p,u),.35,.45,S),w<l-1&&(te(r,it(y,p,-u),it(y+h,p,u),.18,.18,S),te(r,it(y,p,u),it(y+h,p,-u),.18,.18,S))}for(let w=0;w<=l;w++)te(r,it(E+w*h,d-.5,-u),it(E+w*h,d-.5,u),.5,.8,v);let A=xe(a*.025,.7,1.5);b>0&&Br(r,o.comp(.55,.55),o.concrete,E,wi(i,E,A,-(n+1.5)*.3,(n+1.5)*.3)-2,d-1,n+1.5,A)}return Gn(r,o,-t/2-1,t/2+1,e,n),Os(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function ay(i){let{S:t,D:e,W:n}=i,s=new Ee,r=Ei(i.color,"concrete"),o=1/0;for(let x=1;x<20;x++)o=Math.min(o,i.groundAt(-t/2+t*x/20));let a=Math.max(o,i.waterY??-1e9),c=e-a,l=r.comp(.95,.45),h=36,u=n*.32,d=e-.8-1.3,p,m,_=u;if(c-2.5>=t*.07){let x=Math.min(t*.24,c-2.5);p=e-1.7-x,m=b=>p+x*(1-Math.pow(2*b/t,2))}else{let x=t*.24;p=Math.max(a+.6,e-6),m=b=>p+x*(1-Math.pow(2*b/t,2)),_=n/2+.6}for(let x of[-_,_])for(let b=0;b<h;b++){let E=-t/2+t*b/h,A=-t/2+t*(b+1)/h,w=Math.abs((E+A)/t),y=xe(t*.022,1.2,3.2)*(1+w*.6);te(s,it(E,m(E),x),it(A,m(A),x),_===u?1.5:1.1,y,l)}let g=r.comp(.5,.45),f=r.tens(.55,.55);f.userData.layer="cables";let S=Math.max(8,Math.round(t/6));for(let x=1;x<S;x++){let b=-t/2+t*x/S,E=m(b);if(d-E>.8){for(let A of[-_,_])te(s,it(b,E,A),it(b,d,A),.8,.8,g,3);te(s,it(b,d-.4,-_),it(b,d-.4,_),.6,.8,r.concrete)}else if(E-e>1.2)for(let A of[-_,_])Fs(s,it(b,E,A),it(b,e-.4,A),.08,f)}for(let x=2;x<h;x+=4){let b=-t/2+t*x/h;(m(b)-e>6||d-m(b)>.5)&&te(s,it(b,m(b),-_),it(b,m(b),_),.6,.9,r.neutral())}let v=r.bend(.65,.3,.5);for(let x of[-u,u]){let b=new Ut(new Me(t+2,1.3,1,120,1,1),v);b.position.set(0,e-.8-.65,x),s.add(Wn(b))}for(let x of[-1,1])vn(s,x*t/2-4,x*t/2+4,p-6,p+2.5,-_-1,_+1,r.concrete);return Gn(s,r,-t/2-1,t/2+1,e,n),Os(s,r,t,e,n,i.bankY),{group:s,mats:r,spans:1}}function ly(i){let{S:t,D:e,W:n,spans:s}=i,r=new Ee,o=Ei(i.color,"steel"),a=t/s,c=a*.17,l=e-.6,h=n/2+.6,u=o.comp(.95,.45),d=o.tens(.6,.85),p=o.cable(.55,.55),m=o.neutral(),_=30,g=xe(a*.012,.8,1.6),f=xe(a*.016,1,2.6);for(let S=0;S<s;S++){let v=-t/2+S*a,x=b=>l+c*(1-Math.pow(2*(b-v-a/2)/a,2));for(let b of[-h,h]){for(let w=0;w<_;w++){let y=v+a*w/_,M=v+a*(w+1)/_;te(r,it(y,x(y),b),it(M,x(M),b),g,f,u)}te(r,it(v,l-.3,b),it(v+a,l-.3,b),g*.9,xe(a*.012,1,2.2),d,60);let E=Math.max(8,Math.round(a/4.5)),A=a*.14;for(let w=1;w<E;w++){let y=v+a*w/E;for(let M of[-1,1]){let I=y+M*A;I<v+1.2||I>v+a-1.2||Fs(r,it(y,x(y)-f*.4,b),it(I,l+.2,b),.06,p)}}}for(let b=5;b<=_-5;b+=2){let E=v+a*b/_;if(!(x(E)-e<4.6)&&(te(r,it(E,x(E),-h),it(E,x(E),h),.35,.45,m),b+2<=_-5)){let A=v+a*(b+2)/_;te(r,it(E,x(E),-h),it(A,x(A),h),.2,.2,m)}}for(let b of[v+.6,v+a-.6])te(r,it(b,l-.6,-h),it(b,l-.6,h),1.2,1.4,o.bend(.5,.3,.6));if(S>0){let b=xe(a*.02,.8,1.6);Br(r,o.comp(.55,.55),o.concrete,v,wi(i,v,b,-n*.35,n*.35)-2,l-1,n+1.5,b)}}return Gn(r,o,-t/2-1,t/2+1,e,n),Os(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function cy(i){let{S:t,D:e,W:n}=i,s=new Ee,r=Ei(i.color,"steel"),o=t*.26,a=t*.3,c=xe(t*.05,6.5,9),l=xe(t*.2,10,48),h=t/2+o,u=b=>{let E=Math.abs(Math.abs(b)-t/2),A=Math.abs(b)>t/2?o:a;return E>A?c:c+(l-c)*Math.pow(1-E/A,1.4)},d=2*Math.round(t/9/2)+2*Math.round(o/(t/18)),p=[];for(let b=0;b<=d;b++)p.push(-h+2*h*b/d);let m=n/2+.6,_=e-.55,g=xe(t*.006,.55,1.2),f=r.comp(.95,.3),S=r.tens(.95,.3),v=r.comp(.6,.3),x=r.tens(.8,.3);for(let b of[-m,m]){te(s,it(-h,_,b),it(h,_,b),g,g*1.2,f,d*3);for(let E=0;E<d;E++){let A=p[E],w=p[E+1];te(s,it(A,_+u(A),b),it(w,_+u(w),b),g,g*1.2,S),te(s,it(A,_,b),it(A,_+u(A),b),g*.75,g*.75,v,3),E%2===0?te(s,it(A,_,b),it(w,_+u(w),b),g*.6,g*.6,x,3):te(s,it(A,_+u(A),b),it(w,_,b),g*.6,g*.6,x,3)}te(s,it(h,_,b),it(h,_+u(h),b),g*.75,g*.75,v,3)}for(let b=1;b<d;b++){let E=p[b];te(s,it(E,_+u(E),-m),it(E,_+u(E),m),.4,.5,r.neutral()),te(s,it(E,_-.5,-m),it(E,_-.5,m),.5,.8,r.bend(.4))}for(let b of[-1,1]){let E=b*t/2,A=wi(i,E,4,-n/2-2.5,n/2+2.5);vn(s,E-4,E+4,Math.min(A,i.bankY)-12,_-.9,-n/2-2.5,n/2+2.5,r.concrete);let w=b*h;vn(s,w-2.5,w+2.5,i.bankY-12,_-.9,-n/2-1.5,n/2+1.5,r.concrete)}return Gn(s,r,-h,h,e,n),{group:s,mats:r,spans:1,deckEnd:h}}function hy(i){let{S:t,D:e,W:n}=i,s=new Ee,r=Ei(i.color,"steel"),o=xe(t*.26,18,95),a=t*.34,c=t/2,l=r.comp(.7,.7),h=r.bend(.7,.3,.55),u=new Ut(new Me(t+2*a,1.4,n+.6,260,1,1),h);u.position.set(0,e-.8-.7,0),s.add(Wn(u));let d=r.cable(.45,.95),p=xe(Math.round(t/9),8,16),m=xe(t*.012,1.2,3.2);for(let _ of[-1,1]){let g=_*c,f=wi(i,g,m*.5,-(n/2+2.4),n/2+2.4),S=e+o*.6;for(let v of[-1,1])te(s,it(g,Math.min(f,e-4)-3,v*(n/2+2.4)),it(g,S,v*.8),m,m,l,10);te(s,it(g,S,0),it(g,e+o,0),m*1.2,m*1.1,l,8),te(s,it(g,e-2.4,-(n/2+2.2)),it(g,e-2.4,n/2+2.2),m,1.4,r.concrete),te(s,it(g,e+o*.25,-(n/2+1.5)),it(g,e+o*.25,n/2+1.5),m*.8,1.1,l);for(let v=1;v<=p;v++){let x=e+o*(.66+.31*v/p),b=g-_*(c-4)*v/p,E=g+_*(a-3)*v/p;for(let A of[-1,1])Fs(s,it(g,x,A*.35),it(b,e+.1,A*(n/2+.4)),.11,d),Fs(s,it(g,x,A*.35),it(E,e+.1,A*(n/2+.4)),.11,d)}for(let v of[.55,1]){let x=_*(c+a*v);Br(s,r.concrete,r.concrete,x,i.bankY-10,e-2.2,n,.9)}}return Gn(s,r,-c-a,c+a,e,n),{group:s,mats:r,spans:1,deckEnd:c+a}}function uy(i){let{S:t,D:e,W:n}=i,s=new Ee,r=Ei(i.color,"steel"),o=t/2,a=xe(t*.17,16,72),c=t*.27,l=n/2+1,h=e+a,u=e+2.2,d=E=>u+(h-u)*Math.pow(E/o,2),p=r.comp(.75,.75),m=xe(t*.012,1.4,3.6);for(let E of[-1,1]){let A=E*o,w=wi(i,A,m*.5,-l,l);for(let M of[-l,l])te(s,it(A,Math.min(w,e-4)-3,M),it(A,h+1.6,M),m,m*1.2,p,12);for(let M of[.98,.7,.42])te(s,it(A,e+a*M,-l),it(A,e+a*M,l),m*.8,m*.9,p);te(s,it(A,e-2.6,-l),it(A,e-2.6,l),m*.8,1.4,p),vn(s,A-m,A+m,h+1.6,h+2.4,-l-m*.6,l+m*.6,r.neutral());let y=E*(o+c);vn(s,y-6,y+6,i.bankY-10,e-1,-l-3,l+3,r.concrete);for(let M of[-1,1])vn(s,y-6,y+6,e-1,e+3,M>0?n/2+.4:-l-3,M>0?l+3:-n/2-.4,r.concrete)}let _=r.tens(.95,.6);_.userData.layer="cables";let g=r.cable(.6,.6);for(let E of[-l,l]){let A=[];for(let w=0;w<=40;w++){let y=-o+t*w/40;A.push(it(y,d(y),E))}Zf(s,A,xe(t*.0028,.3,.75),_,160);for(let w of[-1,1]){let y=[];for(let M=0;M<=12;M++){let I=M/12,D=w*(o+c*I),B=h+(e+3-h)*I-Math.sin(Math.PI*I)*a*.06;y.push(it(D,B,E))}Zf(s,y,xe(t*.0028,.3,.75),_,40)}}let f=xe(Math.round(t/5),16,60);for(let E=1;E<f;E++){let A=-o+t*E/f;for(let w of[-l,l])Fs(s,it(A,d(A),w),it(A,e-.9,w-Math.sign(w)*.3),.06,g)}let S=xe(t*.012,1.4,3.2),v=r.comp(.3,.7),x=r.tens(.3,.7),b=r.tens(.6,.4);for(let E of[-l+.3,l-.3]){te(s,it(-o-c*.9,e-.8-S,E),it(o+c*.9,e-.8-S,E),.4,.4,x,260),te(s,it(-o-c*.9,e-.9,E),it(o+c*.9,e-.9,E),.4,.4,v,260);let A=Math.round((t+c*1.8)/(S*1.4));for(let w=0;w<A;w++){let y=-o-c*.9+(t+c*1.8)*w/A,M=-o-c*.9+(t+c*1.8)*(w+1)/A;w%2?te(s,it(y,e-.9,E),it(M,e-.8-S,E),.22,.22,b):te(s,it(y,e-.8-S,E),it(M,e-.9,E),.22,.22,b)}}return Gn(s,r,-o-c*.9,o+c*.9,e,n),{group:s,mats:r,spans:1,deckEnd:o+c*.9}}function dy(i){let{S:t,D:e,W:n}=i,s=new Ee,r=Ei(i.color,"concrete"),o=t*.27,a=xe(t*.022,1.4,4.5),c=a*2.3,l=e-.8,h=v=>{let x=Math.abs(Math.abs(v)-o);return a+(c-a)*Math.pow(Math.max(0,1-x/(t*.14)),1.6)},u=l-a/2,d=r.bend(a/2,.3,.85),p=new Fi,m=120;p.moveTo(-t/2-1,a/2),p.lineTo(t/2+1,a/2);for(let v=m;v>=0;v--){let x=-t/2-1+(t+2)*v/m;p.lineTo(x,a/2-h(x))}let _=n*.34,g=new Qi(p,{depth:_,bevelEnabled:!1,curveSegments:1});g.translate(0,0,-_/2);for(let v of[-n*.26,n*.26]){let x=new Ut(g,d);x.position.set(0,u,v),s.add(Wn(x))}for(let v=0;v<=12;v++){let x=-t/2+t*v/12;te(s,it(x,l-a*.6,-n*.26),it(x,l-a*.6,n*.26),.5,a*.8,r.concrete)}let f=r.comp(.85,.5),S=xe(t*.03,1.8,6);for(let v of[-1,1]){let x=v*(t/2-1.5),b=wi(i,x,2,-n*.4,n*.4),E=Math.min(b,e-t*.16)-1,A=l-h(v*o)*.9;for(let w of[-n*.26,n*.26])te(s,it(x,E,w),it(v*o,A,w),S*.9,S,f,6);for(let w of[.35,.7]){let y=x+(v*o-x)*w,M=E+(A-E)*w;te(s,it(y,M,-n*.26),it(y,M,n*.26),S*.5,S*.6,r.neutral())}vn(s,x+v*3-3.5,x+v*3+3.5,E-5,E+1.5,-n*.45,n*.45,r.concrete)}return Gn(s,r,-t/2-1,t/2+1,e,n),Os(s,r,t,e,n,i.bankY),{group:s,mats:r,spans:1}}function fy(i){let{S:t,D:e,W:n,spans:s}=i,r=new Ee,o=Ei(i.color,"steel"),a=t/s,c=Math.floor(s/2),l=-t/2+c*a,h=l+a,u=e-.8,d=n/2-.2,p=o.bend(.5,.3,.85),m=o.bend(.5,.25,.9),_=o.comp(.55,.55),g=i.showroom?.95:0,f=xe(a*.07,1.6,4.4),S=f*.38,v=x=>S+(f-S)*Math.pow(2*Math.abs(x-l-a/2)/a,1.6);for(let x of[-1,1]){let b=x<0?l:h,E=u-f*.5,A=new Ee;A.name=x<0?"\u041A\u0440\u044B\u043B\u043E \u043B\u0435\u0432\u043E\u0435":"\u041A\u0440\u044B\u043B\u043E \u043F\u0440\u0430\u0432\u043E\u0435",A.userData.part=!0,A.position.set(b,E,0);let w=new Ee;w.position.set(-b,-E,0),A.add(w),r.add(A);let y=x<0?l:l+a/2+.08,M=x<0?l+a/2-.08:h,I=12;for(let W of[-d,-d*.33,d*.33,d]){for(let G=0;G<I;G++){let Q=y+(M-y)*G/I,Y=y+(M-y)*(G+1)/I,dt=(v(Q)+v(Y))/2;te(w,it(Q,u-dt/2,W),it(Y,u-dt/2,W),.7,dt,p)}te(w,it(b,u-f/2,W),it(b-x*4,u-f/2,W),.7,f,o.neutral())}vn(w,Math.min(b,b-x*4.2),Math.max(b,b-x*4.2),u-f-2.6,u-f+.4,-d,d,o.comp(.4,.4));let D=x<0?M:y;te(w,it(D,u-S-.2,-d),it(D,u-S-.2,d),.4,.4,o.neutral()),Gn(w,o,y,M,e,n),A.rotation.z=-x*g;let B=b-x*9,V=wi(i,(b+B)/2,4.5,-n/2-2,n/2+2)-2;vn(r,Math.min(b,B),Math.max(b,B),Math.min(V,u-f-4),u-f-2.8,-n/2-2,n/2+2,o.concrete);for(let W of[-1,1]){vn(r,Math.min(b,B),Math.max(b,B),u-f-2.8,u-.9,W*(d+.4)-.4,W*(d+.4)+.4,o.concrete);let G=W*(n/2+1.6);vn(r,b-x*4.5-2,b-x*4.5+2,u-f-2.8,e+3.4,G-1.4,G+1.4,o.concrete);let Q=new Ut(new Ni(2.6,2.4,4,1),o.neutral());Q.position.set(b-x*4.5,e+4.6,G),Q.rotation.y=Math.PI/4,r.add(Wn(Q)),Fs(r,it(b-x*1.6,e,W*(n/2-.3)),it(b-x*1.6,e+5.5,W*(n/2-.3)),.12,o.rail)}}for(let x=0;x<s;x++){if(x===c)continue;let b=-t/2+x*a,E=xe(a*.06,1.1,3.4),A=new Ut(new Me(a,E,n*.7,24,1,1),m);A.position.set(b+a/2,u-E/2,0),r.add(Wn(A));let w=x<c?b:b+a;if(Math.abs(w)<t/2-.5){let y=xe(a*.03,.6,1.4);Br(r,_,o.concrete,w,wi(i,w,y,-n*.3,n*.3)-2,u-E,n,y)}}return Gn(r,o,-t/2-1,l,e,n),Gn(r,o,h,t/2+1,e,n),Os(r,o,t,e,n,i.bankY),{group:r,mats:o,spans:s}}function py(i){let{S:t,D:e,W:n}=i,s=new Ee,r=Ei(i.color,"steel"),o=i.waterY??0,a=o+1.35,c=e-a,l=xe(c*2.2,7,t*.32),h=-t/2+l,u=t/2-l,p=Math.max(3,Math.round((u-h)/8)),m=Vn({color:i.color,metalness:.4,roughness:.5,role:"c",sb:.5,sp:.5}),_=(u-h)/p,g=[];for(let b=0;b<p;b++){let E=h+b*_+.2,A=h+(b+1)*_-.2,w=-1/0;if(i.heightAt)for(let I=0;I<=4;I++)for(let D=0;D<=2;D++)w=Math.max(w,i.heightAt(E+(A-E)*I/4,(n/2+.8)*(D-1)));let y=w>o-.2?w+.05:o-1.1,M=y+(a-(o-1.1));if(g.push(M),vn(s,E,A,y,M-.6,-n/2-.8,n/2+.8,m,4),vn(s,E+.4,A-.4,M-.65,M-.55,-n/2-.6,n/2+.6,r.rail),b%2===0&&y<=o-1.1)for(let I of[-1,1]){let D=(E+A)/2+3,B=I*(n/2+7),V=Math.max(o-9,(i.heightAt?.(D,B)??-1e9)+.2);V<o-1.5&&Fs(s,it((E+A)/2,o-.6,I*(n/2+.6)),it(D,V,B),.06,r.cable())}}if(g.every(b=>b===a))Gn(s,r,h,u,a,n);else for(let b=0;b<p;b++)Gn(s,r,h+b*_,h+(b+1)*_,g[b],n);let S=b=>b<0?g[0]:g[p-1],v=(b,E)=>S(E)+(e-S(E))*(b-(t/2-l))/(l+1);for(let b of[-1,1]){let E=S(b),A=it(b*(t/2+1),e-.45,0),w=it(b*(t/2-l),E-.45,0);te(s,A,w,n,.7,r.slab,6);let y=it(b*(t/2+1),e-.07,0),M=it(b*(t/2-l),E-.07,0);te(s,y,M,n-2.2,.02,r.road,6);for(let D of[-1,1])te(s,it(y.x,e+1.3,D*(n/2-.1)),it(M.x,E+1.3,D*(n/2-.1)),.1,.1,r.rail);let I=Math.floor(l/12);for(let D=1;D<=I;D++){let B=t/2-l+l*D/(I+1),V=Math.max(wi(i,b*B,.5,-n*.3,n*.3),o-1)-1,W=v(B,b)-.8;W-V>2&&Br(s,r.concrete,r.concrete,b*B,V,W,n,.5)}}return Os(s,r,t+2,e,n,i.bankY,6),{group:s,mats:r,spans:1,surfaceY:b=>{let E=Math.abs(b);return E>=t/2+1?e:E>t/2-l?v(E,Math.sign(b)):g[xe(Math.floor((b-h)/_),0,p-1)]},spanA:h,spanB:u}}var my={beam:ry,truss:oy,arch:ay,tiedarch:ly,frame:dy,bascule:fy,cantilever:cy,cable:hy,suspension:uy,pontoon:py};function Rc(i,t){let e=my[i]({spans:1,bankY:t.D-2,waterY:0,...t}),n=t.D;e.type=i,e.deckEnd??(e.deckEnd=t.S/2+1),e.spanA??(e.spanA=-t.S/2),e.spanB??(e.spanB=t.S/2),e.surfaceY??(e.surfaceY=()=>n);let s=[["base","\u041E\u043F\u043E\u0440\u044B \u0438 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u044B"],["main","\u041D\u0435\u0441\u0443\u0449\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F"],["deck","\u041F\u0440\u043E\u0435\u0437\u0436\u0430\u044F \u0447\u0430\u0441\u0442\u044C"],["cables","\u041A\u0430\u043D\u0430\u0442\u044B, \u0432\u0430\u043D\u0442\u044B \u0438 \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0438"]],r=xe(t.S*.12,6,14),o=e.group.children.map(l=>{let h=l.isMesh&&(l.userData.layer||l.material?.userData?.layer)||"main";return{o:l,layer:h,y0:l.position.y,dy:s.findIndex(([u])=>u===h)*r}});e.group.updateMatrixWorld(!0);let a=new Map;for(let l of o)a.has(l.layer)||a.set(l.layer,new rn),a.get(l.layer).expandByObject(l.o);e.explodeK=0,e.explode=l=>{e.explodeK=l;for(let h of o)h.o.position.y=h.y0+h.dy*l},e.layerAnchors=()=>s.filter(([l])=>a.has(l)).map(([l,h])=>{let u=a.get(l),d=s.findIndex(([p])=>p===l)*r*e.explodeK;return{id:l,name:h,pos:new L(u.min.x-2,(u.min.y+u.max.y)/2+d,0)}});let c=new Ee;return e.group.updateMatrixWorld(!0),e.group.traverse(l=>{l.isMesh&&l.material?.userData?.bridge&&(l.customDepthMaterial=Ff)}),e.group.traverse(l=>{if(!l.isMesh||l.isInstancedMesh)return;let h=new Ut(l.geometry,Nf);l.matrixWorld.decompose(h.position,h.quaternion,h.scale),h.renderOrder=5,c.add(h)}),c.visible=!1,e.group.add(c),e.halo=c,e.setSurface=l=>{let h=e.mats.road;h.map=l==="rail"?e.mats.railMap:e.mats.roadMap,h.needsUpdate=!0},e.dispose=()=>{e.group.traverse(l=>{l.geometry&&l.geometry!==yu&&l.geometry!==Mu&&l.geometry.dispose()})},e}var gy=`
varying vec3 vWorld;
#include <fog_pars_vertex>
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,xy=`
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
}`;function Kf({x0:i,x1:t,z0:e,z1:n,y:s=0,color:r=927046,sheen:o=1586786,line:a=9417461,flowSpeed:c=.5,density:l=.2,lane:h=2,opacity:u=.82,lineK:d=.55,sides:p=null}){let m=new Ee,_=new En(t-i,n-e,1,1);_.rotateX(-Math.PI/2),_.translate((i+t)/2,0,(e+n)/2);let g=new ze({vertexShader:gy,fragmentShader:xy,fog:!0,transparent:!0,depthWrite:!1,uniforms:ui.merge([Ct.fog,{uTime:{value:0},uFlowSpeed:{value:c},uDensity:{value:l},uLane:{value:h},uOpacity:{value:u},uLineK:{value:d},uColor:{value:new xt(r)},uSheen:{value:new xt(o)},uLine:{value:new xt(a)}}])}),f=new Ut(_,g);if(f.position.y=s,f.renderOrder=2,m.add(f),p){let S=new Bn({color:new xt(r).lerp(new xt(o),.35),transparent:!0,opacity:Math.min(1,u+.06),depthWrite:!1,side:Yn}),v=new Ut(p,S);v.renderOrder=1,m.add(v)}return m.userData.update=S=>{g.uniforms.uTime.value=S},m}var _y=new Me(1,1,1),vy=new cn(.42,.42,.3,12).rotateX(Math.PI/2),yy=new So(.28,1,3,8),zr=[14240571,3108822,15790320,2238513,15905076,3972461,9080729,8077237],bu=new Map,dn=(i,t={})=>{let e=i+JSON.stringify(t);return bu.has(e)||bu.set(e,new Ae({color:i,roughness:.45,metalness:.3,...t})),bu.get(e)},Su=()=>dn(1779251,{roughness:.15,metalness:.6}),My=()=>dn(1710618,{roughness:.9,metalness:0});function un(i,t,e,n,s,r,o,a){let c=new Ut(_y,a);return c.scale.set(t,e,n),c.position.set(s,r,o),c.castShadow=!0,i.add(c),c}function wu(i,t,e){for(let n of t)for(let s of[-e,e]){let r=new Ut(vy,My());r.position.set(n,.42,s),i.add(r)}}function by(i){let t=new Ee;return un(t,4.3,.85,1.9,0,.8,0,dn(i)),un(t,2.3,.7,1.7,-.25,1.55,0,Su()),un(t,2.1,.08,1.72,-.25,1.94,0,dn(i)),un(t,.1,.2,.5,2.16,.9,.6,dn(16774352,{emissive:16773312,emissiveIntensity:.6})),un(t,.1,.2,.5,2.16,.9,-.6,dn(16774352,{emissive:16773312,emissiveIntensity:.6})),wu(t,[-1.35,1.35],.86),t.userData.len=4.3,t}function Sy(i){let t=new Ee;return un(t,2.3,2.5,2.4,3.6,1.85,0,dn(i)),un(t,.15,1,2.1,4.75,2.45,0,Su()),un(t,7.2,2.9,2.5,-1.3,2.25,0,dn(15263976,{roughness:.6})),un(t,7.2,.25,2.52,-1.3,3.05,0,dn(i)),un(t,9.6,.4,2,.2,.75,0,dn(2763306)),wu(t,[-4,-2.8,1,3.8],1.05),t.userData.len=9.8,t}function Jf(i,t){let e=new Ee,n=i?15:14;if(i)un(e,n,3.4,3.1,0,2.6,0,dn(t)),un(e,.2,1.1,2.6,n/2+.05,3.4,0,Su()),un(e,n,.35,3.15,0,4.1,0,dn(3159098)),un(e,n*.98,.35,3.12,0,1.55,0,dn(15921906));else{un(e,n,3.1,3,0,2.5,0,dn(t,{roughness:.7}));for(let s=-2;s<=2;s++)un(e,.12,2.6,3.04,s*2.6,2.5,0,dn(0,{roughness:.9,transparent:!0,opacity:.25}))}return un(e,n-1,.6,2.4,0,.8,0,dn(2302755)),wu(e,[-n/2+2,-n/2+3.2,n/2-3.2,n/2-2],.75),e.userData.len=n,e}function wy(i){let t=new Ee,e=new Ut(yy,dn(i,{metalness:0}));return e.position.y=.8,e.castShadow=!0,t.add(e),t.userData.len=.8,t}var Cc=class{constructor(t){this.group=new Ee,t.add(this.group),this.items=[],this.speedK=1,this.kind=null}clear(){for(let t of this.items)this.group.remove(t.mesh);this.items=[],this.kind=null}start(t,e){this.clear(),this.kind=t,this.opts=e,this.speedK=1;let n=ls(7),{from:s,to:r,W:o}=e,a=r-s,c=(l,h,u,d,p)=>{l.rotation.y=d>0?0:Math.PI,this.group.add(l),this.items.push({mesh:l,x:h,z:u,dir:d,speed:p})};if(t==="rail"){let l=[Jf(!0,12991279)],h=[4020864,7041116,10249796,4020864,6255728,7041116,10249796,4020864];for(let d of h)l.push(Jf(!1,d));let u=s+10;for(let d of l)c(d,u,0,1,11),u-=d.userData.len+.7;this.trainLen=s+10-u}else if(t==="ped"){let l=Math.round(a/2.2);for(let h=0;h<l;h++){let u=n()>.5?1:-1,d=(u>0?1:-1)*(o/2-.55+(n()-.5)*.5);c(wy(zr[Math.floor(n()*zr.length)]),s+n()*a,d,u,2.2+n()*.8)}}else{let l=t==="trucks",u=Math.floor(a/(l?20:15));for(let d of[1,-1])for(let p=0;p<u;p++){let m=l?Sy(zr[Math.floor(n()*zr.length)]):by(zr[Math.floor(n()*zr.length)]),_=s+(p+n()*.4+(d<0?.5:0))*a/u;c(m,_,d*(o/4-.1),d,l?9:13)}}this.update(0)}update(t){if(!this.kind)return;let{from:e,to:n,surfaceAt:s}=this.opts,r=n-e;for(let o of this.items){o.x+=o.dir*o.speed*this.speedK*t,this.kind==="rail"?o.x>n+6&&(o.x-=r+this.trainLen):o.dir>0&&o.x>n?o.x-=r:o.dir<0&&o.x<e&&(o.x+=r);let a=s(o.x),c=(s(o.x+1.2)-s(o.x-1.2))/2.4;o.mesh.position.set(o.x,a+(this.kind==="ped"?.2:0),o.z),o.mesh.rotation.z=o.dir>0?Math.atan(c):-Math.atan(c),o.mesh.visible=o.x>e-1&&o.x<n+1}}};var Mt={white:16053751,light:15198958,roof:13883872,brick:14264731,brickDk:13210756,tent:11123886,gold:14466154,glass:12833764,glassDk:11058643,bronze:13482140,field:13228486,trunk:13088933,pine:11847355,leaf:13030600,rail:12863548,ink:10135736};function Ic({vertexColors:i=!0,...t}={}){let e=new Ae({color:16777215,vertexColors:i,roughness:.84,metalness:.04,flatShading:!0,...t});return e.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aWin;
varying float vWin;
varying vec3 vWPos;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 mwp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mwp = instanceMatrix * mwp;
        #endif
        vWPos = (modelMatrix * mwp).xyz;
        vWin = aWin;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vWin;
varying vec3 vWPos;`).replace("#include <color_fragment>",`#include <color_fragment>
        if (vWin > 0.5) {
          vec3 fn = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
          if (abs(fn.y) < 0.35) {
            float glass = step(1.5, vWin);
            vec2 tg = normalize(vec2(-fn.z, fn.x) + 1e-5);
            float fh = mix(3.3, 3.9, glass);
            float bw = mix(3.4, 2.1, glass);
            vec2 g = vec2(dot(vWPos.xz, tg) / bw, (vWPos.y - 0.5) / fh);
            vec2 f = fract(g);
            vec2 w = max(fwidth(g), vec2(1e-4));
            float bx = mix(0.27, 0.06, glass);
            float by0 = mix(0.30, 0.14, glass);
            float by1 = mix(0.80, 0.95, glass);
            float mx = smoothstep(bx - w.x, bx + w.x, f.x) * (1.0 - smoothstep(1.0 - bx - w.x, 1.0 - bx + w.x, f.x));
            float my = smoothstep(by0 - w.y, by0 + w.y, f.y) * (1.0 - smoothstep(by1 - w.y, by1 + w.y, f.y));
            float m = mx * my;
            m = mix(m, (1.0 - 2.0 * bx) * (by1 - by0), smoothstep(0.16, 0.45, max(w.x, w.y)));
            vec3 wc = mix(vec3(0.79, 0.83, 0.89), vec3(0.84, 0.89, 0.95), glass);
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * wc, m);
          }
        }`)},e.customProgramCacheKey=()=>`facade-v1-${i?1:0}`,e}function Eu(i,t=1){let e=i.clone();return e.setAttribute("aWin",new ne(new Float32Array(e.attributes.position.count).fill(t),1)),e}var yn=class{constructor(){this.geos=[]}add(t,{x:e=0,y:n=0,z:s=0,rx:r=0,ry:o=0,rz:a=0,c=Mt.white,win:l=0}={}){let h=t.index?t.toNonIndexed():t;for(let m of Object.keys(h.attributes))m!=="position"&&m!=="normal"&&h.deleteAttribute(m);r&&h.rotateX(r),a&&h.rotateZ(a),o&&h.rotateY(o),h.translate(e,n,s);let u=h.attributes.position.count,d=new xt(c),p=new Float32Array(u*3);for(let m=0;m<u;m++)d.toArray(p,m*3);return h.setAttribute("color",new Ge(p,3)),h.setAttribute("aWin",new Ge(new Float32Array(u).fill(l),1)),this.geos.push(h),this}box(t,e,n,s={}){return this.add(new Me(t,e,n).translate(0,e/2,0),s)}cyl(t,e,n,s,r={}){return this.add(new cn(t,e,n,s).translate(0,n/2,0),r)}cone(t,e,n,s={}){return this.add(new Ni(t,e,n).translate(0,e/2,0),s)}onion(t,e={}){let n=[[.92,0],[1.12,.32],[1.1,.68],[.78,1.04],[.34,1.36],[.08,1.62],[0,1.78]].map(([s,r])=>new ot(s*t,r*t));return this.add(new Do(n,14),{c:Mt.gold,...e}),this.cyl(.05*t+.05,.05*t+.05,t*.7,4,{...e,y:(e.y??0)+t*1.74,c:Mt.gold})}ring(t,e,n,s,r,o={}){let a=new Fi().absellipse(0,0,t,e,0,Math.PI*2);return a.holes.push(new bs().absellipse(0,0,n,s,0,Math.PI*2,!0)),this.add(new Qi(a,{depth:r,bevelEnabled:!1,curveSegments:40}).rotateX(-Math.PI/2),o)}disc(t,e,n,s={}){let r=new Fi().absellipse(0,0,t,e,0,Math.PI*2);return this.add(new Qi(r,{depth:n,bevelEnabled:!1,curveSegments:40}).rotateX(-Math.PI/2),s)}mesh(t){let e=new Ut(ta(this.geos),t);return e.castShadow=e.receiveShadow=!0,e}};function Ey(){let i=new yn;i.box(108,24,22,{z:-4,win:1});for(let t of[-1,1])i.box(34,18,22,{x:t*72,z:-4,win:1}),i.box(20,40,18,{x:t*50,z:6,win:1}).box(14,9,13,{x:t*50,y:40,z:6,win:1}).box(9,5,9,{x:t*50,y:49,z:6,c:Mt.light}),i.cone(1.3,12,8,{x:t*50,y:54,z:6,c:Mt.gold});return i.box(44,52,32,{win:1}).box(34,20,26,{y:52,win:1}).box(26,16,20,{y:72,win:1}).box(18,12,15,{y:88,win:1}),i.cyl(6.2,7,9,8,{y:100,c:Mt.light}).cyl(4.2,5,6,8,{y:109,c:Mt.white}),i.cone(2.8,30,8,{y:115,c:Mt.gold}).add(new mr(1.8,0),{y:146.5,c:Mt.gold}),{kit:i,r:95}}function Ty(){let i=new yn;return i.ring(56,43,40,29,15,{win:1}),i.ring(58,45,36,25,1.6,{y:15,c:Mt.light}),i.disc(34,23,.6,{c:Mt.field}),i.ring(40,29,34,23,6,{c:Mt.roof}),{kit:i,r:62}}function Ay(){let i=new yn,t=64,e=.52;i.add(new Me(5,1.2,t).translate(0,0,-t/2),{rx:-e,y:34,z:0,c:Mt.light});for(let n=1;n<5;n++){let s=n/5,r=34-Math.sin(e)*t*s;i.box(1.2,r,1.2,{x:-1.6,z:-Math.cos(e)*t*s}).box(1.2,r,1.2,{x:1.6,z:-Math.cos(e)*t*s})}return i.box(7,38,7,{z:3,win:1}).box(9,3,9,{y:38,z:3,c:Mt.light}),{kit:i,r:40}}function Ry(){let i=new yn,t=110;i.box(t,11,4.5,{c:Mt.brick});for(let r=-t/2+1.5;r<=t/2-1.5;r+=2.6)i.box(1.3,2.2,1,{x:r,y:11,z:1.6,c:Mt.brick});let e=8;i.box(13,30,13,{x:e,z:2,c:Mt.brick}).box(11.5,1.2,11.5,{x:e,y:30,z:2,c:Mt.white}),i.box(10,10,10,{x:e,y:31.2,z:2,c:Mt.brick});for(let[r,o,a]of[[0,5.05,0],[5.05,0,Math.PI/2],[0,-5.05,0],[-5.05,0,Math.PI/2]])i.box(4.2,4.2,.4,{x:e+r,y:34,z:2+o,ry:a,c:Mt.white});i.cyl(4.4,4.6,7,8,{x:e,y:41.2,z:2,c:Mt.brick}),i.cone(4.6,18,8,{x:e,y:48.2,z:2,c:Mt.tent}).add(new mr(1.5,0),{x:e,y:67.4,z:2,c:Mt.rail});for(let r of[-1,1])i.cyl(6,6.6,24,16,{x:r*t/2,z:1,c:Mt.brick}).cyl(3.6,4.4,5,8,{x:r*t/2,y:24,z:1,c:Mt.brickDk}),i.cone(4,13,8,{x:r*t/2,y:29,z:1,c:Mt.tent});i.box(9,20,9,{x:-32,z:1.5,c:Mt.brick}).cone(5.4,11,4,{x:-32,y:20,z:1.5,ry:Math.PI/4,c:Mt.tent});let n=-14,s=-38;i.cyl(7,7.4,22,8,{x:n,z:s}).cyl(5.6,6.2,15,8,{x:n,y:22,z:s}).cyl(4.4,5,13,8,{x:n,y:37,z:s}),i.cyl(3.4,3.6,7,8,{x:n,y:50,z:s,c:Mt.light}),i.onion(3.8,{x:n,y:57,z:s}),i.box(30,18,24,{x:22,z:-36,win:1});for(let[r,o,a]of[[0,0,4.2],[-8,-6,2.8],[8,-6,2.8],[-8,6,2.8],[8,6,2.8]])i.cyl(a*.92,a*.95,a*1.5,12,{x:22+r,y:18,z:-36+o,c:Mt.light}),i.onion(a,{x:22+r,y:18+a*1.5,z:-36+o});return{kit:i,r:70}}function Cy(){let i=new yn;i.box(52,4,52,{c:Mt.light}),i.box(38,30,38,{y:4,win:1});for(let[t,e,n]of[[0,20.5,0],[20.5,0,Math.PI/2],[0,-20.5,0],[-20.5,0,Math.PI/2]])i.box(20,26,3,{x:t,y:4,z:e,ry:n,c:Mt.white}).cone(14.5,6,4,{x:t,y:30,z:e,ry:n+Math.PI/4,c:Mt.roof});for(let[t,e]of[[-15,-15],[15,-15],[-15,15],[15,15]])i.cyl(3,3.2,7,12,{x:t,y:34,z:e,c:Mt.white}),i.onion(3.2,{x:t,y:41,z:e});return i.cyl(11.5,12,13,24,{y:34,c:Mt.white,win:1}),i.onion(12.5,{y:47}),{kit:i,r:40}}function Iy(){let i=new yn;i.disc(9,16,2.2,{c:Mt.light,y:-1.6}),i.cyl(2.6,3.6,30,10,{y:.6,c:Mt.light});for(let t=0;t<4;t++)for(let e=0;e<4;e++)i.box(1.4,1.1,4.2,{x:Math.cos(e*1.57)*3,y:6+t*6,z:Math.sin(e*1.57)*3,ry:e*1.57,c:Mt.white});i.box(5,3,17,{y:30.6,c:Mt.white}).box(3,2,4,{y:33.6,z:-6.5,c:Mt.white});for(let[t,e]of[[-4,15],[2,18],[7,12]])i.cyl(.25,.3,e,5,{y:33.6,z:t,c:Mt.light}),i.box(9,e*.55,.3,{y:33.6+e*.35,z:t,c:Mt.white});return i.cyl(.9,1.1,6,8,{y:33.6,z:-9,c:Mt.light}),{kit:i,r:18}}function Py(){let i=new yn;i.box(60,1.6,10,{c:Mt.light});for(let t=0;t<12;t++){let e=-27.5+t*5;Math.abs(e)<6||i.cyl(.85,.95,13,10,{x:e,y:1.6,z:3.5}).cyl(.85,.95,13,10,{x:e,y:1.6,z:-3.5})}i.box(60,4.2,10,{y:14.6,c:Mt.white}).box(22,5,10,{y:18.8,c:Mt.white});for(let t of[-9,-3,3,9])i.cyl(.15,.15,9,4,{x:t,y:23.8,z:0,c:Mt.light});return{kit:i,r:32}}function Ly(){let i=new yn;i.box(84,8,30,{c:Mt.light,win:1}),i.box(62,64,18,{y:8,win:1});for(let t of[-1,1])i.box(16,72,20,{x:t*33,y:8,win:1});for(let t=0;t<7;t++){let e=-24+t*8;i.box(6.5,3+t%3,14,{x:e,y:72+t%2*2,c:Mt.gold}),i.box(1.2,9,1.2,{x:e+3,y:72,z:6,rz:.5,c:Mt.gold})}return i.box(56,1.5,15,{y:80,c:Mt.gold}),{kit:i,r:50}}function Dy(){let i=new yn;i.box(64,26,16,{win:1}).box(66,1.2,17,{y:26,c:Mt.light});for(let t of[-1,1])i.box(10,10,10,{x:t*27,y:27,win:1}).cone(5,7,4,{x:t*27,y:37,ry:Math.PI/4,c:Mt.roof});return i.box(14,12,12,{y:27,win:1}).cone(1,9,6,{y:39,c:Mt.gold}),{kit:i,r:34}}function Uy(){let i=new yn;i.box(16,12,20,{c:Mt.white}).box(10,6,10,{y:12,z:-2,c:Mt.white}),i.cyl(3.4,3.6,5,8,{y:18,z:-2,c:Mt.light}).onion(3.6,{y:23,z:-2});for(let[t,e]of[[-4.5,-6.5],[4.5,-6.5],[-4.5,2.5],[4.5,2.5]])i.cyl(1.4,1.5,3,8,{x:t,y:12,z:e,c:Mt.light}).onion(1.5,{x:t,y:15,z:e});return i.box(7,20,7,{z:15,c:Mt.white}).cyl(2.6,3,5,8,{y:20,z:15,c:Mt.light}).cone(3,10,8,{y:25,z:15,c:Mt.tent}).onion(1.2,{y:35,z:15}),{kit:i,r:18}}function Ny(){let i=new yn,t={win:2,c:Mt.glass};i.box(20,186,20,{x:0,ry:Math.PI/4,...t}).box(16,12,16,{y:186,ry:Math.PI/4,c:Mt.glassDk}).cone(1.2,30,6,{y:198,c:Mt.light}),i.box(18,120,18,{x:-24,z:8,ry:Math.PI/4,...t}),i.box(24,150,22,{x:30,z:14,win:2,c:Mt.bronze}).box(18,14,22,{x:27,y:150,z:14,win:2,c:Mt.bronze}).box(10,12,22,{x:24,y:164,z:14,c:Mt.bronze});for(let e=0;e<34;e++)i.box(18,4.4,26,{x:62,y:e*4.5,z:-8,ry:e*.045,win:2,c:Mt.glass});i.box(22,168,22,{x:-54,z:-18,win:2,c:Mt.glassDk}).box(18,110,18,{x:-82,z:-4,win:2,c:Mt.glass}),i.cone(15.6,16,4,{x:-54,y:168,z:-18,ry:Math.PI/4,c:Mt.glassDk});for(let e=0;e<7;e++)i.box(20,18,20,{x:92+e%2*5,y:e*18,z:22-e%3*4,win:2,c:e%2?Mt.glass:Mt.glassDk});return i.box(210,10,70,{x:4,z:0,c:Mt.light,win:1}),{kit:i,r:120}}function Fy(){let i=new yn;i.box(56,52,14,{win:1}).box(57,1.4,15,{y:52,c:Mt.light});for(let t of[-18,0,18])i.box(6,3,5,{x:t,y:53.4,c:Mt.roof});return{kit:i,r:30}}var Oy={msu:Ey,stadium:Ty,skiJump:Ay,kremlin:Ry,cathedral:Cy,peter:Iy,gorkyGate:Py,ras:Ly,stalinka:Dy,church:Uy,moscowCity:Ny,panelTower:Fy};function jf(i,t=[]){let{scene:e,F:n}=i,s=[];if(!t.length)return{zones:s};let r=Ic(),o=new Ae({color:15527922,roughness:.9,flatShading:!0});for(let a of t){let{kit:c,r:l}=Oy[a.type](),h=a.s??1,u=l*h*(a.foot??.55),d=-1/0,p=1/0;for(let f=0;f<12;f++){let S=n.at(a.x+Math.cos(f*.524)*u,a.z+Math.sin(f*.524)*u);d=Math.max(d,S),p=Math.min(p,S)}let m=n.at(a.x,a.z);d=Math.max(d,m),p=Math.min(p,m);let _=a.water?(i.waterY??0)+.6:(a.y??d)+.05,g=c.mesh(r);if(g.position.set(a.x,_,a.z),g.rotation.y=a.ry??0,g.scale.setScalar(h),e.add(g),!a.water&&d-p>.4){let f=new rn().setFromObject(g),S=f.max.x-f.min.x+4,v=f.max.z-f.min.z+4,x=_-p+.6,b=new Ut(new Me(S,x,v),o);b.position.set((f.max.x+f.min.x)/2,p-.6+x/2,(f.max.z+f.min.z)/2),b.castShadow=b.receiveShadow=!0,e.add(b)}s.push({x:a.x,z:a.z,r:l*h*(a.keep??.9)})}return{zones:s}}var Pc=(i,t,e,n=0)=>i?.some(s=>Math.hypot(t-s.x,e-s.z)<s.r+n);function Qf(i,t,e="round"){if(!t.length)return;let n=new cn(.28,.4,1,5).translate(0,.5,0),s=e==="pine"?new pr(1,0):new pr(1,1),r=new In(n,new Ae({color:Mt.trunk,roughness:.9,flatShading:!0}),t.length),o=new In(s,new Ae({color:16777215,roughness:.9,flatShading:!0}),t.length),a=new Te,c=new qe,l=new xt;t.forEach((h,u)=>{let d=h.h,p=e==="pine"?d*.78:d*.42;c.setFromEuler(new gn(0,h.ry||0,0)),a.compose(new L(h.x,h.y,h.z),c,new L(d*.05+.3,p,d*.05+.3)),r.setMatrixAt(u,a);let m=e==="pine"?d*.25:d*.33;a.compose(new L(h.x,h.y+p+m*(e==="pine"?.15:.55),h.z),c,new L(m,e==="pine"?m*.78:m*.95,m)),o.setMatrixAt(u,a),o.setColorAt(u,l.set(e==="pine"?Mt.pine:Mt.leaf).multiplyScalar(.94+u*37%11/100))});for(let h of[r,o])h.castShadow=h.receiveShadow=!0,i.add(h)}function tp(i,{xEdge:t,y:e,Z:n,gap:s,step:r=16,clip:o}){let a=[],c=[];for(let p of[-1,1])for(let[m,_]of[[-n+1,-s],[s,n-1]]){a.push({x:p*(t+.35),z:(m+_)/2,len:_-m});for(let g=m+6;g<_-2;g+=r)c.push({x:p*(t+1.6),z:g})}let l=new Ae({color:14278115,roughness:.85,flatShading:!0,clippingPlanes:o});for(let p of a){let m=new Ut(new Me(.7,1.1,p.len),l);m.position.set(p.x,e+.55,p.z),m.castShadow=m.receiveShadow=!0,i.add(m)}let h=new In(new cn(.09,.14,1,6).translate(0,.5,0),new Ae({color:9213604,roughness:.6}),c.length),u=new In(new Me(.7,.35,.7),new Ae({color:16777215,emissive:16774102,emissiveIntensity:.35,roughness:.4}),c.length),d=new Te;c.forEach((p,m)=>{h.setMatrixAt(m,d.compose(new L(p.x,e,p.z),new qe,new L(1,6.5,1))),u.setMatrixAt(m,d.makeTranslation(p.x,e+6.6,p.z))}),h.castShadow=!0,i.add(h,u)}function ep(){let i=new yn;return i.box(5,1.5,20,{y:-.5,c:Mt.white}),i.add(new cn(.01,2.5,5,4).rotateX(Math.PI/2).rotateZ(Math.PI/4).scale(1,.42,1).translate(0,.15,12.4),{c:Mt.white}),i.box(4.1,2.2,13,{y:1,z:-1.2,c:Mt.white}).box(4.15,.9,12.6,{y:1.9,z:-1.2,c:Mt.ink}),i.box(4.4,.3,13.6,{y:3.2,z:-1.2,c:Mt.light}).box(2.6,1.3,2.8,{y:3.5,z:3.2,c:Mt.white}),i}function np(i=6){let t=new yn;for(let e=0;e<i;e++){let n=-e*21;t.box(3.3,3.6,20,{y:.7,z:n,c:14804200}).box(3.35,.7,20.02,{y:2.1,z:n,c:Mt.rail}).box(3.35,.8,19.6,{y:2.95,z:n,c:Mt.ink})}return t}var Tu=(i,t={})=>i.mesh(new Ae({vertexColors:!0,roughness:.75,metalness:.05,flatShading:!0,...t}));var tn={bg:15659251,bed:11781074,land:16053751,high:15527922,rock:14541287,side:14080994,road:11120826,tree:13489873,block:15264751,roof:13818079,hull:12239822,light:16777215,rim:9214637,water:10337494},kr=(i,t,e)=>{let n=[];for(let s=i;s<=e+1e-6;s+=t)n.push(+s.toFixed(3));return n},By={canal:{W:9,X:124,Z:140,nx:62,nz:70,base:-10,strata:2.4,levels:[-3,4.2],flow:{speed:1.4,density:.16,lane:1.6}},river:{W:9,X:186,Z:190,nx:96,nz:98,base:-12,strata:3.4,levels:[-3.6,-1.6,.5,3.3,6.1,9,12.55,...kr(16.5,4,60)],flow:{speed:9,density:.88,lane:1.3}},gorge:{W:9,X:232,Z:300,nx:96,nz:126,base:-14,strata:6.5,levels:[-2,7.5,16.5,25.5,34.5,43.5,52.5,60.5,66,69.55,...kr(78,9,140)],flow:{speed:6,density:.62,lane:1.2}},strait:{W:11,X:430,Z:510,nx:96,nz:124,base:-32,strata:5,levels:[-22,-12,-4,1.2,7.5,14,21.5,29.55,...kr(37,8,120)],flow:{speed:2.4,density:.16,lane:5.5}},valley:{W:9,X:350,Z:375,nx:96,nz:108,base:-10,strata:4,denseX:30,levels:[-1.2,.4,4,8,12,16,20,23.55,...kr(27.5,4,90)],flow:{speed:2.2,density:.3,lane:.9}},cut:{W:9,X:350,Z:375,nx:96,nz:108,base:-10,strata:4,levels:[.6,4,8,12,16,20,23.55,...kr(27.5,4,90)],flow:{speed:0,density:0,lane:1}},lake:{W:9,X:330,Z:330,nx:96,nz:96,base:-20,strata:4,levels:[-14,-8,-3,.8,1.75,4.5,...kr(8,4,60)],flow:{speed:.5,density:.08,lane:4.5}}};function zy(i,t,e){let n=t/2;switch(i){case"canal":return s=>Math.abs(s)<n+.2?-3:e;case"river":return(s,r)=>{let o=9*Math.sin(r*.011)*Ue(40,170,Math.abs(r)),a=Math.abs(s-o),c=n*.72,l=An(s*.03,r*.03,3);if(a<c)return-2.6+l*1.8+Ue(c-9,c,a)*2.8;if(a<n+4){let d=(a-c)/(n+4-c);return Ns(.2,e,Ue(0,1,d))+l*2*(1-d)}let h=a-n-4,u=An(s*.008+3.1,r*.008,2);return e+h*.1+Math.max(0,u+.15)*52*Ue(0,110,h)};case"gorge":return(s,r)=>{let o=Math.abs(r),a=s-An(r*.006,3.3,2)*30*Ue(30,170,o),c=Math.abs(a),l=9+An(r*.02,1.1,2)*4,h=An(s*.03,r*.03,2),u=n+2+An(r*.01,9.1,2)*14*Ue(40,160,o);if(c<l)return-1.5+gu(s*.1,r*.1)*.4;if(c<u){let p=(c-l)/(u-l);return e*(.12*p+.88*Math.pow(p,2.1))+h*7*Math.sin(Math.PI*p)}let d=c-u;return e+1+Ue(30,190,d)*64*xe(.35+An(s*.006+1.3,r*.006,2)*1.3,0,1)};case"strait":return(s,r)=>{let o=Math.abs(r),a=n+6+Ue(60,330,o)*60+An(r*.006,7.7,2)*50*Ue(40,300,o),c=Math.abs(s),l=An(s*.008,r*.008,2);if(c<a-40)return-22;if(c<a)return Ns(-22,1.6,Ue(a-40,a,c));let h=c-a;return 1.6+Ue(0,16,h)*(e-1.2)+Ue(20,280,h)*Math.max(0,22+l*56)};case"valley":return(s,r)=>{let o=12*Math.sin(r*.012+1)*Ue(20,120,Math.abs(r)),a=Math.abs(s-o),c=An(s*.012,r*.012,2);if(a<6.5)return-.9;if(a<9)return Ns(-.9,.5,Ue(6.5,9,a));if(a<n+6){let h=(a-6.5)/(n+6-6.5);return .5+(e-.4)*Math.pow(Ue(0,1,h),1.25)+c*3*Math.sin(Math.PI*h)}let l=a-n-6;return e+.3+Ue(0,220,l)*Math.max(0,20+c*32)};case"cut":return(s,r)=>{let o=Math.abs(s),a=n-18,c=An(s*.012,r*.012,2);if(o<a)return .6;if(o<n+8)return .6+(e-.6)*Ue(0,1,(o-a)/(n+8-a));let l=o-n-8;return e+.3+Ue(30,240,l)*Math.max(0,10+c*18)};case"lake":default:return(s,r)=>{let o=Math.abs(r),a=n-3+Ue(50,230,o)*(70+An(r*.01,3.1,2)*30)+An(r*.008,1.7,2)*12*Ue(20,120,o),c=Math.abs(s),l=An(s*.01,r*.01,2);if(c<a-30)return-12+l*3;if(c<a)return Ns(-12,e-.7,Ue(a-30,a,c));let h=c-a;return e-.7+Ue(0,30,h)*1.4+Ue(40,300,h)*Math.max(0,12+l*24)}}}function ip(i,t,e){let n=[];for(let r=0;r<=t;r++)n.push(-i+2*i*r/t);for(let r of e)Math.abs(r)<i-.5&&n.push(r);n.sort((r,o)=>r-o);let s=[];for(let r of n)(!s.length||r-s[s.length-1]>.05)&&s.push(r);return s}function sp(i,t){let e=i.length-2;if(t<=i[0])return 0;if(t>=i[e+1])return e;let n=0,s=e;for(;n<s;){let r=n+s+1>>1;i[r]<=t?n=r:s=r-1}return n}var Lc=(i,t)=>{let e=0;for(;e+1<i.length&&i[e+1]<=t;)e++;return e},Ru=class{constructor(t,e,n,s){this.xs=t,this.zs=e,this.nx=t.length,this.nz=e.length;let r=this.H=new Float64Array(this.nx*this.nz),o=1/0;for(let a=0;a<this.nz;a++)for(let c=0;c<this.nx;c++){let l=n(t[c],e[a]);for(let h of s)Math.abs(l-h)<.002&&(l=h+.003);r[a*this.nx+c]=l,o=Math.min(o,l)}this.levels=s.slice(),o<this.levels[0]&&(this.levels[0]=o-.01)}h(t,e){return this.H[e*this.nx+t]}lin(t,e){let{xs:n,zs:s}=this;t=xe(t,n[0],n[this.nx-1]),e=xe(e,s[0],s[this.nz-1]);let r=sp(n,t),o=sp(s,e),a=(t-n[r])/(n[r+1]-n[r]),c=(e-s[o])/(s[o+1]-s[o]),l=this.h(r,o),h=this.h(r+1,o),u=this.h(r,o+1),d=this.h(r+1,o+1);return a>=c?l+(h-l)*a+(d-h)*c:l+(d-u)*a+(u-l)*c}q(t){let e=this.levels;return t<e[0]?e[0]:e[Lc(e,t)]}at(t,e){return this.q(this.lin(t,e))}};function rp(i,t,e){let n=[];for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],a=e?r[2]>=t:r[2]<t,c=e?o[2]>=t:o[2]<t;if(a&&n.push(r),a!==c){let l=(t-r[2])/(o[2]-r[2]);n.push([r[0]+(o[0]-r[0])*l,r[1]+(o[1]-r[1])*l,t])}}return n}function ky(i,t,e){let n=[],s=[],r=[],o=i.levels,a=(m,_,g,f)=>{n.push(m[0],m[1],m[2],_[0],_[1],_[2],g[0],g[1],g[2]),s.push(f.r,f.g,f.b,f.r,f.g,f.b,f.r,f.g,f.b)},c=(m,_,g)=>{for(let f=1;f+1<m.length;f++){let S=m[0],v=m[f],x=m[f+1],b=(v[1]-S[1])*(x[0]-S[0])-(v[0]-S[0])*(x[1]-S[1]);Math.abs(b)<1e-9||(b>0?a([S[0],_,S[1]],[v[0],_,v[1]],[x[0],_,x[1]],g):a([S[0],_,S[1]],[x[0],_,x[1]],[v[0],_,v[1]],g))}},l=(m,_,g,f)=>{let S=[];for(let I=0;I<3;I++){let D=m[I],B=m[(I+1)%3];if(D[2]<_!=B[2]<_){let V=(_-D[2])/(B[2]-D[2]);S.push([D[0]+(B[0]-D[0])*V,D[1]+(B[1]-D[1])*V])}}if(S.length!==2)return;let[v,x]=S,b=m[0];for(let I of m)I[2]<b[2]&&(b=I);let E=(v[0]+x[0])/2,A=(v[1]+x[1])/2,w=x[0]-v[0];-(x[1]-v[1])*(b[0]-E)+w*(b[1]-A)<0&&([v,x]=[x,v]);let M=t("wall",g,E,A,f);a([v[0],g,v[1]],[x[0],g,x[1]],[x[0],f,x[1]],M),a([v[0],g,v[1]],[x[0],f,x[1]],[v[0],f,v[1]],M),f>e&&r.push(v[0],f+.04,v[1],x[0],f+.04,x[1])},h=m=>{let _=Math.min(m[0][2],m[1][2],m[2][2]),g=Math.max(m[0][2],m[1][2],m[2][2]),f=Lc(o,_),S=Lc(o,g);for(let v=f;v<=S;v++){let x=m;if(v>f&&(x=rp(x,o[v],!0)),v<S&&(x=rp(x,o[v+1],!1)),x.length>=3){let b=0,E=0;for(let A of x)b+=A[0],E+=A[1];c(x,o[v],t("top",o[v],b/x.length,E/x.length))}v<S&&l(m,o[v+1],o[v],o[v+1])}},{xs:u,zs:d}=i;for(let m=0;m<i.nz-1;m++)for(let _=0;_<i.nx-1;_++){let g=[u[_],d[m],i.h(_,m)],f=[u[_+1],d[m],i.h(_+1,m)],S=[u[_],d[m+1],i.h(_,m+1)],v=[u[_+1],d[m+1],i.h(_+1,m+1)];h([g,f,v]),h([g,v,S])}let p=new Be;return p.setAttribute("position",new ne(n,3)),p.setAttribute("color",new ne(s,3)),p.computeVertexNormals(),{geo:p,lip:r}}function Hy(i,t,e){let n=i.levels,s=[];for(let r=0;r<t.length;r++){let o=e(r);if(r>0){let a=e(r-1),c=o>a,l=n.filter(h=>h>Math.min(a,o)&&h<=Math.max(a,o));c||l.reverse();for(let h of l){let u=(h-a)/(o-a),d=t[r-1]+(t[r]-t[r-1])*u,p=i.q(h-1e-4);s.push([d,c?p:h],[d,c?h:p])}}s.push([t[r],i.q(o)])}return s}function Vy(i,t,e,n){let s=[];for(let[r,o]of i)Math.abs(r-t)<.001?s.push([r,o],[r,Math.max(o,n)]):Math.abs(r-e)<.001?s.push([r,Math.max(o,n)],[r,o]):r>t&&r<e?s.push([r,Math.max(o,n)]):s.push([r,o]);return s}function Gy(i,{X:t,Z:e,base:n,waterY:s,rimW:r,road:o}){let a=[],c=[],l=[],h=[],u=i.xs,d=i.zs,p=[{cs:u,h:g=>i.h(g,i.nz-1),p:(g,f)=>[g,f,e],n:[0,0,1]},{cs:u,h:g=>i.h(g,0),p:(g,f)=>[g,f,-e],n:[0,0,-1]},{cs:d,h:g=>i.h(i.nx-1,g),p:(g,f)=>[t,f,g],n:[1,0,0],road:!0},{cs:d,h:g=>i.h(0,g),p:(g,f)=>[-t,f,g],n:[-1,0,0],road:!0}],m=(g,f,S,v,x,b,E)=>{let A=[S[0]-f[0],S[1]-f[1],S[2]-f[2]],w=[x[0]-f[0],x[1]-f[1],x[2]-f[2]],y=[A[1]*w[2]-A[2]*w[1],A[2]*w[0]-A[0]*w[2],A[0]*w[1]-A[1]*w[0]],I=y[0]*b[0]+y[1]*b[1]+y[2]*b[2]<0?[f,v,S,f,x,v]:[f,S,v,f,v,x];for(let D of I)g.push(D[0],D[1],D[2]);if(E)for(let D of I)E.push((D[0]+D[2])/8,D[1])};for(let g of p){let f=Hy(i,g.cs,g.h);g.road&&o&&(f=Vy(f,-o.half,o.half,o.y));let S=(b,E)=>[b[0]+g.n[0]*E,b[1],b[2]+g.n[2]*E];for(let b=1;b<f.length;b++){let[E,A]=f[b-1],[w,y]=f[b];w-E>1e-4&&(m(a,g.p(E,A),g.p(w,y),g.p(w,n),g.p(E,n),g.n,c),A<s-.001&&y<s-.001&&m(l,g.p(E,s),g.p(w,s),g.p(w,y),g.p(E,A),g.n))}let v=f.map(([b,E])=>[b,Math.max(E,s)]),x=r/2;for(let b=1;b<v.length;b++){let[E,A]=v[b-1],[w,y]=v[b],M=w-E,I=y-A,D=Math.hypot(M,I);if(D<1e-4)continue;let B=M/D,V=I/D,W=[E-B*x,A-V*x],G=[w+B*x,y+V*x],Q=-V*x,Y=B*x;m(h,S(g.p(W[0]+Q,W[1]+Y),.08),S(g.p(G[0]+Q,G[1]+Y),.08),S(g.p(G[0]-Q,G[1]-Y),.08),S(g.p(W[0]-Q,W[1]-Y),.08),g.n)}}let _=(g,f)=>{let S=new Be;return S.setAttribute("position",new ne(g,3)),f&&S.setAttribute("uv",new ne(f,2)),S.computeVertexNormals(),S};return{side:_(a,c),water:l.length?_(l):null,rim:_(h)}}var Wy=new Ni(1,1,6,1).translate(0,.5,0),Dc=new Me(1,1,1).translate(0,.5,0),$y=new wo(1,0),Xy=(()=>{let i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[[0,3,5],[0,5,4],[1,4,5],[1,5,2],[0,4,1],[3,2,5],[0,1,2],[0,2,3]],e=[];for(let s of t)for(let r of s)e.push(...i[r]);let n=new Be;return n.setAttribute("position",new ne(e,3)),n.computeVertexNormals(),n})(),Cu=(i={})=>new Ae({color:16777215,roughness:.82,metalness:.05,flatShading:!0,...i});function Bs(i,t,e,n=Cu()){if(!e.length)return null;let s=new In(t,n,e.length),r=new Te,o=new qe,a=new gn,c=new xt;return e.forEach((l,h)=>{a.set(l.rx||0,l.ry||0,l.rz||0),o.setFromEuler(a),r.compose(new L(l.x,l.y,l.z),o,new L(l.sx,l.sy,l.sz)),s.setMatrixAt(h,r),s.setColorAt(h,c.set(l.c))}),s.castShadow=s.receiveShadow=!0,i.add(s),s}function qy(i){let t=i.map(({w:e,h:n,d:s,x:r=0,y:o=0,z:a=0,c,ry:l=0,sz:h=1})=>{let u=new Me(e,n,s);l&&u.rotateY(l),h!==1&&u.scale(1,1,h),u.translate(r,o,a);let d=new xt(c),p=new Float32Array(u.attributes.position.count*3);for(let m=0;m<p.length;m+=3)d.toArray(p,m);return u.setAttribute("color",new Ge(p,3)),u});return ta(t)}var Iu=(i,t,e,n)=>{let s=n.x-e.x,r=n.z-e.z,o=xe(((i-e.x)*s+(t-e.z)*r)/(s*s+r*r||1),0,1);return Math.hypot(i-e.x-s*o,t-e.z-r*o)};function Hr(i,{count:t,accept:e,seed:n,size:s=[6,10],area:r,kind:o=i.treeKind||"cone"}){let{F:a,X:c,Z:l,W:h}=i,u=ls(n),d=[],p=0;for(;d.length<t&&p<t*40;){p++;let m=(u()-.5)*2*(r?.[0]??c-8),_=(u()-.5)*2*(r?.[1]??l-8),g=a.at(m,_),f=1.6;if(a.at(m+f,_)!==g||a.at(m-f,_)!==g||a.at(m,_+f)!==g||a.at(m,_-f)!==g||Math.abs(_)<h/2+10||i.avoid&&Iu(m,_,i.avoid[0],i.avoid[1])<16||Pc(i.zones,m,_,4)||!e(m,_,g,u))continue;let S=s[0]+u()*(s[1]-s[0]),v=.92+u()*.16;d.push({x:m,y:g-.2,z:_,sx:S*.3,sy:S,sz:S*.3,h:S*(o==="pine"?1.9:1.1),ry:u()*3,c:new xt(tn.tree).multiplyScalar(v)})}return o!=="cone"?Qf(i.scene,d,o):Bs(i.scene,Wy,d)}function Yy(i){let{scene:t,S:e,bankY:n,W:s,X:r,Z:o,rnd:a,clip:c}=i,l=e/2,h=[],u=[{x0:l+13,d:15,h:[11,18]},{x0:l+13+15+9,d:17,h:[14,26]},{x0:l+13+15+9+17+9,d:16,h:[12,30]}];for(let _ of[-1,1])for(let g of u){if(g.x0+g.d>r-3)continue;let f=-o+4,S=0;for(;f<o-8;){let v=13+a()*11,x=Math.min(f+v,o-4);if(f<s/2+8&&x>-s/2-8){f=s/2+8,S=0;continue}if(x-f>6&&!Pc(i.zones,_*(g.x0+g.d/2),(f+x)/2,Math.max(g.d,x-f)/2)){let b=g.h[0]+a()*(g.h[1]-g.h[0]),E=.86+a()*.26;h.push({x:_*(g.x0+g.d/2),y:n,z:(f+x)/2,sx:g.d,sy:b,sz:x-f-1.2,c:new xt(tn.block).multiplyScalar(E)})}S++,f=x+(S%3===0?8:1.2)}}Bs(t,Eu(Dc),h,Ic({vertexColors:!1})),tp(t,{xEdge:l,y:n,Z:o,gap:s/2+4,clip:c});let d=new Bn({color:new xt(tn.rim)});for(let _ of[-1,1]){let g=new Ut(new Me(.22,.22,2*o),d);g.position.set(_*(l+.3),n+.02,0),t.add(g)}let p=Tu(ep(),{clippingPlanes:c,clipShadows:!0});p.castShadow=!0,p.position.x=-l*.36,t.add(p);let m=2*o+40;return _=>{p.position.z=o+20-(_*3.2+60)%m,p.rotation.y=Math.PI}}function Zy(i){let{scene:t,F:e,S:n,bankY:s,rnd:r}=i;Hr(i,{count:46,seed:11,size:[8,13],accept:(c,l,h)=>h>=s&&Math.abs(c)>n/2+8});let o=[],a=0;for(;o.length<(i.rocks??14)&&a<600;){a++;let c=(r()-.5)*n*.8,l=(r()-.5)*260,h=e.at(c,l);if(h>-.5||Math.abs(l)<10)continue;let u=1.4+r()*2.2;o.push({x:c,y:Math.max(h,-1.4)+u*.25,z:l,sx:u,sy:u*.75,sz:u*.9,rx:r()*3,ry:r()*6,c:new xt(tn.rock).multiplyScalar(.9+r()*.25)})}return Bs(t,$y,o),null}function Ky(i){let{bankY:t}=i;return Hr(i,{count:34,seed:21,size:[9,14],accept:(e,n,s)=>s>=t&&s<t+30}),null}function Jy(i){let{scene:t,F:e,S:n,Z:s,clip:r}=i,o=n/2+30,a=-72,c=e.at(o,a),l=new Ut(new cn(1.8,2.8,24,12).translate(0,12,0),Cu({color:6121337,flatShading:!1}));l.position.set(o,c,a),l.castShadow=!0,t.add(l);let h=new Ut(new cn(1.5,1.5,2.4,12),new Bn({color:new xt(11126015).multiplyScalar(1.2)}));h.position.set(o,c+25.4,a),t.add(h);let u=Cu({vertexColors:!0,clippingPlanes:r,clipShadows:!0}),d=(_,g)=>{let f=_*.16,S=[{w:f,h:4,d:_,y:.6,c:tn.hull},{w:f/Math.SQRT2,h:4,d:f/Math.SQRT2,ry:Math.PI/4,sz:1.9,y:.6,z:_/2,c:tn.hull},{w:f*.92,h:7,d:6,y:5.6,z:-_*.4,c:tn.light}];g&&S.push({w:f*.82,h:4.6,d:_*.62,y:4.9,z:_*.08,c:5792890});let v=new Ut(qy(S),u);return v.castShadow=!0,t.add(v),v},p=[{m:d(66,!0),x:-14,speed:5,off:0},{m:d(36,!1),x:54,speed:-7,off:380}],m=2*s+220;return _=>{for(let g of p){let f=((_*g.speed+g.off)%m+m)%m-m/2;g.m.position.set(g.x,0,f),g.m.rotation.y=g.speed>0?0:Math.PI}}}function jy(i){let{scene:t,F:e,S:n,rnd:s,bankY:r}=i,o=[],a=[],c=0;for(;o.length<15&&c<900;){c++;let l=n/2+46+s()*130,h=34+s()*140,u=6+s()*3,d=9+s()*4,p=e.at(l,h),m=Math.max(u,d)*.75;if(e.at(l+m,h+m)!==p||e.at(l-m,h-m)!==p||e.at(l+m,h-m)!==p||e.at(l-m,h+m)!==p||o.some(f=>Math.hypot(f.x-l,f.z-h)<15))continue;if(i.avoid){let[f,S]=i.avoid,v={x:S.x+(f.x-S.x)*1.9,z:S.z+(f.z-S.z)*1.9};if(Iu(l,h,S,v)<m+14||Math.hypot(l-(S.x+(f.x-S.x)*1.42),h-(S.z+(f.z-S.z)*1.42))<120)continue}let _=(s()-.5)*.5+(s()>.5?Math.PI/2:0),g=.9+s()*.2;o.push({x:l,y:p,z:h,sx:u,sy:4,sz:d,ry:_,c:new xt(tn.light).multiplyScalar(.5*g)}),a.push({x:l,y:p+4,z:h,sx:u+.8,sy:3,sz:d+.6,ry:_,c:new xt(tn.roof).multiplyScalar(g)})}return Bs(t,Dc,o),Bs(t,Xy,a),Hr(i,{count:40,seed:41,size:[7,11],accept:(l,h,u)=>u>=r-8&&Math.abs(l)>24&&!(l>n/2+30&&h>20&&h<190)}),null}function Qy(i){let{bankY:t}=i;return Hr(i,{count:i.treeCount??64,seed:51,size:[8,13],accept:(e,n,s)=>s>=t-.5&&(!i.treeSide||Math.sign(e)===i.treeSide)}),null}function t1(i){let{scene:t,S:e,X:n,Z:s,W:r,clip:o,rnd:a}=i,c=e/2-18,l=vu().clone(),h=ea().clone();l.needsUpdate=h.needsUpdate=!0,l.wrapS=h.wrapS=ji,l.repeat.set(2*s/12,1),h.repeat.set(2*s/9,1);let u=(f,S,v)=>{let x=new Ut(new En(2*s-1,v).rotateX(-Math.PI/2).rotateY(Math.PI/2),new Ae({map:f,roughness:.9,clippingPlanes:o,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));x.position.set(S,.62,0),x.receiveShadow=!0,t.add(x)};for(let f of[4.5,9.5,14.5])u(h,f,4.2);u(l,-32,13),u(l,c-12,10);let d=Tu(np(6),{clippingPlanes:o,clipShadows:!0});d.position.set(9.5,.62,0),t.add(d);let p=[];for(let[f,S]of[[-36,16],[-28,16],[c-14,10],[c-10,10]])for(let v=0;v<S;v++){let x=(a()-.5)*2*(s-20);Math.abs(x)<r/2+6||p.push({x:f,y:.62,z:x,sx:1.9,sy:1.5,sz:4.4,c:new xt([14672872,12174287,10135736,12863548,15262421][v%5])})}Bs(t,Dc,p);let m=[],_=(f,S,v,x,b)=>{if(!Pc(i.zones,f,S,Math.max(v,x)/2)){if(i.avoid){let[E,A]=i.avoid,w={x:A.x+(E.x-A.x)*2.2,z:A.z+(E.z-A.z)*2.2};if(Iu(f,S,A,w)<Math.max(v,x)/2+26)return}m.push({x:f,y:i.F.at(f,S),z:S,sx:v,sy:b,sz:x,c:new xt(tn.block).multiplyScalar(.92+a()*.12)})}};for(let f=-s+30;f<s-30;f+=46)if(!(Math.abs(f)<34)){_(-c+12,f,16,34,16+a()*14);for(let S of[-1,1])for(let v=0;v<3;v++)_(S*(e/2+40+v*46),f+v%2*12,22+a()*10,30,18+a()*30)}for(let f of m)f.y=i.F.at(f.x,f.z);Bs(t,Eu(Dc),m,Ic({vertexColors:!1})),Hr(i,{count:40,seed:61,size:[6,9],kind:"round",accept:(f,S,v)=>v>i.bankY-1&&Math.abs(f)>e/2+10}),Hr(i,{count:46,seed:67,size:[5,7],kind:"round",accept:(f,S,v)=>v<1&&[-32,c-12].some(x=>Math.abs(Math.abs(f-x)-9.5)<1.4)});let g=2*s+140;return f=>{d.position.z=s+130-(f*9+40)%g}}var e1={cut:t1,canal:Yy,river:Zy,gorge:Ky,strait:Jy,valley:jy,lake:Qy};function n1(i,t,e,n,s,r){let o=vu().clone(),a=ea().clone();o.needsUpdate=a.needsUpdate=!0;let c=r-(n/2+.5);o.repeat.set(c/12,1),a.repeat.set(c/9,1);let l=new Ae({map:o,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),h=Math.max(8,Math.round(c/2.5)),u=[],d=[],p=[],m=s/2+.6,_=new xt(2304308),g=new xt(tn.rock).multiplyScalar(.92),f=(A,w,y,M,I)=>{let D=[w[0]-A[0],w[1]-A[1],w[2]-A[2]],B=[y[0]-A[0],y[1]-A[1],y[2]-A[2]],V=[D[1]*B[2]-D[2]*B[1],D[2]*B[0]-D[0]*B[2],D[0]*B[1]-D[1]*B[0]],W=V[0]*M[0]+V[1]*M[1]+V[2]*M[2]<0?[A,y,w]:[A,w,y];for(let G of W)d.push(G[0],G[1],G[2]),p.push(I.r,I.g,I.b)},S=(A,w,y,M,I,D)=>{f(A,w,y,I,D),f(A,y,M,I,D)},v=(A,w,y)=>{let M=w-t.at(A,y*(m+1.5)),I=y*(m+xe(M*1.05,.8,10));return[A,Math.min(w-.4,t.at(A,I)-.3),I]};for(let A of[-1,1]){let w=A*(n/2+.5),y=new En(c,s-2.2,h,1);y.rotateX(-Math.PI/2);let M=y.attributes.position;for(let V=0;V<M.count;V++){let W=w+A*(M.getX(V)+c/2);M.setX(V,W),M.setY(V,e(W)-.06)}if(A<0){let V=y.index.array;for(let W=0;W<V.length;W+=3)[V[W+1],V[W+2]]=[V[W+2],V[W+1]]}y.computeVertexNormals(),u.push(y);for(let V=0;V<h;V++){let W=w+A*c*V/h,G=w+A*c*(V+1)/h,Q=e(W)-.12,Y=e(G)-.12;S([W,Q,m],[G,Y,m],[G,Y,-m],[W,Q,-m],[0,1,0],_);for(let dt of[1,-1])S([W,Q,dt*m],[G,Y,dt*m],v(G,Y,dt),v(W,Q,dt),[0,.6,dt],g)}let I=e(w)-.12,D=v(w,I,1),B=v(w,I,-1);S([w,I,m],[w,I,-m],B,D,[-A,0,0],g)}let x=new Ut(ta(u),l);x.receiveShadow=!0,i.add(x);let b=new Be;b.setAttribute("position",new ne(d,3)),b.setAttribute("color",new ne(p,3)),b.computeVertexNormals();let E=new Ut(b,new Ae({vertexColors:!0,roughness:.92,metalness:.02,flatShading:!0}));return E.receiveShadow=E.castShadow=!0,i.add(E),{setSurface(A){l.map=A==="rail"?a:o,l.color.set(A==="rail"?10133674:16777215),l.needsUpdate=!0}}}var Vr={top:16185337,horizon:14673388};function Pu({top:i=Vr.top,horizon:t=Vr.horizon}={}){let e=new ze({uniforms:{cTop:{value:new xt(i)},cHor:{value:new xt(t)}},vertexShader:`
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
      }`,side:Ze,depthWrite:!1,fog:!1}),n=new Ut(new Uo(5e3,32,16),e);return n.frustumCulled=!1,n.renderOrder=-10,n}var Au=new WeakMap;function i1(i){if(!Au.has(i)){let t=new rs(i);Au.set(i,t.fromScene(new Nr,.04).texture),t.dispose()}return Au.get(i)}function op(i,t){let e=i.scene,n={...By[e.kind],...e.look||{}},s=e.span,r=e.deckY,o=n.W,a=e.bankY,c=e.waterY,{X:l,Z:h}=n,u=s/2,d=new ai;t.localClippingEnabled=!0;let p=Math.hypot(l,h);d.background=new xt(tn.bg),d.add(Pu()),d.fog=new Ms(Vr.horizon,p*(e.fogNear??1.5),p*(e.fogFar??4.2)),d.environment=i1(t),d.environmentIntensity=.25;let m=Ac().clone();m.needsUpdate=!0;let _=Math.max(40,Math.round(p/6/10)*10),g=p*14;m.repeat.set(g/_,g/_);let f=new Ut(new En(g,g),new Ae({map:m,roughness:.95,metalness:0,color:16777215}));f.rotation.x=-Math.PI/2,f.position.y=n.base-.05,f.receiveShadow=!0,d.add(f);let S=br.degToRad(e.sun.azimuth),v=br.degToRad(e.sun.elevation),x=new L(Math.cos(v)*Math.sin(S),Math.sin(v),Math.cos(v)*Math.cos(S)),b=new Oi(16774114,e.sun.intensity??2.5),E=p*.9+20;b.position.copy(x).multiplyScalar(E*2),b.target.position.set(0,0,0),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),Object.assign(b.shadow.camera,{left:-E,right:E,top:E,bottom:-E,near:1,far:E*4}),b.shadow.bias=-5e-4,b.shadow.normalBias=Math.max(.4,E/400),b.shadow.intensity=.55,d.add(b,b.target);let A=new Oi(15002871,.8);A.position.set(-Math.sin(S)*140,70,-Math.cos(S)*140),d.add(A),d.add(new Es(16777215,12831959,.9));let w=zy(e.kind,s,a),y=o/2+3.5,M=u+Math.max(28,s*.36+4),I=T=>Ns(r-.45,Math.max(1.2,w(T,0))-.3,Ue(M,M+112,Math.abs(T))),D=(T,H)=>{let K=w(T,H),lt=Math.abs(T);if(lt>u){let J=(1-Ue(y,y+18,Math.abs(H)))*Ue(u+.5,u+7,lt);J>0&&(K=Ns(K,I(T),J))}return K},B=T=>I(T)+.42,V=[u,-u,u+.2,-u-.2,u+.5,-u-.5,u+7,-u-7];if(n.denseX)for(let T=-n.denseX;T<=n.denseX;T+=1.5)V.push(T);let W=[o/2+.6,-o/2-.6,y,-y,y+9,-y-9,y+18,-y-18],G=new Ru(ip(l,n.nx,V),ip(h,n.nz,W),D,n.levels),Q=new xt(tn.bed),Y=new xt(tn.land),dt=new xt(tn.high),Rt=new xt(tn.rock),Dt=Math.max(12,n.levels[n.levels.length-1]-a)*.6,Zt=new xt,fe=(T,H,K,lt,J)=>{if(T==="top")return H<c?Zt.copy(Q).lerp(Y,.25*Ue(-8,0,H)).clone():Zt.copy(Y).lerp(dt,Ue(a,a+Dt,H)).clone();if(J<=c)return Zt.copy(Q).multiplyScalar(1.2).clone();let zt=Lc(n.levels,H)%2?.94:1.04;return Zt.copy(Rt).multiplyScalar(zt).clone()},{geo:Se,lip:ge}=ky(G,fe,c+.1),j=new Ut(Se,new Ae({vertexColors:!0,roughness:.92,metalness:.02}));j.castShadow=j.receiveShadow=!0,d.add(j);let ht=new Be;ht.setAttribute("position",new ne(ge,3)),d.add(new vo(ht,new cr({color:6254736,transparent:!0,opacity:.5})));let Pt=Gy(G,{X:l,Z:h,base:n.base,waterY:c,rimW:xe(p/420,.3,1.1),road:{half:o/2+.6,y:B(l)-.12}}),Xt=Yf().clone();Xt.needsUpdate=!0;{let T=Pt.side.attributes.uv;for(let H=0;H<T.count;H++)T.setY(H,T.getY(H)/n.strata)}let Nt=new Ut(Pt.side,new Ae({color:tn.side,map:Xt,roughness:.95}));Nt.receiveShadow=!1,d.add(Nt),d.add(new Ut(Pt.rim,new Bn({color:new xt(tn.rim)})));let ae=Kf({x0:-l+.02,x1:l-.02,z0:-h+.02,z1:h-.02,y:c,color:tn.water,sheen:13163756,line:16777215,opacity:.9,flowSpeed:n.flow.speed,density:n.flow.density,lane:n.flow.lane,sides:Pt.water});d.add(ae);let _e=new L(...e.cam.pos),U=new L(...e.cam.target);Math.abs(_e.x)<l&&Math.abs(_e.z)<h&&(_e.y=Math.max(_e.y,G.at(_e.x,_e.z)+10));let ct=[new Sn(new L(0,0,1),h-.3),new Sn(new L(0,0,-1),h-.3)],st=ls(s*7+3),{zones:et}=jf({scene:d,F:G,waterY:c},e.landmarks),tt=e1[e.kind]({scene:d,F:G,S:s,D:r,W:o,X:l,Z:h,bankY:a,rnd:st,clip:ct,avoid:[_e,U],zones:et,treeKind:e.trees,rocks:n.rocks,treeSide:e.treeSide,treeCount:e.treeCount}),St=n1(d,G,B,s,o,l),ut=new Ee;d.add(ut);let gt=new Cc(d),kt=null,Kt=T=>G.at(T,0),P={kind:"location",id:i.id,loc:i,scene:d,S:s,D:r,W:o,X:l,Z:h,waterY:c,bankY:a,exposure:e.exposure,traffic:gt,get bridge(){return kt},cam:{pos:_e,target:U},view:e.view?{pos:new L(...e.view.pos),target:new L(...e.view.target)}:null,heightAt:(T,H)=>G.at(T,H),groundAt:Kt,setBridge(T,H=1,K){return this.clearBridge(),kt=Rc(T,{S:s,D:r,W:o,spans:H,groundAt:Kt,heightAt:P.heightAt,waterY:c,bankY:a,color:K}),ut.add(kt.group),this.applySpan(),kt},applySpan(){kt&&(Re.uSpanA.value=kt.spanA,Re.uSpanB.value=kt.spanB,Re.uSpans.value=kt.spans)},clearBridge(){gt.clear(),kt&&(ut.remove(kt.group),kt.dispose(),kt=null)},setSurface(T){St.setSurface(T),kt?.setSurface(T)},surfaceAt(T){return Math.abs(T)<=(kt?.deckEnd??s/2+1)?kt?kt.surfaceY(T)-Lf(T):r:B(T)-.08},startTraffic(T){let H=Math.min(s*.7+60,220);gt.start(T,{from:-s/2-H*.5,to:s/2+H*.5,W:o,surfaceAt:K=>P.surfaceAt(K)})},update(T,H){ae.userData.update(H),tt&&tt(H),gt.update(T)}};return P}var ap={beam:12,truss:10,frame:22,arch:24,tiedarch:10,cantilever:12,cable:14,suspension:14,bascule:8,pontoon:2.4},s1={beam:2},Gr=90,Lu=9;function r1(i,t){let e=ap[i];return{S:Gr,D:e,W:Lu,spans:s1[i]||1,groundAt:()=>0,waterY:.4,bankY:e-.8,color:t,showroom:!0}}function lp(i){let t=new ai;t.background=new xt(Vr.top),t.add(Pu()),t.fog=new Ms(Vr.horizon,260,620);let e=new rs(i);t.environment=e.fromScene(new Nr,.04).texture,t.environmentIntensity=.35,e.dispose();let n=new Oi(16774114,2.6);n.position.set(120,160,90),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:10,far:600}),n.shadow.bias=-4e-4,n.shadow.normalBias=.4,t.add(n);let s=new Oi(15002871,.9);s.position.set(-140,60,-120),t.add(s),t.add(new Es(16777215,12831959,1));let r=Ac().clone();r.needsUpdate=!0,r.repeat.set(40,40);let o=new Ut(new En(1600,1600),new Ae({map:r,roughness:.95,metalness:0,color:16777215}));o.rotation.x=-Math.PI/2,o.position.y=-.6,o.receiveShadow=!0,t.add(o);let a=new Ae({color:15330544,roughness:.8,metalness:0}),c=new Ae({color:9214637,roughness:.6}),l=new Ae({color:10337494,roughness:.5,metalness:0}),h=new Ae({color:11120826,roughness:.9}),u=new Ut(new Me(Gr+2,.6,70),l);u.position.set(0,.1,0),t.add(u);let d=new Ee;t.add(d);let p=new Ee;t.add(p);let m=null,_=12;function g(S,v){d.traverse(x=>x.geometry?.dispose()),d.clear();for(let x of[-1,1]){let E=S-.85,A=new Ut(new Me(70,E+.6,70),a);A.position.set(x*(Gr/2+70/2),(E-.6)/2,0),A.receiveShadow=A.castShadow=!0,d.add(A);let w=new Ut(new Me(.25,.25,70),c);w.position.set(x*(Gr/2),E+.05,0),d.add(w);let y=v-.05,M=Gr/2+70,I=new Ut(new Me(M-y,.7,Lu-.1),h);I.position.set(x*(y+M)/2,S-.47,0),I.receiveShadow=!0,d.add(I)}}return{kind:"showroom",scene:t,S:Gr,W:Lu,exposure:.95,get D(){return _},get bridge(){return m},cam:{pos:new L(103,56,127),target:new L(0,12,0)},setBridge(S,v){return m&&(p.remove(m.group),m.dispose()),_=ap[S],m=Rc(S,r1(S,v)),g(_,m.deckEnd),p.add(m.group),this.applySpan(),m},applySpan(){m&&(Re.uSpanA.value=m.spanA,Re.uSpanB.value=m.spanB,Re.uSpans.value=m.spans)},update(){}}}var na=null,ia={volume:.7,ui:!0,calc:!0};function cp(i){Object.assign(ia,i)}function o1(){if(!na){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;na=new i}return na.state==="suspended"&&na.resume().catch(()=>{}),na}function Uc(i,t,e,n,s,r="sine"){let o=i.createOscillator(),a=i.createGain(),c=i.currentTime+e;o.type=r,o.frequency.setValueAtTime(t,c),a.gain.setValueAtTime(0,c),a.gain.linearRampToValueAtTime(s*ia.volume,c+.008),a.gain.exponentialRampToValueAtTime(1e-4,c+n),o.connect(a).connect(i.destination),o.start(c),o.stop(c+n+.02)}function Nc(i){if(ia.volume<=0||!(i==="click"?ia.ui:ia.calc))return;let t=o1();t&&(i==="click"?Uc(t,1320,0,.05,.08,"triangle"):i==="ok"?[660,880,1320].forEach((e,n)=>Uc(t,e,n*.11,.35,.12)):i==="warn"?[740,740].forEach((e,n)=>Uc(t,e,n*.18,.16,.1,"triangle")):i==="fail"&&[220,165].forEach((e,n)=>Uc(t,e,n*.22,.4,.14,"sawtooth")))}var at=(i,t=document)=>t.querySelector(i),zs=(i,t=document)=>[...t.querySelectorAll(i)],Wr=(i,t,e)=>i+(t-i)*e,sa=(i,t,e)=>Math.min(e,Math.max(t,i)),hp="mostostroy-progress-v4",Sp="mostostroy-theory-v1";function up(){try{let i=JSON.parse(localStorage.getItem(Sp))||{},t=e=>jn.some(n=>n.id===e);return{read:(i.read||[]).filter(t),quiz:Object.fromEntries(Object.entries(i.quiz||{}).filter(([e])=>t(e)))}}catch{return{read:[],quiz:{}}}}var a1=new xt(1,.03,.02),dp=new xt(.1,1,.45),l1=new xt(1,.62,.05),fp=new xt(.25,.85,1),Fc=["I","II","III","IV","V","VI","VII","VIII"],Du=i=>`${String(i+1).padStart(2,"0")}.`,pp=(i,t=3)=>`<span class="stars">${Array.from({length:t},(e,n)=>oe("star",n<i?"on":"off")).join("")}</span>`,c1=i=>`<span class="diff">${[1,2,3,4].map(t=>`<i class="${t<=i?"on":""}"></i>`).join("")}</span>`,mp=i=>`${i>1?Math.max(101,Math.round(i*100)):Math.round(i*100)}%`,h1=i=>i>1?"var(--fail)":i>.8?"var(--warn)":"var(--ok)",en=(i,t,e="",{cls:n="",bar:s=null}={})=>`<div class="prop ${n} ${String(t).replace(/<[^>]*>/g,"").length>7?"long":""}"><span class="pl">${i}</span><span class="pv">${t}${s===null?"":`<i style="width:${Math.round(sa(s,.04,1)*100)}%"></i>`}</span><span class="pu">${e}</span></div>`,gp=(...i)=>`<div class="rows-head">${i.map(t=>`<span>${t}</span>`).join("")}</div>`,u1=i=>`<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${i}</span></div>`,Oc={pos:new L(-34,22,132),target:new L(6,34,0)},xp="krymsky",_p=i=>i.rail?"rail":i.id,cs={x:2.5,top:6.2,bottom:11,a:3,dim:1.5},vp={menu:"01",locations:"02",library:"03",theory:"04",build:"05"},yp=["\u0421\u0431\u043E\u0440 \u043D\u0430\u0433\u0440\u0443\u0437\u043E\u043A","\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0430\u0441\u0447\u0451\u0442","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u041F\u0440\u043E\u0433\u0438\u0431 \u0438 \u0436\u0451\u0441\u0442\u043A\u043E\u0441\u0442\u044C","\u0412\u0435\u0442\u0435\u0440 \u0438 \u0441\u0435\u0439\u0441\u043C\u0438\u043A\u0430","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u043E\u043F\u043E\u0440\u044B"],d1=["\u041A\u0435\u0439\u0441","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430","\u0420\u0430\u0441\u0447\u0451\u0442"],Uu=[{id:"control",name:"\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",icon:"set-control",desc:"\u041A\u0430\u043C\u0435\u0440\u0430, \u043C\u044B\u0448\u044C \u0438 \u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",rows:[{id:"rotBtn",k:"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:["\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430"]},{id:"panBtn",k:"\u0421\u0434\u0432\u0438\u0433 \u043A\u0430\u043C\u0435\u0440\u044B",type:"select",opts:i=>[i.rotBtn?"\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430":"\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430","\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u043A\u043D\u043E\u043F\u043A\u0430"]},{k:"\u041C\u0430\u0441\u0448\u0442\u0430\u0431",type:"text",v:"\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438"},{id:"sens",k:"\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C",type:"range"},{id:"invertY",k:"\u0418\u043D\u0432\u0435\u0440\u0441\u0438\u044F \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438",type:"check"}],info:["\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u0443\u0440\u0441\u043E\u0440, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043C\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044C \u0438 \u043C\u043E\u0441\u0442 \u0441\u043E \u0432\u0441\u0435\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.","\u041A\u043E\u043B\u0435\u0441\u043E \u043C\u044B\u0448\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u043A\u0430\u043C\u0435\u0440\u0443 \u043A \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438."]},{id:"graphics",name:"\u0413\u0440\u0430\u0444\u0438\u043A\u0430",icon:"set-graphics",desc:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E, \u0441\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0438 \u0442\u0435\u043D\u0438",rows:[{id:"quality",k:"\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438",type:"select",opts:["\u0421\u0440\u0435\u0434\u043D\u0435\u0435","\u0412\u044B\u0441\u043E\u043A\u043E\u0435","\u0423\u043B\u044C\u0442\u0440\u0430"]},{id:"aa",k:"\u0421\u0433\u043B\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0435",type:"select",opts:["\u0412\u044B\u043A\u043B","MSAA 2\xD7","MSAA 4\xD7"]},{id:"shadows",k:"\u0422\u0435\u043D\u0438",type:"select",opts:["\u041D\u0438\u0437\u043A\u0438\u0435","\u0421\u0440\u0435\u0434\u043D\u0438\u0435","\u0412\u044B\u0441\u043E\u043A\u0438\u0435"]},{id:"autoRotate",k:"\u0410\u0432\u0442\u043E\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",type:"check"},{id:"hints",k:"\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0438 \u043F\u0440\u0438 \u0432\u044B\u0431\u043E\u0440\u0435",type:"check"}],info:["\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0438","\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u2014 \u0434\u043B\u044F \u043D\u043E\u0443\u0442\u0431\u0443\u043A\u043E\u0432 \u0438 \u0441\u043B\u0430\u0431\u044B\u0445 \u0432\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442.","\u0412\u044B\u0441\u043E\u043A\u043E\u0435 \u2014 \u0447\u0451\u0442\u043A\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0431\u0435\u0437 \u043B\u0438\u0448\u043D\u0435\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438.","\u0423\u043B\u044C\u0442\u0440\u0430 \u2014 \u0440\u0435\u043D\u0434\u0435\u0440 \u0432 \u043F\u043E\u0432\u044B\u0448\u0435\u043D\u043D\u043E\u043C \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0438, \u0441\u0430\u043C\u044B\u0435 \u0433\u043B\u0430\u0434\u043A\u0438\u0435 \u043A\u0440\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u0435\u0439."]},{id:"audio",name:"\u0417\u0432\u0443\u043A",icon:"set-sound",desc:"\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0438 \u0441\u0438\u0433\u043D\u0430\u043B\u044B",rows:[{id:"volume",k:"\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C",type:"range"},{id:"uiSound",k:"\u0417\u0432\u0443\u043A\u0438 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430",type:"check"},{id:"calcSound",k:"\u0421\u0438\u0433\u043D\u0430\u043B\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430",type:"check"}],info:["\u041E\u0431\u0449\u0430\u044F \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","\u0420\u0435\u0433\u0443\u043B\u0438\u0440\u0443\u0435\u0442 \u0432\u0441\u0435 \u0437\u0432\u0443\u043A\u0438 \u0438\u0433\u0440\u044B: \u0449\u0435\u043B\u0447\u043A\u0438 \u043A\u043D\u043E\u043F\u043E\u043A \u0438 \u0441\u0438\u0433\u043D\u0430\u043B\u044B \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430 \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u2014 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0430\u043A\u043A\u043E\u0440\u0434 \u043F\u0440\u0438 \u0443\u0441\u043F\u0435\u0445\u0435 \u0438 \u043D\u0438\u0437\u043A\u0438\u0439 \u0433\u0443\u0434\u043E\u043A \u043F\u0440\u0438 \u043E\u0442\u043A\u0430\u0437\u0435 \u043C\u043E\u0441\u0442\u0430."]},{id:"about",name:"\u041E\u0431 \u0438\u0433\u0440\u0435",icon:"set-about",desc:"\u0410\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F, \u044F\u0437\u044B\u043A \u0438 \u0432\u0435\u0440\u0441\u0438\u044F",rows:[{k:"\u0410\u0443\u0434\u0438\u0442\u043E\u0440\u0438\u044F",type:"text",v:"7\u201311 \u043A\u043B\u0430\u0441\u0441\u044B, \u0432\u0443\u0437\u044B"},{k:"\u042F\u0437\u044B\u043A",type:"text",v:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439"},{k:"\u0412\u0435\u0440\u0441\u0438\u044F",type:"text",v:"3.0"}],info:["\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439","\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \u0434\u043B\u044F \u0443\u0447\u0430\u0449\u0438\u0445\u0441\u044F 7\u201311 \u043A\u043B\u0430\u0441\u0441\u043E\u0432 \u0438 \u0441\u0442\u0443\u0434\u0435\u043D\u0442\u043E\u0432 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043F\u0435\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0435\u0439.","\u0420\u0430\u0441\u0447\u0451\u0442 \u2014 \u0443\u043F\u0440\u043E\u0449\u0451\u043D\u043D\u0430\u044F \u0443\u0447\u0435\u0431\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C."]}],Mp="mostostroy-settings-v2",Nu={rotBtn:0,panBtn:0,sens:.6,invertY:!1,quality:1,aa:2,shadows:2,autoRotate:!0,hints:!0,volume:.7,uiSound:!0,calcSound:!0},bp=(i,t)=>typeof i.opts=="function"?i.opts(t):i.opts,f1=[["\u041F\u0440\u043E\u043B\u0451\u0442","\u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C\u0438 \u043E\u043F\u043E\u0440\u0430\u043C\u0438 \u043C\u043E\u0441\u0442\u0430."],["\u0420\u0430\u0441\u043F\u043E\u0440","\u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0441\u0438\u043B\u0430, \u0441 \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u0430\u0440\u043A\u0430 \u0434\u0430\u0432\u0438\u0442 \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0430."],["\u041F\u0438\u043B\u043E\u043D","\u0432\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u043F\u043E\u0440\u0430, \u043A \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043A\u0440\u0435\u043F\u044F\u0442\u0441\u044F \u0432\u0430\u043D\u0442\u044B \u0438\u043B\u0438 \u043A\u0430\u0431\u0435\u043B\u0438."],["\u041F\u0440\u043E\u0433\u0438\u0431","\u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u043B\u0451\u0442\u0430 \u043F\u043E\u0434 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439."],["\u0417\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438","\u0432\u043E \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0440\u0430\u0437 \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438."],["\u0421\u0442\u0432\u043E\u0440","\u043B\u0438\u043D\u0438\u044F, \u043F\u043E \u043A\u043E\u0442\u043E\u0440\u043E\u0439 \u043C\u043E\u0441\u0442 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442 \u0440\u0435\u043A\u0443."]];function wp(i,{demo:t=!1}={}){kf();try{for(let C of['500 1em "Fira Sans Condensed"','600 1em "Fira Sans Condensed"','700 1em "Fira Sans Condensed"','800 1em "Fira Sans Condensed"','italic 500 1em "Fira Sans Condensed"','400 1em "Fira Sans"','500 1em "Fira Sans"','600 1em "Fira Sans"','400 1em "Fira Mono"','500 1em "Fira Mono"'])document.fonts.load(C,"A\u0411").catch(()=>{})}catch{}let e=at("#ui"),n=at("#fade"),s=null,r={screen:null,locId:"krymsky",bridgeId:null,loadId:"trucks",intensity:"mid",libBridge:"suspension",libForces:!1,theoryId:"forces",phase:"setup",result:null,stressMap:!1,quiz:t?{history:Ec("history").quiz.answer}:up().quiz,read:new Set(t?["history"]:up().read),progress:t?{ped:3,mck:2}:d(),pickFor:null,libExplode:!1,backTo:"menu",setCat:"graphics",prefs:t?{...Nu}:p(),draft:null},o=new Map,a=null,c=C=>(o.has(C)||o.set(C,op(hn(C),i.renderer)),o.get(C)),l=()=>a||(a=lp(i.renderer)),h={mode:"none",t0:0},u=!1;function d(){try{return JSON.parse(localStorage.getItem(hp))||{}}catch{return{}}}function p(){try{return{...Nu,...JSON.parse(localStorage.getItem(Mp))}}catch{return{...Nu}}}function m(){let C=r.prefs;i.configure({quality:C.quality,samples:[0,2,4][C.aa],shadowSize:[512,1024,2048][C.shadows],autoRotate:C.autoRotate,rotateButton:C.rotBtn?"right":"left",panButton:C.panBtn?"middle":"other",sensitivity:C.sens,invertY:C.invertY}),cp({volume:t?0:C.volume,ui:C.uiSound,calc:C.calcSound}),document.body.classList.toggle("no-hints",!C.hints)}function _(){if(!t)try{localStorage.setItem(hp,JSON.stringify(r.progress))}catch{}}let g=()=>Object.values(r.progress).reduce((C,k)=>C+k,0),f=()=>g()<6?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440-\u0441\u0442\u0430\u0436\u0451\u0440":g()<12?"\u0418\u043D\u0436\u0435\u043D\u0435\u0440 II \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u0438\u043D\u0436\u0435\u043D\u0435\u0440",S=(C='go" data-to="menu')=>`<button class="txt-btn" data-act="${C}">${oe("back")}\u041D\u0430\u0437\u0430\u0434<kbd>Esc</kbd></button>`,v=(C,k)=>`<button class="txt-btn primary" ${C}>${k}${oe("next")}</button>`,x=`<div class="view-hint"><b>\u0412\u0438\u0434 \u0410</b>${oe("orbit")}\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C</div>`;e.innerHTML=`
    <div id="sheet" aria-hidden="true"></div>
    <div class="screen" id="scr-menu">
      <div class="scrim"></div>
      <div class="menu-center">
        <div class="menu-kicker">\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \xB7 \u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B</div>
        <div class="menu-head"><div class="wordmark menu-word">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div>${u1("\u0422\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0432 \u043D\u0430 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0438\u0445 \u043A\u0435\u0439\u0441\u0430\u0445")}</div>
        <nav class="menu-list">
          <button class="menu-item" data-act="go" data-to="locations">\u041A\u0435\u0439\u0441\u044B<span class="mi-note">${Kn.length} ${Qn(Kn.length,["\u043A\u0435\u0439\u0441","\u043A\u0435\u0439\u0441\u0430","\u043A\u0435\u0439\u0441\u043E\u0432"])}</span></button>
          <button class="menu-item" data-act="go" data-to="library">\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u043C\u043E\u0441\u0442\u043E\u0432<span class="mi-note">${_n.length} ${Qn(_n.length,["\u0442\u0438\u043F","\u0442\u0438\u043F\u0430","\u0442\u0438\u043F\u043E\u0432"])}</span></button>
          <button class="menu-item" data-act="go" data-to="theory">\u0422\u0435\u043E\u0440\u0438\u044F<span class="mi-note">${jn.length} ${Qn(jn.length,["\u0433\u043B\u0430\u0432\u0430","\u0433\u043B\u0430\u0432\u044B","\u0433\u043B\u0430\u0432"])}</span></button>
          <button class="menu-item" data-act="settings">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438<span class="mi-note">\u2014</span></button>
        </nav>
        <div class="menu-skyline">${Hf}<span>\u041A\u0440\u0435\u043C\u043B\u044C \xB7 \u0445\u0440\u0430\u043C \u0425\u0440\u0438\u0441\u0442\u0430 \u0421\u043F\u0430\u0441\u0438\u0442\u0435\u043B\u044F \xB7 \u041C\u0413\u0423 \xB7 \u0410\u043A\u0430\u0434\u0435\u043C\u0438\u044F \u043D\u0430\u0443\u043A \xB7 \u041C\u043E\u0441\u043A\u0432\u0430-\u0421\u0438\u0442\u0438 \xB7 \u0421\u0435\u0440\u0435\u0431\u0440\u044F\u043D\u044B\u0439 \u0431\u043E\u0440</span></div>
      </div>
      <div class="tblock tb-menu"><div class="corner-logo">${jo}</div><div class="corner bl" id="menu-stats"></div></div>
    </div>

    <div class="screen" id="scr-locations">
      <div class="side-l rows scroll" id="loc-list"></div>
      <div class="side-r props" id="loc-details"></div>
      ${x}
      <div class="foot">${S()}${v('data-act="pick-start"',"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430")}</div>
    </div>

    <div class="screen" id="scr-library">
      <div class="side-l rows scroll" id="lib-list"></div>
      <div class="side-r props" id="lib-details"></div>
      <div class="explode-labels" id="explode-labels"></div>
      ${x}
      <div class="foot">${S()}<span id="lib-primary">${v('data-act="lib-theory"',"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u0432 \u0442\u0435\u043E\u0440\u0438\u0438")}</span></div>
    </div>

    <div class="screen" id="scr-theory">
      <div class="veil"></div>
      <div class="ch-col scroll" id="th-list"></div>
      <div class="article scroll" id="th-article"></div>
      <div class="side-r props" id="th-side"></div>
      <div class="foot">${S("back")}${v('data-act="chapter" data-id="" id="th-next"',"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0433\u043B\u0430\u0432\u0430")}</div>
    </div>

    <div class="screen" id="scr-build">
      <div class="vignette" id="vignette"></div>
      <svg class="hud-frame" id="hud-frame" aria-hidden="true"></svg>
      <button class="menu-tab" data-act="go" data-to="menu">${oe("back")}\u041C\u0435\u043D\u044E<kbd>Esc</kbd></button>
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

    <nav class="tabs hidden" id="tabs" aria-label="\u0420\u0430\u0437\u0434\u0435\u043B\u044B">${[["locations","\u041A\u0435\u0439\u0441\u044B"],["library","\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u043C\u043E\u0441\u0442\u043E\u0432"],["theory","\u0422\u0435\u043E\u0440\u0438\u044F"]].map(([C,k])=>`<button class="sheet-tab" data-act="go" data-to="${C}"><i>${vp[C]}</i><span>${k}</span></button>`).join("")}</nav>

    <header class="head hidden" id="head">
      <button class="logo-btn" data-act="go" data-to="menu" title="\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E">${jo}</button>
      <div class="crumbs" id="crumbs"></div>
      <div class="tb-sheet">\u041B\u0438\u0441\u0442<b id="tb-sheet"></b></div>
    </header>

    <div class="toast" id="toast"></div>
    <div class="modal-wrap" id="settings">
      <header class="head">
        <div class="corner-logo">${jo}</div>
        <div class="crumbs"><span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438</span><b id="set-crumb"></b></div>
        <div class="tb-sheet">\u041B\u0438\u0441\u0442<b>06 / 06</b></div>
      </header>
      <div class="set-cats" id="set-cats"></div>
      <div class="set-body"><div class="set-rows" id="set-rows"></div><div class="set-info" id="set-info"></div></div>
      <div class="foot">${S("settings-close")}${v('data-act="settings-apply"',"\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C")}</div>
    </div>
    <div class="notice-wrap" id="notice"><div class="notice risk fail" id="notice-card"></div></div>
    <div class="modal-wrap" id="analysis">
      <header class="head">
        <div class="corner-logo">${jo}</div>
        <div class="crumbs" id="an-crumbs"></div>
        <div class="tb-sheet">\u041B\u0438\u0441\u0442<b>07 / 07</b></div>
      </header>
      <div class="an-body" id="an-body"></div>
      <div class="foot">${S("analysis-close")}${v('data-act="analysis-next"',"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0435\u0439\u0441")}</div>
    </div>`,s=at("#vignette");let b=[[/(^|[\s(«>])([А-Яа-яЁё]) (?=\S)/g,"$1$2\xA0"],[/(\S) (—|–) /g,"$1\xA0$2 "],[/([А-Яа-яЁё])\/([А-Яа-яЁё])/g,"$1/\u2060$2"]],E=C=>{let k=document.createTreeWalker(C,NodeFilter.SHOW_TEXT);for(let X=k.nextNode();X;X=k.nextNode()){let O=X.data;for(let[Z,vt]of b)O=O.replace(Z,vt);O=O.replace(b[0][0],b[0][1]),O!==X.data&&(X.data=O)}if(C.querySelectorAll)for(let X of C.querySelectorAll("[data-act]:not(button):not(a):not([tabindex])"))X.tabIndex=0,X.setAttribute("role","button")};E(document.body),new MutationObserver(C=>{for(let k of C)for(let X of k.addedNodes){let O=X.nodeType===3?X.parentNode:X.nodeType===1?X:null;O?.isConnected&&E(O)}}).observe(document.body,{childList:!0,subtree:!0}),e.addEventListener("keydown",C=>{(C.key==="Enter"||C.key===" ")&&C.target.matches?.("[data-act]:not(button):not(a)")&&(C.preventDefault(),C.target.click())}),e.addEventListener("click",C=>{let k=C.target.closest("[data-act]");if(!k||u||Dt)return;let X=k.dataset;switch(Nc("click"),X.act){case"go":j(X.to,{tab:k.classList.contains("sheet-tab")});break;case"back":j(r.backTo||"menu");break;case"loc":st(X.id);break;case"build":j("build");break;case"pick-start":r.pickFor=r.locId,j("library");break;case"pick":T(r.libBridge);break;case"pick-cancel":r.pickFor=null,et();break;case"notice-close":K();break;case"notice-go":K(),lt(r.pickFor||r.locId,X.id);break;case"lib-explode":P();break;case"analysis":qr();break;case"analysis-close":at("#analysis").classList.remove("show"),document.activeElement?.blur();break;case"analysis-next":at("#analysis").classList.remove("show"),ks();break;case"lib":St(X.id);break;case"lib-forces":J();break;case"lib-theory":j("theory",{chapter:Dn(r.libBridge).theory});break;case"chapter":Ht(X.id);break;case"quiz":Vt(+X.i);break;case"bridge":Gt(X.id);break;case"load":ie(X.id);break;case"intensity":Le(X.id);break;case"calc":we();break;case"edit":pi();break;case"retry":we();break;case"stress":Xr();break;case"res-theory":j("theory",{chapter:X.id});break;case"next-loc":ks();break;case"settings":pt();break;case"settings-close":r.draft=null,at("#settings").classList.remove("show"),document.activeElement?.blur();break;case"settings-apply":if(!r.draft)break;if(r.prefs={...r.draft},r.draft=null,m(),!t)try{localStorage.setItem(Mp,JSON.stringify(r.prefs))}catch{}at("#settings").classList.remove("show"),document.activeElement?.blur(),w("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u044B","check");break;case"set-cat":r.setCat=X.id,It();break;case"set-cycle":case"set-check":{if(!r.draft)break;let O=Uu.find(vt=>vt.id===r.setCat).rows[+X.i],Z=r.draft;O.type==="check"?Z[O.id]=!Z[O.id]:Z[O.id]=(Z[O.id]+1)%bp(O,Z).length,It();break}}}),window.addEventListener("keydown",C=>{t||C.key!=="Escape"||C.repeat||u||Dt||(at('#notice.show [data-act="notice-close"]')||at('#analysis.show [data-act="analysis-close"]')||at('#settings.show [data-act="settings-close"]')||at(".screen.active .foot .txt-btn:not(.primary)")||at(".screen.active .menu-tab"))?.click()}),at("#set-rows").addEventListener("pointerdown",C=>{let k=C.target.closest(".set-row[data-range]");if(!k)return;let X=at(".range",k),O=Ot=>{let ee=X.getBoundingClientRect(),jt=Math.round(sa((Ot-ee.left)/ee.width,0,1)*20)/20;r.draft[k.dataset.range]=jt,at("i",X).style.width=at("b",X).style.left=`${jt*100}%`,at(".rv",k).textContent=`${Math.round(jt*100)}%`};O(C.clientX),k.setPointerCapture(C.pointerId);let Z=Ot=>O(Ot.clientX),vt=()=>{k.removeEventListener("pointermove",Z),k.removeEventListener("pointerup",vt),k.removeEventListener("pointercancel",vt)};k.addEventListener("pointermove",Z),k.addEventListener("pointerup",vt),k.addEventListener("pointercancel",vt)});let A=0;function w(C,k="info",X=2.6){let O=at("#toast"),Z=++A;O.innerHTML=`${oe(k)}${C}`,O.classList.add("show"),Qe(X,()=>{}).then(()=>Z===A&&O.classList.remove("show"))}async function y(C,k=.35){let X=+(n.style.opacity||getComputedStyle(n).opacity);await Qe(k,O=>n.style.opacity=String(Wr(X,C,O)))}let M=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)||16,I=C=>C.offsetLeft+C.offsetWidth,D=C=>{let k=C&&at(".props-body",C);k&&(k.classList.remove("clip"),k.classList.toggle("clip",k.scrollHeight>k.clientHeight+1))};function B(){return{L:I(at("#build-left")),R:at("#build-right").offsetLeft}}function V(){let C=window.innerWidth,k=C/2,X=0,O=r.screen;if(O==="locations"||O==="library"){let Z=O==="locations"?"loc":"lib";k=(I(at(`#${Z}-list`))+at(`#${Z}-details`).offsetLeft)/2}else if(O==="build"){let{L:Z,R:vt}=B();k=(Z+vt)/2,X=window.innerHeight*.05,at("#scr-build").style.setProperty("--cx",`${k}px`),document.body.style.setProperty("--hud-cx",`${k}px`),Y()}i.setShift(k-C/2,X)}let W=new Xe;function G(C=1,k=i.world){let X=k.cam,O=k.bridge;if(!O||r.screen!=="build")return{pos:X.pos.clone(),target:X.target.clone()};let Z=window.innerWidth,vt=window.innerHeight,Ot=M(),{L:ee,R:jt}=B(),R=((jt-ee)/2-cs.x*Ot)*.9/(Z/2),F=vt*.05,q=(vt/2-F-(cs.top+.8)*Ot)/(vt/2),$=new rn().setFromObject(O.group),N=[];for(let he of[$.min.x,$.max.x])for(let $t of[$.min.y,$.max.y])for(let ye of[$.min.z,$.max.z])N.push(new L(he,$t,ye));let nt=W;nt.fov=i.camera.fov,nt.aspect=Z/vt,nt.near=i.camera.near,nt.far=i.camera.far,nt.updateProjectionMatrix();let yt=X.pos.clone().sub(X.target),At=X.target.clone(),wt=he=>{nt.position.copy(At).addScaledVector(yt,he),nt.lookAt(At),nt.updateMatrixWorld()},Wt=he=>{wt(he);for(let $t of N){let ye=$t.clone().project(nt);if(ye.z>1||Math.abs(ye.x)>R||ye.y>q)return!1}return!0},Et=()=>{let he=.75,$t=2.4;if(Wt(he))return he;for(let ye=0;ye<14;ye++){let pe=(he+$t)/2;Wt(pe)?$t=pe:he=pe}return $t},Bt=new L(0,k.D??($.min.y+$.max.y)/2,0),re=(vt/2-F-.38*vt)/(vt/2),ve=yt.length(),Fe=1;for(let he=0;he<3;he++){Fe=Et();let $t=At.y,ye=-ve,pe=ve;for(let fn=0;fn<18;fn++){let mi=(ye+pe)/2;At.y=$t+mi,wt(Fe),Bt.clone().project(nt).y>re?ye=mi:pe=mi}At.y=$t+(ye+pe)/2}Fe=Et();let Ce=At.clone().addScaledVector(yt,Fe*C);return k.heightAt&&(Ce.y=Math.max(Ce.y,k.heightAt(Ce.x,Ce.z)+6)),{pos:Ce,target:At.clone()}}function Q(C){let k=new L(0,C.D*.75,0),X=C.bridge;if(!X)return{pos:C.cam.pos.clone(),target:k};let O=window.innerWidth,Z=window.innerHeight,vt=M(),ee=((at("#lib-details").offsetLeft-I(at("#lib-list")))/2-1.5*vt)/(O/2),jt=(Z/2-13*vt)/(Z/2),se=new rn().setFromObject(X.group),R=[];for(let At of[se.min.x,se.max.x])for(let wt of[se.min.y,se.max.y])for(let Wt of[se.min.z,se.max.z])R.push(new L(At,wt,Wt));let F=W;F.fov=i.camera.fov,F.aspect=O/Z,F.near=i.camera.near,F.far=i.camera.far,F.updateProjectionMatrix();let q=C.cam.pos.clone().sub(k),$=new L(0,1,0),N=At=>{for(let wt=0;wt<16;wt++){F.position.copy(k).addScaledVector(q.clone().applyAxisAngle($,wt/16*Math.PI*2),At),F.lookAt(k),F.updateMatrixWorld();for(let Wt of R){let Et=Wt.clone().project(F);if(Et.z>1||Math.abs(Et.x)>ee||Et.y>jt)return!1}}return!0},nt=1,yt=3;if(N(nt))yt=nt;else for(let At=0;At<14;At++){let wt=(nt+yt)/2;N(wt)?yt=wt:nt=wt}return{pos:k.clone().addScaledVector(q,yt),target:k}}function Y(){let C=at("#hud-frame"),k=window.innerWidth,X=window.innerHeight,O=M(),{L:Z,R:vt}=B(),Ot=Z+cs.x*O,ee=vt-cs.x*O,jt=cs.top*O,se=X-cs.bottom*O;if(ee-Ot<10*O){C.innerHTML="";return}let R=(Ot+ee)/2,F=(jt+se)/2,q=cs.a*O,$=se+cs.dim*O,N=Et=>Et.toFixed(1),nt=(Et,Bt,re,ve)=>`M${N(Et+re*q)} ${N(Bt)}H${N(Et)}V${N(Bt+ve*q)}`,yt=Et=>`M${N(Et-5)} ${N($+5)}L${N(Et+5)} ${N($-5)}`,At=`L = ${Yt(hn(r.locId).span)} \u043C`,wt=(At.length*.55+1.6)*O,Wt=r.phase==="result"&&r.result?r.result.status:"";C.setAttribute("viewBox",`0 0 ${k} ${X}`),C.innerHTML=(Wt?`<rect class="fr st" x="${N(Ot)}" y="${N(jt)}" width="${N(ee-Ot)}" height="${N(se-jt)}"/>`:"")+`<path class="fl st" d="${nt(Ot,jt,1,1)}${nt(ee,jt,-1,1)}${nt(Ot,se,1,-1)}${nt(ee,se,-1,-1)}"/><path class="ax" d="M${N(R)} ${N(jt-.6*O)}V${N(jt+2.6*O)}M${N(R)} ${N(se-2.6*O)}V${N(se+.6*O)}M${N(Ot-.6*O)} ${N(F)}H${N(Ot+2.6*O)}M${N(ee-2.6*O)} ${N(F)}H${N(ee+.6*O)}"/><path class="dl st" d="M${N(Ot)} ${N(se+.5*O)}V${N($+.6*O)}M${N(ee)} ${N(se+.5*O)}V${N($+.6*O)}M${N(Ot)} ${N($)}H${N(R-wt/2)}M${N(R+wt/2)} ${N($)}H${N(ee)}${yt(Ot)}${yt(ee)}"/><text class="dt st" x="${N(R)}" y="${N($+.32*O)}" text-anchor="middle">${At}</text>`,C.setAttribute("class",`hud-frame ${Wt}`)}let dt=0,Rt=0,Dt=!1;function Zt(){dt++,h.mode="none";let C=Re;C.uGlow.value=0,C.uDefAmp.value=0,C.uShake.value=0,C.uScanX.value=-1e5,C.uReveal.value=1e5,C.uScanColor.value.copy(fp),s.className="vignette",s.style.opacity=""}function fe(C){let k=new rn().setFromObject(C.group);return{min:k.min.x,max:k.max.x}}async function Se(C,k=1.5){let X=dt,O=fe(C);Re.uReveal.value=O.min,await Qe(k,Z=>X===dt&&(Re.uReveal.value=Wr(O.min-2,O.max+4,Z)),Tn.inOut),X===dt&&(Re.uReveal.value=1e5)}function ge(...C){let k=C.pop();at("#crumbs").innerHTML=`<span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 ${C.join(" \xB7 ")}</span><b>${k}</b>`}async function j(C,k={}){if(C===r.screen&&!k.force){C==="theory"&&k.chapter&&Ht(k.chapter);return}let X=++Rt,O=r.screen;C==="theory"&&O==="build"&&r.phase==="result"?r.returnResult=!0:C!=="build"&&(r.returnResult=!1),r.screen=C,C==="theory"&&O!=="theory"&&(r.backTo=!k.tab&&["library","build","locations"].includes(O)?O:"menu"),at("#settings").classList.remove("show"),at("#analysis").classList.remove("show"),K(),C!=="library"&&r.libExplode&&ut(!1,!0),["library","build","theory"].includes(C)||(r.pickFor=null);let Z={menu:o.get(xp),locations:o.get(r.locId),build:o.get(r.locId),library:a}[C];if(!(O!==null&&C!=="theory"&&(!Z||Z!==i.world)&&(Dt=!0,await y(1,.3),X!==Rt))){if(zs(".screen").forEach(vt=>vt.classList.toggle("active",vt.id===`scr-${C}`)),at("#head").classList.toggle("hidden",!["locations","library","theory"].includes(C)),at("#tabs").classList.toggle("hidden",!["locations","library","theory"].includes(C)),zs("#tabs .sheet-tab").forEach(vt=>vt.classList.toggle("active",vt.dataset.to===C)),at("#tb-sheet").textContent=`${vp[C]??"\u2014"} / 07`,ae(),C!=="build"&&(r.phase="setup",Zt(),Re.uViz.value=0),C==="menu")_e(),await Pt("menu",O,X);else if(C==="locations")U(),await Pt("locations",O,X);else if(C==="library")et(),await Pt("library",O,X);else if(C==="theory"){r.theoryId=k.chapter||r.theoryId,zt(),Dt=!1;let vt=+getComputedStyle(n).opacity;vt>0&&(n.style.opacity=String(vt),y(0,.4)),i.setInteractive(!1),i.setOrbit(.03)}else if(C==="build"){let vt=r.returnResult&&O==="theory"&&r.result&&r.bridgeId;r.returnResult=!1,Jt(),await Pt("build",O,X),vt&&X===Rt&&ht()}V()}}function ht(){let C=r.result,k=Jn(r.loadId);r.phase="result",at("#build-left").classList.add("locked"),at("#build-right").classList.add("away"),ft(),Un(C,hn(r.locId),Dn(r.bridgeId),k),at("#result").classList.remove("hidden"),at("#risk").classList.remove("hidden"),h.mode=C.status,h.t0=We.now-5,Re.uDefAmp.value=r.resultAmp||0,i.world.startTraffic(_p(k)),C.status==="fail"&&(i.world.traffic.speedK=0),V()}async function Pt(C,k,X=Rt){let O,Z;if(C==="menu")O=c(xp),O.setBridge("suspension",1,Dn("suspension").color),O.setSurface("road"),O.startTraffic("cars"),Z=Oc;else if(C==="locations")O=c(r.locId),O.clearBridge(),Z=O.view||{pos:O.cam.pos.clone().sub(O.cam.target).multiplyScalar(1.12).add(O.cam.target),target:O.cam.target};else if(C==="library"){O=l();let Ot=Dn(r.libBridge);O.setBridge(Ot.id,Ot.color),Re.uViz.value=r.libForces?2:0,Z=Q(O)}else{if(O=c(r.locId),r.bridgeId){let Ot=Dn(r.bridgeId);O.setBridge(Ot.id,Hi(O.loc,Ot).spans,Ot.color)}else O.clearBridge();O.setSurface(Jn(r.loadId).rail?"rail":"road"),Z=G(1,O)}if(i.world===O)O.applySpan?.(),i.flyTo(Z.pos,Z.target,1.6),+n.style.opacity>0&&y(0,.4);else if(Dt=!0,k!==null&&+n.style.opacity<1&&await y(1,.3),X!==Rt||(i.setWorld(O,Z),Xt(O,Z,C),V(),i.snapShift(),await y(0,.6),Dt=!1,X!==Rt))return;Xt(O,Z,C)}function Xt(C,k,X){i.setOrbit(X==="library"?.07:X==="locations"?.025:0),i.setSway(X==="menu"?.14:0,46),i.setInteractive(X!=="menu"&&!t),Nt(C,k,X==="build")}function Nt(C,k,X=!0){let O=C.X?Math.min(C.X,C.Z)*.45:40;i.setLimits({pos:k.pos,target:k.target,arc:X?1.22:0,radius:O})}function ae(){_e()}function _e(){let C=Object.keys(r.progress).length,k='<span class="sep">/</span>';at("#menu-stats").innerHTML=`<span class="nw">${f()}</span>${k}<span class="nw">\u0417\u0432\u0451\u0437\u0434\u044B <b>${g()}/${Kn.length*3}</b></span>${k}<span class="nw">\u041A\u0435\u0439\u0441\u044B <b>${C}/${Kn.length}</b></span>${k}<span class="nw">\u0422\u0435\u043E\u0440\u0438\u044F <b>${r.read.size}/${jn.length}</b></span>`}function U(){ge("\u041A\u0435\u0439\u0441\u044B","\u0412\u044B\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430");let C=0;at("#loc-list").innerHTML=gp("\u041F\u043E\u0437.","\u041A\u0435\u0439\u0441","L, \u043C \xB7 \u043E\u0446\u0435\u043D\u043A\u0430")+du.map(k=>{let X=Kn.filter(O=>O.purpose===k.id);return`<div class="rows-group">${oe(k.icon)}<span>${k.name}</span><i>${X.length}</i></div>${X.map(O=>`
      <div class="row ${O.id===r.locId?"active":""}" data-act="loc" data-id="${O.id}">
        <span class="row-ic">${oe(O.icon)}</span>
        <div class="row-main">
          <div class="row-num">${Du(C++)}</div>
          <div class="row-title">${O.name}</div>
          <div class="row-place">${O.place}</div>
          <div class="row-desc"><div><p class="caps">${O.brief}</p></div></div>
        </div>
        <div class="row-meta"><span>${Yt(O.span)} <span class="nc">\u043C</span></span>${pp(r.progress[O.id]||0)}</div>
      </div>`).join("")}`}).join(""),ct()}function ct(){let C=hn(r.locId),k=Jn(C.load),X=C.maxPiers===0?`${oe("warning")}\u043D\u0435\u043B\u044C\u0437\u044F`:`\u0434\u043E ${C.maxPiers}`,O=(r.progress[C.id]||0)>0;at("#loc-details").innerHTML=`
      <div class="props-head has-lm">
        <div class="lm-badge" title="${C.place}">${oe(C.icon)}</div>
        <div class="kicker">\u041A\u0435\u0439\u0441 \xB7 ${fu(C.purpose).name}</div>
        <h2 class="props-title">${C.name}</h2>
        <div class="props-sub props-split"><span>${C.place}</span><span class="nw">\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C${c1(C.difficulty)}</span></div>
      </div>
      <div class="props-body">
        <div class="sec">\u0417\u0430\u0434\u0430\u0447\u0430</div>
        <p class="txt">${C.task}</p>
        <div class="sec">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        ${en(k.name,Yt(k.q*k.dyn,1),"\u043A\u041D/\u043C",{cls:"hi long"})}
        <p class="q-note">${C.loadInfo}</p>
        <div class="sec">\u0423\u0441\u043B\u043E\u0432\u0438\u044F</div>
        ${en("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",Yt(C.span),"\u043C")}
        ${en("\u041F\u0440\u043E\u043C\u0435\u0436\u0443&shy;\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",X,"",{cls:C.maxPiers===0?"bad":""})}
        ${en("\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",C.fairway?Yt(C.fairway):"\u043D\u0435\u0442",C.fairway?"\u043C":"")}
        ${en("\u0413\u0440\u0443\u043D\u0442 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F",fi[C.ground].short)}
        ${en("\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u0432\u0435\u0442\u0435\u0440",Yt(C.wind),"\u043C/\u0441")}
        ${en("\u0413\u043E\u0434 \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438",String(C.year))}
        <div class="sec">\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F \u0432 \u041C\u043E\u0441\u043A\u0432\u0435</div>
        ${O?`<p class="txt"><b>${C.real.name}</b> \xB7 ${C.real.year}</p>`:`<p class="txt muted">${oe("lock")}\u041E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u2014 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0435\u0448\u0438\u0442\u0435 \u043A\u0435\u0439\u0441 \u0441\u0430\u043C\u0438.</p>`}
      </div>`,D(at("#loc-details"))}async function st(C){C===r.locId&&i.world?.id===C||(r.locId=C,r.bridgeId=null,zs("#loc-list .row").forEach(k=>k.classList.toggle("active",k.dataset.id===C)),ct(),await Pt("locations",r.screen))}function et(){let C=r.pickFor&&hn(r.pickFor),k=0;at("#lib-list").innerHTML=(C?`<div class="pick-banner"><div><small>\u0412\u044B\u0431\u043E\u0440 \u0442\u0438\u043F\u0430 \u0434\u043B\u044F \u043A\u0435\u0439\u0441\u0430</small><b>${C.name}</b></div><button class="pb-x" data-act="pick-cancel" title="\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0432\u044B\u0431\u043E\u0440\u0430">${oe("close")}</button></div>`:"")+gp("\u041F\u043E\u0437.","\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430","\u041F\u0440\u043E\u043B\u0451\u0442 \u0432 \u0438\u0433\u0440\u0435")+pu.map(X=>{let O=_n.filter(Z=>Z.group===X.id);return`<div class="rows-group" title="${X.note}"><span>${X.name}</span><i>${O.length}</i></div>${O.map(Z=>`
      <div class="row ${Z.id===r.libBridge?"active":""}" data-act="lib" data-id="${Z.id}">
        <span class="row-ic">${oe(Z.icon)}</span>
        <div class="row-main">
          <div class="row-num">${Du(k++)}</div>
          <div class="row-title">${Z.name}</div>
          <div class="row-desc"><div><p class="caps">${Z.summary}</p></div></div>
        </div>
        <div class="row-meta"><span>${Z.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${Yt(Z.maxSpan)} <span class="nc">\u043C</span>`}</span></div>
      </div>`).join("")}`}).join(""),at("#lib-primary").innerHTML=C?v('data-act="pick"',"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u043B\u044F \u043A\u0435\u0439\u0441\u0430"):v('data-act="lib-theory"',"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u0432 \u0442\u0435\u043E\u0440\u0438\u0438"),tt()}function tt(){let C=Dn(r.libBridge),k=_n.indexOf(C);ge(r.pickFor?`\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \xB7 ${hn(r.pickFor).name}`:"\u041A\u0430\u0442\u0430\u043B\u043E\u0433 \u043C\u043E\u0441\u0442\u043E\u0432",C.name);let X=C.floating?1:Math.log10(C.maxSpan/30)/Math.log10(2e3/30);at("#lib-details").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0422\u0438\u043F ${Du(k).slice(0,2)} / ${String(_n.length).padStart(2,"0")} \xB7 ${pu.find(O=>O.id===C.group).name}</div>
        <h2 class="props-title sm">${C.full}</h2>
        <div class="props-sub">${C.material}</div>
        <div class="check-row ${r.libForces?"on":""}" data-act="lib-forces"><span class="box">${oe("check")}</span>\u0421\u0445\u0435\u043C\u0430 \u0443\u0441\u0438\u043B\u0438\u0439<span class="cr-note">\u0441\u043B\u043E\u0439</span></div>
        <div class="check-row ${r.libExplode?"on":""}" data-act="lib-explode" id="cr-explode"><span class="box">${oe("check")}</span>\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0441\u0442\u0430<span class="cr-note">\u043F\u043E \u0441\u043B\u043E\u044F\u043C</span></div>
        <div class="legend-in ${r.libForces?"":"hidden"}" id="lib-legend">
          <span><i class="sw c"></i>\u0421\u0436\u0430\u0442\u0438\u0435</span>
          <span><i class="sw t"></i>\u0420\u0430\u0441\u0442\u044F\u0436\u0435\u043D\u0438\u0435</span>
          <span><i class="sw b"></i>\u0418\u0437\u0433\u0438\u0431</span>
          <span><i class="sw n"></i>\u0411\u0435\u0437 \u0443\u0441\u0438\u043B\u0438\u0439</span>
        </div>
      </div>
      <div class="props-body">
        <div class="sec">\u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438</div>
        ${en("\u041F\u0440\u0435\u0434\u0435\u043B \u043F\u0440\u043E\u043B\u0451\u0442\u0430",C.floating?"\u043B\u044E\u0431\u043E\u0439":Yt(C.maxSpan),C.floating?"":"\u043C",{bar:X})}
        ${en("\u041D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C",Yt(C.capacity),"\u043A\u041D/\u043C",{bar:C.capacity/90})}
        ${en("\u0412\u0435\u0442\u0440\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",Yt(C.windLimit),"\u043C/\u0441",{bar:C.windLimit/50})}
        ${en("\u0421\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C",Yt(C.seismicLimit,Number.isInteger(C.seismicLimit)?0:1),Qn(C.seismicLimit,Lr),{bar:C.seismicLimit/9})}
        ${en("\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C 1 \u043C",Yt(C.costPerM),"\u043C\u043B\u043D \u20BD",{bar:C.costPerM/Math.max(..._n.map(O=>O.costPerM))})}
        <div class="sec">\u0414\u043E\u0441\u0442\u043E\u0438\u043D\u0441\u0442\u0432\u0430</div>
        <ul class="plist">${C.pros.map(O=>`<li>${O}</li>`).join("")}</ul>
        <div class="sec">\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F</div>
        <ul class="plist minus">${C.cons.map(O=>`<li>${O}</li>`).join("")}</ul>
        <div class="sec">\u0412 \u041C\u043E\u0441\u043A\u0432\u0435</div>
        <p class="txt">${C.moscow||"\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u0442\u0430\u043A\u043E\u0439 \u043C\u043E\u0441\u0442 \u043D\u0435 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442\u0441\u044F."}</p>
        <div class="sec">\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u0432 \u043C\u0438\u0440\u0435</div>
        <p class="txt">${C.examples.join(" \xB7 ")}</p>
      </div>`,D(at("#lib-details"))}async function St(C){r.libBridge=C,zs("#lib-list .row").forEach(vt=>vt.classList.toggle("active",vt.dataset.id===C)),tt();let k=l(),X=Dn(C),O=k.setBridge(C,X.color);r.libExplode&&(O.explode?.(1),gt());let Z=Q(k);i.flyTo(Z.pos,Z.target,1.2),Nt(k,Z,!1),await Se(O,1.3)}function ut(C,k=!1){r.libExplode=C,at("#cr-explode")?.classList.toggle("on",C);let X=l().bridge;if(!X?.explode)return;let O=X.explodeK??0;k?X.explode(C?1:0):Qe(1.1,Z=>X.explode(Wr(O,C?1:0,Z)),Tn.inOut),gt(),at("#explode-labels").classList.toggle("show",C)}function gt(){let C=l().bridge;at("#explode-labels").innerHTML=(C?.layerAnchors?.()||[]).map((k,X)=>`<div class="xl" data-layer="${k.id}"><i>${X+1}</i>${k.name}</div>`).join("")}let kt=new L;function Kt(){let C=l().bridge;if(!C?.layerAnchors)return;let k=zs("#explode-labels .xl");C.layerAnchors().forEach((X,O)=>{let Z=k[O];if(!Z)return;kt.copy(X.pos).project(i.camera);let vt=Math.max((kt.x+1)/2*window.innerWidth,I(at("#lib-list"))+Z.offsetWidth+12);Z.style.transform=`translate(calc(${vt}px - 100%), ${(1-kt.y)/2*window.innerHeight}px)`})}function P(){ut(!r.libExplode)}function T(C){let k=hn(r.pickFor),X=Dn(C),O=as(k,X,Jn(k.load));O.status==="fail"?H(k,X,O):lt(k.id,C)}function H(C,k,X){let O=X.checks.filter(Z=>Z.u>1).sort((Z,vt)=>vt.u-Z.u).slice(0,3).map(Z=>`<li><b>${Z.name}.</b> ${Z.fail}</li>`).join("");at("#notice-card").innerHTML=`<div class="cf">
      <div class="r-tag">${oe("close")}\u042D\u0442\u043E\u0442 \u043C\u043E\u0441\u0442 \u043D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442</div>
      <div class="r-title">${k.full}</div>
      <div class="n-case">\u041A\u0435\u0439\u0441: ${C.name}</div>
      <h4>\u041F\u043E\u0447\u0435\u043C\u0443</h4><ul>${O}</ul>
      <div class="n-btns"><button class="txt-btn" data-act="notice-go" data-id="${k.id}">\u0412\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0438\u0441\u043F\u044B\u0442\u0430\u0442\u044C</button><button class="txt-btn primary" data-act="notice-close">${oe("back")}\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0439 \u0442\u0438\u043F</button></div>
    </div>`,at("#notice").classList.add("show"),Nc("fail")}function K(){at("#notice")?.classList.remove("show")}function lt(C,k){r.locId=C,r.bridgeId=k,r.lastLoc=null,j("build",{force:r.screen==="build"})}function J(){r.libForces=!r.libForces,Re.uViz.value=r.libForces?2:0,at("#lib-details .check-row")?.classList.toggle("on",r.libForces),at("#lib-legend")?.classList.toggle("hidden",!r.libForces),D(at("#lib-details"))}function zt(){at("#th-list").innerHTML=jn.map((C,k)=>`
      <div class="ch-tile ${C.id===r.theoryId?"active":""}" data-act="chapter" data-id="${C.id}">
        ${r.read.has(C.id)?`<span class="ch-done">${oe("check")}</span>`:""}
        ${oe(C.icon)}
        <div class="ch-num">\u0413\u043B\u0430\u0432\u0430 ${Fc[k]}</div>
        <div class="ch-name">${C.title}</div>
      </div>`).join(""),bt()}function bt(){let C=Ec(r.theoryId),k=jn.indexOf(C);ge("\u0422\u0435\u043E\u0440\u0438\u044F",`\u0413\u043B\u0430\u0432\u0430 ${Fc[k]}`),at("#th-article").innerHTML=`
      <div class="article-head"><div class="ch">\u0413\u043B\u0430\u0432\u0430 ${Fc[k]}</div><h1>${C.title}</h1></div>
      <div class="article-body" style="counter-reset: chn ${k+1} h3">
        <div class="meta"><span>${C.minutes} \u043C\u0438\u043D \u0447\u0442\u0435\u043D\u0438\u044F</span><span>${r.read.has(C.id)?"\u0413\u043B\u0430\u0432\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u0432\u0435\u0442\u044C\u0442\u0435 \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441 \u0441\u043F\u0440\u0430\u0432\u0430"}</span></div>
        <p class="lead">${C.lead}</p>${C.body}
      </div>`,at("#th-article").scrollTop=0;let X=jn[(k+1)%jn.length];at("#th-next").dataset.id=X.id;let O=C.quiz,Z=r.quiz[C.id];at("#th-side").innerHTML=`
      <div class="props-head"><div class="kicker">\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0431\u044F</div><h2 class="props-title">\u0422\u0435\u0441\u0442</h2><div class="props-sub">\u0413\u043B\u0430\u0432\u0430 ${Fc[k]} \xB7 \u043E\u0434\u0438\u043D \u0432\u043E\u043F\u0440\u043E\u0441</div></div>
      <div class="props-body">
        <div class="quiz-q">${O.q}</div>
        <div class="quiz-opts ${Z===O.answer?"done":""}">${O.options.map((vt,Ot)=>{let ee="";return Z!==void 0&&(ee=Ot===Z?Z===O.answer?"right":"wrong":""),`<div class="opt ${ee}" data-act="quiz" data-i="${Ot}"><span class="dot"></span>${vt}</div>`}).join("")}</div>
        <div class="quiz-res">${Z===void 0?"":Z===O.answer?`<span class="ok">${oe("check")}\u0412\u0435\u0440\u043D\u043E \u2014 \u0433\u043B\u0430\u0432\u0430 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u0430</span>`:`<span class="no">${oe("close")}\u041D\u0435\u0432\u0435\u0440\u043D\u043E \u2014 \u043F\u0435\u0440\u0435\u0447\u0438\u0442\u0430\u0439\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B \u0438 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043E\u0442\u0432\u0435\u0442</span>`}</div>
        <div class="sec">\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u043D\u044F\u0442\u0438\u044F</div>
        <div class="gloss">${f1.map(([vt,Ot])=>`<div><b>${vt}</b>${Ot}</div>`).join("")}</div>
      </div>`}function Ht(C){r.theoryId=C,zt()}function Vt(C){let k=Ec(r.theoryId);if(r.quiz[k.id]===k.quiz.answer)return;if(r.quiz[k.id]=C,C===k.quiz.answer&&r.read.add(k.id),!t)try{localStorage.setItem(Sp,JSON.stringify({read:[...r.read],quiz:r.quiz}))}catch{}let X=at("#th-article"),O=X.scrollTop;zt(),X.scrollTop=O}function pt(){r.draft={...r.prefs},It(),at("#settings").classList.add("show")}function It(){let C=Uu.find(Z=>Z.id===r.setCat),k=r.draft||r.prefs;at("#set-crumb").textContent=C.name,at("#set-cats").innerHTML=Uu.map(Z=>`<div class="set-cat ${Z.id===C.id?"active":""}" data-act="set-cat" data-id="${Z.id}"><div class="cat-ic">${oe(Z.icon)}</div><div class="cat-t">${Z.name}</div><p class="caps">${Z.desc}</p></div>`).join(""),at("#set-rows").innerHTML=C.rows.map((Z,vt)=>{let Ot=Z.id?k[Z.id]:Z.v,ee,jt="";return Z.type==="select"?(ee=`<span>${bp(Z,k)[Ot]}</span><span class="caret"></span>`,jt=`data-act="set-cycle" data-i="${vt}"`):Z.type==="range"?(ee=`<span class="range"><i style="width:${Ot*100}%"></i><b style="left:${Ot*100}%"></b></span><span class="rv">${Math.round(Ot*100)}%</span>`,jt=`data-range="${Z.id}"`):Z.type==="check"?(ee=`<span>${Ot?"\u0412\u043A\u043B":"\u0412\u044B\u043A\u043B"}</span><span class="box ${Ot?"on":""}">${oe("check")}</span>`,jt=`data-act="set-check" data-i="${vt}"`):ee=`<span>${Ot}</span>`,`<div class="set-row" ${jt}><div class="sl">${Z.k}</div><div class="sv">${ee}</div></div>`}).join("");let[X,...O]=C.info;at("#set-info").innerHTML=`<div class="kicker">\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435 \xB7 \u043F\u0440\u043E \u044D\u0442\u0443 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443</div><h3>${X}</h3>${O.map(Z=>`<p class="caps">${Z}</p>`).join("")}`}function Jt(){let C=hn(r.locId);r.loadId=C.load,r.intensity="mid",r.lastLoc=C.id,r.phase="setup",r.stressMap=!1,Zt(),Re.uViz.value=0,at("#result").classList.add("hidden"),at("#risk").classList.add("hidden"),at("#stress-legend").classList.add("hidden"),at("#build-left").classList.remove("locked"),at("#build-right").classList.remove("away"),ft()}let qt=()=>r.bridgeId?r.phase==="setup"?3:4:2;function Lt(){let C=qt();at("#hud-top").innerHTML=`<div class="hud-loc">${hn(r.locId).name}</div><div class="stages">${d1.map((k,X)=>{let O=X+1;return`<div class="stage-seg ${O<C||O===4&&r.phase==="result"?"done":O===C?"cur":""}"><i></i><span>${k}</span></div>`}).join("")}</div>`}function Qt(){Lt();let C=hn(r.locId),k=`<span class="cb">${oe("check")}</span>`,X,O;if(r.phase==="setup"){let Z=r.bridgeId&&Dn(r.bridgeId),vt=Jn(r.loadId),Ot=Ir.find(F=>F.id===r.intensity);X=`\u042D\u0442\u0430\u043F ${qt()}`;let ee=[["done",`\u041A\u0435\u0439\u0441: <b>${C.name}</b>`,'data-act="go" data-to="locations"'],[Z?"done":"cur",Z?`\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430: <b>${Z.name}</b>`:"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u043C\u043E\u0441\u0442\u0430"],["done",`\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430: <b>${vt.short}</b>`],[Z?"cur":"","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0440\u0430\u0441\u0447\u0451\u0442"]],jt=Z&&as(C,Z,vt,r.intensity,!1),se=jt?jt.checks.filter(F=>F.u>1).sort((F,q)=>q.u-F.u).slice(0,3).map(F=>F.name.toLowerCase()):[],R=jt&&jt.status==="fail"?`<div class="pre-warn">${oe("warning")}<div><b>\u041D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442:</b> ${se.join(", ")}. \u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u2014 \u043F\u043E\u0441\u043B\u0435 \u0440\u0430\u0441\u0447\u0451\u0442\u0430.</div></div>`:"";O=`<ul class="tasks">${ee.map(([F,q,$=""])=>`<li class="${F}" ${$}>${k}<span>${q}</span></li>`).join("")}</ul>${R}
        <div class="stage-task"><div class="kicker">\u0417\u0430\u0434\u0430\u043D\u0438\u0435</div><p class="txt">${C.task}</p></div>`}else{X=r.phase==="calc"?"\u042D\u0442\u0430\u043F 4 \xB7 \u0420\u0430\u0441\u0447\u0451\u0442":"\u042D\u0442\u0430\u043F 4 \xB7 \u0418\u0442\u043E\u0433";let Z=r.phase==="result";O=`<ul class="tasks">${yp.map(vt=>`<li class="cs ${Z?"done":""}">${k}<span>${vt}</span></li>`).join("")}</ul>`,Z&&r.result&&(O+=`<div class="stage-res">\u0418\u0442\u043E\u0433<b class="st-${r.result.status}">${r.result.short||Dr[r.result.status].short}</b></div>`)}at("#stepper").innerHTML=`<div class="tab"><i>2.</i>${X}</div><div class="cf">${O}</div>`,r.screen==="build"&&Y()}function z(){at("#scr-build").style.setProperty("--tools",_n.length),at("#bridge-grid").innerHTML=_n.map(C=>`<div class="tool ${C.id===r.bridgeId?"active":""}" data-act="bridge" data-id="${C.id}" data-name="${C.name}">${oe(C.icon)}</div>`).join(""),mt()}function mt(){let C=r.bridgeId&&Dn(r.bridgeId),k=at("#tool-name");k.className=`tool-name ${C?"":"none"}`,k.innerHTML=C?`<div class="tn">${C.name}</div><div class="kicker ts">${C.floating?"\u043D\u0430 \u0432\u043E\u0434\u0435":`\u0434\u043E ${Yt(C.maxSpan)} <span class="nc">\u043C</span>`}</div>`:'<div class="tn">\u041D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D</div>'}function Tt(){let C=hn(r.locId),k=(X,O,Z)=>`<div class="hud-chip">${oe(X)}<div>${O}<b>${Z}</b></div></div>`;at("#hud-chips").innerHTML=k("wind","\u0412\u0435\u0442\u0435\u0440",`${Yt(C.wind)} <span class="nc">\u043C/\u0441</span>`)+k("quake","\u0421\u0435\u0439\u0441\u043C\u0438\u0447\u043D\u043E\u0441\u0442\u044C",C.seismic?`${C.seismic} <span class="nc">${Qn(C.seismic,Lr)}</span>`:"\u043D\u0435\u0442")+k("ground","\u0413\u0440\u0443\u043D\u0442",fi[C.ground].short),at("#hud-chips").classList.toggle("hidden",r.phase!=="setup")}function Ft(){let C=r.bridgeId&&Dn(r.bridgeId),k=Jn(r.loadId),X=Ir.find(vt=>vt.id===r.intensity),O=(vt,Ot)=>`<div class="ctrl-side ${vt}">${Ot}</div>`,Z;if(r.phase==="setup")Z=O("l",C?`\u041C\u043E\u0441\u0442 <b>${C.name}</b>`:"\u0422\u0438\u043F \u043C\u043E\u0441\u0442\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D")+`<div class="ctrl-main"><button class="hud-btn primary big" id="btn-calc" data-act="calc" ${C?"":"disabled"}>${oe("calc")}\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C</button></div>`+O("r",`<span class="nc">q</span> = <b>${Yt(k.q*k.dyn*X.k,1)}</b> <span class="nc">\u043A\u041D/\u043C</span>`);else if(r.phase==="calc")Z=O("l",`${C.name} \xB7 ${k.short}`)+'<div class="ctrl-main"><div class="prog"><div class="prog-top"><span id="calc-title">\u0421\u043A\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438</span><b id="calc-pct">0%</b></div><div class="bar"><i id="calc-bar" style="width:0"></i></div></div></div>'+O("r",'<span class="nc">u</span> = <span class="u-val" id="g-val">0%</span>');else{let vt=r.result,Ot=vt.status==="fail",ee=(jt,se,R,F="")=>`<button class="hud-btn" data-act="${jt}" ${F}>${oe(se)}${R}</button>`;Z=`<div class="ctrl-main">${Ot?"":ee("edit","back","\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442")}${ee("stress","stress","\u041A\u0430\u0440\u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0439",'id="btn-stress"')}${ee("analysis","book","\u0420\u0430\u0437\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430")}${ee("res-theory","info","\u0422\u0435\u043E\u0440\u0438\u044F",`data-id="${vt.worst.theory}"`)}${Ot?`<button class="hud-btn primary" data-act="edit">${oe("back")}\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043C\u043E\u0441\u0442</button>`:`<button class="hud-btn primary" data-act="next-loc">\u0414\u0430\u043B\u0435\u0435${oe("next")}</button>`}</div>`}at("#ctrl").innerHTML=Z}function ft(){Qt(),z(),rt(),Tt(),Ft(),at("#place-hint").classList.toggle("hidden",!!r.bridgeId)}function rt(){let C=hn(r.locId),k=Jn(r.loadId),X=k.q*k.dyn;at("#build-right").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title">\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</h2>
        <div class="props-sub">${fu(C.purpose).name} \u043C\u043E\u0441\u0442 \xB7 ${k.name}</div>
      </div>
      <div class="props-body">
        <div class="load-card">${oe(k.icon)}<div><b>${k.short}</b><span>${k.note}</span></div></div>
        <div class="sec">\u0420\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430</div>
        ${en('\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 <span class="nc">q</span>',Yt(X,1),"\u043A\u041D/\u043C",{cls:"hi"})}
        <p class="q-note">${C.loadInfo}</p>
        <div class="sec">\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u0437\u0430\u0434\u0430\u0447\u0438</div>
        ${en("\u0428\u0438\u0440\u0438\u043D\u0430 \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u044F",Yt(C.span),"\u043C")}
        ${en("\u041F\u0440\u043E\u043C\u0435\u0436\u0443&shy;\u0442\u043E\u0447\u043D\u044B\u0435 \u043E\u043F\u043E\u0440\u044B",C.maxPiers?`\u0434\u043E ${C.maxPiers}`:`${oe("warning")}\u043D\u0435\u043B\u044C\u0437\u044F`,"",{cls:C.maxPiers?"":"bad"})}
        ${en("\u0421\u0443\u0434\u043E\u0432\u043E\u0439 \u0445\u043E\u0434",C.fairway?Yt(C.fairway):"\u043D\u0435\u0442",C.fairway?"\u043C":"")}
        ${en("\u0413\u0440\u0443\u043D\u0442",fi[C.ground].short)}
        ${en("\u0412\u0435\u0442\u0435\u0440",Yt(C.wind),"\u043C/\u0441")}
        ${en("\u0413\u043E\u0434 \u043F\u043E\u0441\u0442\u0440\u043E\u0439\u043A\u0438",String(C.year))}
      </div>`}async function Gt(C){if(r.phase!=="setup")return;r.bridgeId=C,zs("#bridge-grid .tool").forEach(vt=>vt.classList.toggle("active",vt.dataset.id===C)),mt(),Qt(),Ft(),at("#place-hint").classList.add("hidden"),rt();let k=i.world,X=Dn(C),O=k.setBridge(C,Hi(k.loc,X).spans,X.color);k.setSurface(Jn(r.loadId).rail?"rail":"road");let Z=G();i.flyTo(Z.pos,Z.target,1.4),Nt(k,Z),await Se(O,1.6)}function ie(C){r.phase==="setup"&&(r.loadId=C,i.world.setSurface?.(Jn(C).rail?"rail":"road"),rt(),Qt(),Ft())}function Le(C){r.phase==="setup"&&(r.intensity=C,rt(),Qt(),Ft())}async function we(){if(!r.bridgeId||u)return;u=!0,e.classList.add("is-busy");let C=hn(r.locId),k=Dn(r.bridgeId),X=Jn(r.loadId),O=as(C,k,X,r.intensity),Z=i.world,vt=Z.bridge;r.phase="calc",r.result=O,r.stressMap=!1,Zt(),Re.uViz.value=0,Z.traffic.clear(),at("#result").classList.add("hidden"),at("#risk").classList.add("hidden"),at("#stress-legend").classList.add("hidden"),at("#build-left").classList.add("locked"),at("#build-right").classList.add("away"),Qt(),Tt(),Ft(),V();let Ot=zs("#stepper .cs"),ee=at("#calc-bar"),jt=at("#calc-pct"),se=at("#calc-title"),R=at("#g-val"),F=Et=>{ee.style.width=`${(Et*100).toFixed(1)}%`,jt.textContent=`${Math.round(Et*100)}%`;let Bt=Et*yp.length;Ot.forEach((re,ve)=>{re.classList.toggle("done",ve<Math.floor(Bt)||Et>=1),re.classList.toggle("run",ve===Math.floor(Bt)&&Et<1)})},q=Et=>{R.textContent=mp(Et),R.style.color=h1(Et)},$=G(.95),N=$.pos;i.setOrbit(0),i.flyTo(N,$.target,2.4),Nt(i.world,$);let nt=fe(vt);for(let Et=0;Et<2;Et++)await Qe(1.35,Bt=>{Re.uScanX.value=Wr(nt.min-6,nt.max+6,Bt),F((Et+Bt)/2*.45),q(O.maxU*.25*((Et+Bt)/2))},Tn.linear);Re.uScanX.value=-1e5,se.textContent="\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439",Z.startTraffic(_p(X));let yt=(vt.spanB-vt.spanA)/vt.spans,At=O.checks.find(Et=>Et.id==="stiffness").u,wt=Math.min(At,1)*yt*.006,Wt=sa(O.maxU-.5,.7,2.6)*yt*.028;if(await Qe(3.2,Et=>{Re.uDefAmp.value=wt*Math.min(1,Et*1.4),F(.45+.55*Et),q(O.maxU*(.25+.75*Tn.inOut(Et)))},Tn.linear),F(1),q(O.maxU),se.textContent="\u0420\u0430\u0441\u0447\u0451\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D",r.phase="result",Qt(),Nc(O.status),O.status==="fail"){h.mode="fail",h.t0=We.now,at("#vignette").className="vignette fail";let Et=dt;Qe(1.8,Bt=>Et===dt&&(Re.uDefAmp.value=Wr(wt,Wt,Bt)),Tn.outBack),r.resultAmp=Wt}else r.resultAmp=wt,h.mode=O.status,h.t0=We.now,at("#vignette").className=`vignette ${O.status==="ok"?"ok":""}`;O.stars>(r.progress[C.id]||0)&&(r.progress[C.id]=O.stars,_(),ae()),await Qe(.5,()=>{}),Un(O,C,k,X),Ft(),at("#result").classList.remove("hidden"),at("#risk").classList.remove("hidden"),V(),u=!1,e.classList.remove("is-busy")}function ti(C,k,X,O){let Z=[],vt=C.worst,Ot="";vt.id==="span"?Ot=k.maxPiers===0?"\u041E\u043F\u043E\u0440\u044B \u0437\u0434\u0435\u0441\u044C \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430, \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0430\u044F \u043F\u0440\u0435\u043F\u044F\u0442\u0441\u0442\u0432\u0438\u0435 \u043E\u0434\u043D\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":"\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0438\u043C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":vt.id==="strength"?Ot=O.id==="rail"&&X.railFactor<.9?"\u0414\u043B\u044F \u043F\u043E\u0435\u0437\u0434\u043E\u0432 \u043D\u0443\u0436\u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u0441\u0445\u0435\u043C\u0430.":"\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u043D\u0435\u0441\u0443\u0449\u0435\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E.":vt.id==="stiffness"?Ot="\u041D\u0443\u0436\u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u0436\u0451\u0441\u0442\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F.":vt.id==="wind"?Ot="\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u0432\u0435\u0442\u0440\u043E\u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C\u044E \u2014 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0438\u0445 \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435.":vt.id==="seismic"?Ot="\u041D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0441 \u0431\u043E\u043B\u044C\u0448\u0435\u0439 \u0441\u0435\u0439\u0441\u043C\u043E\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C\u044E.":vt.id==="ground"?Ot=X.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u0433\u043E\u0434\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0442\u0438\u0445\u043E\u0439 \u0432\u043E\u0434\u044B \u043D\u0430 \u043C\u0430\u043B\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u0435.":X.needsRock?"\u0410\u0440\u043A\u0435 \u043D\u0443\u0436\u043D\u044B \u0441\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0435\u0440\u0435\u0433\u0430 \u2014 \u043D\u0443\u0436\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u0431\u0435\u0437 \u0440\u0430\u0441\u043F\u043E\u0440\u0430, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 \u0430\u0440\u043A\u0430 \u0441 \u0437\u0430\u0442\u044F\u0436\u043A\u043E\u0439.":X.thrust?"\u0421\u0442\u043E\u0439\u043A\u0430\u043C \u0440\u0430\u043C\u044B \u043D\u0443\u0436\u043D\u044B \u043F\u0440\u043E\u0447\u043D\u044B\u0439 \u0433\u0440\u0443\u043D\u0442 \u0438 \u0432\u044B\u0441\u043E\u0442\u0430 \u043F\u043E\u0434 \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u043C.":"\u0422\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u043C\u044B\u0432\u0430\u0435\u0442 \u043E\u043F\u043E\u0440\u044B \u2014 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435.":vt.id==="fairway"&&(Ot=X.floating?"\u041F\u043E\u043D\u0442\u043E\u043D\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0440\u0443\u0441\u043B\u043E \u2014 \u043D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0430\u0434 \u0441\u0443\u0434\u043E\u0432\u044B\u043C \u0445\u043E\u0434\u043E\u043C.":"\u041D\u0443\u0436\u0435\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u0430\u0434 \u0432\u0441\u0435\u043C \u0441\u0443\u0434\u043E\u0432\u044B\u043C \u0445\u043E\u0434\u043E\u043C, \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u043D\u0451\u043C."),Ot&&Z.push(Ot);let ee=_n.filter(jt=>jt.id!==X.id).map(jt=>({b:jt,r:as(k,jt,O,r.intensity,!1)})).filter(jt=>jt.r.status!=="fail").sort((jt,se)=>se.r.stars-jt.r.stars||jt.r.cost-se.r.cost);return ee.length?Z.push(`\u041F\u0440\u043E\u0439\u0434\u0443\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443: ${ee.slice(0,3).map(jt=>jt.b.name.toLowerCase()).join(", ")}.`):Z.push("\u0421 \u0442\u0430\u043A\u043E\u0439 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u043E\u0439 \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0451\u0442 \u043D\u0438 \u043E\u0434\u043D\u0430 \u0441\u0445\u0435\u043C\u0430 \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0443 \u043B\u0435\u0433\u0447\u0435."),r.intensity!=="low"&&as(k,X,O,"low",!1).status!=="fail"&&Z.push("\u0418\u043B\u0438 \u0441\u043D\u0438\u0437\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u2014 \u043F\u0440\u0438 \u043D\u0438\u0437\u043A\u043E\u0439 \u044D\u0442\u043E\u0442 \u043C\u043E\u0441\u0442 \u0432\u044B\u0434\u0435\u0440\u0436\u0438\u0442."),Z}function Un(C,k,X,O){let Z={label:C.title||Dr[C.status].label,short:C.short||Dr[C.status].short},vt=[...C.checks].sort((se,R)=>R.u-se.u),Ot=C.checks.filter(se=>se.u<=1).length,ee=C.checks.length;at("#result").innerHTML=`
      <div class="props-head">
        <div class="kicker">\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0440\u0430\u0441\u0447\u0451\u0442\u0430</div>
        <h2 class="props-title st-${C.status}"><span class="st-tag">${oe(C.status==="fail"?"close":C.status==="warn"?"warning":"check")}</span>${Z.short}</h2>
        <div class="props-sub">${X.full}<br><b>${k.name}</b></div>
      </div>
      <div class="sum"><div class="sum-row"><span>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ${Ot} \u0438\u0437 ${ee}</span><span>[${Math.round(Ot/ee*100)}%]</span></div><div class="bar"><i style="width:${Ot/ee*100}%;background:${Ot===ee?"var(--ok)":"var(--text-2)"}"></i></div></div>
      <div class="props-body">${vt.map(se=>{let R=se.u>1?"fail":se.u>.8?"warn":"ok";return`<div class="chk ${R}"><div class="chk-row">${oe(R==="fail"?"close":R==="warn"?"warning":"check")}${se.name}<span class="pct">${mp(se.u)}</span></div><div class="bar"><i style="width:${Math.min(100,se.u/1.25*100)}%"></i></div><div class="chk-txt">${R==="fail"?se.fail:se.text}</div></div>`}).join("")}</div>`;let jt=at("#risk");jt.className=`risk ${C.status}`,C.status==="fail"?jt.innerHTML=`<div class="cf"><div class="r-tag">${oe("close")}\u0417\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F</div>
        <div class="r-title">${Z.label}</div>
        <h4>\u0427\u0442\u043E \u043C\u043E\u0436\u043D\u043E \u0441\u0434\u0435\u043B\u0430\u0442\u044C</h4><ul>${ti(C,k,X,O).map(se=>`<li>${se}</li>`).join("")}</ul></div>`:jt.innerHTML=`<div class="cf"><div class="r-tag">${oe(C.status==="ok"?"check":"warning")}\u0417\u0430\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435</div>${C.status==="ok"?'<div class="stamp">\u041F\u0440\u0438\u043D\u044F\u0442\u043E</div>':""}
        <div class="r-title">${Z.label}</div>
        ${pp(C.stars)}
        <p>${C.verdict}</p>
        <div class="proto">${oe("map")}<div><small>\u0412 \u041C\u043E\u0441\u043A\u0432\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438</small><b>${k.real.name}</b> \xB7 ${k.real.year}</div></div>
        <div class="kpi3">
          <div><div class="v">${Yt(C.safety,2)}</div><div class="k">\u0417\u0430\u043F\u0430\u0441 K</div></div>
          <div><div class="v">${Yt(C.q,1)}</div><div class="k"><span class="nc">q, \u043A\u041D/\u043C</span></div></div>
          <div><div class="v">${Wf(C.cost).replace(" \u20BD","")}</div><div class="k">\u0421\u043C\u0435\u0442\u0430, \u20BD</div></div>
        </div></div>`,D(at("#result"))}function Xr(){r.stressMap=!r.stressMap,Re.uViz.value=r.stressMap?1:0,Re.uStressScale.value=sa(r.result?.maxU??.6,.35,1.4),at("#stress-legend").classList.toggle("hidden",!r.stressMap),at("#btn-stress")?.classList.toggle("on",r.stressMap)}function pi(){r.phase="setup",r.stressMap=!1,Zt(),Re.uViz.value=0,i.world.traffic.clear(),at("#result").classList.add("hidden"),at("#risk").classList.add("hidden"),at("#stress-legend").classList.add("hidden"),at("#build-left").classList.remove("locked"),at("#build-right").classList.remove("away"),ft();let C=G();i.flyTo(C.pos,C.target,1.6),Nt(i.world,C),V()}function ks(){let C=Kn.findIndex(k=>k.id===r.locId);r.locId=Kn[(C+1)%Kn.length].id,r.bridgeId=null,r.pickFor=null,j("locations")}function qr(){let C=hn(r.locId),k=Jn(C.load),X=_n.map(O=>{let Z=as(C,O,k,"mid",!1),vt=C.ideal.includes(O.id)&&Z.status!=="fail",Ot=Z.status==="fail"?"fail":vt?"best":"ok",ee=Z.status==="fail"?Z.worst.fail:vt?"\u0422\u0430\u043A \u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u0432 \u041C\u043E\u0441\u043A\u0432\u0435.":C.notes?.[O.id]||Z.verdict,jt=Ot==="fail"?`${oe("close")}\u041D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442`:Ot==="best"?`${oe("check")}\u041B\u0443\u0447\u0448\u0438\u0439 \u0432\u044B\u0431\u043E\u0440`:`${oe("warning")}\u0425\u0443\u0436\u0435`;return`<div class="an-row ${Ot} ${O.id===r.bridgeId?"mine":""}"><span class="an-ic">${oe(O.icon)}</span><div class="an-name">${O.name}${O.id===r.bridgeId?"<small>\u0432\u0430\u0448 \u0432\u044B\u0431\u043E\u0440</small>":""}</div><div class="an-tag">${jt}</div><div class="an-why">${ee}</div></div>`}).join("");at("#an-crumbs").innerHTML=`<span>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439 \xB7 \u0420\u0430\u0437\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430</span><b>${C.name}</b>`,at("#an-body").innerHTML=`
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
      </div>`,at("#analysis").classList.add("show")}function aa(C,k){r.libExplode&&r.screen==="library"&&Kt();let X=Re,O=i.world?.bridge;if(O?.halo&&(O.halo.visible=X.uGlow.value>.05,X.uInflate.value=sa(i.world.S*.0045,.22,.9)),h.mode==="fail"){s.style.opacity=(.775+.225*Math.sin(k*5.24)).toFixed(3),X.uGlowColor.value.copy(a1),X.uGlow.value=1.5+.8*Math.sin(k*6),X.uShake.value=.3+.2*Math.max(0,1-(k-h.t0)/2);let Z=i.world?.traffic;Z&&(Z.speedK=Math.max(0,Z.speedK-C*.7))}else if(h.mode==="warn")X.uGlowColor.value.copy(l1),X.uGlow.value=.45+.25*Math.sin(k*3.5);else if(h.mode==="ok"){let Z=k-h.t0;if(X.uGlowColor.value.copy(dp),X.uGlow.value=.18+1.3*Math.exp(-Z*1.1),Z<1.6&&i.world?.bridge){let vt=fe(i.world.bridge);X.uScanColor.value.copy(dp),X.uScanX.value=Wr(vt.min-6,vt.max+6,Z/1.6)}else X.uScanX.value>-1e4&&(X.uScanX.value=-1e5,X.uScanColor.value.copy(fp))}r.stressMap&&h.mode!=="none"&&(X.uGlow.value*=h.mode==="fail"?.2:0)}let hs=0;return window.addEventListener("resize",()=>{V(),D(at("#loc-details")),D(at("#lib-details")),clearTimeout(hs),hs=setTimeout(()=>{if(t||u||Dt)return;let C;if(r.screen==="build")C=G(r.phase==="setup"?1:.95);else if(r.screen==="library")C=Q(i.world);else return;i.flyTo(C.pos,C.target,.6),Nt(i.world,C,r.screen==="build")},250)}),m(),It(),{state:r,go:j,update:aa,getWorld:c,getRoom:l,selectLocation:st,chooseBridge:Gt,chooseLoad:ie,setIntensity:Le,runCalc:we,toggleStress:Xr,toggleForces:J,selectLibBridge:St,toggleExplode:P,pickBridge:T,openAnalysis:qr,buildCase:lt,openChapter:Ht,answerQuiz:Vt,backToSetup:pi,toast:w,fadeTo:y,resetFx:Zt,isBusy:()=>u,openSettings:pt}}var Ep={pos:new L(-70,26,118),target:new L(-4,34,0)},Tp={pos:new L(36,30,150),target:new L(0,38,0)},Ti=i=>document.querySelector(i),p1='<svg viewBox="0 0 32 32" width="100%" height="100%"><path d="M6 3.5 25.5 17l-8.6 1.4 4.9 9.3-3.6 1.9-4.9-9.4L6.6 26z" fill="#fff" stroke="#0b1626" stroke-width="1.8" stroke-linejoin="round"/></svg><span class="ripple"></span>',m1="[data-act]",g1=[1,2,3,4,5,6,7].map(i=>`M${20+i*235} 20v10M${20+i*235} 1060v-10`).join(""),x1=`<svg class="tc-frame" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true"><rect x="20" y="20" width="1880" height="1040"/><path class="tk" d="${g1}"/><path class="ax" d="M20 900H1900M1500 20V1060"/></svg><div class="tc-corner tl"><small>\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441</small>\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</div><div class="tc-corner bl"><small>\u0413\u043E\u0434</small>2026</div><div class="tc-corner br"><small>\u041B\u0438\u0441\u0442</small><b id="tc-num">00</b></div>`,_1=i=>`<div class="dim"><s class="l"></s><s class="r"></s><b></b><b></b><span>${i}</span></div>`;function Ap(i,t,{capture:e=!1}={}){let n={done:!1,events:[]},s=w=>n.events.push({t:+We.now.toFixed(3),type:w});document.body.insertAdjacentHTML("beforeend",`<div id="cursor">${p1}</div><div id="caption"><div class="cap"><span class="num"><small>\u0412\u0438\u0434</small><b></b></span><span class="txt"></span></div></div><div id="titlecard"><div class="shade"></div>${x1}<div class="tc"></div></div>`),document.body.classList.add("demo");let r=Ti("#cursor"),o=r.querySelector(".ripple"),a={x:window.innerWidth*.62,y:window.innerHeight*.7},c=null,l=()=>{r.style.transform=`translate(${a.x-6}px, ${a.y-4}px)`;let w=document.elementFromPoint(a.x,a.y)?.closest(m1)||null;w!==c&&(c?.classList.remove("is-hover"),w?.classList.add("is-hover"),c=w)},h=w=>{let y=typeof w=="string"?Ti(w):w;if(!y)throw new Error(`demo: \u043D\u0435\u0442 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 ${w}`);let M=y.getBoundingClientRect();return{el:y,x:M.left+M.width*.5,y:M.top+M.height*.55}};async function u(){r.style.display="block",r.style.opacity="0",l(),await Qe(.4,w=>r.style.opacity=String(w))}async function d(){await Qe(.3,w=>r.style.opacity=String(1-w)),r.style.display="none",c?.classList.remove("is-hover"),c=null}async function p(w,y=.9){let M=typeof w=="object"&&"x"in w?w:h(w),I=a.x,D=a.y,B=M.x-I,V=M.y-D,W=Math.min(80,Math.hypot(B,V)*.15);await Qe(y,G=>{let Q=Math.sin(Math.PI*G)*W;a.x=I+B*G+-V/(Math.hypot(B,V)||1)*Q,a.y=D+V*G+B/(Math.hypot(B,V)||1)*Q,l()},Tn.inOut)}async function m(w,{move:y=.85,pause:M=.25}={}){w&&await p(w,y),await ce(M);let I=document.elementFromPoint(a.x,a.y)?.closest("[data-act]");if(w){let D=typeof w=="string"?Ti(w):w;if(D&&I!==D&&!D.contains(I)&&!I?.contains(D))throw new Error(`demo: \u043A\u043B\u0438\u043A \u043C\u0438\u043C\u043E ${typeof w=="string"?w:"\u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430"}`)}c?.classList.add("is-press"),Qe(.45,D=>{o.style.opacity=String(1-D),o.style.transform=`scale(${.4+D*1.1})`},Tn.out),await ce(.12),c?.classList.remove("is-press"),s("click"),I?.click(),await ce(.1)}async function _(w,y){let M=Ti("#caption");M.classList.contains("show")&&(M.classList.remove("show"),await ce(.35)),M.querySelector(".num b").textContent=y??"",M.querySelector(".num").style.display=y?"":"none",M.querySelector(".txt").textContent=w,M.classList.add("show")}let g=()=>Ti("#caption").classList.remove("show");async function f(w,y,M="00"){let I=Ti("#titlecard");I.querySelector(".tc").innerHTML=w,Ti("#tc-num").textContent=M,I.classList.add("show"),s("title"),y&&(await ce(y),I.classList.remove("show"))}async function S(w,y=.1,M=30){let I=We.now;for(;!w()&&We.now-I<M;)await ce(y)}async function v(w,y,M){let I=Ti(w),D=I.scrollTop;await Qe(M,B=>I.scrollTop=D+(y-D)*B,Tn.inOut)}let x=Ti("#ui"),b=w=>x.style.opacity=String(w),E=(w,y,M="")=>`<div class="tc-kicker">${w}</div><div class="tc-head"><h1 class="wordmark">\u041C\u043E\u0441\u0442\u043E\u0441\u0442\u0440\u043E\u0439</h1>${_1(y)}</div>${M}`;async function A(){b(0),i.go("menu"),await ce(.2),t.jumpTo(Ep.pos,Ep.target),t.setOrbit(.03),await f(E("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \xB7 \u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B","\u0422\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0432 \u043D\u0430 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043C\u043E\u0441\u043A\u043E\u0432\u0441\u043A\u0438\u0445 \u043A\u0435\u0439\u0441\u0430\u0445"),4.6),t.flyTo(Oc.pos,Oc.target,2.2),t.setSway(.14,46),await ce(.5),await Qe(.8,w=>b(w)),await ce(.6),await u(),await p('#scr-menu .menu-item[data-to="library"]',1),await ce(.6),await m('#scr-menu .menu-item[data-to="locations"]',{move:.6}),_("\u041A\u0435\u0439\u0441\u044B: \u043C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B \u043F\u043E \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044E","01"),await ce(1.4),await m('#loc-list .row[data-id="mck"]'),_("\u0423\u0437\u043D\u0430\u0432\u0430\u0435\u043C\u044B\u0435 \u043C\u0435\u0441\u0442\u0430: \u041D\u0435\u0441\u043A\u0443\u0447\u043D\u044B\u0439 \u0441\u0430\u0434 \u0438 \u0437\u0434\u0430\u043D\u0438\u0435 \u0410\u043A\u0430\u0434\u0435\u043C\u0438\u0438 \u043D\u0430\u0443\u043A","01"),await ce(2.2),await m('#loc-list .row[data-id="krymsky"]'),_("\u0421\u0430\u0434\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E: \u0445\u0440\u0430\u043C \u0425\u0440\u0438\u0441\u0442\u0430 \u0421\u043F\u0430\u0441\u0438\u0442\u0435\u043B\u044F \u0438 \u041F\u0451\u0442\u0440 I","01"),await ce(1.6),_("\u041D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0430\u0434\u0430\u043D\u0430 \u043C\u0430\u0441\u0441\u043E\u0439: \u043F\u043E\u0442\u043E\u043A \u043C\u0430\u0448\u0438\u043D, \u0441\u043E\u0441\u0442\u0430\u0432, \u0442\u043E\u043B\u043F\u0430","01"),await p("#loc-details .q-note",1),await ce(2),g(),await m("#scr-locations .txt-btn.primary"),_("\u041A\u0430\u0442\u0430\u043B\u043E\u0433: \u0442\u0438\u043F\u043E\u043B\u043E\u0433\u0438\u044F \u043C\u043E\u0441\u0442\u043E\u0432 \u043F\u043E \u0433\u0440\u0443\u043F\u043F\u0430\u043C","02"),await ce(1.4),await m('#lib-list .row[data-id="beam"]'),await ce(1.8),await m("#lib-primary .txt-btn"),_("\u041D\u0435 \u0442\u043E\u0442 \u043C\u043E\u0441\u0442 \u2014 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u0441 \u043F\u0440\u0438\u0447\u0438\u043D\u0430\u043C\u0438","03"),await ce(1.2),await p("#notice-card ul",.9),await ce(2.2),await m('#notice [data-act="notice-go"]'),await ce(1.2),_("\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u0440\u0430\u0441\u0447\u0451\u0442\u043E\u043C","04"),await m("#btn-calc"),await p({x:window.innerWidth*.5,y:window.innerHeight*.62},1),await S(()=>i.state.phase==="result"&&!i.isBusy()),s("fail"),_("\u0411\u0430\u043B\u043A\u0430 \u043D\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 168 \u043C \u2014 \u043E\u0442\u043A\u0430\u0437 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D \u043A\u0440\u0430\u0441\u043D\u044B\u043C","04"),await ce(2.6),await p("#result .chk.fail",1),await ce(1.4),await m("#ctrl .hud-btn.primary"),_("\u0412\u0438\u0441\u044F\u0447\u0438\u0439 \u043C\u043E\u0441\u0442: \u043E\u0434\u0438\u043D \u043F\u0440\u043E\u043B\u0451\u0442 \u0431\u0435\u0437 \u043E\u043F\u043E\u0440 \u0432 \u0440\u0443\u0441\u043B\u0435","05"),await ce(1),await m('#bridge-grid .tool[data-id="suspension"]'),await ce(2.2),await m("#btn-calc"),await p({x:window.innerWidth*.48,y:window.innerHeight*.66},1),await S(()=>i.state.phase==="result"&&!i.isBusy()),s("success"),_("\u0422\u0430\u043A \u0438 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438 \u041A\u0440\u044B\u043C\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442 (1938)","05"),await ce(1.2),await p("#risk .proto",1),await ce(1.8),await m('#ctrl [data-act="analysis"]'),_("\u0420\u0430\u0437\u0431\u043E\u0440 \u043A\u0435\u0439\u0441\u0430: \u043F\u043E\u0447\u0435\u043C\u0443 \u0434\u0440\u0443\u0433\u0438\u0435 \u0441\u0445\u0435\u043C\u044B \u0445\u0443\u0436\u0435","06"),await ce(1.2),await p("#an-body .an-row.best",1),await ce(1.6),await p('#an-body .an-row[class*="fail"]:last-child',1),await ce(1.8),await m('#analysis [data-act="analysis-close"]'),await ce(.6),g(),await m("#scr-build .menu-tab",{move:.8}),await ce(1),await m('#scr-menu .menu-item[data-to="library"]',{move:.7}),await ce(1),await m('#lib-list .row[data-id="cable"]'),await ce(2),await m("#cr-explode"),_("\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0441\u0442\u0430: \u043E\u043F\u043E\u0440\u044B, \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F, \u043F\u0440\u043E\u0435\u0437\u0434, \u0432\u0430\u043D\u0442\u044B","07"),await ce(3.4),await m("#cr-explode"),await ce(1.4),await m('#tabs .sheet-tab[data-to="theory"]'),_("\u0422\u0435\u043E\u0440\u0438\u044F: \u0433\u043B\u0430\u0432\u0430 \xAB\u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B\xBB","08"),await ce(.8),await m('#th-list .ch-tile[data-id="moscow"]'),await ce(.8),await p("#th-article",.6),await v("#th-article",520,2.6),await ce(.4),await m('#th-side .opt[data-i="0"]'),await ce(1.4),await d(),g(),await Qe(.8,w=>b(1-w)),i.go("menu"),await ce(1),t.setOrbit(.025),t.flyTo(Tp.pos,Tp.target,6,Tn.out),await f(E("\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u0439 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0440\u0435\u0441\u0443\u0440\u0441 \xB7 \u041C\u043E\u0441\u0442\u044B \u041C\u043E\u0441\u043A\u0432\u044B","\u041F\u043E\u0441\u0442\u0440\u043E\u0438\u043C \u043C\u043E\u0441\u0442, \u0438\u0437\u0443\u0447\u0430\u044F \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u0435\u0439\u0441\u044B",`<div class="feats">
           <span class="feat"><b>${Kn.length}</b>\u043A\u0435\u0439\u0441\u043E\u0432</span>
           <span class="feat"><b>${_n.length}</b>\u0442\u0438\u043F\u043E\u0432 \u043C\u043E\u0441\u0442\u043E\u0432</span>
           <span class="feat"><b>${jn.length}</b>\u0433\u043B\u0430\u0432 \u0442\u0435\u043E\u0440\u0438\u0438</span>
           <span class="feat"><b>4</b>\u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F</span>
         </div>`),0,"09"),await ce(5),Ti("#titlecard").classList.remove("show"),await i.fadeTo(1,1.2),await ce(.5),s("end"),n.done=!0}return A().catch(w=>{console.error(w),n.done=!0,n.error=String(w)}),n}var ra=new URLSearchParams(location.search),Cp=ra.has("demo"),Rp=ra.has("capture"),oa=new Sc(document.getElementById("scene")),$r=wp(oa,{demo:Cp||ra.has("preset")}),Bc=null;function v1(i){hu(i),$r.update(i,We.now),oa.step(i,We.now)}function y1(i){for(let t of document.getAnimations()){if(!t.__cap){t.__cap=!0,t.pause(),t.currentTime=0;continue}let e=t.effect?.getComputedTiming().endTime??1/0,n=(t.currentTime||0)+i;Number.isFinite(e)&&n>=e?t.finish():t.currentTime=n}}async function M1(i,t=!0){return hu(i),await new Promise(e=>setTimeout(e,0)),await new Promise(e=>setTimeout(e,0)),y1(i*1e3),$r.update(i,We.now),oa.step(i,We.now,t),{t:We.now,done:Bc?Bc.done:!0}}window.MOSTOSTROY={app:$r,engine:oa,clock:We,step:M1,get director(){return Bc}};async function b1(){try{await Promise.race([document.fonts.ready,new Promise(i=>setTimeout(i,1500))])}catch{}if(Cp)Bc=Ap($r,oa,{capture:Rp});else{let i=ra.get("screen"),t=ra.get("loc");t&&hn(t)&&($r.state.locId=t),$r.go(i||"menu")}if(window.MOSTOSTROY.ready=!0,!Rp){let i=performance.now(),t=e=>{let n=Math.min(.05,(e-i)/1e3);i=e,v1(n),requestAnimationFrame(t)};requestAnimationFrame(t)}}b1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
