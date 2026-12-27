import{_ as e,a,d,i,l,n,o,t,v as c,y as r}from"./scene-BV3p6Jts.js";var u=r(),s=c(),f=e(),{opening:p,parts:m}=function(e){let[a=``,...d]=e.replace(/\r\n/g,`
`).replace(/^\s*# .*\n/,``).split(/^## /m),i=d.map(e=>{let a=e.indexOf(`
`),d=e.slice(0,a).trim();return{id:d.toLowerCase().replace(/^\d+\.\s*/,``).replace(/[^a-z]+/g,`-`),title:d,text:e.slice(a).trim()}});return{opening:a.trim(),parts:i}}(`# Deskline Terms and Conditions\r
\r
Last updated: 27 December 2026\r
\r
Copyright (c) 2026 HK-9. All rights reserved.\r
\r
These terms cover the Deskline app and everything supplied with it. By installing or using Deskline, you agree to them. If you do not agree, do not install or use it.\r
\r
## 1. What you may do\r
\r
Deskline is free of charge. You may install and use it on any number of devices, for personal or business use. It is licensed to you, not sold.\r
\r
## 2. What you may not do\r
\r
You may not, and may not help anyone else to:\r
\r
- **reverse engineer, decompile or disassemble Deskline**, or otherwise try to obtain its source code, internal design or methods;\r
- modify Deskline, or make works based on it;\r
- copy or extract its code, artwork or other parts for use elsewhere;\r
- sell, rent, sublicense or redistribute it, or include it in another product, without written permission. Sharing a link to the official download is fine;\r
- remove or change any copyright or other notice;\r
- use the Deskline name or logo for another product, or in a way that suggests we endorse it.\r
\r
These limits do not apply where the law gives you a right that a contract cannot take away.\r
\r
## 3. Source code\r
\r
Deskline's source code is private and is not licensed to you. Access to it, by any route, does not give you permission to use, copy or share it.\r
\r
## 4. Third-party components\r
\r
Deskline includes components made by others. Those stay under their own licences, and nothing here limits your rights under them.\r
\r
## 5. Donations\r
\r
Donations are voluntary and support development. They do not buy a licence, features, support or a share in the project. They are not refundable unless the law requires it.\r
\r
## 6. No warranty\r
\r
Deskline is provided "as is", without warranties of any kind, as far as the law allows. We do not promise that it will be free of errors, work with every version of Windows, or stay available.\r
\r
## 7. Liability\r
\r
As far as the law allows, we are not liable for any loss or damage that comes from using Deskline or being unable to use it, including lost data, lost profit and indirect loss.\r
\r
## 8. Ending these terms\r
\r
Your permission to use Deskline ends if you break these terms. You must then stop using it and delete your copies. You can end the terms yourself at any time by uninstalling Deskline.\r
\r
## 9. Changes\r
\r
Deskline can download and install new versions of itself. You can switch this off when installing and in Settings.\r
\r
New versions may come with updated terms. The terms supplied with a version are the ones that apply to it.\r
`);a(),s.createRoot(document.getElementById(`root`)).render(f.jsx(u.StrictMode,{children:f.jsx(function(){return o(),u.useEffect(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView(),[]),f.jsxs(f.Fragment,{children:[f.jsx(`a`,{className:`skip`,href:`#text`,children:`Skip to the terms`}),f.jsxs(`header`,{className:`terms-sky`,children:[f.jsx(n,{}),f.jsxs(`div`,{className:`wide`,children:[f.jsx(`a`,{className:`terms-home`,href:l,children:`Deskline`}),f.jsxs(`h1`,{children:[`Terms and `,f.jsx(`span`,{children:`conditions`})]})]}),f.jsx(i,{})]}),f.jsxs(`main`,{className:`wide terms-page`,children:[f.jsxs(`nav`,{"aria-label":`Parts of the terms`,children:[f.jsx(`ol`,{children:m.map(e=>f.jsx(`li`,{children:f.jsx(`a`,{href:`#${e.id}`,children:e.title})},e.id))}),f.jsx(`button`,{type:`button`,className:`button`,onClick:()=>print(),children:`Print or save as PDF`})]}),f.jsxs(`article`,{id:`text`,tabIndex:-1,children:[f.jsx(t,{children:p}),m.map(e=>f.jsxs(`section`,{"aria-labelledby":e.id,children:[f.jsx(`h2`,{id:e.id,children:e.title}),f.jsx(t,{children:e.text})]},e.id)),f.jsxs(`p`,{className:`terms-end`,children:[`The setup shows these terms too, and goes on once you accept them. `,f.jsx(`a`,{href:l,children:`Back to Deskline`}),` or`,` `,f.jsx(`a`,{href:d,children:`see the latest version on GitHub`}),`.`]})]})]})]})},{})}));