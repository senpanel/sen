import{r as l,j as e}from"./index-7ol3lyRn.js";import{L as g,N as h,e as b}from"./LandingWhatIs-DihhdmZX.js";import{L as v}from"./LandingHeroModules-BT9qCdE2.js";import{d as t}from"./index-BNIEf4hm.js";import"./login_img-BuTjyat8.js";import"./sweetalert2.all-X8DdLbVC.js";var j={};const y=({title:n,subtitle:c})=>{const[r,m]=l.useState({name:"",email:"",celular:"",message:"Quiero recibir información sobre SEN."}),[x,u]=l.useState(!1),[p,a]=l.useState(""),o=i=>{m({...r,[i.target.name]:i.target.value}),a("")},f=async i=>{if(i.preventDefault(),!r.email.trim()&&!r.celular.trim()){a("Debes ingresar al menos un correo electrónico o un celular.");return}try{(await fetch(`${j.REACT_APP_API_URL}/contact/send`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)})).ok?(u(!0),m({name:"",email:"",celular:"",message:"Quiero recibir información sobre SEN."})):a("No se pudo enviar el mensaje. Intenta nuevamente.")}catch{a("No se pudo enviar el mensaje. Intenta nuevamente.")}};return e.jsxs(w,{id:"contact",children:[e.jsx(C,{children:n}),e.jsx(F,{children:c}),e.jsx(S,{children:e.jsxs(N,{onSubmit:f,children:[e.jsx(s,{htmlFor:"name",children:"Nombre"}),e.jsx(d,{type:"text",name:"name",id:"name",placeholder:"Nombre",value:r.name,onChange:o}),e.jsx(s,{htmlFor:"email",children:"Correo electrónico"}),e.jsx(d,{type:"email",name:"email",id:"email",placeholder:"E-mail",value:r.email,onChange:o}),e.jsx(s,{htmlFor:"celular",children:"Celular"}),e.jsx(d,{type:"tel",name:"celular",id:"celular",placeholder:"Celular",value:r.celular,onChange:o,pattern:"[0-9+ ]*",style:{marginBottom:16}}),e.jsx(s,{htmlFor:"message",children:"Mensaje"}),e.jsx(z,{name:"message",id:"message",placeholder:"Mensaje",value:r.message,onChange:o,required:!0,rows:4}),e.jsx(E,{type:"submit",children:"Enviar consulta"}),p&&e.jsx(L,{children:p}),x&&e.jsx(A,{children:"¡Gracias! Tu mensaje fue enviado."})]})})]})},w=t.div`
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
`;t.div`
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
`;t.div`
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
`;t.img`
height: 100%;
width: 100%;
margin-bottom: 10px;
border-radius: 10px;
`;const C=t.h1`
font-size: 36px;
line-height: 1.1;
font-weight: 600;
color: #35404e;
margin-top: 35px;
margin-bottom: 35px;

@media screen and (max-width: 480px){
 font-size: 2rem;
}
`;t.h2`
font-size: 1rem;
margin-bottom: 10px;
text-align: center;
color: #35404e;
`;t.p`
  font-family: "Nunito", Helvetica, Arial, sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #35404e;
  line-height: 1.7em;
`;const F=t.p`
max-width: 85ch;
margin-bottom: 35px;
text-align: center;
padding: 0 20px;
font-family: "Nunito", Helvetica, Arial, sans-serif;
  font-size: 1.125rem;
  font-weight: 400;
  color: #35404e;
  line-height: 1.75rem;
`;t.span`
color: #017dfc;
`;t.h2`
font-size: 1rem;
margin-bottom: 10px;
color: #017dfc;
`;const S=t.div`
    width: 100%;
    max-width: 500px;
    margin: 0 auto 40px auto;
    background: #f8f9fa;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    padding: 32px 24px;
`,N=t.form`
    display: flex;
    flex-direction: column;
    gap: 16px;
`;t.div`
    display: flex;
    gap: 16px;
    @media screen and (max-width: 480px) {
        flex-direction: column;
        gap: 8px;
    }
`;const d=t.input`
    flex: 1;
    padding: 10px 14px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: 1rem;
    font-family: "Nunito", Helvetica, Arial, sans-serif;
    outline: none;
    &:focus {
        border-color: #017dfc;
    }
`,z=t.textarea`
    padding: 10px 14px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: 1rem;
    font-family: "Nunito", Helvetica, Arial, sans-serif;
    outline: none;
    resize: vertical;
    &:focus {
        border-color: #017dfc;
    }
`,E=t.button`
    background: #017dfc;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 12px 0;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
    &:hover {
        background: #005bb5;
    }
`,A=t.div`
    margin-top: 12px;
    color: #3AC977;
    font-weight: 500;
    text-align: center;
`,L=t.div`
    margin-top: 12px;
    color: #FF5E5E;
    font-weight: 500;
    text-align: center;
`,s=t.label`
    font-size: 1rem;
    font-weight: 500;
    color: #35404e;
    margin-bottom: 0px;
    margin-top: 0px;
`,k={title:"Contacto",subtitle:"¿Tenés alguna consulta? ¿Querés una demo personalizada? ¿Querés saber más sobre nuestros productos y servicios? ¡Estamos para ayudarte! Completá el formulario y nos pondremos en contacto a la brevedad."},Q=()=>{const[n,c]=l.useState(!1),r=()=>{c(!n)};return e.jsxs(e.Fragment,{children:[e.jsx(g,{isOpen:n,toggle:r}),e.jsx(h,{toggle:r}),e.jsx(v,{}),e.jsx(y,{...k}),e.jsx(b,{})]})};export{Q as default};
