import{j as t}from"./jsx-runtime-BjG_zV1W.js";import{r as f}from"./index-BVaTkfsr.js";import{R as z}from"./index-BqWt56HC.js";import{a as v}from"./index-BRwMcuml.js";import{T as n,L as S}from"./Table.constants-Cz2cIRdn.js";import{T as d}from"./TooltipPopover-B-yU32mz.js";import{c as B,I as O}from"./InlineTooltipIconButton-CJmi-Vm_.js";import{S as M}from"./Select-BQ4xgJBR.js";import{T as j}from"./Tabs-CyyIrNAv.js";const E=v.div`
  @supports (container-type: inline-size) {
    container-type: inline-size;
  }
`,H=v.div`
  display: block;

  @supports (container-type: inline-size) {
    @container (min-width: ${({$minWidth:i})=>i}px) {
      display: none;
    }
  }
`,G=v.div`
  display: none;

  @supports (container-type: inline-size) {
    @container (min-width: ${({$minWidth:i})=>i}px) {
      display: block;
    }
  }
`;function V(i){const{standardLayout:l,headers:s,rows:e,testID:a}=i;return t.jsxs(n,{layout:l,testID:`${a}-standard`,children:[t.jsx(n.Thead,{children:t.jsx(n.Tr,{"data-testid":`${a}-standard-row`,children:s.map((o,c)=>t.jsxs(n.Th,{align:o.align,"data-testid":`${a}-standard-header`,children:[o.tooltip&&t.jsx(d,{children:t.jsxs(d.Trigger,{children:[t.jsx(B,{"aria-label":`${o.text} tooltip`}),t.jsx(d.Content,{children:o.tooltip})]})}),o.text]},c))})}),t.jsx(n.Tbody,{children:e.map((o,c)=>t.jsx(n.Tr,{"data-testid":`${a}-standard-row`,children:o.map((y,p)=>{var h;return t.jsx(n.Td,{align:(h=s[p])==null?void 0:h.align,"data-testid":`${a}-standard-data`,children:y.text},p)})},c))})]})}function F(i){var w;const{compactLayout:l,headers:s,rows:e,testID:a}=i,o=f.useMemo(()=>z.getSelectItems(e),[e]),[c,y]=f.useState(()=>{var r;return(r=o[0])==null?void 0:r.id}),p=(e==null?void 0:e.length)===1,h=s[0],I=(w=o.find(r=>r.id===c))==null?void 0:w.title,R=I&&e.find(r=>r[0].text===I)||e[0];return t.jsxs(n,{layout:l,testID:`${a}-compact`,children:[t.jsx(n.Thead,{children:t.jsx(n.Tr,{children:!p&&t.jsx(n.Th,{align:"left",colSpan:2,children:t.jsx(M,{labelProps:{label:h.text},items:o,value:c,onChange:y})})})}),t.jsx(n.Tbody,{children:s.map((r,T)=>!p&&T===0?null:t.jsxs(n.Tr,{"data-testid":`${a}-compact-row`,children:[t.jsxs(n.Th,{align:"left","data-testid":`${a}-compact-header`,children:[r.text,r.tooltip&&t.jsx(d,{children:t.jsxs(d.Trigger,{children:[t.jsx(O,{"aria-label":`${r.text} tooltip`}),t.jsx(d.Content,{children:r.tooltip})]})})]}),R[T]&&t.jsx(n.Td,{"data-testid":`${a}-compact-data`,children:R[T].text})]},T))})]})}function b(i){const{minWidth:l,testID:s="responsive-table",...e}=i,{headers:a,rows:o}=e;return z.isDataValid(a,o)?t.jsxs(E,{"data-testid":s,children:[t.jsx(H,{$minWidth:l,children:t.jsx(F,{...e,testID:s})}),t.jsx(G,{$minWidth:l,children:t.jsx(V,{...e,testID:s})})]}):(console.warn("Invalid responsive table data"),null)}b.displayName="ResponsiveTable";const g={minWidth:650,headers:[{text:"Loan amount",align:"right"},{text:"Interest rate",tooltip:"Additional information"},{text:"APR variable",tooltip:"Additional information"},{text:"Repayment term"},{text:"Monthly repayment"},{text:"Cost of credit"}],rows:[[{text:"€8,000"},{text:"8.25%"},{text:"8.5%"},{text:"60 months"},{text:"€162.95"},{text:"€1,777.00"}],[{text:"€15,000"},{text:"7.3%"},{text:"7.5%"},{text:"60 months"},{text:"€298.83"},{text:"€2,929.80"}],[{text:"€20,000"},{text:"6.6%"},{text:"6.8%"},{text:"60 months"},{text:"€391.92"},{text:"€3,515.20"}],[{text:"€40,000"},{text:"6.6%"},{text:"6.8%"},{text:"60 months"},{text:"€783.85"},{text:"€7,031.00"}]]},N={minWidth:750,headers:[{text:"Loan amount"},{text:"Interest rate",tooltip:"Additional information"},{text:"APR (Annual Percentage Rate)",tooltip:"Additional information"},{text:"Sample loan amount"},{text:"Loan term",tooltip:"Additional information"},{text:"Monthly repayment"},{text:"Cost of credit"}],rows:[[{text:"€2,000 – €9,999"},{text:"8.25%"},{text:"8.5%"},{text:"€8,000"},{text:"5 years"},{text:"€162.95"},{text:"€1,777.00"}],[{text:"€10,000 – €19,999"},{text:"7.3%"},{text:"7.5%"},{text:"€15,000"},{text:"5 years"},{text:"€298.83"},{text:"€2,929.800"}],[{text:"€20,000 – €39,999"},{text:"6.6%"},{text:"6.8%"},{text:"€20,000"},{text:"5 years"},{text:"€391.92"},{text:"€3,515.20"}],[{text:"€40,000 – €65,000"},{text:"6.6%"},{text:"6.8%"},{text:"€40,000"},{text:"5 years"},{text:"€783.85"},{text:"€7,031.00"}]]},U={title:"Components/Data Display/ResponsiveTable",component:b,argTypes:{minWidth:{control:"number",description:"The minimum width of the container, in pixels, needed to display the table in full."},compactLayout:{control:{type:"select"},options:S},standardLayout:{control:{type:"select"},options:S}},args:{minWidth:650,compactLayout:"auto",standardLayout:"auto"}},x={args:{...g}},m={args:{...g,rows:[g.rows[0]]}},u={argTypes:{compactLayout:{control:{disable:!0}},standardLayout:{control:{disable:!0}}},render:function(){const[l,s]=f.useState("car-loan");function e(a){s(a)}return t.jsx(t.Fragment,{children:t.jsxs(j,{items:[{id:"car-loan",label:"Car loan",panel:t.jsx(b,{...g})},{id:"green-car-loan",label:"Green car loan",panel:t.jsx(b,{...N})}],activeItemId:l,mobileHeading:"Tab group title",onChange:e,withPadding:!1,children:[t.jsx(j.Items,{}),t.jsx(j.Panels,{})]})})}};var P,C,L;x.parameters={...x.parameters,docs:{...(P=x.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    ...mockResponsiveTable01Props
  }
}`,...(L=(C=x.parameters)==null?void 0:C.docs)==null?void 0:L.source}}};var $,A,W;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...mockResponsiveTable01Props,
    rows: [mockResponsiveTable01Props.rows[0]]
  }
}`,...(W=(A=m.parameters)==null?void 0:A.docs)==null?void 0:W.source}}};var k,D,_;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  argTypes: {
    compactLayout: {
      control: {
        disable: true
      }
    },
    standardLayout: {
      control: {
        disable: true
      }
    }
  },
  render: function Render() {
    const [activeItemId, setActiveItemId] = useState("car-loan");
    function handleChange(activeItemId: string) {
      setActiveItemId(activeItemId);
    }
    return <>
        <Tabs items={[{
        id: "car-loan",
        label: "Car loan",
        panel: <ResponsiveTable {...mockResponsiveTable01Props} />
      }, {
        id: "green-car-loan",
        label: "Green car loan",
        panel: <ResponsiveTable {...mockResponsiveTable02Props} />
      }]} activeItemId={activeItemId} mobileHeading="Tab group title" onChange={handleChange} withPadding={false}>
          <Tabs.Items />
          <Tabs.Panels />
        </Tabs>
      </>;
  }
}`,...(_=(D=u.parameters)==null?void 0:D.docs)==null?void 0:_.source}}};const Y=["Basic","SingleRow","WithTabs"],at=Object.freeze(Object.defineProperty({__proto__:null,Basic:x,SingleRow:m,WithTabs:u,__namedExportsOrder:Y,default:U},Symbol.toStringTag,{value:"Module"}));export{x as B,at as R,m as S,u as W};
