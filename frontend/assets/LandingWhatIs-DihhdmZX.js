import{r as p,j as n,L as d,u as z}from"./index-7ol3lyRn.js";import{d as e,M as k,a as C,b as v,L as S}from"./index-BNIEf4hm.js";import{l as F}from"./login_img-BuTjyat8.js";import{S as u,F as $,a as M,b as I}from"./sweetalert2.all-X8DdLbVC.js";const _e=()=>{const[i,o]=p.useState(!1),t=()=>{o(!i)};return n.jsxs(N,{children:[n.jsx(H,{children:n.jsx(L,{src:F,alt:"Hero background"})}),n.jsxs(E,{children:[n.jsxs(T,{children:["Con ",n.jsx(D,{children:"SEN"})," gestioná tu empresa",n.jsx("br",{}),"en un solo lugar"]}),n.jsx(A,{children:"Controlá personal, accesos y procesos en la nube, de forma simple y segura desde cualquier lugar."}),n.jsx(B,{children:n.jsxs(R,{to:"login",onMouseEnter:t,onMouseLeave:t,children:["Ingresar ",i?n.jsx(W,{}):n.jsx(q,{})]})})]})]})},N=e.div`
background: #0c0c0c;
display: flex;
justify-content: center;
align-items: center;
padding: 0 30px;
height: 100%;
position: relative;
z-index: 1;
margin-top: 80px;
`,H=e.div`
position: absolute;
top: 0;
right: 0;
bottom: 0;
left: 0;
width: 100%;
height: 100%;
overflow: hidden;
`,L=e.img`
width: 100%;
height: 100%;
object-fit: cover;
background: #232a34;
`,E=e.div`
z-index: 3;
max-width: 1200px;
position: absolute;
padding: 8px 24px;
display: flex;
flex-direction: column;
align-items: center;
`,T=e.h1`
color: #fff;
font-size: 48px;
text-align: center;

@media screen and (max-width: 768px){
 font-size: 40px;   
}

@media screen and (max-width: 480px){
 font-size: 32px;   
}
`,A=e.p`
margin-top: 24px;
color: #fff;
font-size: 18px;
text-align: center;
max-width: 600px;

@media screen and (max-width: 768px){
 font-size: 18px;   
}

@media screen and (max-width: 480px){
 font-size: 18px;   
}
`,B=e.div`
margin-top: 32px;
display: flex;
flex-direction: column;
align-items: center;
`,W=e(k)`
margin-left: 8px;
font-size: 20px;
`,q=e(C)`
margin-left: 8px;
font-size: 20px;
`,R=e(d)`
border-radius: 50px;
background: ${({primary:i})=>i?"#35404e":"#017dfc"};
white-space: nowrap;
padding: ${({big:i})=>i?"14px 48px":"12px 30px"};
color: ${({dark:i})=>i?"#ff5722":"#fff"};
font-size: ${({fontBig:i})=>i?"20px":"16px"};
outline: none;
border: none;
cursor: pointer;
display: flex;
justify-content: center;
align-items: center;
transition: all 0.2s ease-in-out;
text-decoration: none;

&:hover {
    transition: all 0.2 ease-in-out;
    background: ${({primary:i})=>i?"#fff":"#017dfc"};
    color: ${i=>i.bordered?"#017dfc":"#fff"};
}
`,D=e.span`
color: #017dfc;
`,O="/assets/logo-C-Whse43.png",Je=({toggle:i})=>{const[o,t]=p.useState(!1),[c,s]=p.useState(null),a=p.useRef(),m=[{label:"Inicio",href:"/"},{label:"Módulos",submenu:[{label:"Tiempo y asistencia",href:"/modules/attendance",enabled:!0},{label:"Control de acceso",href:"/modules/access",enabled:!1},{label:"Control de visitantes",href:"/modules/visitors",enabled:!1},{label:"Evacuaciones",href:"/modules/evacuations",enabled:!1},{label:"Citas y reservas",href:"/modules/appointments",enabled:!1},{label:"Filas y turnos",href:"/modules/queues",enabled:!1}]},{label:"Contacto",href:"/contact"}];p.useEffect(()=>{const r=()=>{window.scrollY>40?t(!0):t(!1)};return window.addEventListener("scroll",r),()=>window.removeEventListener("scroll",r)},[]);const x=()=>{v.scrollToTop({duration:500})};return n.jsx(n.Fragment,{children:n.jsx(K,{scrolled:o,children:n.jsxs(Y,{children:[n.jsx(G,{to:"/",onClick:x,children:n.jsx("img",{src:O,alt:"SEN Uruguay"})}),n.jsx(U,{ref:a,children:m.map((r,f)=>r.submenu?n.jsxs(b,{onMouseEnter:()=>s(f),onMouseLeave:()=>s(null),children:[n.jsx("span",{className:"nav-label",children:r.label}),c===f&&n.jsx(X,{children:r.submenu.map(l=>n.jsx(Z,{children:n.jsx("a",{href:l.enabled?l.href:"#",onClick:h=>{l.enabled||(h.preventDefault(),u.fire({title:"Módulo a medida",text:`El módulo "${l.label}" se desarrolla a medida. Solicite más información para su empresa.`,icon:"info",confirmButtonText:"OK"}))},children:l.label})},l.label))})]},r.label):n.jsx(b,{children:n.jsx("a",{className:"nav-label",href:r.href,children:r.label})},r.label))}),n.jsx(V,{onClick:i,children:n.jsx($,{})}),n.jsx(_,{children:n.jsx(J,{to:"/login",children:"Ingresar"})})]})})})};e.div`
background: #017dfc;
color: #fff;
font-size: 14px;
height: 36px;
display: flex;
align-items: center;
position: fixed;
top: 0;
width: 100%;
z-index: 20;
`;const P=e.div`
display: flex;
align-items: center;
gap: 12px;

a {
    color: #fff;
    font-size: 18px;
    transition: color 0.2s;
    display: flex;
    align-items: center;
    &:hover {
        color: #d1eaff;
    }
}
`;e.div`
width: 100%;
max-width: 1300px; /* Nuevo: limita el ancho máximo */
margin: 0 auto;    /* Nuevo: centra el contenido */
display: flex;
justify-content: space-between;
align-items: center;
padding: 0 36px;

@media screen and (max-width: 1300px) {
    padding: 0 16px; /* Menos padding en pantallas chicas */
}
@media screen and (max-width: 768px) {
    flex-direction: column;
    font-size: 13px;
    padding: 4px 8px;
    height: auto;
    ${P} {
        margin-bottom: 4px;
    }
}
`;e.div`
display: flex;
align-items: center;

span {
    margin-left: 6px;
}
`;e.div`
font-weight: 500;
`;const K=e.nav`
background: #fff;
height: 80px;
display: flex;
justify-content: center;
align-items: center;
position: fixed;
/* top: ${({scrolled:i})=>i?"0":"36px"};  🔹 cambia dinámicamente */
top: 0;
width: 100%;
z-index: 15;
box-shadow: 0 2px 8px rgba(0,0,0,0.1);
transition: top 0.3s ease;
`,Y=e.div`
display: flex;
justify-content: space-between;
align-items: center;
height: 80px;
width: 100%;
max-width: 1300px;      /* Nuevo: limita el ancho máximo */
margin: 0 auto;         /* Nuevo: centra el contenido */
padding: 0 36px;

@media screen and (max-width: 1300px) {
    padding: 0 16px;
}
@media screen and (max-width: 768px){
    padding: 0 8px;
}
`,G=e(d)`
display: flex;
align-items: center;
cursor: pointer;
text-decoration: none;

img {
    height: 36px;
    margin-right: 8px;
}

span {
    font-weight: 700;
    font-size: 20px;
    color: #017dfc;
}
`,V=e.div`
display: none;

@media screen and (max-width: 768px){
    display: block;
    position: absolute;
    top: 22px;
    right: 24px;
    font-size: 1.6rem;
    cursor: pointer;
    color: #35404e;
}
`,U=e.ul`
display: flex;
align-items: center;
list-style: none;
position: relative;
@media screen and (max-width: 768px){
 display: none;
}
`,b=e.li`
position: relative;
height: 80px;
display: flex;
align-items: center;
cursor: pointer;
.nav-label {
    font-weight: 500;
    color: #35404e;
    font-size: 14px;
    transition: color 0.3s;
}
&:hover .nav-label {
    color: #017dfc;
}
`,X=e.ul`
position: absolute;
top: 70px;
left: 0;
background: #fff;
box-shadow: 0 4px 16px rgba(0,0,0,0.08);
border-radius: 6px;
padding: 8px 0;
min-width: 180px;
z-index: 100;
`,Z=e.li`
padding: 8px 24px;
white-space: nowrap;
a {
    color: #35404e;
    text-decoration: none;
    font-size: 15px;
    display: block;
    transition: color 0.2s;
}
&:hover a {
    color: #017dfc;
    background: #f2f8ff;
}
`;e.li`
height: 80px;
`;e(S)`
color: #35404e;
display: flex;
align-items: center;
padding: 0 1rem;
height: 100%;
cursor: pointer;
font-weight: 500;
transition: color 0.3s ease;

&.active {
    border-bottom: 3px solid #017dfc;
}
&:hover {
    color: #017dfc;
}
`;const _=e.div`
display: flex;
align-items: center;

@media screen and (max-width: 768px){
 display: none;
}
`,J=e(d)`
border-radius: 50px;
background: #017dfc;
padding: 10px 22px;
color: #fff;
font-size: 16px;
font-weight: 600;
cursor: pointer;
text-decoration: none;
transition: all 0.3s ease;

&:hover {
    background: #005bbd;
}
`,Qe=({lightBg:i,id:o,imgStart:t,topLine:c,lightText:s,headLine:a,darkText:m,description:x,buttonLabel:r,img:f,alt:l,primary:h,dark:Ye,dark2:Ge,items:w=[]})=>n.jsx(n.Fragment,{children:n.jsx(Q,{lightBg:i,id:o,children:n.jsx(ee,{children:n.jsxs(ne,{imgStart:t,children:[n.jsx(ie,{children:n.jsxs(oe,{children:[n.jsx(ae,{lightText:s,children:a}),n.jsx(re,{darkText:m,children:x}),n.jsx(de,{children:w.map((y,j)=>n.jsxs(ce,{children:[n.jsx(M,{color:"#017dfc",size:18}),y]},j))})]})}),n.jsx(te,{children:n.jsx(se,{children:n.jsx(le,{src:f,alt:l})})})]})})})}),Q=e.div`
color: #fff;
background: ${({lightBg:i})=>i?"#ffffff":"#35404e"};
`,ee=e.div`
display: grid;
z-index: 1;
width: 100%;
max-width: 1200px;
margin-right: auto;
margin-left: auto;
justify-content: center;
margin-top:40px;
margin-bottom:40px;
`,ne=e.div`
  display: grid;
  grid-auto-columns: minmax(auto, 1fr);
  align-items: center;
  grid-template-areas: ${({imgStart:i})=>i?"'col2 col1'":"'col1 col2'"};

  @media screen and (max-width: 768px){
    /* Imagen primero, texto después en mobile */
    grid-template-areas:
      'col2'
      'col1';
  }
`,ie=e.div`
padding: 0 15px;
grid-area: col1;
`,te=e.div`
  padding: 0 15px;
  grid-area: col2;

  @media screen and (max-width: 768px){
    margin-bottom: 24px;
  }
`,oe=e.div`
max-width: 540px;
padding-top: 0;
`;e.p`
color: #017dfc;
font-size: 16px;
line-height: 16px;
font-weight: 700;
letter-spacing: 1.4px;
text-transform: uppercase;
margin-bottom: 16px;
`;const ae=e.h1`
margin-bottom: 24px;
font-size: 36px;
line-height: 1.1;
font-weight: 600;
color: ${({lightText:i})=>i?"#f7f8fa":"#35404e"};

@media screen and (max-width: 480px){
    font-size: 32px;
}
`,re=e.p`
max-width: 440px;
margin-bottom: 35px;
font-size: 18px;
line-height: 24px;
color: ${({darkText:i})=>i?"#35404e":"#fff"};
`;e.p`
display: flex;
justify-content: flex-start;
`;const se=e.div`
max-width: 555px;
height: 100%;
`,le=e.img`
width: 100%;
height: auto;
border-radius: 1rem;
`;e(d)`
border-radius: 50px;
background: ${({primary:i})=>i?"#ff5722":"#35404e"};
white-space: nowrap;
padding: ${({big:i})=>i?"14px 48px":"12px 30px"};
color: ${({dark:i})=>i?"#35404e":"#fff"};
font-size: ${({fontBig:i})=>i?"20px":"16px"};
outline: none;
border: none;
cursor: pointer;
display: flex;
justify-content: center;
align-items: center;
transition: all 0.2s ease-in-out;
text-decoration: none;

&:hover {
    transition: all 0.2 ease-in-out;
    background: ${({primary:i})=>i?"#fff":"#ff5722"};
}
`;const de=e.ul`
  margin-bottom: 24px;
  list-style-type: disc;
`,ce=e.li`
  font-size: 16px;
  color: #35404e;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
`;e.div`
height: 800px;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
background: #35404e;

@media screen and (max-width:768px){
    height: 1200px;
}

@media screen and (max-width:480px){
    height: 1300px;
}
`;e.div`
max-width: 1000px;
margin: 0 auto;
display: grid;
grid-template-columns: 1fr 1fr 1fr;
align-items: center;
grid-gap: 16px;
padding: 0 50px;

@media screen and (max-width:1000px){
    grid-template-columns: 1fr 1fr;
}

@media screen and (max-width:768px){
    grid-template-columns: 1fr;
    padding: 0 20px;
}
`;e.div`
background: #fff;
display: flex;
flex-direction: column;
justify-content: flex-start;
align-items: center;
border-radius: 10px;
max-height: 340px;
padding: 30px;
box-shadow: 0 1px 3px rgba(0,0,0,0.2);
transition: all 0.2s ease-in-out;

&:hover{
    transform: scale(1.02);
    transition: all 0.2s ease-in-out;
    cursor: pointer;
}
`;e.img`
height: 160px;
width: 160px;
margin-bottom: 10px;
`;e.h1`
font-size: 2.5rem;
color: #fff;
margin-bottom: 64px;

@media screen and (max-width: 480px){
 font-size: 2rem;
}
`;e.h2`
font-size: 1rem;
margin-bottom: 10px;
`;e.p`
font-size: 1rem;
text-align: center;
`;const en=()=>{const i=()=>{v.scrollToTop({duration:500})};return n.jsx(pe,{children:n.jsx(xe,{children:n.jsx(me,{children:n.jsxs(fe,{children:[n.jsx(ge,{to:"/",onClick:i,children:"SEN - Software en la nube"}),n.jsxs(ue,{children:["© ",new Date().getFullYear()," SEN. Todos los derechos reservados."]})]})})})})},pe=e.footer`
background-color: #F5F5F5;
`,xe=e.div`
padding: 48px 24px;
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
max-width: 1200px;
margin: 0 auto;
`;e.div`
display: flex;
justify-content: center;

@media screen and (max-width: 820px){
    padding-top: 32px;
}
`;e.div`
display: flex;

@media screen and (max-width: 820px){
    flex-direction: column;
}
`;e.div`
display: flex;
flex-direction: column;
align-items: flex-start;
margin: 16px;
text-align: left;
width: 160px;
box-sizing: border-box;
color: #35404e;

@media screen and (max-width: 420px){
 margin: 0;
 padding: 10px;
 width: 100%;
}
`;e.h1`
font-size: 14px;
margin-bottom: 16px;
color: #0078ff;
`;e(d)`
color: #35404e;
text-decoration: none;
margin-bottom: 0.5rem;
font-size: 14px;

&:hover {
    color: #ff5722;
    transition: 0.3s ease-out;
}
`;const me=e.section`
max-width: 1000px;
width: 100%;
`,fe=e.div`
display: flex;
justify-content: space-between;
align-items: center;
max-width: 1200px;
margin: 40px auto 0 auto;
flex-direction: column;
`,ge=e(d)`
color: #35404e;
justify-self: start;
cursor: pointer;
text-decoration: none;
font-size: 1.5rem;
display: flex;
align-items: center;
margin-bottom: 16px;
font-weight: bold;
&:hover {
    color: #017dfc;
}
`,ue=e.small`
color: #35404e;
margin-bottom: 16px;
`;e.div`
display: flex;
justify-content: space-between;
align-items: center;
width: 240px;
`;e.a`
color: #35404e;
font-size: 24px;
&:hover {
    color: #ff5722;
}
`;const he="/assets/time-and-attendance-CsFDxarH.jpg",be="/assets/access-control-VNoZ1d5s.jpg",ve="/assets/vms-Dmn_r5g6.jpg",we="/assets/mustering-CkmtYkLt.jpg",ye="/assets/schedule-BSaekSXu.jpg",je="/assets/push-notifications-Bq18g5ja.jpg",ze="/assets/background-2-CrpWAnWi.jpg",ke=[{img:he,title:"Tiempo y asistencia",desc:"Automatiza el control horario de tu personal con relojes biométricos o celulares. Genera reportes precisos y elimina planillas manuales.",route:"/modules/attendance",enabled:!0},{img:be,title:"Control de acceso",desc:"Define quién puede ingresar, dónde y cuándo. Gestiona zonas, horarios y niveles de acceso en tiempo real.",route:"/modules/access",enabled:!1},{img:ve,title:"Control de visitantes",desc:"Registra visitas, emite credenciales temporales y lleva un historial completo de ingresos y salidas.",route:"/modules/visitors",enabled:!1},{img:we,title:"Evacuaciones",desc:"Supervisa en tiempo real quién está dentro del edificio. Facilita la gestión en emergencias o simulacros.",route:"/modules/evacuation",enabled:!1},{img:ye,title:"Citas y Reservas",desc:"Agenda turnos fácilmente. Ideal para peluquerías, clínicas, gimnasios y más. Organiza horarios y envía recordatorios automáticos.",route:"/modules/schedule",enabled:!1},{img:je,title:"Filas y Turnos",desc:"Agiliza la atención al público con un sistema de turnos moderno. Organiza filas, muestra el número en pantalla y mejora la experiencia del cliente.",route:"/modules/queue",enabled:!1}],nn=()=>{const i=z(),o=t=>{t.enabled?i(t.route):u.fire({title:"Módulo a medida",text:`El módulo "${t.title}" se desarrolla a medida. Solicite más información para su empresa.`,icon:"info",confirmButtonText:"OK"})};return n.jsxs(Ce,{id:"whatis",children:[n.jsx(Me,{children:"Módulos"}),n.jsx(He,{children:"SEN está diseñado de forma modular, lo que significa que cada organización puede elegir exactamente las funciones que necesita. Cada módulo funciona de manera independiente, pero todos se integran entre sí para ofrecer una solución completa y flexible en la gestión de personal, seguridad y operaciones."}),n.jsx(Se,{children:ke.map((t,c)=>n.jsxs(Fe,{onClick:()=>o(t),style:{cursor:"pointer"},tabIndex:0,role:"button","aria-label":`Ir a ${t.title}`,onKeyPress:s=>{(s.key==="Enter"||s.key===" ")&&o(t)},children:[n.jsx($e,{src:t.img}),n.jsx(Ie,{children:t.title}),n.jsx(Ne,{children:t.desc})]},c))})]})},Ce=e.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-image: url(${ze});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  /* overlay blur */
  &:before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: inherit;
    background-size: inherit;
    background-position: inherit;
    background-repeat: inherit;
    filter: blur(8px);
    z-index: 0;
  }
  /* overlay azul con opacidad */
  &:after {
    content: "";
    position: absolute;
    inset: 0;
    background: #00264d78; /* azul con opacidad */
    z-index: 1;
    pointer-events: none;
  }
  /* contenido encima del blur y tinte */
  > * {
    position: relative;
    z-index: 2;
  }
`,Se=e.div`
max-width: 1000px;
margin: 0 auto;
display: grid;
grid-template-columns: 1fr 1fr 1fr;
align-items: center;
grid-gap: 16px;
padding: 0 50px;
margin-bottom: 35px;

@media screen and (max-width:1000px){
    grid-template-columns: 1fr 1fr;
}

@media screen and (max-width:768px){
    grid-template-columns: 1fr;
    padding: 0 20px;
}
`,Fe=e.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  border-radius: 10px;
  transition: all 0.2s ease-in-out;
  min-height: 340px; /* Ajusta este valor según el contenido más largo */
  box-sizing: border-box;
  background: transparent;

  &:hover {
    transform: scale(1.02);
    transition: all 0.2s ease-in-out;
    cursor: pointer;
  }
`,$e=e.img`
height: 100%;
width: 100%;
margin-bottom: 10px;
border-radius: 10px;
`,Me=e.h1`
font-size: 2.5rem;
color: #fff;
margin-top: 35px;
margin-bottom: 35px;

@media screen and (max-width: 480px){
 font-size: 2rem;
}
`,Ie=e.h2`
font-size: 1.2rem;
margin-bottom: 10px;
text-align: center;
color: #fff;
`,Ne=e.p`
  font-family: "Nunito", Helvetica, Arial, sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #fff;
  line-height: 1.7em;
`,He=e.p`
max-width: 85ch;
margin-bottom: 35px;
text-align: center;
padding: 0 20px;
font-family: "Nunito", Helvetica, Arial, sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #fff;
  line-height: 1.7em;
`;e.span`
color: #017dfc;
`;e.h2`
font-size: 1rem;
margin-bottom: 10px;
color: #017dfc;
`;const Le=[{label:"Tiempo y asistencia",to:"/modules/attendance",enabled:!0},{label:"Control de acceso",to:"/modules/access",enabled:!1},{label:"Control de visitantes",to:"/modules/visitors",enabled:!1},{label:"Evacuaciones",to:"/modules/evacuation",enabled:!1},{label:"Citas y reservas",to:"/modules/schedule",enabled:!1},{label:"Filas y turnos",to:"/modules/queue",enabled:!1}];e.ul`
    padding: 0;
    margin: 0;
    background: #f5f8fa;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(1,125,252,0.07);
    position: static;
    display: block;
    width: 90%;
    margin: 0 auto;
`;e.li`
    list-style: none;
    margin: 0;
    width: 100%;
    text-align: center;
`;e.button`
    background: none;
    border: none;
    color: ${({enabled:i})=>i?"#35404e":"#888"};
    cursor: pointer;
    font-size: 1.2rem;
    width: 100%;
    padding: 10px 0;
    transition: background 0.2s;
    &:hover {
        background: #eaf4fd;
    }
`;const tn=({isOpen:i,toggle:o})=>{const[t,c]=p.useState(!1),s=a=>{a.enabled?(window.location.href=a.to,o()):u.fire({title:"Módulo a medida",text:`El módulo "${a.label}" se desarrolla a medida. Solicite más información para su empresa.`,icon:"info",confirmButtonText:"OK"})};return n.jsxs(Ee,{isOpen:i,onClick:o,children:[n.jsx(Ae,{onClick:o,children:n.jsx(Te,{})}),n.jsxs(Be,{children:[n.jsxs(We,{children:[n.jsx(g,{to:"/",onClick:o,children:"Inicio"}),n.jsxs(g,{as:"button",style:{background:"none",border:"none",color:"#35404e",fontSize:"1.5rem",cursor:"pointer",width:"100%",padding:"0",marginBottom:t?"8px":"0",display:"flex",alignItems:"center",justifyContent:"center"},onClick:a=>{a.stopPropagation(),c(!t)},children:["Módulos ",t?"▲":"▼"]}),t&&Le.map((a,m)=>n.jsx(g,{as:"button",style:{background:"none",border:"none",color:"#35404e",cursor:"pointer",fontSize:"1.2rem",width:"100%",padding:"10px 0"},onClick:x=>{x.stopPropagation(),s(a)},children:a.label},a.label)),n.jsx(g,{to:"/contact",onClick:o,style:{marginTop:t?"8px":"0"},children:"Contacto"})]}),n.jsx(qe,{children:n.jsx(Re,{to:"/login",children:"Ingresar"})})]})]})},Ee=e.aside`
position: fixed;
z-index: 999;
width: 100%;
height: 100%;
background: #FFFFFF;
display: grid;
align-items: center;
top: 0;
left: 0;
transition: 0.3s ease-in-out;
opacity: ${({isOpen:i})=>i?"100%":"0"};
top: ${({isOpen:i})=>i?"0":"-100%"};
`,Te=e(I)`
color: #35404e;
`,Ae=e.div`
position: absolute;
top: 1.2rem;
right: 1.5rem;
background: transparent;
font-size: 2rem;
cursor: pointer;
outline: none;
`,Be=e.div`
color: #fff;
`,We=e.ul`
display: grid;
grid-template-columns: 1fr;
grid-template-rows: repeat(6, 80px);
text-align: center;

@media screen and (max-width: 480px){
    grid-template-rows: repeat(6, 60px);
}
`,g=e(d)`
display: flex;
align-items: center;
justify-content: center;
font-size: 1.5rem;
text-decoration: none;
list-style: none;
transition: 0.2s ease-in-out;
text-decoration: none;
color: #35404e;
cursor: pointer;

&:hover{
    color: #017dfc;
    transition: 0.2s ease-in-out;
}
`,qe=e.div`
display: flex;
justify-content: center;
`,Re=e(d)`
border-radius: 50px;
background: #017dfc;
white-space: nowrap;
padding: 16px 64px;
color: #FFFFFF;
font-size: 16px;
outline: none;
border: none;
cursor: pointer;
transition: all 0.2s ease-in-out;
text-decoration: none;

&:hover {
    transition: all 0.2s ease-in-out;
    background: #fff;
    color: #35404e;
}
`,on=({title:i,subtitle:o})=>n.jsxs(De,{id:"whatis",children:[n.jsxs(Pe,{children:[i," "]}),n.jsx(Ke,{children:o}),n.jsx(Oe,{})]}),De=e.div`
/* height: 800px; */
display: flex;
flex-direction: column;
justify-content: center;
align-items: center;
background: #fff;

/* @media screen and (max-width:768px){
    height: 1200px;
}

@media screen and (max-width:480px){
    height: 1300px;
} */
`,Oe=e.div`
max-width: 1000px;
margin: 0 auto;
display: grid;
grid-template-columns: 1fr 1fr 1fr;
align-items: center;
grid-gap: 16px;
padding: 0 50px;

@media screen and (max-width:1000px){
    grid-template-columns: 1fr 1fr;
}

@media screen and (max-width:768px){
    grid-template-columns: 1fr;
    padding: 0 20px;
}
`;e.div`
display: flex;
flex-direction: column;
justify-content: flex-start;
align-items: center;
border-radius: 10px;
transition: all 0.2s ease-in-out;

&:hover{
    transform: scale(1.02);
    transition: all 0.2s ease-in-out;
    cursor: pointer;
}
`;e.img`
height: 100%;
width: 100%;
margin-bottom: 10px;
border-radius: 10px;
`;const Pe=e.h1`
font-size: 36px;
line-height: 1.1;
font-weight: 600;
color: #35404e;
margin-top: 35px;
margin-bottom: 35px;

@media screen and (max-width: 480px){
 font-size: 2rem;
}
`;e.h2`
font-size: 1rem;
margin-bottom: 10px;
text-align: center;
color: #35404e;
`;e.p`
  font-family: "Nunito", Helvetica, Arial, sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #35404e;
  line-height: 1.7em;
`;const Ke=e.p`
max-width: 85ch;
margin-bottom: 35px;
text-align: center;
padding: 0 20px;
font-family: "Nunito", Helvetica, Arial, sans-serif;
  font-size: 1.125rem;
  font-weight: 400;
  color: #35404e;
  line-height: 1.75rem;
`;e.span`
color: #017dfc;
`;e.h2`
font-size: 1rem;
margin-bottom: 10px;
color: #017dfc;
`;export{tn as L,Je as N,_e as a,on as b,Qe as c,nn as d,en as e};
