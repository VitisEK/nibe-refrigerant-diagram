(function(){
  class NibeRefrigerantDiagram extends HTMLElement {
    setConfig(config) {
      this.config=config;
      if (!this.shadowRoot) this.attachShadow({mode:"open"});
      this.draw();
    }
    set hass(hass) {
      this._hass=hass;
      if(this.config) this.draw();
    }
    getCardSize(){return 7;}
    getGridOptions(){return {columns:12,rows:7,min_columns:6,min_rows:5};}
    draw(){
      if(!this.shadowRoot || !this.config) return;
      const e=this.config.entities||{}, states=this._hass?.states||{};
      const raw=k=>states[e[k]]?.state;
      const num=k=>{const v=raw(k);return v===undefined||v===null||v===""||!Number.isFinite(Number(v))?null:Number(v)};
      const fmt=(k,u="",dec=1)=>{const n=num(k);return n===null?"—":new Intl.NumberFormat("cs-CZ",{minimumFractionDigits:dec,maximumFractionDigits:dec}).format(n)+(u?" "+u:"")};
      const mode=raw("mode"), def=raw("defrost"), reversed=mode==="cooling"||["on","active","defrost","true","1"].includes(def);
      const running=num("frequency")!==null&&num("frequency")>0;
      const knownHeating=["heating","hot_water"].includes(mode)&&!reversed;
      const status=reversed?(mode==="cooling"&&!["on","active","defrost","true","1"].includes(def)?"Chlazení":"Odmrazování"):!running?"Kompresor stojí":mode==="hot_water"?"Ohřev TUV":mode==="heating"?"Vytápění":"Kompresor běží";
      const water="Voda "+fmt("return","",1)+" → "+fmt("supply","°C",1);
      const air="Vzduch "+fmt("air","°C",1);
      const evaporatorSub=knownHeating?air:reversed?water:"Nízkotlaká strana";
      const condenserSub=knownHeating?water:reversed?air:"Vysokotlaká strana";
      const signature=JSON.stringify([status,running,reversed,...Object.keys(e).map(k=>raw(k))]);
      if(this.signature===signature&&this.shadowRoot.firstChild)return;
      this.signature=signature;
      this.shadowRoot.innerHTML=`
      <style>
        :host{display:block;color:var(--primary-text-color);font-family:var(--paper-font-body1_-_font-family,Roboto,Arial,sans-serif)}
        ha-card{padding:16px 14px 12px;box-sizing:border-box;overflow:hidden}
        header{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 4px 8px}
        h2{font-size:clamp(16px,2.1vw,20px);line-height:1.3;margin:0;font-weight:600}
        .status{font-size:12px;padding:5px 10px;border-radius:20px;white-space:nowrap;background:var(--secondary-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color)}
        .status.active{color:var(--success-color,#65bd78)}
        svg{display:block;width:100%;height:auto;max-height:490px}
        svg text{font-family:inherit;text-anchor:middle;fill:var(--primary-text-color);font-variant-numeric:tabular-nums}
        .label{font-weight:600;font-size:19px}.metric{font-size:24px;font-weight:600}.sub{font-size:16px;fill:var(--secondary-text-color)}.pipevalue{font-size:20px;font-weight:600}.pipehint{font-size:13px;fill:var(--secondary-text-color)}.cold{fill:#4b9dff}.hot{fill:#f16b64}
        .component{fill:var(--secondary-background-color);stroke:var(--divider-color,#65717c);stroke-width:1.6}.component.coldbox{stroke:#4b9dff}.component.hotbox{stroke:#f16b64}
        .pipe{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}.legend{margin:8px 4px 0;display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:var(--secondary-text-color)}.legend span{display:inline-flex;align-items:center;gap:5px}.dot{display:inline-block;width:10px;height:10px;border-radius:3px}.note{font-size:12px;line-height:1.45;color:var(--secondary-text-color);margin:8px 4px 0}
        .interactive{cursor:pointer;outline:none}.interactive:focus-visible .component{stroke:var(--primary-color);stroke-width:3}
      </style>
      <ha-card>
        <header><h2>Chladivový okruh</h2><span class="status ${running?"active":""}">${status}</span></header>
        <svg viewBox="0 0 640 426" role="img" aria-label="Schéma chladivového okruhu NIBE">
          <defs><marker id="coldArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L8 4 L0 8 Z" fill="${running?"#4b9dff":"#929aa6"}"/></marker><marker id="hotArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L8 4 L0 8 Z" fill="${running?"#f16b64":"#929aa6"}"/></marker></defs>
          <g opacity="${running?1:0.65}">
            <path class="pipe" stroke="${running?"#4b9dff":"#929aa6"}" d="M111 173 V70 H211" marker-end="${running?"url(#coldArrow)":"none"}"/>
            <path class="pipe" stroke="${running?"#f16b64":"#929aa6"}" d="M429 70 H529 V164" marker-end="${running?"url(#hotArrow)":"none"}"/>
            <path class="pipe" stroke="${running?"#f16b64":"#929aa6"}" d="M529 281 V375 H439" marker-end="${running?"url(#hotArrow)":"none"}"/>
            <path class="pipe" stroke="${running?"#4b9dff":"#929aa6"}" d="M211 375 H111 V290" marker-end="${running?"url(#coldArrow)":"none"}"/>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="Kompresor" data-key="frequency">
            <rect class="component" x="211" y="24" width="218" height="90" rx="13"/>
            <text class="label" x="320" y="52">Kompresor</text>
            <text class="metric" x="320" y="82">${fmt("frequency","Hz",0)} · ${fmt("current","A")}</text>
            <text class="sub" x="320" y="103">Skutečná frekvence a proud</text>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="Teplota výparníku" data-key="evap">
            <rect class="component coldbox" x="12" y="173" width="198" height="108" rx="13"/>
            <text class="label" x="111" y="201">Výparník</text>
            <text class="metric cold" x="111" y="234">${fmt("evap","°C")}</text>
            <text class="sub" x="111" y="258">${evaporatorSub}</text>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="Teplota kondenzace" data-key="cond">
            <rect class="component hotbox" x="430" y="173" width="198" height="108" rx="13"/>
            <text class="label" x="529" y="201">Kondenzátor</text>
            <text class="metric hot" x="529" y="234">${fmt("cond","°C")}</text>
            <text class="sub" x="529" y="258">${condenserSub}</text>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="Expanzní ventil" data-key="eev">
            <rect class="component" x="211" y="335" width="218" height="80" rx="13"/>
            <text class="label" x="320" y="365">Expanzní ventil</text>
            <text class="metric" x="320" y="395">EEV: ${fmt("eev","",0)}</text>
          </g>
          <text class="pipehint" x="111" y="35">Sání BT17</text><text class="pipevalue cold" x="111" y="57">${fmt("suction","°C")}</text>
          <text class="pipehint" x="529" y="35">Horký plyn BT14</text><text class="pipevalue hot" x="529" y="57">${fmt("hotgas","°C")}</text>
          <text class="pipevalue hot" x="481" y="131">${fmt("high","bar")}</text><text class="pipehint" x="481" y="148">BP9</text>
          <text class="pipevalue cold" x="161" y="317">${fmt("low","bar")}</text><text class="pipehint" x="161" y="334">BP8</text>
          <text class="pipevalue hot" x="481" y="317">${fmt("liquid","°C")}</text><text class="pipehint" x="481" y="334">Kapalina BT15</text>
          <g class="interactive" data-key="superheat" role="button" tabindex="0" aria-label="Přehřátí">
            <text class="label" x="320" y="203">Přehřátí</text>
            <text class="metric" style="font-size:31px" x="320" y="241">${fmt("superheat","K")}</text>
            <text class="sub" x="320" y="264">Cíl ${fmt("superheat_set","K")}</text>
          </g>
        </svg>
        <div class="legend"><span><i class="dot" style="background:#4b9dff"></i>Nízký tlak</span><span><i class="dot" style="background:#f16b64"></i>Vysoký tlak</span></div>
        <p class="note">${reversed?"Reverzní provoz: při obrácení cyklu se role vzduchového a vodního výměníku vymění. Údaje zůstávají živé.":"Teploty vypařování a kondenzace jsou saturační teploty reportované NIBE z BP8/BP9. Schéma je funkční, nikoli servisní výkres."}</p>
      </ha-card>`;
      const activate=event=>{const g=event.target.closest("[data-key]");if(!g)return;const id=e[g.dataset.key];if(id)this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:id},bubbles:true,composed:true}));};
      this.shadowRoot.querySelector("svg").addEventListener("click",activate);
      this.shadowRoot.querySelector("svg").addEventListener("keydown",ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();activate(ev);}});
    }
  }
  if(!customElements.get("nibe-refrigerant-diagram"))customElements.define("nibe-refrigerant-diagram",NibeRefrigerantDiagram);
  window.customCards=window.customCards||[];
  if(!window.customCards.some(card=>card.type==="nibe-refrigerant-diagram"))window.customCards.push({type:"nibe-refrigerant-diagram",name:"NIBE – chladivový okruh",description:"Živé schéma teplot a tlaků NIBE",preview:false});
})();