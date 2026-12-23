(function(){
  const I18N={
  "en": {
    "title": "Refrigerant circuit",
    "cooling": "Cooling",
    "defrost": "Defrosting",
    "stopped": "Compressor stopped",
    "heating": "Heating",
    "hot_water": "Hot water",
    "running": "Compressor running",
    "water": "Water",
    "air": "Air",
    "lowSide": "Low-pressure side",
    "highSide": "High-pressure side",
    "compressor": "Compressor",
    "compressorSub": "Frequency and current",
    "evaporator": "Evaporator",
    "condenser": "Condenser",
    "valve": "Expansion valve",
    "suction": "Suction BT17",
    "hotgas": "Discharge BT14",
    "liquid": "Liquid BT15",
    "superheat": "Superheat",
    "target": "Target",
    "low": "Low pressure",
    "high": "High pressure",
    "reverse": "Reverse operation: the air and water heat exchangers swap roles.",
    "note": "Saturation temperatures are reported by NIBE. Schematic illustration, not a service drawing.",
    "language": "Language",
    "auto": "Automatic (Home Assistant)",
    "editor": "Sensor mapping",
    "help": "Select the entities from your heat pump. Missing values are shown as a dash.",
    "discover": "Detect NIBE REST entities",
    "mode": "Operating priority",
    "def": "Defrost status",
    "frequency": "Compressor frequency (Hz)",
    "current": "Compressor current (A)",
    "evap": "Evaporating temperature (°C)",
    "cond": "Condensing temperature (°C)",
    "suctionField": "Suction gas temperature (BT17)",
    "hotgasField": "Discharge gas temperature (BT14)",
    "liquidField": "Liquid line temperature (BT15)",
    "lowField": "Low pressure (BP8, bar)",
    "highField": "High pressure (BP9, bar)",
    "eev": "Expansion valve opening (raw)",
    "superheatField": "Actual superheat (K)",
    "superheat_set": "Target superheat (K)",
    "airField": "Outdoor air temperature (BT28)",
    "return": "Water return (BT3)",
    "supply": "Water supply (BT12)"
  },
  "de": {
    "title": "Kältekreislauf",
    "cooling": "Kühlen",
    "defrost": "Abtauen",
    "stopped": "Verdichter steht",
    "heating": "Heizen",
    "hot_water": "Warmwasser",
    "running": "Verdichter läuft",
    "water": "Wasser",
    "air": "Luft",
    "lowSide": "Niederdruckseite",
    "highSide": "Hochdruckseite",
    "compressor": "Verdichter",
    "compressorSub": "Frequenz und Strom",
    "evaporator": "Verdampfer",
    "condenser": "Verflüssiger",
    "valve": "Expansionsventil",
    "suction": "Sauggas BT17",
    "hotgas": "Heißgas BT14",
    "liquid": "Flüssigkeit BT15",
    "superheat": "Überhitzung",
    "target": "Soll",
    "low": "Niederdruck",
    "high": "Hochdruck",
    "reverse": "Umkehrbetrieb: Luft- und Wasserwärmetauscher tauschen ihre Rollen.",
    "note": "Sättigungstemperaturen werden von NIBE gemeldet. Funktionsschema, kein Serviceplan.",
    "language": "Sprache",
    "auto": "Automatisch (Home Assistant)",
    "editor": "Sensorzuordnung",
    "help": "Wähle die Entitäten der Wärmepumpe. Fehlende Werte werden als Strich angezeigt.",
    "discover": "NIBE-REST-Entitäten erkennen",
    "mode": "Betriebspriorität",
    "def": "Abtaustatus",
    "frequency": "Verdichterfrequenz (Hz)",
    "current": "Verdichterstrom (A)",
    "evap": "Verdampfungstemperatur (°C)",
    "cond": "Verflüssigungstemperatur (°C)",
    "suctionField": "Sauggastemperatur (BT17)",
    "hotgasField": "Heißgastemperatur (BT14)",
    "liquidField": "Flüssigkeitstemperatur (BT15)",
    "lowField": "Niederdruck (BP8, bar)",
    "highField": "Hochdruck (BP9, bar)",
    "eev": "Expansionsventilöffnung (Rohwert)",
    "superheatField": "Ist-Überhitzung (K)",
    "superheat_set": "Soll-Überhitzung (K)",
    "airField": "Außenlufttemperatur (BT28)",
    "return": "Wasserrücklauf (BT3)",
    "supply": "Wasservorlauf (BT12)"
  },
  "cs": {
    "title": "Chladivový okruh",
    "cooling": "Chlazení",
    "defrost": "Odmrazování",
    "stopped": "Kompresor stojí",
    "heating": "Vytápění",
    "hot_water": "Ohřev TUV",
    "running": "Kompresor běží",
    "water": "Voda",
    "air": "Vzduch",
    "lowSide": "Nízkotlaká strana",
    "highSide": "Vysokotlaká strana",
    "compressor": "Kompresor",
    "compressorSub": "Frekvence a proud",
    "evaporator": "Výparník",
    "condenser": "Kondenzátor",
    "valve": "Expanzní ventil",
    "suction": "Sání BT17",
    "hotgas": "Horký plyn BT14",
    "liquid": "Kapalina BT15",
    "superheat": "Přehřátí",
    "target": "Cíl",
    "low": "Nízký tlak",
    "high": "Vysoký tlak",
    "reverse": "Reverzní provoz: role vzduchového a vodního výměníku se vymění.",
    "note": "Saturační teploty reportuje NIBE. Funkční schéma, nikoli servisní výkres.",
    "language": "Jazyk",
    "auto": "Automaticky (Home Assistant)",
    "editor": "Přiřazení senzorů",
    "help": "Vyber entity tepelného čerpadla. Chybějící hodnoty se zobrazí jako pomlčka.",
    "discover": "Rozpoznat entity NIBE REST",
    "mode": "Provozní priorita",
    "def": "Stav odmrazování",
    "frequency": "Frekvence kompresoru (Hz)",
    "current": "Proud kompresoru (A)",
    "evap": "Teplota vypařování (°C)",
    "cond": "Teplota kondenzace (°C)",
    "suctionField": "Teplota sání (BT17)",
    "hotgasField": "Teplota horkého plynu (BT14)",
    "liquidField": "Teplota kapaliny (BT15)",
    "lowField": "Nízký tlak (BP8, bar)",
    "highField": "Vysoký tlak (BP9, bar)",
    "eev": "Otevření expanzního ventilu (hodnota registru)",
    "superheatField": "Skutečné přehřátí (K)",
    "superheat_set": "Cílové přehřátí (K)",
    "airField": "Teplota venkovního vzduchu (BT28)",
    "return": "Vstupní voda (BT3)",
    "supply": "Výstupní voda (BT12)"
  }
};
  const DEFAULTS={
  "mode": "sensor.nibe_api_operating_priority",
  "defrost": "sensor.nibe_api_defrost_status_eb101",
  "frequency": "sensor.nibe_api_compressor_frequency_eb101",
  "current": "sensor.nibe_api_compressor_current_eb101_ep14",
  "evap": "sensor.nibe_api_low_pressure_dew_point_eb101_bp8",
  "cond": "sensor.nibe_api_high_pressure_dew_point_eb101_bp9",
  "suction": "sensor.nibe_api_suction_gas_temperature_eb101_bt17",
  "hotgas": "sensor.nibe_api_hot_gas_temperature_eb101_bt14",
  "liquid": "sensor.nibe_api_liquid_line_temperature_eb101_bt15",
  "low": "sensor.nibe_api_low_pressure_eb101_bp8",
  "high": "sensor.nibe_api_high_pressure_eb101_bp9",
  "eev": "sensor.nibe_api_eev_opening_degree_eb101",
  "superheat": "sensor.nibe_api_eev_superheat_eb101",
  "superheat_set": "sensor.nibe_api_eev_superheat_reference_eb101",
  "air": "sensor.nibe_api_heat_pump_outdoor_temperature_eb101_bt28",
  "return": "sensor.nibe_api_heat_pump_return_temperature_eb101_bt3",
  "supply": "sensor.nibe_api_condenser_supply_temperature_eb101_bt12"
};
  const FIELDS=[["mode","mode"],["defrost","def"],["frequency","frequency"],["current","current"],["evap","evap"],["cond","cond"],["suction","suctionField"],["hotgas","hotgasField"],["liquid","liquidField"],["low","lowField"],["high","highField"],["eev","eev"],["superheat","superheatField"],["superheat_set","superheat_set"],["air","airField"],["return","return"],["supply","supply"]];
  const language=(config,hass)=>{const wanted=typeof config?.language==="string"?config.language:"auto";const key=(wanted&&wanted!=="auto"?wanted:hass?.language||"en").toLowerCase().split(/[-_]/)[0];return I18N[key]?key:"en";};
  const detect=hass=>Object.fromEntries(Object.entries(DEFAULTS).filter(([,id])=>hass?.states?.[id]));
  class NibeRefrigerantDiagram extends HTMLElement {
    static getConfigElement(){return document.createElement("nibe-refrigerant-diagram-editor");}
    static getStubConfig(hass){return {language:"auto",entities:detect(hass)};}
    setConfig(config) {
      this.config=config; this.signature=null;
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
      const e=this.config.entities||{}, states=this._hass?.states||{}, lang=language(this.config,this._hass), t=I18N[lang];
      const raw=k=>states[e[k]]?.state;
      const num=k=>{const v=raw(k);return v===undefined||v===null||v===""||!Number.isFinite(Number(v))?null:Number(v)};
      const fmt=(k,u="",dec=1)=>{const n=num(k);return n===null?"—":new Intl.NumberFormat(lang,{minimumFractionDigits:dec,maximumFractionDigits:dec}).format(n)+(u?" "+u:"")};
      const mode=raw("mode"), def=raw("defrost"), reversed=mode==="cooling"||["on","active","defrost","true","1"].includes(def);
      const running=num("frequency")!==null&&num("frequency")>0;
      const knownHeating=["heating","hot_water"].includes(mode)&&!reversed;
      const status=reversed?(mode==="cooling"&&!["on","active","defrost","true","1"].includes(def)?t.cooling:t.defrost):!running?t.stopped:mode==="hot_water"?t.hot_water:mode==="heating"?t.heating:t.running;
      const water=t.water+" "+fmt("return","",1)+" → "+fmt("supply","°C",1);
      const air=t.air+" "+fmt("air","°C",1);
      const evaporatorSub=knownHeating?air:reversed?water:t.lowSide;
      const condenserSub=knownHeating?water:reversed?air:t.highSide;
      const signature=JSON.stringify([lang,status,running,reversed,...Object.keys(e).map(k=>raw(k))]);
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
        <header><h2>${t.title}</h2><span class="status ${running?"active":""}">${status}</span></header>
        <svg viewBox="0 0 640 426" role="group" aria-label="NIBE ${t.title}">
          <defs><marker id="coldArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L8 4 L0 8 Z" fill="${running?"#4b9dff":"#929aa6"}"/></marker><marker id="hotArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth"><path d="M0 0 L8 4 L0 8 Z" fill="${running?"#f16b64":"#929aa6"}"/></marker></defs>
          <g opacity="${running?1:0.65}">
            <path class="pipe" stroke="${running?"#4b9dff":"#929aa6"}" d="M111 173 V70 H211" marker-end="${running?"url(#coldArrow)":"none"}"/>
            <path class="pipe" stroke="${running?"#f16b64":"#929aa6"}" d="M429 70 H529 V164" marker-end="${running?"url(#hotArrow)":"none"}"/>
            <path class="pipe" stroke="${running?"#f16b64":"#929aa6"}" d="M529 281 V375 H439" marker-end="${running?"url(#hotArrow)":"none"}"/>
            <path class="pipe" stroke="${running?"#4b9dff":"#929aa6"}" d="M211 375 H111 V290" marker-end="${running?"url(#coldArrow)":"none"}"/>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="${t.compressor}" data-key="frequency">
            <rect class="component" x="211" y="24" width="218" height="90" rx="13"/>
            <text class="label" x="320" y="52">${t.compressor}</text>
            <text class="metric" x="320" y="82">${fmt("frequency","Hz",0)} · ${fmt("current","A")}</text>
            <text class="sub" x="320" y="103">${t.compressorSub}</text>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="${t.evap}" data-key="evap">
            <rect class="component coldbox" x="12" y="173" width="198" height="108" rx="13"/>
            <text class="label" x="111" y="201">${t.evaporator}</text>
            <text class="metric cold" x="111" y="234">${fmt("evap","°C")}</text>
            <text class="sub" x="111" y="258">${evaporatorSub}</text>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="${t.cond}" data-key="cond">
            <rect class="component hotbox" x="430" y="173" width="198" height="108" rx="13"/>
            <text class="label" x="529" y="201">${t.condenser}</text>
            <text class="metric hot" x="529" y="234">${fmt("cond","°C")}</text>
            <text class="sub" x="529" y="258">${condenserSub}</text>
          </g>
          <g class="interactive" tabindex="0" role="button" aria-label="${t.valve}" data-key="eev">
            <rect class="component" x="211" y="335" width="218" height="80" rx="13"/>
            <text class="label" x="320" y="365">${t.valve}</text>
            <text class="metric" x="320" y="395">EEV: ${fmt("eev","",0)}</text>
          </g>
          <text class="pipehint" x="111" y="35">${t.suction}</text><text class="pipevalue cold" x="111" y="57">${fmt("suction","°C")}</text>
          <text class="pipehint" x="529" y="35">${t.hotgas}</text><text class="pipevalue hot" x="529" y="57">${fmt("hotgas","°C")}</text>
          <text class="pipevalue hot" x="481" y="131">${fmt("high","bar")}</text><text class="pipehint" x="481" y="148">BP9</text>
          <text class="pipevalue cold" x="161" y="317">${fmt("low","bar")}</text><text class="pipehint" x="161" y="334">BP8</text>
          <text class="pipevalue hot" x="481" y="317">${fmt("liquid","°C")}</text><text class="pipehint" x="481" y="334">${t.liquid}</text>
          <g class="interactive" data-key="superheat" role="button" tabindex="0" aria-label="${t.superheat}">
            <text class="label" x="320" y="203">${t.superheat}</text>
            <text class="metric" style="font-size:31px" x="320" y="241">${fmt("superheat","K")}</text>
            <text class="sub" x="320" y="264">${t.target} ${fmt("superheat_set","K")}</text>
          </g>
        </svg>
        <div class="legend"><span><i class="dot" style="background:#4b9dff"></i>${t.low}</span><span><i class="dot" style="background:#f16b64"></i>${t.high}</span></div>
        <p class="note">${reversed?t.reverse:t.note}</p>
      </ha-card>`;
      const activate=event=>{const g=event.target.closest("[data-key]");if(!g)return;const id=e[g.dataset.key];if(id)this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:id},bubbles:true,composed:true}));};
      this.shadowRoot.querySelector("svg").addEventListener("click",activate);
      this.shadowRoot.querySelector("svg").addEventListener("keydown",ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();activate(ev);}});
    }
  }
  class NibeRefrigerantDiagramEditor extends HTMLElement {
    constructor(){super();this.attachShadow({mode:"open"});this._config={entities:{}};}
    setConfig(config){this._config={...config,entities:{...config.entities}};this.update();}
    set hass(value){this._hass=value;this.update();}
    emit(config){this._config=config;this.update();this.dispatchEvent(new CustomEvent("config-changed",{detail:{config},bubbles:true,composed:true}));}
    update(){
      if(!this._hass)return;
      const lang=language(this._config,this._hass),t=I18N[lang];
      if(this._language!==lang||!this.shadowRoot.firstChild){
        this._language=lang;
        this.shadowRoot.innerHTML=`<style>:host{display:block;color:var(--primary-text-color)}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;margin-top:16px}label{display:grid;gap:6px}select,button,input{min-width:0;box-sizing:border-box;font:inherit;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:8px;padding:10px}button{cursor:pointer;color:var(--primary-color)}h3{margin:16px 0 4px}p{color:var(--secondary-text-color);font-size:14px;margin:6px 0 12px}ha-selector{display:block;min-width:0}</style><label><span>${t.language}</span><select id="lang"><option value="auto">${t.auto}</option><option value="en">English</option><option value="de">Deutsch</option><option value="cs">Čeština</option></select></label><h3>${t.editor}</h3><p>${t.help}</p><button id="detect" type="button">${t.discover}</button><div class="fields"></div>`;
        this.shadowRoot.getElementById("lang").addEventListener("change",ev=>this.emit({...this._config,language:ev.target.value}));
        this.shadowRoot.getElementById("detect").addEventListener("click",()=>this.emit({...this._config,entities:{...detect(this._hass),...this._config.entities}}));
        const container=this.shadowRoot.querySelector(".fields");
        if(!customElements.get("ha-selector")){const list=document.createElement("datalist");list.id="entities-list";for(const id of Object.keys(this._hass.states||{}).sort()){const opt=document.createElement("option");opt.value=id;opt.label=this._hass.states[id].attributes?.friendly_name||id;list.appendChild(opt);}this.shadowRoot.appendChild(list);}
        for(const [key,label] of FIELDS){
          const change=value=>{if((value||"")===(this._config.entities?.[key]||""))return;const entities={...this._config.entities};if(value)entities[key]=value;else delete entities[key];this.emit({...this._config,entities});};
          if(customElements.get("ha-selector")){
            const selector=document.createElement("ha-selector");selector.dataset.key=key;selector.selector={entity:{}};selector.label=t[label];selector.required=false;
            selector.addEventListener("value-changed",ev=>{ev.stopPropagation();change(ev.detail?.value);});container.appendChild(selector);
          }else{
            const field=document.createElement("label"), title=document.createElement("span"), input=document.createElement("input");title.textContent=t[label];input.dataset.key=key;input.setAttribute("list","entities-list");input.placeholder="sensor.…";input.addEventListener("change",()=>change(input.value.trim()));field.append(title,input);container.appendChild(field);
          }
        }
      }
      this.shadowRoot.getElementById("lang").value=this._config.language||"auto";
      for(const selector of this.shadowRoot.querySelectorAll("[data-key]")){
        if(selector.localName==="ha-selector")selector.hass=this._hass;const value=this._config.entities?.[selector.dataset.key]||"";if(selector.value!==value)selector.value=value;
      }
    }
  }
  if(!customElements.get("nibe-refrigerant-diagram-editor"))customElements.define("nibe-refrigerant-diagram-editor",NibeRefrigerantDiagramEditor);
  if(!customElements.get("nibe-refrigerant-diagram"))customElements.define("nibe-refrigerant-diagram",NibeRefrigerantDiagram);
  window.customCards=window.customCards||[];
  if(!window.customCards.some(card=>card.type==="nibe-refrigerant-diagram"))window.customCards.push({type:"nibe-refrigerant-diagram",name:"NIBE Refrigerant Diagram",description:"Live refrigerant temperatures, pressures and compressor diagnostics",preview:true});
})();