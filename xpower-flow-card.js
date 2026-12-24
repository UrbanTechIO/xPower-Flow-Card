// xPower Flow Card — Modern power flow card for solar hybrid inverters
// Copyright (C) 2025 BTNBx — MIT License
const V='1.3.88-urban.42';

/* ═══════════════════════════════════════
   CHANGELOG — full history in CHANGELOG.md
   ═══════════════════════════════════════
## v1.3.88-urban.42

**Fixes (UrbanTechIO fork)**

- Two PV: the total's trend arrow sits outside its box

## v1.3.88-urban.41

**Changes (UrbanTechIO fork)**

- Two PV inputs: a small sun for each, merging into a total; name them with `pv1_name` / `pv2_name`

## v1.3.88-urban.40

**Changes (UrbanTechIO fork)**

- Full layout with the grid under the inverter: daily energy and cost are on one line again, as before

## v1.3.88-urban.39

**Fixes (UrbanTechIO fork)**

- Full layout with the grid under the inverter: its cost line was cut off at the bottom

## v1.3.88-urban.38

**Changes (UrbanTechIO fork)**

- Full layout with more than six extra loads: the grid sits almost straight below the inverter, a little to the left, with its daily energy and cost on separate lines

## v1.3.88-urban.37

**Fixes (UrbanTechIO fork)**

- Chart headers: touching the newest point showed `--` when that time slot had no history yet; the live value is shown instead

## v1.3.88-urban.36

**Fixes (UrbanTechIO fork)**

- Full layout: the solar line enters the inverter at the top centre

## v1.3.88-urban.35

**Changes (UrbanTechIO fork)**

- Full layout with more than six extra loads: the grid stays in the battery's row, just left of the inverter's centre, instead of far below; the card no longer grows taller for it

## v1.3.88-urban.34

**Changes (UrbanTechIO fork)**

- Full layout: with only one or two extra loads the row sits a bit higher above the home

## v1.3.88-urban.33

**Fixes (UrbanTechIO fork)**

- Full layout: the lines from the house to the extra loads follow `flow_lines`: right angles when set to straight

## v1.3.88-urban.32

**Changes (UrbanTechIO fork)**

- Full layout: the electricity price is shown in two lines to the left of the grid icon
- Full layout: temperature and humidity are stacked under the HOME title

## v1.3.88-urban.31

**Changes (UrbanTechIO fork)**

- Full layout: the lines to the extra loads leave from the tip of the house (and from under its readings for the loads below), curve to the middle and run between the two columns
- Full layout: the HOME title sits to the right of the house icon

## v1.3.88-urban.30

**Changes (UrbanTechIO fork)**

- Compact extra load nodes without the toggle: tap the icon to open the switch (more-info), tap the text for the power sensor
- A node is grey while nothing is consumed (10 W or less); a node with a switch only is grey while off

## v1.3.88-urban.29

**Changes (UrbanTechIO fork)**

- Full layout: the inverter current is plain text above the temperature, in the same style, without a border

## v1.3.88-urban.28

**Fixes (UrbanTechIO fork)**

- Editor: the Home Assistant icon picker did not appear (the editor is built before it is on the page)

## v1.3.88-urban.27

**New (UrbanTechIO fork)**

- Full layout: up to twelve extra loads; 7 to 12 sit under the home, and the grid then moves below the inverter (the card grows taller)
- Full layout: inverter output current under the inverter (`inverter_current`)
- Extra load icons can be picked from Home Assistant's icon list

**Changes**

- Full layout: temperature, humidity and price moved to the middle of the left side

**Fixes**

- Editor: switch, select and current boxes now suggest matching entities

## v1.3.88-urban.26

**Fixes (UrbanTechIO fork)**

- Custom node icons (`mdi:...`) were often missing: the icon arrived before the card was on the page and was dropped
- The glow of the moving pulse no longer spills over the label where a line starts

## v1.3.88-urban.25

**New (UrbanTechIO fork)**

- Output priority (SBU / SUB / USB) and charge source are shown to the left of the inverter (`source_info`, needs the source control entities); tap to change them
- Full layout: the glow behind the home pulses when the output reaches it (`home_pulse`, with flow order on)
- Full layout with the pulse line motion: the moving pulse glows

## v1.3.88-urban.24

**Fixes (UrbanTechIO fork)**

- Full layout: lines no longer restart each time a power value changes, so arrows and pulses do not jump or go missing
- A custom node icon (`mdi:...`) that Home Assistant was too slow to deliver is asked for again

## v1.3.88-urban.23

**Fixes (UrbanTechIO fork)**

- Full layout with moving arrows: an animation error stopped the card from drawing the weather, price, frame and battery time, and left one arrow in the top left corner

## v1.3.88-urban.22

**New (UrbanTechIO fork)**

- Line motion in the Full layout follows `flow_style` (editor, Basics, Line motion): moving arrows (`chevron`) or a pulse (`comet`), on curved and straight lines
- Minimum speed per line: `flow_min_solar`, `flow_min_battery`, `flow_min_grid`, `flow_min_home`, `flow_min_extra` (1 = normal, 2 = twice as fast at low power); the speed rises with the power from there

**Changes**

- In the Full layout each line's speed follows its own power (before, all lines followed the largest one)

## v1.3.88-urban.21

**Fixes (UrbanTechIO fork)**

- Full layout: the moving pulse is as long as before again (urban.20 had made it short); only the speed is higher

## v1.3.88-urban.20

**Fixes (UrbanTechIO fork)**

- Full layout flow order: all lines share one start time, so the output step can no longer begin while the input step is still moving
- Every line now moves at the same speed on screen (short lines such as the home line looked slower): inputs arrive together at the inverter, then the outputs leave

**Changes**

- Faster lines at low power: defaults are now full speed at 2000 W and at most 2 s per run (were 5000 W and 6 s)

## v1.3.88-urban.19

**Fixes (UrbanTechIO fork)**

- Full layout flow order: the line from the inverter to the home now waits for its turn too

## v1.3.88-urban.18

**Fixes (UrbanTechIO fork)**

- Full layout: the trend arrows of the home and grid values sit next to their own values again (the home arrow showed beside the inverter)

**Changes**

- Full layout: flows run in order, source to inverter first, then inverter to home, extra loads, battery charge or grid export. New option `flow_sequence` (default on; off gives independent lines with their own speeds)

## v1.3.88-urban.17

**Changes (UrbanTechIO fork)**

- Extra load nodes: only the toggle switches the entity; tapping the icon or text opens the more-info dialog (press and hold is gone)
- Line speed is adjustable (editor, Appearance and animation): `flow_max_power` (W for full speed, default 5000), `flow_fast` and `flow_slow` (seconds per run, default 0.5 and 6)

## v1.3.88-urban.16

**Changes (UrbanTechIO fork)**

- Full layout: home and extra loads moved right so the node borders line up with the grid's right margin; the extra loads sit a little higher above the home

## v1.3.88-urban.15

**Changes (UrbanTechIO fork)**

- Full layout: solar and battery sit further left and the grid further right, with the same small margin on both sides; the extra loads stack up from just above the home

## v1.3.88-urban.14

**Changes (UrbanTechIO fork)**

- Full layout like the Sunsynk card: the home sits in the middle row to the right of the inverter, so its line no longer runs over other nodes, and up to six extra loads fill two columns above the home, branching off the home line
- New option `flow_lines` (`curved` or `straight`, also in the editor under Basics): the lines from solar, battery and grid to the inverter in the Full layout are either curves or straight lines with right angles

## v1.3.88-urban.13

**Fixes (UrbanTechIO fork)**

- Full layout: weather and price chips moved to the bottom centre so they no longer cover the solar values; the extra loads hang off one rounded bracket from the home

## v1.3.88-urban.12

**Changes (UrbanTechIO fork)**

- `node_layout: full` is now a corner layout like the Sunsynk card: solar top left, home top right, battery bottom left, grid bottom right and the inverter in the middle, joined by curved flow lines (comet style). Up to four extra loads sit in a column off the home. EV charger, backup loads and the battery charger are not shown in this layout

## v1.3.88-urban.11

**New (UrbanTechIO fork)**

- Card editor rebuilt: collapsible sections (Basics, Solar, Battery, Grid, Home and inverter, Extra loads and switches, Source control, EV charger, Weather and sun, Appearance and animation, Charts), each with a short description, entity boxes next to the options that use them, and one block per extra load (name, icon, power sensor, switch)
- `node_layout: full`: the extra loads (up to six) go in a grid of nodes under the diagram, three per row, joined to the home by a bus line; the card grows taller. `standard` keeps the nodes around the home
- `home_glow_mix` is in the editor

**Fixes**

- A switch node in the lower slot sits closer to the home
- Power value of a switch node kept its colour when the switch was on (it turned black)

## v1.3.88-urban.10

**Changes (UrbanTechIO fork)**

- Switch-only extra node (no power sensor) shows On / Off instead of --

## v1.3.88-urban.9

**Changes (UrbanTechIO fork)**

- Switch node is a compact row: icon, then name above power, toggle close on the right, all inside the grey border
- Switch nodes are 120 wide: slots 1, 2, lower left and lower centre are best; slot 3 sits lower and right (above the junction), lower right hangs off the home line
- Battery chart: the fill under the line is gone, only the charge-level coloured line remains

## v1.3.88-urban.8

**Fixes (UrbanTechIO fork)**

- Battery chart: the line, fill, current-value dot and badge follow the charge level (green at 100%, through yellow, to red at 0%). It was solar gold by mistake

## v1.3.88-urban.7

**Fixes (UrbanTechIO fork)**

- Switch node in slot 1 and the lower left slot sits a little further from the home label

## v1.3.88-urban.6

**Changes (UrbanTechIO fork)**

- New palette used everywhere (nodes, flows, glow, energy source frame, both charts): solar gold, grid dark orange, battery from green (full) through yellow to red (empty), following the charge level. The forecast line is now indigo so it stays apart from solar gold
- Extra consumer with a switch is drawn as a node with a grey border: name above the icon, power on the right of the icon, toggle under the icon; the icon and power turn grey when the switch is off. With switch nodes, keep slots 1 and 3 (or 4 and 6) for the widest boxes; neighbouring slots may overlap

## v1.3.88-urban.5

**Fixes (UrbanTechIO fork)**

- Extra consumer node with a switch: icon, value and toggle no longer touch each other

## v1.3.88-urban.4

**Changes (UrbanTechIO fork)**

- Solar glow is the solar green, the same colour as the solar flows, the home glow and the PV line in the chart (the forecast keeps its own colour)
- Extra consumer nodes with a switch: larger icon and value, a larger toggle with a bigger tap area, and a tighter layout

## v1.3.88-urban.3

**New (UrbanTechIO fork)**

- The glow around the home follows the sources feeding it: its colour is a blend of solar green, battery orange and grid red, weighted by each source's share (the same shares as the energy source frame). `home_glow_mix: false` keeps the old fixed colour.

## v1.3.88-urban.2

**New (UrbanTechIO fork)**

- Source control popup: tap the inverter to change the inverter's output source (`output_source_battery`, `output_source_solar`, `output_source_utility` switches) and charge source (`charge_source` select). The card confirms the change and retries once after 7 seconds. Optional `inverter_mode` sensor is shown in the popup.
- Larger extra consumer nodes and a larger toggle (about 44 px tap area) for phones.

## v1.3.88-urban.1

**New (UrbanTechIO fork)**

- Extra consumers can be switched from the card: `extra1_switch` ... `extra6_switch` (switch, input_boolean, light, fan, script, button). Tap the node or its small toggle to switch, press and hold to open the more-info dialog. The node works with or without a power sensor.

## v1.3.88

**Fixes**

- Sections view: the card takes the height it needs. It always reserved 10 rows, which left a gap under it on phones and hid part of the next card when both charts were on. Rows set in the layout options still win
- Huawei preset: grid export was shown as import. Fronius preset: battery discharge was shown as charging, and the home was dimmed with 0% self-sufficiency. Cards that use another sensor there, or that set the polarity themselves, do not change
- SolarEdge preset: the home showed the inverter's AC output. It is now that output plus the grid, with the new option `inverter_power` (for any inverter without a home consumption sensor)
- Values no longer count backwards for a moment when another sensor updates
- Trend arrows show the last change of their own value: they all pointed up on load and went flat whenever another sensor changed
- Energy chart: scales of 10 kW and more keep their first digit, and the header fits on phones with all its values
- Overlaps: indoor temperature on the home value, arrows of the extra consumers on the home label, long names of extra consumers
- Chart history: after an error it is read again after 30 seconds instead of 5 minutes
- iPhone and Safari: the level next to the battery time sits on the same line as the time
- Editor: the options wrap to the width of the window. The field "Power unit" is now "Sensor power unit", which is what it sets

**Faster**

- Flows are moved by the browser's compositor: in a test without a graphics card the card went from 26% to 7% of a processor core. They also no longer jump when the power changes
- Chart history starts from Home Assistant's 5-minute statistics: 50 KB instead of 664 KB in a test with sensors that update every 5 seconds
- Editor: entity fields suggest the matching sensors as you type

**Look**

- The battery percentage stays readable when the battery is idle
- Bigger secondary texts on phones and narrow cards
- Light theme: darker colours on the light background and a softer shadow
- Solar forecast drawn as a smooth curve
- Exporting to the grid is blue in the diagram too, as in the chart (`export` in `colors:` changes it)
- Soft glow behind each node that follows its power (`glow: false` turns it off)
- Grid energy with costs is split over two lines, import and export
*/

/* ═══════════════════════════════════════
   xPower Flow Card — i18n
   ═══════════════════════════════════════ */
const LANG={
  pt:{backup:'BACKUP',solar:'SOLAR',grid:'REDE',load:'CASA',battery:'BATERIA',ev:'CARRO',charger:'CARREGADOR',appliance:'Eletrodom\u00e9sticos',garage:'Garagem',heatpump:'Bomba de Calor',extra:'Extra',
      autarky:'Autossufici\u00EAncia',energy_src:'Origem da energia',full:'cheia',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'HOJE',fcst:'prev.',
      unavailable:'--',autodetect:'Auto-detetar',invalid:'entidade n\u00E3o existe',
      editor_title:'xPower Flow Card',editor_lang:'Idioma',editor_entities:'Entidades',
      editor_options:'Op\u00E7\u00F5es',editor_soc:'SOC M\u00EDnimo (%)',
      editor_capacity:'Capacidade Bateria (Wh)',editor_inverter_name:'Nome Inversor',
      editor_preset:'Marca / Preset',editor_polarity:'Polaridade',
      editor_bat_pol:'Bateria: negativo =',editor_grid_pol:'Rede: positivo =',
      charging:'carga',importing:'importar',exporting:'exportar'},
  en:{backup:'BACKUP',solar:'SOLAR',grid:'GRID',load:'HOME',battery:'BATTERY',ev:'EV',charger:'CHARGER',appliance:'Appliances',garage:'Garage',heatpump:'Heat Pump',extra:'Extra',
      autarky:'Self-sufficiency',energy_src:'Energy source',full:'full',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'TODAY',fcst:'fcst',
      unavailable:'--',autodetect:'Auto-detect',invalid:'entity not found',
      editor_title:'xPower Flow Card',editor_lang:'Language',editor_entities:'Entities',
      editor_options:'Options',editor_soc:'Shutdown SOC (%)',
      editor_capacity:'Battery Capacity (Wh)',editor_inverter_name:'Inverter Name',
      editor_preset:'Brand / Preset',editor_polarity:'Polarity',
      editor_bat_pol:'Battery: negative =',editor_grid_pol:'Grid: positive =',
      charging:'charging',importing:'import',exporting:'export'},
  sv:{backup:'RESERV',solar:'SOL',grid:'N\u00c4T',load:'HEM',battery:'BATTERI',ev:'ELBIL',charger:'LADDARE',appliance:'Vitvaror',garage:'Garage',heatpump:'V\u00e4rmepump',extra:'\u00d6vrigt',
      autarky:'Sj\u00e4lvf\u00f6rs\u00f6rjning',energy_src:'Energik\u00e4lla',full:'full',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'IDAG',fcst:'prog.',
      unavailable:'--',autodetect:'Auto-detektera',invalid:'entitet hittades inte',
      editor_title:'xPower Flow Card',editor_lang:'Spr\u00e5k',editor_entities:'Entiteter',
      editor_options:'Alternativ',editor_soc:'Avstängnings-SOC (%)',
      editor_capacity:'Batterikapacitet (Wh)',editor_inverter_name:'V\u00e4xelriktarnamn',
      editor_preset:'M\u00e4rke / Preset',editor_polarity:'Polaritet',
      editor_bat_pol:'Batteri: negativ =',editor_grid_pol:'N\u00e4t: positiv =',
      charging:'laddning',importing:'import',exporting:'export'},
  de:{backup:'NOTSTROM',solar:'SOLAR',grid:'NETZ',load:'HAUS',battery:'BATTERIE',ev:'E-AUTO',charger:'LADEGER\u00c4T',appliance:'Ger\u00e4te',garage:'Garage',heatpump:'W\u00e4rmepumpe',extra:'Sonstiges',
      autarky:'Autarkie',energy_src:'Energiequelle',full:'voll',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'HEUTE',fcst:'Prog.',
      unavailable:'--',autodetect:'Auto-Erkennung',invalid:'Entit\u00E4t existiert nicht',
      editor_title:'xPower Flow Card',editor_lang:'Sprache',editor_entities:'Entit\u00E4ten',
      editor_options:'Optionen',editor_soc:'Abschalt-SOC (%)',
      editor_capacity:'Batteriekapazit\u00E4t (Wh)',editor_inverter_name:'Wechselrichter Name',
      editor_preset:'Marke / Vorlage',editor_polarity:'Polarit\u00E4t',
      editor_bat_pol:'Batterie: negativ =',editor_grid_pol:'Netz: positiv =',
      charging:'Laden',importing:'Bezug',exporting:'Einspeisung'},
  fr:{backup:'SECOURS',solar:'SOLAIRE',grid:'R\u00C9SEAU',load:'MAISON',battery:'BATTERIE',ev:'VOITURE',charger:'CHARGEUR',appliance:'\u00c9lectrom\u00e9nager',garage:'Garage',heatpump:'Pompe \u00e0 chaleur',extra:'Autre',
      autarky:'Autosuffisance',energy_src:'Source d\u2019\u00e9nergie',full:'pleine',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'AUJOURD\u0027HUI',fcst:'pr\u00e9v.',
      unavailable:'--',autodetect:'D\u00E9tection auto',invalid:'entit\u00E9 introuvable',
      editor_title:'xPower Flow Card',editor_lang:'Langue',editor_entities:'Entit\u00E9s',
      editor_options:'Options',editor_soc:'SOC Minimum (%)',
      editor_capacity:'Capacit\u00E9 Batterie (Wh)',editor_inverter_name:'Nom Onduleur',
      editor_preset:'Marque / Pr\u00E9r\u00E9glage',editor_polarity:'Polarit\u00E9',
      editor_bat_pol:'Batterie: n\u00E9gatif =',editor_grid_pol:'R\u00E9seau: positif =',
      charging:'charge',importing:'importation',exporting:'exportation'},
  es:{backup:'RESPALDO',solar:'SOLAR',grid:'RED',load:'HOGAR',battery:'BATER\u00CDAS',ev:'COCHE',charger:'CARGADOR',appliance:'Electrodom\u00e9sticos',garage:'Garaje',heatpump:'Bomba de Calor',extra:'Extra',
      autarky:'Autosuficiencia',energy_src:'Origen de la energ\u00eda',full:'llena',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'HOY',fcst:'prev.',
      unavailable:'--',autodetect:'Autodetectar',invalid:'entidad no existe',
      editor_title:'xPower Flow Card',editor_lang:'Idioma',editor_entities:'Entidades',
      editor_options:'Opciones',editor_soc:'SOC M\u00EDnimo (%)',
      editor_capacity:'Capacidad Bater\u00EDa (Wh)',editor_inverter_name:'Nombre Inversor',
      editor_preset:'Marca / Preset',editor_polarity:'Polaridad',
      editor_bat_pol:'Bater\u00EDa: negativo =',editor_grid_pol:'Red: positivo =',
      charging:'carga',importing:'importaci\u00F3n',exporting:'exportaci\u00F3n'},
  it:{backup:'BACKUP',solar:'SOLARE',grid:'RETE',load:'CASA',battery:'BATTERIA',ev:'AUTO',charger:'CARICATORE',appliance:'Elettrodomestici',garage:'Garage',heatpump:'Pompa di Calore',extra:'Extra',
      autarky:'Autosufficienza',energy_src:'Origine dell\u2019energia',full:'piena',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'OGGI',fcst:'prev.',
      unavailable:'--',autodetect:'Rilevamento auto',invalid:'entit\u00E0 inesistente',
      editor_title:'xPower Flow Card',editor_lang:'Lingua',editor_entities:'Entit\u00E0',
      editor_options:'Opzioni',editor_soc:'SOC Minimo (%)',
      editor_capacity:'Capacit\u00E0 Batteria (Wh)',editor_inverter_name:'Nome Inverter',
      editor_preset:'Marca / Preset',editor_polarity:'Polarit\u00E0',
      editor_bat_pol:'Batteria: negativo =',editor_grid_pol:'Rete: positivo =',
      charging:'carica',importing:'importazione',exporting:'esportazione'},
  nl:{backup:'NOODSTROOM',solar:'ZONNE',grid:'NET',load:'HUIS',battery:'BATTERIJ',ev:'EV',charger:'LADER',appliance:'Apparaten',garage:'Garage',heatpump:'Warmtepomp',extra:'Overig',
      autarky:'Zelfvoorziening',energy_src:'Energiebron',full:'vol',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'VANDAAG',fcst:'verw.',
      unavailable:'--',autodetect:'Auto-detectie',invalid:'entiteit bestaat niet',
      editor_title:'xPower Flow Card',editor_lang:'Taal',editor_entities:'Entiteiten',
      editor_options:'Opties',editor_soc:'Uitschakel-SOC (%)',
      editor_capacity:'Batterijcapaciteit (Wh)',editor_inverter_name:'Omvormer Naam',
      editor_preset:'Merk / Preset',editor_polarity:'Polariteit',
      editor_bat_pol:'Batterij: negatief =',editor_grid_pol:'Net: positief =',
      charging:'laden',importing:'import',exporting:'export'},
  pl:{backup:'AWARYJNE',solar:'SOLAR',grid:'SIE\u0106',load:'DOM',battery:'BATERIA',ev:'EV',charger:'\u0141ADOWARKA',appliance:'AGD',garage:'Gara\u017c',heatpump:'Pompa Ciep\u0142a',extra:'Inne',
      autarky:'Samowystarczalno\u015B\u0107',energy_src:'\u0179r\u00f3d\u0142o energii',full:'pe\u0142na',
      charge:'\u25BE',discharge:'\u25B4',import_:'\u25BE',export_:'\u25B4',
      daily:'\u25B8',today:'DZI\u015a',fcst:'prog.',
      unavailable:'--',autodetect:'Autowykrywanie',invalid:'encja nie istnieje',
      editor_title:'xPower Flow Card',editor_lang:'J\u0119zyk',editor_entities:'Encje',
      editor_options:'Opcje',editor_soc:'Min. SOC (%)',
      editor_capacity:'Pojemno\u015B\u0107 baterii (Wh)',editor_inverter_name:'Nazwa falownika',
      editor_preset:'Marka / Preset',editor_polarity:'Polaryzacja',
      editor_bat_pol:'Bateria: ujemny =',editor_grid_pol:'Sie\u0107: dodatni =',
      charging:'\u0142adowanie',importing:'pobieranie',exporting:'oddawanie'}
};

const PRESETS={
  deye:{
    label:'Deye (Solarman)',inverter_name:'DEYE',
    bat_polarity:'negative',grid_polarity:'positive',
    e:{solar:'sensor.deye_pv1_power',battery:'sensor.deye_battery_power',soc:'sensor.deye_battery',
       grid:'sensor.deye_external_ct1_power',load:'sensor.deye_load_l1_power',
       grid_voltage:'sensor.deye_grid_l1_voltage',battery_voltage:'sensor.deye_battery_voltage',
       pv_voltage:'sensor.deye_pv1_voltage',temperature:'sensor.deye_temperature',
       frequency:'sensor.deye_output_frequency',grid_status:'binary_sensor.deye_grid',
       daily_solar:'sensor.deye_today_production',daily_import:'sensor.deye_today_energy_import',
       daily_export:'sensor.deye_today_energy_export',daily_load:'sensor.deye_today_load_consumption',
       daily_charge:'sensor.deye_today_battery_charge',daily_discharge:'sensor.deye_today_battery_discharge',
       battery_temperature:'sensor.deye_battery_temperature'}
  },
  sunsynk:{
    label:'Sunsynk',inverter_name:'SUNSYNK',
    bat_polarity:'negative',grid_polarity:'positive',
    e:{solar:'sensor.sunsynk_pv1_power',battery:'sensor.sunsynk_battery_power',soc:'sensor.sunsynk_battery_soc',
       grid:'sensor.sunsynk_grid_power',load:'sensor.sunsynk_essential_power',
       grid_voltage:'sensor.sunsynk_grid_voltage',battery_voltage:'sensor.sunsynk_battery_voltage',
       pv_voltage:'sensor.sunsynk_pv1_voltage',temperature:'sensor.sunsynk_inverter_temperature',
       frequency:'sensor.sunsynk_grid_frequency',grid_status:'binary_sensor.sunsynk_grid_connected',
       daily_solar:'sensor.sunsynk_day_pv_energy',daily_import:'sensor.sunsynk_day_grid_import',
       daily_export:'sensor.sunsynk_day_grid_export',daily_load:'sensor.sunsynk_day_load_energy',
       daily_charge:'sensor.sunsynk_day_battery_charge',daily_discharge:'sensor.sunsynk_day_battery_discharge',
       battery_temperature:'sensor.sunsynk_battery_temperature'}
  },
  huawei:{
    label:'Huawei (FusionSolar)',inverter_name:'HUAWEI',
    bat_polarity:'positive',grid_polarity:'negative',
    e:{solar:'sensor.inverter_input_power',battery:'sensor.battery_charge_discharge_power',
       soc:'sensor.battery_state_of_capacity',grid:'sensor.power_meter_active_power',
       load:'sensor.house_consumption_power',grid_voltage:'sensor.grid_voltage',
       battery_voltage:'sensor.battery_voltage',pv_voltage:'sensor.pv_voltage',
       temperature:'sensor.inverter_internal_temperature',frequency:'sensor.grid_frequency',
       grid_status:'',daily_solar:'sensor.daily_yield',daily_import:'sensor.daily_grid_import',
       daily_export:'sensor.daily_grid_export',daily_load:'sensor.daily_house_consumption',
       daily_charge:'sensor.daily_battery_charge',daily_discharge:'sensor.daily_battery_discharge',
       battery_temperature:'sensor.battery_temperature'}
  },
  fronius:{
    label:'Fronius (Gen24)',inverter_name:'FRONIUS',
    bat_polarity:'negative',grid_polarity:'positive',
    e:{solar:'sensor.fronius_power_photovoltaics',battery:'sensor.fronius_power_battery',
       soc:'sensor.fronius_battery_soc',grid:'sensor.fronius_power_grid',
       load:'sensor.fronius_power_load',grid_voltage:'sensor.fronius_voltage_ac',
       battery_voltage:'sensor.fronius_voltage_battery',pv_voltage:'sensor.fronius_voltage_dc',
       temperature:'sensor.fronius_temperature',frequency:'sensor.fronius_frequency',
       grid_status:'',daily_solar:'sensor.fronius_energy_day',daily_import:'',
       daily_export:'',daily_load:'',daily_charge:'',daily_discharge:'',
       battery_temperature:''}
  },
  growatt:{
    label:'Growatt',inverter_name:'GROWATT',
    bat_polarity:'negative',grid_polarity:'positive',
    e:{solar:'sensor.growatt_pv_power',battery:'sensor.growatt_battery_power',
       soc:'sensor.growatt_battery_soc',grid:'sensor.growatt_grid_power',
       load:'sensor.growatt_load_power',grid_voltage:'sensor.growatt_grid_voltage',
       battery_voltage:'sensor.growatt_battery_voltage',pv_voltage:'sensor.growatt_pv_voltage',
       temperature:'sensor.growatt_inverter_temperature',frequency:'sensor.growatt_grid_frequency',
       grid_status:'',daily_solar:'sensor.growatt_today_generation',daily_import:'sensor.growatt_today_import',
       daily_export:'sensor.growatt_today_export',daily_load:'sensor.growatt_today_load',
       daily_charge:'sensor.growatt_today_charge',daily_discharge:'sensor.growatt_today_discharge',
       battery_temperature:''}
  },
  victron:{
    label:'Victron (Venus OS)',inverter_name:'VICTRON',
    bat_polarity:'positive',grid_polarity:'positive',
    e:{solar:'sensor.pv_power',solar2:'',battery:'sensor.battery_power',soc:'sensor.battery_soc',
       grid:'sensor.grid_power',load:'sensor.ac_consumption',grid_voltage:'sensor.grid_voltage',
       battery_voltage:'sensor.battery_voltage',pv_voltage:'sensor.pv_voltage',pv_voltage2:'',
       temperature:'sensor.inverter_temperature',frequency:'sensor.grid_frequency',
       grid_status:'',daily_solar:'sensor.daily_solar_yield',daily_import:'sensor.daily_grid_import',
       daily_export:'sensor.daily_grid_export',daily_load:'sensor.daily_consumption',
       daily_charge:'sensor.daily_battery_charge',daily_discharge:'sensor.daily_battery_discharge',
       battery_temperature:'sensor.battery_temperature'}
  },
  solaredge:{
    label:'SolarEdge (Modbus)',inverter_name:'SOLAREDGE',
    bat_polarity:'positive',grid_polarity:'negative',
    e:{solar:'sensor.solaredge_dc_power',battery:'sensor.solaredge_storage_power',
       soc:'sensor.solaredge_storage_level',grid:'sensor.solaredge_m1_ac_power',
       load:'',inverter_power:'sensor.solaredge_ac_power',grid_voltage:'sensor.solaredge_m1_ac_voltage',
       battery_voltage:'sensor.solaredge_storage_voltage',pv_voltage:'sensor.solaredge_dc_voltage',
       temperature:'sensor.solaredge_temperature',frequency:'sensor.solaredge_m1_ac_frequency',
       grid_status:'',daily_solar:'sensor.solaredge_energy_today',daily_import:'',
       daily_export:'',daily_load:'',daily_charge:'',daily_discharge:'',
       battery_temperature:''}
  },
  solis:{
    label:'Solis (SolisCloud)',inverter_name:'SOLIS',
    bat_polarity:'negative',grid_polarity:'positive',
    e:{solar:'sensor.solis_pv_power',battery:'sensor.solis_battery_power',soc:'sensor.solis_battery_soc',
       grid:'sensor.solis_grid_power',load:'sensor.solis_house_load',grid_voltage:'sensor.solis_grid_voltage',
       battery_voltage:'sensor.solis_battery_voltage',pv_voltage:'sensor.solis_pv_voltage',
       temperature:'sensor.solis_inverter_temperature',frequency:'sensor.solis_grid_frequency',
       grid_status:'',daily_solar:'sensor.solis_today_energy_generation',daily_import:'sensor.solis_today_grid_import',
       daily_export:'sensor.solis_today_grid_export',daily_load:'sensor.solis_today_load_consumption',
       daily_charge:'sensor.solis_today_battery_charge',daily_discharge:'sensor.solis_today_battery_discharge',
       battery_temperature:'sensor.solis_battery_temperature'}
  },
  custom:{
    label:'Custom',inverter_name:'Inverter',
    bat_polarity:'negative',grid_polarity:'positive',
    e:{solar:'',battery:'',soc:'',grid:'',load:'',grid_voltage:'',battery_voltage:'',
       pv_voltage:'',temperature:'',frequency:'',grid_status:'',daily_solar:'',daily_import:'',
       daily_export:'',daily_load:'',daily_charge:'',daily_discharge:'',battery_temperature:''}
  }
};

const DEFAULTS={
  preset:'deye',
  ...PRESETS.deye.e,
  solar2:'',solar3:'',pv_voltage2:'',pv_voltage3:'',sun_entity:'sun.sun',
  battery_charge:'',battery_discharge:'',inverter_power:'',
  reserve_entity:'',
  grid_voltage_l2:'',grid_voltage_l3:'',
  bat_polarity:'negative',grid_polarity:'positive',
  shutdown_soc:20,battery_capacity:5120,grid_threshold:0,font_size:24,mppt_scale:1,language:'',
  inverter_name:'DEYE',pv1_name:'',pv2_name:'',
  weather_temp:'',weather_humidity:'',weather_entity:'',
  price_sensor:'',
  indoor_temp:'',
  ev_power:'',ev_soc:'',daily_ev:'',ev_position:'inverter',grid_meter:'',grid_meter_polarity:'',
  backup_power:'',backup_name:'',backup_icon:'',backup_in_load:true,
  charger_ac_power:'',charger_dc_power:'',charger_in_battery:true,
  grid_icon:'',load_icon:'',inverter_icon:'',
  colors:null,
  extra1_power:'',extra1_switch:'',extra1_name:'',extra1_icon:'appliance',
  extra2_power:'',extra2_switch:'',extra2_name:'',extra2_icon:'heatpump',
  extra3_power:'',extra3_switch:'',extra3_name:'',extra3_icon:'garage',
  extra4_power:'',extra4_switch:'',extra4_name:'',extra4_icon:'car',
  extra5_power:'',extra5_switch:'',extra5_name:'',extra5_icon:'car',
  extra6_power:'',extra6_switch:'',extra6_name:'',extra6_icon:'car',
  extra7_power:'',extra7_switch:'',extra7_name:'',extra7_icon:'generic', extra8_power:'',extra8_switch:'',extra8_name:'',extra8_icon:'generic', extra9_power:'',extra9_switch:'',extra9_name:'',extra9_icon:'generic', extra10_power:'',extra10_switch:'',extra10_name:'',extra10_icon:'generic', extra11_power:'',extra11_switch:'',extra11_name:'',extra11_icon:'generic', extra12_power:'',extra12_switch:'',extra12_name:'',extra12_icon:'generic',
  inverter_current:'',
  charge_source:'',output_source_battery:'',output_source_solar:'',output_source_utility:'',inverter_mode:'',
  import_cost:'',export_cost:'',
  compact:false,energy_chart:'bottom',battery_chart:'off',solar_forecast:true,
  theme:'auto',
  animations:'auto',
  flow_speed:'proportional',
  flow_density:'power',
  detail:'',
  flow_style:'chevron',flow_size:0.7,flow_length:60,
  card_style:'xpower',node_layout:'standard',flow_lines:'curved',flow_sequence:true,source_info:true,home_pulse:true,flow_max_power:2000,flow_fast:0.5,flow_slow:2,flow_min_solar:1,flow_min_battery:1,flow_min_grid:1,flow_min_home:1,flow_min_extra:1,
  energy_frame:true,
  glow:true,home_glow_mix:true,
  show_solar:true,
  arrow_style:'arrow',
  power_unit:'auto',
  temp_unit:'auto'
};
// Defaults for a preset: unset entities, polarity and inverter name come from the chosen brand (was always Deye).
// v1.3.88 corrected the sign of the Huawei grid sensor and the Fronius battery sensor. A config with another sensor there and no polarity
// was set up against the old default ('positive') and keeps it
const XPF_OLDPOL={huawei:['grid','grid_polarity'],fronius:['battery','bat_polarity']};
const _pdef=(p,cfg)=>{const P=PRESETS[p]||PRESETS.deye,D={...DEFAULTS,...P.e,bat_polarity:P.bat_polarity,grid_polarity:P.grid_polarity,inverter_name:P.inverter_name},o=XPF_OLDPOL[p];if(o&&cfg&&cfg[o[0]]&&cfg[o[0]]!==P.e[o[0]])D[o[1]]='positive';return D;};

const ENTITY_FIELDS=[
  {key:'solar',label:'Solar Power (MPPT1)'},{key:'solar2',label:'Solar Power (MPPT2)'},{key:'solar3',label:'Solar Power (MPPT3)'},
  {key:'battery',label:'Battery Power'},
  {key:'battery_charge',label:'Battery Charge Power (split, optional)'},
  {key:'battery_discharge',label:'Battery Discharge Power (split, optional)'},
  {key:'soc',label:'Battery SOC'},{key:'grid',label:'Grid Power'},
  {key:'load',label:'Load Power'},{key:'inverter_power',label:'Inverter AC Output Power (optional)'},{key:'grid_voltage',label:'Grid Voltage (L1)'},
  {key:'grid_voltage_l2',label:'Grid Voltage L2 (optional)'},{key:'grid_voltage_l3',label:'Grid Voltage L3 (optional)'},
  {key:'battery_voltage',label:'Battery Voltage'},{key:'reserve_entity',label:'Backup Reserve SOC (optional)'},
  {key:'temperature',label:'Inverter Temp.'},{key:'battery_temperature',label:'Battery Temp.'},
  {key:'frequency',label:'Grid Frequency'},{key:'grid_status',label:'Grid Status'},
  {key:'pv_voltage',label:'PV Voltage (MPPT1)'},{key:'pv_voltage2',label:'PV Voltage (MPPT2)'},{key:'pv_voltage3',label:'PV Voltage (MPPT3)'},{key:'sun_entity',label:'Sun Entity (solar ring)'},
  {key:'daily_solar',label:'Daily Solar'},{key:'daily_import',label:'Daily Import'},
  {key:'daily_export',label:'Daily Export'},{key:'daily_load',label:'Daily Load'},
  {key:'daily_charge',label:'Daily Charge'},{key:'daily_discharge',label:'Daily Discharge'},
  {key:'weather_entity',label:'Weather Entity (sun icon)'},{key:'weather_temp',label:'Weather Temp.'},{key:'weather_humidity',label:'Weather Humidity'},
  {key:'price_sensor',label:'Electricity Price (optional)'},
  {key:'indoor_temp',label:'Indoor Temperature (optional)'},
  {key:'charger_ac_power',label:'Battery Charger AC Power (optional)'},{key:'charger_dc_power',label:'Battery Charger DC Power (optional)'},
  {key:'ev_power',label:'EV Charger Power (optional)'},{key:'ev_soc',label:'EV SOC (optional)'},{key:'daily_ev',label:'Daily EV Energy (optional)'},{key:'grid_meter',label:'Main Grid Meter Power (optional)'},
  {key:'backup_power',label:'Backup Loads Power (optional)'},
  {key:'extra1_power',label:'Extra Consumer 1 Power (optional)'},
  {key:'extra1_switch',label:'Extra Consumer 1 Switch (tap the node icon, optional)'},
  {key:'extra2_power',label:'Extra Consumer 2 Power (optional)'},
  {key:'extra2_switch',label:'Extra Consumer 2 Switch (tap the node icon, optional)'},
  {key:'extra3_power',label:'Extra Consumer 3 Power (optional)'},
  {key:'extra3_switch',label:'Extra Consumer 3 Switch (tap the node icon, optional)'},
  {key:'extra4_power',label:'Extra Consumer 4 Power (below home, optional)'},
  {key:'extra4_switch',label:'Extra Consumer 4 Switch (tap the node icon, optional)'},
  {key:'extra5_power',label:'Extra Consumer 5 Power (below home, optional)'},
  {key:'extra5_switch',label:'Extra Consumer 5 Switch (tap the node icon, optional)'},
  {key:'extra6_power',label:'Extra Consumer 6 Power (below home, optional)'},
  {key:'extra6_switch',label:'Extra Consumer 6 Switch (tap the node icon, optional)'},
  {key:'charge_source',label:'Charge Source Select (tap inverter, optional)'},
  {key:'output_source_battery',label:'Output Source Switch: Solar, Battery, Grid (optional)'},
  {key:'output_source_solar',label:'Output Source Switch: Solar, Grid, Battery (optional)'},
  {key:'output_source_utility',label:'Output Source Switch: Grid, Solar, Battery (optional)'},
  {key:'inverter_mode',label:'Inverter Mode Sensor (optional)'},
  {key:'import_cost',label:'Daily Import Cost'},{key:'export_cost',label:'Daily Export Earnings'}
];
const XN=[1,2,3,4,5,6,7,8,9,10,11,12];
{const i=ENTITY_FIELDS.findIndex(f=>f.key==='extra6_switch'),more=[];for(let n=7;n<=12;n++)more.push({key:'extra'+n+'_power',label:'Extra Consumer '+n+' Power (under home, Full layout)'},{key:'extra'+n+'_switch',label:'Extra Consumer '+n+' Switch (tap the node icon, optional)'});ENTITY_FIELDS.splice(i+1,0,...more);ENTITY_FIELDS.push({key:'inverter_current',label:'Inverter output current (A), under the inverter (Full layout)'});}
const ENT_KEYS=ENTITY_FIELDS.map(f=>f.key);
// Kinds of entity, for the suggestions of the editor: test on (entity id, attributes)
const _xu=re=>(id,a)=>/^(sensor|number|input_number)\./.test(id)&&re.test(a.unit_of_measurement||'');
const XPF_KINDS={power:_xu(/^[kMG]?W$/),energy:_xu(/^[kMG]?Wh$/),percent:_xu(/^%$/),volt:_xu(/^V$/),temp:_xu(/^°[CF]$/),freq:_xu(/^Hz$/),price:_xu(/\/\s?[kM]Wh$/),money:(id,a)=>/^(sensor|input_number)\./.test(id)&&(a.device_class==='monetary'||/^([€$£]|[A-Z]{3}|zł|kr)$/.test(a.unit_of_measurement||'')),status:(id,a)=>/^(binary_sensor|switch|input_boolean)\./.test(id)||(id.startsWith('sensor.')&&!a.unit_of_measurement&&/grid|status|relay/.test(id)),current:_xu(/^m?A$/),switch:id=>/^(switch|input_boolean|light|fan|script|button|input_button|scene)\./.test(id),select:id=>/^(select|input_select)\./.test(id),sensor:id=>id.startsWith('sensor.'),sun:id=>id.startsWith('sun.'),weather:id=>id.startsWith('weather.')};
const xpfKind=k=>/_switch$|^output_source_/.test(k)?'switch':k==='charge_source'?'select':k==='inverter_mode'?'sensor':k==='inverter_current'?'current':k==='sun_entity'?'sun':k==='weather_entity'?'weather':k==='grid_status'?'status':k==='price_sensor'?'price':/_cost$/.test(k)?'money':/^daily_/.test(k)?'energy':/soc$|humidity$|^reserve/.test(k)?'percent':/voltage/.test(k)?'volt':/temp/.test(k)?'temp':k==='frequency'?'freq':'power';
const SUNTICKS=(()=>{let s='';const N=96;const cl=t=>{const m=(a,b)=>Math.round(a+(b-a)*t).toString(16).padStart(2,'0');return '#'+m(255,224)+m(167,83)+m(38,63);};for(let i=0;i<N;i++){const t=i/(N-1),a=(-135+270*t)*Math.PI/180,sn=Math.sin(a),cs=Math.cos(a);s+=`<line class="srtk" stroke="${cl(t)}" x1="${(250+32*sn).toFixed(2)}" y1="${(38-32*cs).toFixed(2)}" x2="${(250+40*sn).toFixed(2)}" y2="${(38-40*cs).toFixed(2)}"/>`;}return s;})();
const MPPT_ROWS=[1,2,3].map(k=>`<g id="mp${k}" class="mpr" style="display:none"><rect x="108" y="-7" width="90" height="14" fill="transparent" pointer-events="all"/><text id="ml${k}" x="112" y="0" class="pvh" style="text-anchor:start"></text><text id="mw${k}" x="166" y="0" class="pvv" style="text-anchor:end;fill:var(--t1);opacity:0.8"></text><text id="mv${k}" x="172" y="0" class="pvu" style="text-anchor:start"></text></g>`).join('');
// Two PV inputs: a small sun each (name above, power and voltage below), lines merging into the total
const TWIN_SVG=`<g id="twin" style="display:none">${[1,2].map(k=>{const x=k===1?220:280,d=`M${x},48 C${x},59 250,53 250,65`;return `<g id="tw${k}" style="cursor:pointer"><rect x="${x-23}" y="-20" width="46" height="68" fill="transparent" pointer-events="all"/><text x="${x}" y="-11" class="vl" id="twn${k}" style="font-size:8px;letter-spacing:0"></text><g id="twsun${k}"><use href="#sunG" transform="translate(${x} 9) scale(0.65) translate(-250 -38)"/></g><text x="${x}" y="33" class="vc" id="tww${k}" style="font-size:12px;font-weight:700;fill:var(--t1)"></text><text x="${x}" y="44" class="vc" id="twv${k}" style="font-size:9px"></text></g><path class="fl" id="twl${k}" d="${d}"/><path class="twf" id="twf${k}" d="${d}" fill="none" stroke="var(--green)" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 5"/>`;}).join('')}<rect id="twbox" x="204" y="66" width="92" height="28" rx="10" fill="rgba(128,134,144,0.07)" stroke="var(--xnb,#8a909a)" stroke-width="1.3"/></g>`;
const XPF_ARROW={chevron:{up:['M-4.5 2.5 L0 -2.5 L4.5 2.5'],down:['M-4.5 -2.5 L0 2.5 L4.5 -2.5'],flat:['M-5 0 L5 0']},arrow:{up:['M-5 5 L4 -4','M-1 -4 L4 -4 L4 1'],down:['M-5 -4 L4 5','M4 0 L4 5 L-1 5'],flat:['M-6 0 L4.5 0','M1.5 -3 L5 0 L1.5 3']}};
const XPF_NUDGE={chevron:{up:[{transform:'translateY(2px)',opacity:0.4},{transform:'translateY(0)',opacity:1}],down:[{transform:'translateY(-2px)',opacity:0.4},{transform:'translateY(0)',opacity:1}]},arrow:{up:[{transform:'translate(-2px,2px)',opacity:0.4},{transform:'translate(0,0)',opacity:1}],down:[{transform:'translate(-2px,-2px)',opacity:0.4},{transform:'translate(0,0)',opacity:1}]}};
const WXW=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#64D2FF" stroke-width="1.8" stroke-linecap="round"><path class="wxa wxwi" d="M-14 0h16a4 4 0 1 0-4-4"/><path class="wxa wxwi" style="animation-delay:.6s" d="M-10 6h20a4 4 0 1 1-4 4"/></g>`;
const WXA=i=>`<g transform="translate(250 38) scale(.9) translate(-32 -36)">${i}</g>`;
const WCP='M19 44h27a9 9 0 0 0 0-18a13 13 0 0 0-25-3a10.6 10.6 0 0 0-2 21z';
const WCL=(t,d,c)=>`<g transform="${t||'translate(0 0)'}"><path class="wxa wxcl ${c||'wxc'}" d="${d||WCP}"/></g>`;
const WDR=a=>`<g stroke="#0A84FF" stroke-width="3" stroke-linecap="round">${a.map((p,i)=>`<line class="wxa wxdr" style="animation-delay:${(p[2]!==undefined?p[2]:i*.25).toFixed(2)}s" x1="${p[0]}" y1="${p[1]}" x2="${p[0]-3}" y2="${p[1]+8}"/>`).join('')}</g>`;
const WBO='<polygon class="wxa wxbo" points="33,40 25,52 31,52 28,62 39,48 33,48 36,40" fill="#FFD60A"/>';
const WSN=(x,y,dl)=>`<g class="wxa wxsn" style="animation-delay:${dl}s" stroke="#fff" stroke-width="2" stroke-linecap="round"><line x1="${x}" y1="${y-4.5}" x2="${x}" y2="${y+4.5}"/><line x1="${x-3.9}" y1="${y-2.2}" x2="${x+3.9}" y2="${y+2.2}"/><line x1="${x-3.9}" y1="${y+2.2}" x2="${x+3.9}" y2="${y-2.2}"/></g>`;
const WHA=[[21,51,3,0],[32,54,3,.35],[43,51,3,.7],[27,59,2.3,.55],[38,59,2.3,.15]].map(p=>`<circle class="wxa wxha" style="animation-delay:${p[3]}s" cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#fff" stroke="#64D2FF" stroke-width="1.5"/>`).join('');
const WST=(x,y,r,dl)=>`<path class="wxa wxst" style="animation-delay:${dl}s" fill="#fff" d="M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z"/>`;
const WXK={partlycloudy:'p',cloudy:'c',rainy:'r',pouring:'po',lightning:'l','lightning-rainy':'lr',snowy:'s','snowy-rainy':'sr',hail:'h',fog:'f',windy:'w','windy-variant':'wv',exceptional:'x'};
const WXL={'':[0,0,1,1],p:[-4.5,-12.6,.75,1],w:[-8,-5,.7,1]};
const WXG={'':'',
p:WXA(WCL('','M21 50h25a8.5 8.5 0 0 0 0-17a12 12 0 0 0-23-2.5a9.8 9.8 0 0 0-2 19.5z')),
c:WXA(WCL('translate(8 -6)','M24 34h20a7 7 0 0 0 0-14a10 10 0 0 0-19-2.3a8 8 0 0 0-1 16.3z','wxc2')+WCL('translate(-2 6)')),
r:WXA(WDR([[24,47],[33,47,.5],[42,47,.25]])+WCL()),
po:WXA(WDR([[22,47],[29,47,.5],[36,47,.25],[43,47,.75]])+WCL()),
l:WXA(WBO+WCL()),
lr:WXA(WDR([[21,48],[44,48,.5]])+WBO+WCL()),
s:WXA(WSN(22,53,0)+WSN(33,56,.7)+WSN(43,52,1.4)+WCL()),
sr:WXA(WDR([[23,48],[42,48,.5]])+WSN(31,54,.3)+WCL()),
h:WXA(WHA+WCL()),
f:WXA(WCL('translate(0 -6)')+'<g stroke="#AEAEB2" stroke-width="3" stroke-linecap="round"><line class="wxa wxfg" x1="14" y1="47" x2="50" y2="47"/><line class="wxa wxfg" style="animation-delay:1.5s" x1="20" y1="54" x2="44" y2="54"/></g>'),
w:WXW(254,44,1.3),
wv:WXA(WCL('translate(0 -4)','M24 34h20a7 7 0 0 0 0-14a10 10 0 0 0-19-2.3a8 8 0 0 0-1 16.3z')+'<g fill="none" stroke="#64D2FF" stroke-width="2.6" stroke-linecap="round"><path class="wxa wxwi" d="M10 40h30a5 5 0 1 0-5-5"/><path class="wxa wxwi" style="animation-delay:.6s" d="M14 48h34a5 5 0 1 1-5 5"/></g>'),
x:WXA('<g class="wxa wxpu"><path d="M32 12L55 52H9z" fill="#FF9F0A" stroke="#FF9F0A" stroke-width="5" stroke-linejoin="round"/><rect x="29.5" y="25" width="5" height="15" rx="2.5" fill="#1c1c1e"/><circle cx="32" cy="46" r="3" fill="#1c1c1e"/></g>')};
const WXN=WST(275,15,4.5,0)+WST(284,29,3,1.2);
const FLBL={solar:t=>t.ps+' (MPPT1)',solar2:t=>t.ps+' (MPPT2)',solar3:t=>t.ps+' (MPPT3)',battery:t=>t.pb,battery_charge:t=>t.pbc+' '+t.sp,battery_discharge:t=>t.pbd+' '+t.sp,soc:t=>t.sc,grid:t=>t.pg,load:t=>t.pl,inverter_power:t=>t.iac+' '+t.op,grid_voltage:t=>t.vg+' (L1)',grid_voltage_l2:t=>t.vg+' L2 '+t.op,grid_voltage_l3:t=>t.vg+' L3 '+t.op,battery_voltage:t=>t.vb,reserve_entity:t=>(t&&t.rsv)||'Backup Reserve SOC (optional)',temperature:t=>t.ti,indoor_temp:t=>t.tih,battery_temperature:t=>t.tb,frequency:t=>t.fq,grid_status:t=>t.gs,pv_voltage:t=>t.vp+' (MPPT1)',pv_voltage2:t=>t.vp+' (MPPT2)',pv_voltage3:t=>t.vp+' (MPPT3)',sun_entity:t=>(t&&t.sun)||'Sun Entity (solar ring)',daily_solar:t=>t.dso,daily_import:t=>t.dim,daily_export:t=>t.dex,daily_load:t=>t.dlo,daily_charge:t=>t.dch,daily_discharge:t=>t.ddi,weather_entity:t=>(t&&t.wx)||'Weather Entity (sun icon)',weather_temp:t=>t.wt,weather_humidity:t=>t.wh,charger_ac_power:t=>t.chg+' AC '+t.op,charger_dc_power:t=>t.chg+' DC '+t.op,ev_power:t=>t.evp+' '+t.op,ev_soc:t=>t.evs+' '+t.op,backup_power:t=>(t.bkp||'Backup Loads Power')+' '+t.op,daily_ev:t=>t.evd+' '+t.op,grid_meter:t=>(t.gm||'Main Grid Meter Power')+' '+t.op,import_cost:t=>t.cim,export_cost:t=>t.cex,price_sensor:t=>t.pr+' '+t.op,extra1_power:t=>t.exc+' 1 '+t.op,extra2_power:t=>t.exc+' 2 '+t.op,extra3_power:t=>t.exc+' 3 '+t.op,extra4_power:t=>t.exc+' 4 \u2193 '+t.op,extra5_power:t=>t.exc+' 5 \u2193 '+t.op,extra6_power:t=>t.exc+' 6 \u2193 '+t.op,extra1_switch:t=>t.exc+' 1 switch '+t.op,extra2_switch:t=>t.exc+' 2 switch '+t.op,extra3_switch:t=>t.exc+' 3 switch '+t.op,extra4_switch:t=>t.exc+' 4 \u2193 switch '+t.op,extra5_switch:t=>t.exc+' 5 \u2193 switch '+t.op,extra6_switch:t=>t.exc+' 6 \u2193 switch '+t.op,charge_source:t=>'Charge source '+t.op,output_source_battery:t=>'Output source SBU '+t.op,output_source_solar:t=>'Output source SUB '+t.op,output_source_utility:t=>'Output source USB '+t.op,inverter_mode:t=>'Inverter mode '+t.op};
FLBL.inverter_current=t=>t.iac+' (A) '+t.op;for(let n=7;n<=12;n++){FLBL['extra'+n+'_power']=t=>t.exc+' '+n+' '+t.op;FLBL['extra'+n+'_switch']=t=>t.exc+' '+n+' switch '+t.op;}
const EDL={"pt":{"iac":"Pot\u00eancia AC do Inversor","gm":"Pot\u00eancia Contador Rede","chg":"Pot\u00eancia Carregador Bateria","rsv":"Reserva Backup SOC (opcional)","wx":"Entidade Meteo (\u00edcone sol)","ps":"Pot\u00eancia Solar","pb":"Pot\u00eancia Bateria","pbc":"Pot\u00eancia Carga Bat.","pbd":"Pot\u00eancia Descarga Bat.","sc":"SOC Bateria","pg":"Pot\u00eancia Rede","pl":"Pot\u00eancia Consumo","vg":"Tens\u00e3o Rede","vb":"Tens\u00e3o Bateria","vp":"Tens\u00e3o PV","sun":"Entidade Sol (anel solar)","ti":"Temp. Inversor","tih":"Temp. Interior","tb":"Temp. Bateria","fq":"Frequ\u00eancia Rede","gs":"Estado Rede","dso":"Solar Di\u00e1rio","dim":"Importa\u00e7\u00e3o Di\u00e1ria","dex":"Exporta\u00e7\u00e3o Di\u00e1ria","dlo":"Consumo Di\u00e1rio","dch":"Carga Di\u00e1ria","ddi":"Descarga Di\u00e1ria","wt":"Temp. Exterior","wh":"Humidade","evp":"Pot\u00eancia Carregador EV","evs":"SOC EV","evd":"Energia EV Di\u00e1ria","cim":"Custo Importa\u00e7\u00e3o Di\u00e1rio","cex":"Ganhos Exporta\u00e7\u00e3o Di\u00e1rios","op":"(opcional)","sp":"(separado, opcional)","pr":"Pre\u00e7o Eletricidade","exc":"Pot\u00eancia Consumo Extra","bkp":"Pot\u00eancia Cargas Backup"},"sv":{"iac":"V\u00e4xelriktarens AC-effekt","gm":"Effekt huvudm\u00e4tare","chg":"Effekt batteriladdare","rsv":"Reserv-SOC f\u00f6r backup (valfritt)","wx":"V\u00e4derentitet (solikon)","ps":"Solcellseffekt","pb":"Batterieffekt","pbc":"Laddeffekt bat.","pbd":"Urladdningseffekt bat.","sc":"Batteri-SOC","pg":"N\u00e4teffekt","pl":"F\u00f6rbrukningseffekt","vg":"N\u00e4tsp\u00e4nning","vb":"Batterisp\u00e4nning","vp":"PV-sp\u00e4nning","sun":"Solentitet (solring)","ti":"V\u00e4xelriktartemp.","tih":"Inomhustemp.","tb":"Batteritemp.","fq":"N\u00e4tfrekvens","gs":"N\u00e4tstatus","dso":"Daglig solproduktion","dim":"Daglig import","dex":"Daglig export","dlo":"Daglig f\u00f6rbrukning","dch":"Daglig laddning","ddi":"Daglig urladdning","wt":"Utetemp.","wh":"Luftfuktighet","evp":"Laddeffekt elbil","evs":"Elbil-SOC","evd":"Daglig elbilsenergi","cim":"Daglig importkostnad","cex":"Daglig exportint\u00e4kt","op":"(valfritt)","sp":"(separat, valfritt)","pr":"Elpris","exc":"Effekt extra f\u00f6rbrukare","bkp":"Effekt reservlaster"},"de":{"iac":"AC-Leistung Wechselrichter","gm":"Leistung Hauptz\u00e4hler","chg":"Leistung Batterieladeger\u00e4t","rsv":"Backup-Reserve SOC (optional)","wx":"Wetter-Entit\u00e4t (Sonnensymbol)","ps":"Solarleistung","pb":"Batterieleistung","pbc":"Ladeleistung Bat.","pbd":"Entladeleistung Bat.","sc":"Batterie-SOC","pg":"Netzleistung","pl":"Verbrauchsleistung","vg":"Netzspannung","vb":"Batteriespannung","vp":"PV-Spannung","sun":"Sonnen-Entit\u00e4t (Ring)","ti":"WR-Temp.","tih":"Innentemp.","tb":"Bat.-Temp.","fq":"Netzfrequenz","gs":"Netzstatus","dso":"Tagesertrag Solar","dim":"Tagesimport","dex":"Tagesexport","dlo":"Tagesverbrauch","dch":"Tagesladung","ddi":"Tagesentladung","wt":"Au\u00dfentemp.","wh":"Luftfeuchte","evp":"EV-Ladeleistung","evs":"EV-SOC","evd":"EV-Tagesenergie","cim":"T\u00e4gl. Importkosten","cex":"T\u00e4gl. Exporterl\u00f6s","op":"(optional)","sp":"(getrennt, optional)","pr":"Strompreis","exc":"Leistung Zusatzverbraucher","bkp":"Leistung Notstromverbraucher"},"fr":{"iac":"Puissance AC onduleur","gm":"Puissance compteur principal","chg":"Puissance chargeur batterie","rsv":"R\u00e9serve de secours SOC (optionnel)","wx":"Entit\u00e9 m\u00e9t\u00e9o (ic\u00f4ne soleil)","ps":"Puissance solaire","pb":"Puissance batterie","pbc":"Puissance charge bat.","pbd":"Puissance d\u00e9charge bat.","sc":"SOC batterie","pg":"Puissance r\u00e9seau","pl":"Puissance conso.","vg":"Tension r\u00e9seau","vb":"Tension batterie","vp":"Tension PV","sun":"Entit\u00e9 soleil (anneau)","ti":"Temp. onduleur","tih":"Temp. intérieure","tb":"Temp. batterie","fq":"Fr\u00e9quence r\u00e9seau","gs":"\u00c9tat r\u00e9seau","dso":"Solaire journalier","dim":"Import journalier","dex":"Export journalier","dlo":"Conso. journali\u00e8re","dch":"Charge journali\u00e8re","ddi":"D\u00e9charge journali\u00e8re","wt":"Temp. ext.","wh":"Humidit\u00e9","evp":"Puissance chargeur VE","evs":"SOC VE","evd":"\u00c9nergie VE journali\u00e8re","cim":"Co\u00fbt import journalier","cex":"Gains export journaliers","op":"(optionnel)","sp":"(s\u00e9par\u00e9, optionnel)","pr":"Prix \u00e9lectricit\u00e9","exc":"Puissance conso. suppl\u00e9mentaire","bkp":"Puissance charges secourues"},"es":{"iac":"Potencia AC inversor","gm":"Potencia contador principal","chg":"Potencia cargador bater\u00eda","rsv":"Reserva de respaldo SOC (opcional)","wx":"Entidad tiempo (icono sol)","ps":"Potencia solar","pb":"Potencia bater\u00eda","pbc":"Potencia carga bat.","pbd":"Potencia descarga bat.","sc":"SOC bater\u00eda","pg":"Potencia red","pl":"Potencia consumo","vg":"Tensi\u00f3n red","vb":"Tensi\u00f3n bater\u00eda","vp":"Tensi\u00f3n PV","sun":"Entidad sol (anillo)","ti":"Temp. inversor","tih":"Temp. interior","tb":"Temp. bater\u00eda","fq":"Frecuencia red","gs":"Estado red","dso":"Solar diario","dim":"Importaci\u00f3n diaria","dex":"Exportaci\u00f3n diaria","dlo":"Consumo diario","dch":"Carga diaria","ddi":"Descarga diaria","wt":"Temp. exterior","wh":"Humedad","evp":"Potencia cargador VE","evs":"SOC VE","evd":"Energ\u00eda VE diaria","cim":"Coste importaci\u00f3n diario","cex":"Ganancias exportaci\u00f3n diarias","op":"(opcional)","sp":"(separado, opcional)","pr":"Precio electricidad","exc":"Potencia consumo extra","bkp":"Potencia cargas de respaldo"},"it":{"iac":"Potenza AC inverter","gm":"Potenza contatore principale","chg":"Potenza caricabatterie","rsv":"Riserva backup SOC (opzionale)","wx":"Entit\u00e0 meteo (icona sole)","ps":"Potenza solare","pb":"Potenza batteria","pbc":"Potenza carica bat.","pbd":"Potenza scarica bat.","sc":"SOC batteria","pg":"Potenza rete","pl":"Potenza consumo","vg":"Tensione rete","vb":"Tensione batteria","vp":"Tensione PV","sun":"Entit\u00e0 sole (anello)","ti":"Temp. inverter","tih":"Temp. interna","tb":"Temp. batteria","fq":"Frequenza rete","gs":"Stato rete","dso":"Solare giornaliero","dim":"Import giornaliero","dex":"Export giornaliero","dlo":"Consumo giornaliero","dch":"Carica giornaliera","ddi":"Scarica giornaliera","wt":"Temp. esterna","wh":"Umidit\u00e0","evp":"Potenza caricatore EV","evs":"SOC EV","evd":"Energia EV giornaliera","cim":"Costo import giornaliero","cex":"Guadagni export giornalieri","op":"(opzionale)","sp":"(separato, opzionale)","pr":"Prezzo elettricit\u00e0","exc":"Potenza consumo extra","bkp":"Potenza carichi backup"},"nl":{"iac":"AC-vermogen omvormer","gm":"Vermogen hoofdmeter","chg":"Vermogen batterijlader","rsv":"Back-upreserve SOC (optioneel)","wx":"Weer-entiteit (zonicoon)","ps":"Zonnevermogen","pb":"Batterijvermogen","pbc":"Laadvermogen bat.","pbd":"Ontlaadvermogen bat.","sc":"Batterij-SOC","pg":"Netvermogen","pl":"Verbruiksvermogen","vg":"Netspanning","vb":"Batterijspanning","vp":"PV-spanning","sun":"Zon-entiteit (ring)","ti":"Omvormer temp.","tih":"Binnentemp.","tb":"Batterij temp.","fq":"Netfrequentie","gs":"Netstatus","dso":"Dagelijks zonne","dim":"Dagelijkse import","dex":"Dagelijkse export","dlo":"Dagelijks verbruik","dch":"Dagelijkse lading","ddi":"Dagelijkse ontlading","wt":"Buitentemp.","wh":"Vochtigheid","evp":"EV-laadvermogen","evs":"EV-SOC","evd":"Dagelijkse EV-energie","cim":"Dagelijkse importkosten","cex":"Dagelijkse exportopbrengst","op":"(optioneel)","sp":"(gescheiden, optioneel)","pr":"Stroomprijs","exc":"Vermogen extra verbruiker","bkp":"Vermogen noodstroomgroepen"},"pl":{"iac":"Moc AC falownika","gm":"Moc licznika g\u0142\u00f3wnego","chg":"Moc \u0142adowarki baterii","rsv":"Rezerwa awaryjna SOC (opcjonalnie)","wx":"Encja pogody (ikona s\u0142o\u0144ca)","ps":"Moc PV","pb":"Moc baterii","pbc":"Moc \u0142adowania bat.","pbd":"Moc roz\u0142adowania bat.","sc":"SOC baterii","pg":"Moc sieci","pl":"Moc obci\u0105\u017cenia","vg":"Napi\u0119cie sieci","vb":"Napi\u0119cie baterii","vp":"Napi\u0119cie PV","sun":"Encja s\u0142o\u0144ca (pier\u015bcie\u0144)","ti":"Temp. falownika","tih":"Temp. wewn.","tb":"Temp. baterii","fq":"Cz\u0119stotliwo\u015b\u0107 sieci","gs":"Stan sieci","dso":"Dzienny solar","dim":"Dzienny import","dex":"Dzienny eksport","dlo":"Dzienne zu\u017cycie","dch":"Dzienne \u0142adowanie","ddi":"Dzienne roz\u0142adowanie","wt":"Temp. zewn.","wh":"Wilgotno\u015b\u0107","evp":"Moc \u0142adowarki EV","evs":"SOC EV","evd":"Dzienna energia EV","cim":"Dzienny koszt importu","cex":"Dzienny zysk z eksportu","op":"(opcjonalnie)","sp":"(osobno, opcjonalnie)","pr":"Cena energii","exc":"Moc dodatkowego odbiornika","bkp":"Moc obci\u0105\u017ce\u0144 awaryjnych"}};

// Editor option labels and choices: English text is the key (EDK), translations by position (EDX); a missing one falls back to English
const EDK=["Grid icon","Home icon","Inverter icon","Theme","Card style","Energy source frame","Solar / PV","Charger included in battery power","Layout","Grid min. (W)","Animations","Flow speed","Flow density","Detail level","Sensor power unit","Temp. unit","Energy chart","Values font (px)","MPPT text scale","Battery chart","Solar forecast (chart)","Flow style","Flow size","Extra Consumer","Name","Icon","Dark","Light","On","Off","Shown","Hidden (no PV system)","Yes (shunt / BMS)","No (inverter only)","Full","Compact","Always","Proportional to power","Synced","Everything configured","Essential","Normal","Technical","Top","Bottom","Chevrons","Comet","Appliances","Heat Pump","Garage/Shed","Car / EV charger","Generic","Backup loads","Backup loads included in home power","Yes","No","EV charger position","Home side (behind the inverter)","Grid side (shared bus)","Main meter polarity","Same as grid","Backup loads icon","Node glow"];
const EDX={"pt":["\u00cdcone da rede","\u00cdcone da casa","\u00cdcone do inversor","Tema","Estilo do cart\u00e3o","Moldura origem da energia","Solar / PV","Carregador inclu\u00eddo na pot\u00eancia da bateria","Disposi\u00e7\u00e3o","Rede m\u00edn. (W)","Anima\u00e7\u00f5es","Velocidade do fluxo","Densidade do fluxo","N\u00edvel de detalhe","Unidade dos sensores de pot\u00eancia","Unidade de temp.","Gr\u00e1fico de energia","Tamanho dos valores (px)","Escala do texto MPPT","Gr\u00e1fico da bateria","Previs\u00e3o solar (gr\u00e1fico)","Estilo do fluxo","Tamanho do fluxo","Consumo Extra","Nome","\u00cdcone","Escuro","Claro","Ligado","Desligado","Vis\u00edvel","Oculto (sem pain\u00e9is)","Sim (shunt / BMS)","N\u00e3o (s\u00f3 inversor)","Completo","Compacto","Sempre","Proporcional \u00e0 pot\u00eancia","Sincronizado","Tudo o que est\u00e1 configurado","Essencial","Normal","T\u00e9cnico","Em cima","Em baixo","Setas","Cometa","Eletrodom\u00e9sticos","Bomba de calor","Garagem/Anexo","Carro / Carregador EV","Gen\u00e9rico","Cargas backup","Cargas backup inclu\u00eddas no consumo da casa","Sim","N\u00e3o","Posi\u00e7\u00e3o do carregador VE","Lado da casa (atr\u00e1s do inversor)","Lado da rede (barramento partilhado)","Polaridade do contador principal","Igual \u00e0 rede","\u00cdcone das cargas backup","Brilho nos n\u00f3s"],"sv":["N\u00e4tikon","Hemikon","V\u00e4xelriktarikon","Tema","Kortstil","Ram f\u00f6r energik\u00e4lla","Sol / PV","Laddare ing\u00e5r i batterieffekt","Layout","N\u00e4t min. (W)","Animationer","Fl\u00f6deshastighet","Fl\u00f6dest\u00e4thet","Detaljniv\u00e5","Effektsensorernas enhet","Temp.-enhet","Energidiagram","Teckenstorlek v\u00e4rden (px)","MPPT-textskala","Batteridiagram","Solprognos (diagram)","Fl\u00f6desstil","Fl\u00f6desstorlek","Extra f\u00f6rbrukare","Namn","Ikon","M\u00f6rkt","Ljust","P\u00e5","Av","Visas","Dold (ingen solcellsanl\u00e4ggning)","Ja (shunt / BMS)","Nej (endast v\u00e4xelriktare)","Full","Kompakt","Alltid","Proportionell mot effekt","Synkroniserad","Allt som \u00e4r konfigurerat","V\u00e4sentligt","Normal","Teknisk","\u00d6verst","Nederst","Pilar","Komet","Vitvaror","V\u00e4rmepump","Garage/F\u00f6rr\u00e5d","Bil / Elbilsladdare","Allm\u00e4n","Reservlaster","Reservlaster ing\u00e5r i husets effekt","Ja","Nej","Laddboxens placering","Hussidan (efter v\u00e4xelriktaren)","N\u00e4tsidan (delad skena)","Huvudm\u00e4tarens polaritet","Samma som n\u00e4tet","Ikon f\u00f6r reservlaster","Sken runt noderna"],"de":["Netz-Symbol","Haus-Symbol","Wechselrichter-Symbol","Design","Kartenstil","Rahmen Energiequelle","Solar / PV","Ladeger\u00e4t in Batterieleistung enthalten","Layout","Netz min. (W)","Animationen","Flussgeschwindigkeit","Flussdichte","Detailstufe","Einheit der Leistungssensoren","Temp.-Einheit","Energiediagramm","Schriftgr\u00f6\u00dfe Werte (px)","MPPT-Textgr\u00f6\u00dfe","Batteriediagramm","Solarprognose (Diagramm)","Flussstil","Flussgr\u00f6\u00dfe","Zusatzverbraucher","Name","Symbol","Dunkel","Hell","An","Aus","Sichtbar","Ausgeblendet (keine PV-Anlage)","Ja (Shunt / BMS)","Nein (nur Wechselrichter)","Voll","Kompakt","Immer","Proportional zur Leistung","Synchron","Alles Konfigurierte","Wesentlich","Normal","Technisch","Oben","Unten","Pfeile","Komet","Haushaltsger\u00e4te","W\u00e4rmepumpe","Garage/Schuppen","Auto / Wallbox","Allgemein","Notstromverbraucher","Notstromverbraucher im Hausverbrauch enthalten","Ja","Nein","Position der Wallbox","Hausseite (hinter dem Wechselrichter)","Netzseite (gemeinsame Sammelschiene)","Polarit\u00e4t des Hauptz\u00e4hlers","Wie Netz","Symbol Backup-Verbraucher","Leuchten der Knoten"],"fr":["Ic\u00f4ne r\u00e9seau","Ic\u00f4ne maison","Ic\u00f4ne onduleur","Th\u00e8me","Style de carte","Cadre source d'\u00e9nergie","Solaire / PV","Chargeur inclus dans la puissance batterie","Disposition","R\u00e9seau min. (W)","Animations","Vitesse du flux","Densit\u00e9 du flux","Niveau de d\u00e9tail","Unit\u00e9 des capteurs de puissance","Unit\u00e9 de temp.","Graphique d'\u00e9nergie","Taille des valeurs (px)","\u00c9chelle du texte MPPT","Graphique batterie","Pr\u00e9vision solaire (graphique)","Style du flux","Taille du flux","Consommateur suppl\u00e9mentaire","Nom","Ic\u00f4ne","Sombre","Clair","Activ\u00e9","D\u00e9sactiv\u00e9","Affich\u00e9","Masqu\u00e9 (pas de PV)","Oui (shunt / BMS)","Non (onduleur seul)","Complet","Compact","Toujours","Proportionnel \u00e0 la puissance","Synchronis\u00e9","Tout ce qui est configur\u00e9","Essentiel","Normal","Technique","En haut","En bas","Chevrons","Com\u00e8te","\u00c9lectrom\u00e9nager","Pompe \u00e0 chaleur","Garage/Abri","Voiture / Borne VE","G\u00e9n\u00e9rique","Charges secourues","Charges secourues incluses dans la conso. maison","Oui","Non","Position de la borne VE","C\u00f4t\u00e9 maison (apr\u00e8s l'onduleur)","C\u00f4t\u00e9 r\u00e9seau (jeu de barres partag\u00e9)","Polarit\u00e9 du compteur principal","Comme le r\u00e9seau","Ic\u00f4ne charges secourues","Halo des n\u0153uds"],"es":["Icono de red","Icono de casa","Icono del inversor","Tema","Estilo de tarjeta","Marco origen de la energ\u00eda","Solar / FV","Cargador incluido en la potencia de bater\u00eda","Dise\u00f1o","Red m\u00edn. (W)","Animaciones","Velocidad del flujo","Densidad del flujo","Nivel de detalle","Unidad de los sensores de potencia","Unidad de temp.","Gr\u00e1fico de energ\u00eda","Tama\u00f1o de los valores (px)","Escala del texto MPPT","Gr\u00e1fico de bater\u00eda","Previsi\u00f3n solar (gr\u00e1fico)","Estilo del flujo","Tama\u00f1o del flujo","Consumo extra","Nombre","Icono","Oscuro","Claro","Activado","Desactivado","Visible","Oculto (sin paneles)","S\u00ed (shunt / BMS)","No (solo inversor)","Completo","Compacto","Siempre","Proporcional a la potencia","Sincronizado","Todo lo configurado","Esencial","Normal","T\u00e9cnico","Arriba","Abajo","Flechas","Cometa","Electrodom\u00e9sticos","Bomba de calor","Garaje/Cobertizo","Coche / Cargador VE","Gen\u00e9rico","Cargas de respaldo","Cargas de respaldo incluidas en el consumo del hogar","S\u00ed","No","Posici\u00f3n del cargador VE","Lado de la casa (tras el inversor)","Lado de la red (barra compartida)","Polaridad del contador principal","Igual que la red","Icono cargas de respaldo","Brillo de los nodos"],"it":["Icona rete","Icona casa","Icona inverter","Tema","Stile scheda","Cornice origine energia","Solare / FV","Caricatore incluso nella potenza batteria","Layout","Rete min. (W)","Animazioni","Velocit\u00e0 del flusso","Densit\u00e0 del flusso","Livello di dettaglio","Unit\u00e0 dei sensori di potenza","Unit\u00e0 di temp.","Grafico energia","Dimensione valori (px)","Scala testo MPPT","Grafico batteria","Previsione solare (grafico)","Stile del flusso","Dimensione del flusso","Consumo extra","Nome","Icona","Scuro","Chiaro","Attivo","Disattivo","Visibile","Nascosto (senza FV)","S\u00ec (shunt / BMS)","No (solo inverter)","Completo","Compatto","Sempre","Proporzionale alla potenza","Sincronizzato","Tutto ci\u00f2 che \u00e8 configurato","Essenziale","Normale","Tecnico","In alto","In basso","Frecce","Cometa","Elettrodomestici","Pompa di calore","Garage/Capanno","Auto / Wallbox","Generico","Carichi backup","Carichi backup inclusi nel consumo casa","S\u00ec","No","Posizione del caricatore EV","Lato casa (dopo l'inverter)","Lato rete (barra condivisa)","Polarit\u00e0 del contatore principale","Come la rete","Icona carichi backup","Alone dei nodi"],"nl":["Netpictogram","Huispictogram","Omvormerpictogram","Thema","Kaartstijl","Kader energiebron","Zon / PV","Lader inbegrepen in batterijvermogen","Indeling","Net min. (W)","Animaties","Stroomsnelheid","Stroomdichtheid","Detailniveau","Eenheid van de vermogenssensoren","Temp.-eenheid","Energiegrafiek","Lettergrootte waarden (px)","MPPT-tekstschaal","Batterijgrafiek","Zonneprognose (grafiek)","Stroomstijl","Stroomgrootte","Extra verbruiker","Naam","Pictogram","Donker","Licht","Aan","Uit","Zichtbaar","Verborgen (geen PV)","Ja (shunt / BMS)","Nee (alleen omvormer)","Volledig","Compact","Altijd","Evenredig met vermogen","Gesynchroniseerd","Alles wat is ingesteld","Essentieel","Normaal","Technisch","Boven","Onder","Pijlen","Komeet","Huishoudapparaten","Warmtepomp","Garage/Schuur","Auto / Laadpaal","Algemeen","Noodstroomgroepen","Noodstroomgroepen inbegrepen in huisverbruik","Ja","Nee","Positie laadpaal","Huiszijde (achter de omvormer)","Netzijde (gedeelde rail)","Polariteit hoofdmeter","Zelfde als net","Pictogram back-uplasten","Gloed rond knooppunten"],"pl":["Ikona sieci","Ikona domu","Ikona falownika","Motyw","Styl karty","Ramka \u017ar\u00f3d\u0142a energii","Fotowoltaika / PV","\u0141adowarka wliczona w moc baterii","Uk\u0142ad","Sie\u0107 min. (W)","Animacje","Pr\u0119dko\u015b\u0107 przep\u0142ywu","G\u0119sto\u015b\u0107 przep\u0142ywu","Poziom szczeg\u00f3\u0142\u00f3w","Jednostka czujnik\u00f3w mocy","Jednostka temp.","Wykres energii","Rozmiar warto\u015bci (px)","Skala tekstu MPPT","Wykres baterii","Prognoza solarna (wykres)","Styl przep\u0142ywu","Rozmiar przep\u0142ywu","Dodatkowy odbiornik","Nazwa","Ikona","Ciemny","Jasny","W\u0142.","Wy\u0142.","Widoczne","Ukryte (brak PV)","Tak (bocznik / BMS)","Nie (tylko falownik)","Pe\u0142ny","Kompaktowy","Zawsze","Proporcjonalnie do mocy","Zsynchronizowany","Wszystko skonfigurowane","Podstawowy","Normalny","Techniczny","G\u00f3ra","D\u00f3\u0142","Strza\u0142ki","Kometa","AGD","Pompa ciep\u0142a","Gara\u017c/Szopa","Samoch\u00f3d / \u0141adowarka EV","Og\u00f3lny","Obci\u0105\u017cenia awaryjne","Obci\u0105\u017cenia awaryjne wliczone w zu\u017cycie domu","Tak","Nie","Po\u0142o\u017cenie \u0142adowarki EV","Strona domu (za falownikiem)","Strona sieci (wsp\u00f3lna szyna)","Polaryzacja licznika g\u0142\u00f3wnego","Jak sie\u0107","Ikona odbiornik\u00f3w zapasowych","Po\u015bwiata w\u0119z\u0142\u00f3w"]};
const xpfE=lk=>{const a=EDX[lk];return t=>{const i=EDK.indexOf(t);return a&&i>=0&&a[i]?a[i]:t;};};
// Before hass arrives (setConfig comes first) the page language Home Assistant sets is used, so the card is not drawn twice
const _lk=(l,h)=>{const k=l||String(h?.locale?.language||h?.language||(typeof document!=='undefined'&&document.documentElement.lang)||'en').toLowerCase().slice(0,2);return LANG[k]?k:'en';};

// Decimal separator of the user's Home Assistant number format ("language"/"system" follow the locale)
const xpfDec=h=>{const lc=(h&&h.locale)||{},nf=lc.number_format;if(nf==='decimal_comma'||nf==='space_comma')return ',';if(nf==='comma_decimal'||nf==='quote_decimal'||nf==='none')return '.';
try{return new Intl.NumberFormat(nf==='system'?undefined:(lc.language||(h&&h.language)||'en')).format(1.5).indexOf(',')>-1?',':'.';}catch{return '.';}};
const HIST_POINTS=96;
const HIST_INTERVAL=5*60*1000;
const HIST_SLOT=24*60*60*1000/HIST_POINTS;
const RUNTIME_MIN_W=50;
const XPF_EU={Wh:0.001,kWh:1,MWh:1000,GWh:1e6,wh:0.001,kwh:1};
const ANIM_MAX_W=6000;
const ANIM_MIN_SPD=1.5;
const ANIM_MAX_SPD=3.5;
const FLOW_DUR=3; // seconds per run of a flow at playback rate 1
const FLOW_IDS=['fs','fg','fgi','fb','fh','fh2','fh3','fe','fex1','fex2','fex3','fex4','fex5','fex6','fca','fcb','fbk'];for(let n=7;n<=12;n++)FLOW_IDS.push('fex'+n);
const XPF_RATE=typeof Animation!=='undefined'&&'updatePlaybackRate' in Animation.prototype&&typeof Element!=='undefined'&&'getAnimations' in Element.prototype;

// Energy decomposition — pure, no DOM; unit-tested in test/flows.test.mjs
// Inputs in W. Sign: bat + = discharge / − = charge; grid + = import / − = export.
// Home is fed solar first, then battery, then grid; battery charge comes from grid surplus first, then solar surplus.
// Each source is capped at its measured power: an imbalance (lagging/missing sensor) stays unallocated, never phantom solar.
const xpfFlows=(sol,bat,grid,load)=>{const S=sol>0?sol:0,Gi=grid>0?grid:0,Bd=bat>0?bat:0,Bc=bat<0?-bat:0,Ld=load>0?load:0;
const sToH=Math.min(S,Ld),bDis=Math.min(Bd,Ld-sToH),gImp=Math.min(Gi,Ld-sToH-bDis),feed=sToH+bDis+gImp;
const gB=Math.min(Gi-gImp,Bc),sB=Math.min(S-sToH,Bc-gB);
return {sToH,bDis,gImp,gB,sB,feed,autarky:Ld>0?Math.max(0,Math.min(100,(sToH+bDis)/Ld*100)):0};};

// Pulse density by power: tier 0 <100 W, 1 <500 W, 2 <1500 W, 3 above; ±10% hysteresis around each boundary
const XPF_TIERS=[100,500,1500],XPF_DENS=[0.25,0.5,0.75,1];
const xpfTier=(p,prev)=>{const a=Math.abs(p);let t=0;while(t<3&&a>=XPF_TIERS[t])t++;if(prev!=null&&prev!==t){const th=XPF_TIERS[Math.min(prev,t)];if(Math.abs(a-th)<th*0.1)return prev;}return t;};
// Chart paths: monotone cubic (Fritsch–Carlson) through [[x,y],…] — smooth without overshooting the data
const xpfSmooth=P=>{const n=P.length;if(!n)return'';const f=v=>v.toFixed(1);if(n<2)return'M'+f(P[0][0])+' '+f(P[0][1]);const d=[],m=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]||1));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;for(let i=0;i<n-1;i++){if(d[i]===0){m[i]=m[i+1]=0;continue;}const a=m[i]/d[i],b=m[i+1]/d[i],q=a*a+b*b;if(q>9){const t=3/Math.sqrt(q);m[i]=t*a*d[i];m[i+1]=t*b*d[i];}}let o='M'+f(P[0][0])+' '+f(P[0][1]);for(let i=0;i<n-1;i++){const h=(P[i+1][0]-P[i][0])/3;o+='C'+f(P[i][0]+h)+' '+f(P[i][1]+m[i]*h)+' '+f(P[i+1][0]-h)+' '+f(P[i+1][1]-m[i+1]*h)+' '+f(P[i+1][0])+' '+f(P[i+1][1]);}return o;};
// Contiguous non-null runs of a 96-slot series as point lists
const xpfRuns=(a,X,Y)=>{const r=[];let cur=null;for(let k=0;k<a.length;k++){const v=a[k];if(v===null||v===undefined){cur=null;continue;}if(!cur){cur=[];r.push(cur);}cur.push([X(k),Y(v)]);}return r;};
// Energy (kWh) of a series of 15-min average powers (W)
const xpfKWh=a=>{let e=0;for(const v of a||[])if(v>0)e+=v;return e/4000;};
// Chart scale in W, rounded out to whole steps of 1, 2 or 5 (× 10ⁿ) kW: the smallest step that needs `max` lines or fewer
const xpfScale=(hi,lo,max)=>{for(let e=1000;e<1e12;e*=10)for(const m of [1,2,5]){const step=e*m,a=Math.max(1,Math.ceil(hi/step)),b=lo<-1?Math.ceil(-lo/step):0;if(a+b<=max)return {step,mx:a*step,mn:b?-b*step:0};}return {step:1000,mx:1000,mn:0};};
// Solar forecast as a curve: [slot, W] with one point per hour (its average, at the centre of the hour), from zero to zero
const xpfHourly=a=>{const h=[];for(let i=0;i<24;i++)h.push((a[i*4]+a[i*4+1]+a[i*4+2]+a[i*4+3])/4);let p=h.findIndex(v=>v>0),q=23;if(p<0)return [];while(!(h[q]>0))q--;const o=[[p*4-0.5,0]];for(let i=p;i<=q;i++)o.push([i*4+1.5,h[i]]);o.push([q*4+3.5,0]);return o;};
// Straight stretches of a flow path (horizontal / vertical 'M… L…'): {v vertical, n runs left or up, x, y top-left end, l length, a distance from the start of the path}
const xpfSegs=d=>{const p=d.match(/-?[\d.]+/g).map(Number),o=[];let a=0;for(let i=2;i<p.length;i+=2){const x=p[i-2],y=p[i-1],X=p[i],Y=p[i+1],v=x===X,n=v?Y<y:X<x,l=Math.abs(v?Y-y:X-x),k=o[o.length-1];if(!l)continue;if(k&&k.v===v&&k.n===n){k.l+=l;k.x=Math.min(k.x,X);k.y=Math.min(k.y,Y);}else o.push({v,n,x:Math.min(x,X),y:Math.min(y,Y),l,a});a+=l;}return o;};
// Evenly spread k of n pulses (k = n × density, at least 1)
const xpfShow=(n,frac)=>{const k=Math.max(1,Math.min(n,Math.round(n*frac)));return i=>Math.floor((i+1)*k/n)>Math.floor(i*k/n);};

// Detail level presets (option `detail`): defaults they bring, used only where the YAML doesn't set the option itself.
// Unset = as before (everything configured is shown). What each level hides is in the card CSS (:host(.d-…)).
const XPF_DETAIL={essential:{energy_chart:'off',battery_chart:'off',energy_frame:false},normal:{energy_chart:'bottom',battery_chart:'off',energy_frame:true},technical:{energy_chart:'bottom',battery_chart:'bottom',energy_frame:true}};
const _xdet=(raw,cfg)=>{const P=XPF_DETAIL[raw.detail];if(!P)return;for(const k in P){if(raw[k]!==undefined)continue;if(k==='energy_frame'&&raw.autarky_frame!==undefined)continue;cfg[k]=P[k];}};
// Config the editor writes back to YAML: only what differs from what the card would use anyway (brand preset + detail level
// defaults), so the YAML stays short and later preset changes still reach the card. `preset` and keys the card doesn't own are kept.
const _xmin=cfg=>{const B=_pdef(cfg.preset,cfg),P=XPF_DETAIL[cfg.detail];if(P)Object.assign(B,P);const o=cfg.type!==undefined?{type:cfg.type}:{};for(const k in cfg){if(k!=='preset'&&Object.prototype.hasOwnProperty.call(DEFAULTS,k)&&cfg[k]===B[k])continue;o[k]=cfg[k];}return o;};

// Sensor auto-detection, shared by the editor button and by new cards. A field is free when it is empty or names an entity
// that does not exist here (a brand preset's default on another brand); a field is only filled when a sensor is found.
const xpfDetect=(st,cfg)=>{const o={},free=k=>!cfg[k]||!st[cfg[k]],ids=Object.keys(st).filter(id=>id.startsWith('sensor.'));
const pow=ids.filter(id=>st[id].attributes?.device_class==='power'),pick=re=>pow.find(id=>re.test(id))||'',set=(k,v)=>{if(v&&free(k))o[k]=v;};
set('solar',pick(/pv1?_power|solar_power|photovolta/));
if(!cfg.battery_charge)set('battery',pick(/battery_power|storage_power/));
set('grid',pick(/grid_power|ct1?_power|meter_active_power/));
set('load',pick(/load_power|house_consumption|essential_power|ac_consumption/));
set('soc',ids.filter(id=>st[id].attributes?.device_class==='battery').find(id=>/battery|soc/.test(id))||'');
return o;};
// Config of a card just added from the picker: the brand whose default sensors exist here, else whatever power sensors can be found
const xpfStub=st=>{if(!st)return{preset:DEFAULTS.preset};let best='',n=1;
for(const k in PRESETS){if(k==='custom')continue;const e=PRESETS[k].e,c=['solar','battery','soc','grid','load'].filter(f=>e[f]&&st[e[f]]).length;if(c>n){n=c;best=k;}}
if(best)return{preset:best};const d=xpfDetect(st,{});return d.solar||d.grid||d.load||d.battery?{preset:'custom',...d}:{preset:DEFAULTS.preset};};

class XPowerFlowCardEditor extends HTMLElement{
  constructor(){super();this._config={};this._hass=null;this._onchange=this._fire.bind(this);}
  _esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
  setConfig(config){const merged={..._pdef(config.preset,config),...config};_xdet(config,merged);if(config.energy_frame===undefined&&config.autarky_frame!==undefined)merged.energy_frame=config.autarky_frame;delete merged.autarky_frame;if(this._ready&&JSON.stringify(merged)===JSON.stringify(this._config))return;this._config=merged;this._render();this._ready=true;}
  set hass(hass){const first=!this._hass;this._hass=hass;if(first&&this._ready)this._render();}

  _fire(e){
    if(!e.target.matches('input,select'))return;
    const cfg={...this._config};const oldLang=this._config.language;let detCh=false;
    cfg.language=this.querySelector('#ed-lang').value;
    cfg.inverter_name=this.querySelector('#ed-inv').value;
    for(const [k,id] of [['pv1_name','ed-pv1n'],['pv2_name','ed-pv2n']]){const x=this.querySelector('#'+id);if(x){cfg[k]=x.value.trim();}}
    for(const [k,id] of [['grid_icon','gicon'],['load_icon','licon'],['inverter_icon','iicon']])cfg[k]=this.querySelector('#ed-'+id).value.trim();
    cfg.extra1_name=this.querySelector('#ed-ex1name').value;
    cfg.extra1_icon=this.querySelector('#ed-ex1icon').value;
    cfg.extra2_name=this.querySelector('#ed-ex2name').value;
    cfg.extra2_icon=this.querySelector('#ed-ex2icon').value;
    cfg.extra3_name=this.querySelector('#ed-ex3name').value;
    cfg.extra3_icon=this.querySelector('#ed-ex3icon').value;
    for(const k of XN.slice(3)){cfg['extra'+k+'_name']=this.querySelector('#ed-ex'+k+'name').value;cfg['extra'+k+'_icon']=this.querySelector('#ed-ex'+k+'icon').value;}
    cfg.theme=this.querySelector('#ed-theme').value;
    cfg.compact=this.querySelector('#ed-compact').value==='true';
    cfg.energy_chart=this.querySelector('#ed-ech').value;
    cfg.battery_chart=this.querySelector('#ed-bch').value;
    cfg.solar_forecast=this.querySelector('#ed-sfc').value!=='false';
    cfg.animations=this.querySelector('#ed-anim').value;
    cfg.flow_speed=this.querySelector('#ed-fspd').value;
    {const fd=this.querySelector('#ed-fdens');if(fd)cfg.flow_density=fd.value;}
    cfg.flow_style=this.querySelector('#ed-fsty').value;
    const fszVal=parseFloat(this.querySelector('#ed-fsz').value);
    cfg.flow_size=isNaN(fszVal)?0.7:Math.min(2.5,Math.max(0.5,fszVal));
    cfg.card_style=this.querySelector('#ed-cstyle').value;
    cfg.node_layout=this.querySelector('#ed-layout').value;
    cfg.flow_lines=this.querySelector('#ed-lines').value;
    cfg.source_info=this.querySelector('#ed-sinfo').value!=='false';
    cfg.home_pulse=this.querySelector('#ed-hpulse').value!=='false';
    for(const k of ['solar','battery','grid','home','extra']){const x=parseFloat(this.querySelector('#ed-min-'+k).value);cfg['flow_min_'+k]=isNaN(x)?1:Math.min(8,Math.max(0.25,x));}
    cfg.flow_sequence=this.querySelector('#ed-seq').value!=='false';
    for(const [k,id,d,a,b] of [['flow_max_power','fmax',2000,100,100000],['flow_fast','ffast',0.5,0.2,10],['flow_slow','fslow',2,0.2,30]]){const x=parseFloat(this.querySelector('#ed-'+id).value);cfg[k]=isNaN(x)?d:Math.min(b,Math.max(a,x));}
    cfg.home_glow_mix=this.querySelector('#ed-hgm').value!=='false';
    cfg.energy_frame=this.querySelector('#ed-aframe').value!=='false';delete cfg.autarky_frame;
    cfg.glow=this.querySelector('#ed-glow').value!=='false';
    cfg.show_solar=this.querySelector('#ed-pvshow').value!=='false';
    cfg.charger_in_battery=this.querySelector('#ed-chgbat').value!=='false';
    cfg.backup_name=this.querySelector('#ed-bkname').value;
    cfg.backup_icon=this.querySelector('#ed-bkicon').value.trim();
    cfg.backup_in_load=this.querySelector('#ed-bkin').value!=='false';
    cfg.ev_position=this.querySelector('#ed-evpos').value;
    cfg.grid_meter_polarity=this.querySelector('#ed-gmpol').value;
    cfg.power_unit=this.querySelector('#ed-punit').value;
    cfg.temp_unit=this.querySelector('#ed-tunit').value;
    const gthVal=parseInt(this.querySelector('#ed-gth').value,10);
    cfg.grid_threshold=isNaN(gthVal)?0:gthVal;
    const fsVal=parseInt(this.querySelector('#ed-fsize').value,10);
    cfg.font_size=isNaN(fsVal)?24:fsVal;
    const mpsVal=parseFloat(this.querySelector('#ed-mps').value);
    cfg.mppt_scale=isNaN(mpsVal)?1:Math.min(1.6,Math.max(0.8,mpsVal));
    cfg.bat_polarity=this.querySelector('#ed-bpol').value;
    cfg.grid_polarity=this.querySelector('#ed-gpol').value;
    const socVal=parseInt(this.querySelector('#ed-ssoc').value,10);
    cfg.shutdown_soc=isNaN(socVal)?20:socVal;
    const capVal=parseInt(this.querySelector('#ed-cap').value,10);
    cfg.battery_capacity=isNaN(capVal)?5120:capVal;
    {const dl=this.querySelector('#ed-detail');if(dl){const nd=dl.value;detCh=nd!==(this._config.detail||'');if(detCh&&XPF_DETAIL[nd])Object.assign(cfg,XPF_DETAIL[nd]);cfg.detail=nd;}}
    const newPreset=this.querySelector('#ed-preset').value;
    if(newPreset!==cfg.preset&&PRESETS[newPreset]){
      const p=PRESETS[newPreset];
      Object.keys(p.e).forEach(k=>{cfg[k]=p.e[k];});
      cfg.bat_polarity=p.bat_polarity;
      cfg.grid_polarity=p.grid_polarity;
      cfg.inverter_name=p.inverter_name;
      cfg.preset=newPreset;
      this._config=cfg;
      this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:_xmin(cfg)},bubbles:true,composed:true}));
      this._render();
      return;
    }
    cfg.preset=newPreset;
    ENTITY_FIELDS.forEach(f=>{const v=this.querySelector('#ed-'+f.key);if(v){cfg[f.key]=v.value;const bad=v.value&&this._hass&&!this._hass.states[v.value];v.style.borderColor=bad?'#EF5350':'';}});
    this._config=cfg;
    this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:_xmin(cfg)},bubbles:true,composed:true}));
    // A new detail level changes the chart/frame selects above: redraw so they show it (they would otherwise undo it on the next edit)
    if(cfg.language!==oldLang||detCh)this._render();
  }

  // Entity suggestions while typing: one list per kind of sensor, picked by unit or domain
  _setIcon(n,v){const cfg={...this._config};cfg['extra'+n+'_icon']=v||'generic';this._config=cfg;this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:_xmin(cfg)},bubbles:true,composed:true}));this._render();}
  // Home Assistant's searchable icon list (loaded on demand); until then, or without it, a plain mdi:... box
  async _iconPickers(){const boxes=[...this.querySelectorAll('.ipick')];boxes.forEach(b=>{const i=b.querySelector('.iptext');if(i)i.addEventListener('change',e=>{e.stopPropagation();const v=i.value.trim();if(!v||xpfIsIco(v))this._setIcon(b.dataset.n,v);});});if(!customElements.get('ha-selector')){try{const h=window.loadCardHelpers&&await window.loadCardHelpers();if(h){const el=await h.createCardElement({type:'button'});if(el.constructor.getConfigElement)await el.constructor.getConfigElement();}}catch(e){}}if(!customElements.get('ha-selector'))return;for(const b of boxes){const n=b.dataset.n,cur=this._config['extra'+n+'_icon'],pk=document.createElement('ha-selector');pk.hass=this._hass;pk.selector={icon:{}};pk.value=xpfIsIco(cur)?cur:'';pk.addEventListener('value-changed',e=>{e.stopPropagation();const v=e.detail&&e.detail.value||'';if(v!==(xpfIsIco(cur)?cur:''))this._setIcon(n,v);});b.textContent='';b.appendChild(pk);}}
  _lists(){const st=this._hass&&this._hass.states;if(!st)return '';const by={};for(const id of Object.keys(st).sort())for(const k in XPF_KINDS)if(XPF_KINDS[k](id,st[id].attributes||{}))(by[k]||(by[k]=[])).push(id);
    return Object.keys(by).map(k=>`<datalist id="ed-l-${k}">${by[k].map(id=>`<option value="${this._esc(id)}">${this._esc(st[id].attributes?.friendly_name||'')}</option>`).join('')}</datalist>`).join('');}

  async _autoDetect(){
    if(!this._hass)return;
    const cfg={...this._config};const st=this._hass.states;
    try{
      const prefs=await this._hass.callWS({type:'energy/get_prefs'});
      for(const s of (prefs.energy_sources||[])){
        if(s.type==='solar'&&s.stat_energy_from&&st[s.stat_energy_from]&&!cfg.daily_solar)cfg.daily_solar=s.stat_energy_from;
        if(s.type==='grid'){
          const f=(s.flow_from||[])[0],t=(s.flow_to||[])[0];
          if(f&&f.stat_energy_from&&st[f.stat_energy_from]&&!cfg.daily_import)cfg.daily_import=f.stat_energy_from;
          if(t&&t.stat_energy_to&&st[t.stat_energy_to]&&!cfg.daily_export)cfg.daily_export=t.stat_energy_to;
        }
        if(s.type==='battery'){
          if(s.stat_energy_to&&st[s.stat_energy_to]&&!cfg.daily_charge)cfg.daily_charge=s.stat_energy_to;
          if(s.stat_energy_from&&st[s.stat_energy_from]&&!cfg.daily_discharge)cfg.daily_discharge=s.stat_energy_from;
        }
      }
    }catch{}
    Object.assign(cfg,xpfDetect(st,cfg));
    this._config=cfg;
    this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:_xmin(cfg)},bubbles:true,composed:true}));
    this._render();
  }

  _render(){
    const el=this.querySelector('.editor');if(el)el.removeEventListener('change',this._onchange);
    const lk=_lk(this._config.language,this._hass);
    const L=LANG[lk];
    const c=this._config;
    const T=EDL[lk],E=xpfE(lk);const lbl=f=>T&&FLBL[f.key]?FLBL[f.key](T):f.label;
    const selStyle='padding:8px;border:1px solid var(--divider-color);border-radius:4px;background:var(--card-background-color);color:var(--primary-text-color);width:100%;font-size:14px';
    const used=new Set();
    const esc=v=>this._esc(v);
    const sel=(id,label,opts,cur,hint)=>`<div class="field"><label>${label}</label><select id="${id}" style="${selStyle}">${opts.map(o=>`<option value="${o[0]}" ${String(o[0])===String(cur)?'selected':''}>${o[1]}</option>`).join('')}</select>${hint?`<div class="hint">${hint}</div>`:''}</div>`;
    const txt=(id,label,val,ph,hint)=>`<div class="field"><label>${label}</label><input type="text" id="${id}" value="${esc(val)}" placeholder="${esc(ph||'')}">${hint?`<div class="hint">${hint}</div>`:''}</div>`;
    const num=(id,label,val,attrs,hint)=>`<div class="field"><label>${label}</label><input type="number" id="${id}" ${attrs||''} value="${esc(val)}">${hint?`<div class="hint">${hint}</div>`:''}</div>`;
    const onoff=(id,label,cur,hint)=>sel(id,label,[['true',E('On')],['false',E('Off')]],cur?'true':'false',hint);
    const ent=key=>{const f=ENTITY_FIELDS.find(x=>x.key===key);if(!f)return '';used.add(key);const v=c[key];const bad=v&&this._hass&&!this._hass.states[v];return `<div class="field"><label>${lbl(f)}</label><input type="text" id="ed-${key}" list="ed-l-${xpfKind(key)}" autocomplete="off" value="${esc(v)}" placeholder="${esc(PRESETS[c.preset||'deye']?.e[key])}"${bad?' style="border-color:#EF5350"':''}>${bad?'<div class="hint" style="color:#EF5350;opacity:1">\u26A0 '+L.invalid+'</div>':''}</div>`;};
    const ents=keys=>`<div class="grid">${keys.map(ent).join('')}</div>`;
    const open=this._openS||(this._openS=new Set(['basics']));
    const sec=(k,icon,title,desc,body)=>`<details class="sec" data-k="${k}" ${open.has(k)?'open':''}><summary><span class="si">${icon}</span><span class="st"><b>${title}</b><small>${desc}</small></span></summary><div class="sb">${body}</div></details>`;
    const iconOpts=n=>[['appliance',E('Appliances')],['heatpump',E('Heat Pump')],['garage',E('Garage/Shed')],['car',E('Car / EV charger')],['generic',E('Generic')]];
    const exBlock=n=>{const on=!!(c['extra'+n+'_power']||c['extra'+n+'_switch']);const dn=n>3?' \u2193':'';return `<details class="sub" data-k="ex${n}" ${on||open.has('ex'+n)?'open':''}><summary>${E('Extra Consumer')} ${n}${dn}${on?' <span class="dot"></span>':''}</summary><div class="sbb"><div class="row"><div class="field"><label>${E('Extra Consumer')} ${n}${dn}: ${E('Name')}</label><input type="text" id="ed-ex${n}name" value="${esc(c['extra'+n+'_name'])}" placeholder="Auto"></div><div class="field"><label>${E('Extra Consumer')} ${n}${dn}: ${E('Icon')}</label><select id="ed-ex${n}icon" style="${selStyle}">${iconOpts().map(o=>`<option value="${o[0]}" ${c['extra'+n+'_icon']===o[0]?'selected':''}>${o[1]}</option>`).join('')}${xpfXOpt(c['extra'+n+'_icon'])}</select></div></div><div class="field"><label>Or any Home Assistant icon</label><div class="ipick" data-n="${n}"><input type="text" class="iptext" value="${xpfIsIco(c['extra'+n+'_icon'])?esc(c['extra'+n+'_icon']):''}" placeholder="mdi:\u2026"></div></div>${ents(['extra'+n+'_power','extra'+n+'_switch'])}</div></details>`;};
    const body={
      basics:`<div class="row">${sel('ed-preset',L.editor_preset,Object.keys(PRESETS).map(k=>[k,PRESETS[k].label]),c.preset)}${sel('ed-lang',L.editor_lang,[['','Auto (Home Assistant)'],['pt','Portugu\u00EAs'],['en','English'],['de','Deutsch'],['fr','Fran\u00E7ais'],['es','Espa\u00F1ol'],['it','Italiano'],['nl','Nederlands'],['pl','Polski'],['sv','Svenska']],c.language||'')}</div>
        <div class="row">${txt('ed-inv',L.editor_inverter_name,c.inverter_name)}${sel('ed-detail',E('Detail level'),[['',E('Everything configured')],['essential',E('Essential')],['normal',E('Normal')],['technical',E('Technical')]],XPF_DETAIL[c.detail]?c.detail:'','How much the card shows: essential is the diagram only, technical adds voltages, temperatures and price.')}</div>
        <div class="row">${sel('ed-theme',E('Theme'),[['auto','Auto'],['dark',E('Dark')],['light',E('Light')]],c.theme||'auto')}${sel('ed-cstyle',E('Card style'),[['xpower','xPower'],['ha','Home Assistant']],c.card_style==='ha'?'ha':'xpower','xPower has its own dark or light background, Home Assistant follows your theme.')}</div>
        <div class="row">${sel('ed-lines','Line style (Full layout)',[['curved','Curved'],['straight','Straight, right angles']],c.flow_lines==='straight'?'straight':'curved','Shape of the lines from the sources to the inverter in the Full layout.')}</div>
        <div class="row">${sel('ed-seq','Flow order (Full layout)',[['true','Source, then output'],['false','All lines independent']],c.flow_sequence===false?'false':'true','Source then output: power runs into the inverter first, then out to home, battery or grid, at one common speed set by the largest load.')}</div>
        <div class="row">${sel('ed-fsty','Line motion',[['chevron','Moving arrows'],['comet','Pulse']],c.flow_style==='comet'?'comet':'chevron','Arrows or a single pulse travelling along the lines.')}</div>
        <div class="row">${sel('ed-sinfo','Source info beside the inverter',[['true','Show'],['false','Hide']],c.source_info===false?'false':'true','Output priority and charge source, from the Source control entities.')}${sel('ed-hpulse','Home glow pulse (Full layout)',[['true','On'],['false','Off']],c.home_pulse===false?'false':'true','The glow behind the home pulses when the power arrives.')}</div>
        <div class="row">${sel('ed-layout','Node layout',[['standard','Standard (nodes around the home)'],['full','Full (corner layout, curved lines)']],c.node_layout==='full'?'full':'standard','Full puts solar top left, battery bottom left, grid bottom right and the home to the right of the inverter, with up to six extra loads above the home. EV, backup and charger nodes are hidden in Full.')}</div>`,
      solar:`${sel('ed-pvshow',E('Solar / PV'),[['true',E('Shown')],['false',E('Hidden (no PV system)')]],c.show_solar===false?'false':'true')}${ents(['solar','solar2','solar3','pv_voltage','pv_voltage2','pv_voltage3','daily_solar'])}<div class="row">${txt('ed-pv1n',E('PV1 name (two PV)'),c.pv1_name||'')}${txt('ed-pv2n',E('PV2 name (two PV)'),c.pv2_name||'')}</div>`,
      battery:`<div class="row">${num('ed-cap',L.editor_capacity,c.battery_capacity??5120,'min="0"')}${num('ed-ssoc',L.editor_soc,c.shutdown_soc??20,'min="0" max="100"')}</div>
        <div class="row">${sel('ed-bpol',L.editor_bat_pol,[['negative',L.charging+' (Deye, Sunsynk, Fronius, Growatt, Solis)'],['positive',L.charging+' (Huawei, SolarEdge, Victron)']],c.bat_polarity)}${sel('ed-chgbat',E('Charger included in battery power'),[['true',E('Yes (shunt / BMS)')],['false',E('No (inverter only)')]],c.charger_in_battery===false?'false':'true')}</div>
        ${ents(['battery','battery_charge','battery_discharge','soc','battery_voltage','battery_temperature','reserve_entity','daily_charge','daily_discharge','charger_ac_power','charger_dc_power'])}`,
      grid:`<div class="row">${sel('ed-gpol',L.editor_grid_pol,[['positive',L.importing+' (Deye, Sunsynk, Fronius, Growatt, Victron, Solis)'],['negative',L.exporting+' (Huawei, SolarEdge)']],c.grid_polarity)}${num('ed-gth',E('Grid min. (W)'),c.grid_threshold??0,'min="0"')}</div>
        ${ents(['grid','grid_voltage','grid_voltage_l2','grid_voltage_l3','frequency','grid_status','daily_import','daily_export','price_sensor','import_cost','export_cost','grid_meter'])}
        <div class="row">${sel('ed-gmpol',E('Main meter polarity'),[['',E('Same as grid')],['positive',L.importing],['negative',L.exporting]],c.grid_meter_polarity||'')}</div>`,
      home:`${ents(['load','inverter_power','inverter_current','temperature','indoor_temp','daily_load'])}
        <h5>${E('Backup loads')}</h5>
        <div class="row">${txt('ed-bkname',E('Backup loads')+': '+E('Name'),c.backup_name,'Auto')}${txt('ed-bkicon',E('Backup loads icon'),c.backup_icon,'mdi:\u2026 or /local/\u2026')}${sel('ed-bkin',E('Backup loads included in home power'),[['true',E('Yes')],['false',E('No')]],c.backup_in_load===false?'false':'true')}</div>${ents(['backup_power'])}
        <h5>Icons</h5>
        <div class="row">${txt('ed-gicon',E('Grid icon'),c.grid_icon,'mdi:\u2026 or /local/\u2026')}${txt('ed-licon',E('Home icon'),c.load_icon,'mdi:\u2026 or /local/\u2026')}${txt('ed-iicon',E('Inverter icon'),c.inverter_icon,'mdi:\u2026 or /local/\u2026')}</div>`,
      weather:ents(['weather_entity','weather_temp','weather_humidity','sun_entity']),
      extras:`<div class="hint" style="margin-bottom:8px">Add up to twelve extra loads (7 to 12 show in the Full layout, under the home; the grid then moves below the inverter). Give a power sensor, a switch, or both. With a switch, tap the node icon to open it and switch; tap the text for the power details. A node is grey while nothing is consumed.</div>${XN.map(exBlock).join('')}`,
      ev:`${ents(['ev_power','ev_soc','daily_ev'])}<div class="row">${sel('ed-evpos',E('EV charger position'),[['inverter',E('Home side (behind the inverter)')],['upstream_bus',E('Grid side (shared bus)')]],c.ev_position==='upstream_bus'?'upstream_bus':'inverter')}</div>`,
      sources:`<div class="hint" style="margin-bottom:8px">Tap the inverter in the card to open a popup that changes the inverter's output source and charge source. Fill in the entities your inverter exposes.</div>${ents(['output_source_battery','output_source_solar','output_source_utility','charge_source','inverter_mode'])}`,
      look:`<div class="row">${onoff('ed-aframe',E('Energy source frame'),c.energy_frame!==false,'The coloured border around the card, split by the sources feeding the home.')}${onoff('ed-glow',E('Node glow'),c.glow!==false)}${onoff('ed-hgm','Home glow follows sources',c.home_glow_mix!==false,'The glow around the home blends solar, battery and grid colours by their share.')}</div>
        <div class="row">${num('ed-fsize',E('Values font (px)'),c.font_size??24,'min="10" max="48"')}${num('ed-mps',E('MPPT text scale'),c.mppt_scale??1,'min="0.8" max="1.6" step="0.1"')}</div>
        <h5>Animation</h5>
        <div class="row">${sel('ed-anim',E('Animations'),[['auto','Auto'],['always',E('Always')],['off',E('Off')]],c.animations==='always'||c.animations==='off'?c.animations:'auto')}${num('ed-fsz',E('Flow size'),c.flow_size??0.7,'min="0.5" max="2.5" step="0.1"')}</div>
        <div class="hint">Line speed follows the power on each line. These apply when Flow speed is proportional to power.</div>
        <div class="row">${num('ed-fmax','Full speed at (W)',c.flow_max_power??2000,'min="100" step="100"','Power at which a line reaches its fastest speed. Lower it to make small loads move faster.')}${num('ed-ffast','Fastest (seconds per run)',c.flow_fast??0.5,'min="0.2" max="10" step="0.1"','Smaller is faster.')}${num('ed-fslow','Slowest (seconds per run)',c.flow_slow??2,'min="0.2" max="30" step="0.5"','Used for very small power.')}</div>
        <div class="row">${sel('ed-fspd',E('Flow speed'),[['proportional',E('Proportional to power')],['synced',E('Synced')]],c.flow_speed==='synced'?'synced':'proportional')}${sel('ed-fdens',E('Flow density'),[['power',E('Proportional to power')],['full',E('Full')]],c.flow_density==='full'?'full':'power')}</div>
        <h5>Minimum speed per line</h5>
        <div class="hint">1 is normal, 2 is twice as fast at low power. The speed goes up with the power from there.</div>
        <div class="row">${[['solar','Solar'],['battery','Battery'],['grid','Grid'],['home','Home'],['extra','Extra loads']].map(k=>num('ed-min-'+k[0],k[1],c['flow_min_'+k[0]]??1,'min="0.25" max="8" step="0.25"')).join('')}</div>
        <h5>Units</h5>
        <div class="row">${sel('ed-punit',E('Sensor power unit'),[['auto','Auto'],['W','W'],['kW','kW']],c.power_unit||'auto')}${sel('ed-tunit',E('Temp. unit'),[['auto','Auto'],['C','\u00B0C'],['F','\u00B0F']],c.temp_unit||'auto')}</div>`,
      charts:`<div class="row">${sel('ed-ech',E('Energy chart'),[['top',E('Top')],['bottom',E('Bottom')],['off',E('Off')]],c.energy_chart||'bottom')}${sel('ed-bch',E('Battery chart'),[['top',E('Top')],['bottom',E('Bottom')],['off',E('Off')]],c.battery_chart||'off')}</div>
        <div class="row">${sel('ed-sfc',E('Solar forecast (chart)'),[['true',E('On')],['false',E('Off')]],c.solar_forecast===false?'false':'true')}${sel('ed-compact','Charts',[['false','Shown'],['true','Hidden (diagram only)']],c.compact?'true':'false')}</div>`,
    };
    const rest=ENTITY_FIELDS.map(f=>f.key).filter(k=>!used.has(k));
    this.innerHTML=`
    <style>
      .editor{font-family:-apple-system,sans-serif;padding:12px}
      .editor h3{margin:0 0 4px;font-size:15px;font-weight:600;color:var(--primary-text-color)}
      .editor .sub0{font-size:12px;color:var(--secondary-text-color);margin:0 0 12px}
      .editor h5{margin:14px 0 6px;font-size:11px;font-weight:600;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:0.05em}
      .field{margin-bottom:8px}
      .field label{display:block;font-size:12px;color:var(--secondary-text-color);margin-bottom:4px}
      .field input,.field select{width:100%;padding:8px;border:1px solid var(--divider-color,rgba(255,255,255,0.15));border-radius:6px;background:var(--card-background-color,#1c1e21);color:var(--primary-text-color);font-size:14px;box-sizing:border-box;min-height:38px}
      .row{display:flex;flex-wrap:wrap;gap:0 12px}
      .row .field{flex:1 1 150px;min-width:0}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}
      @media(max-width:520px){.grid{grid-template-columns:1fr}}
      .hint{font-size:11px;color:var(--secondary-text-color);opacity:0.7;margin-top:3px;line-height:1.35}
      details.sec{border:1px solid var(--divider-color,rgba(255,255,255,0.12));border-radius:10px;margin-bottom:8px;background:var(--card-background-color,transparent);overflow:hidden}
      details.sec>summary{display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;list-style:none;user-select:none}
      details.sec>summary::-webkit-details-marker{display:none}
      details.sec>summary::after{content:'\u25B8';margin-left:auto;opacity:.5;transition:transform .15s}
      details.sec[open]>summary::after{transform:rotate(90deg)}
      details.sec[open]>summary{border-bottom:1px solid var(--divider-color,rgba(255,255,255,0.12))}
      .si{font-size:20px;width:26px;text-align:center}
      .st{display:flex;flex-direction:column;gap:1px;min-width:0}
      .st b{font-size:14px;font-weight:600;color:var(--primary-text-color)}
      .st small{font-size:11px;color:var(--secondary-text-color);font-weight:400}
      .sb{padding:12px 14px 6px}
      details.sub{border:1px solid var(--divider-color,rgba(255,255,255,0.1));border-radius:8px;margin-bottom:6px}
      details.sub>summary{padding:9px 12px;cursor:pointer;font-size:13px;font-weight:600;color:var(--primary-text-color);list-style:none}
      details.sub>summary::-webkit-details-marker{display:none}
      details.sub>summary::before{content:'\u25B8';display:inline-block;width:14px;opacity:.5}
      details.sub[open]>summary::before{content:'\u25BE'}
      .sbb{padding:4px 12px 4px}
      .dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#66BB6A;margin-left:6px}
    </style>
    <div class="editor">
      <h3>${L.editor_title} <span style="font-size:10px;opacity:0.4">v${V}</span></h3>
      <div class="sub0">Open a section to change it. Entity boxes suggest matching sensors as you type. <button id="ed-auto" type="button" style="padding:4px 10px;font-size:11px;border:1px solid var(--divider-color,rgba(255,255,255,0.15));border-radius:6px;background:var(--card-background-color,#1c1e21);color:var(--primary-text-color);cursor:pointer">\u26A1 ${L.autodetect}</button></div>
      ${this._lists()}
      ${sec('basics','\u2699\uFE0F','Basics','Inverter brand, language, look and node layout',body.basics)}
      ${sec('solar','\u2600\uFE0F','Solar','PV power, voltage and daily energy',body.solar)}
      ${sec('battery','\uD83D\uDD0B','Battery','Capacity, reserve, polarity and sensors',body.battery)}
      ${sec('grid','\uD83D\uDDFC','Grid','Grid power, voltage, status, price and cost',body.grid)}
      ${sec('home','\uD83C\uDFE0','Home and inverter','Home load, inverter, backup loads and icons',body.home)}
      ${sec('extras','\uD83D\uDD0C','Extra loads and switches','Up to six extra nodes, each with an optional toggle',body.extras)}
      ${sec('sources','\uD83D\uDD00','Source control','Change output and charge source from the inverter popup',body.sources)}
      ${sec('ev','\uD83D\uDE97','EV charger','Power, car charge and wiring position',body.ev)}
      ${sec('weather','\u26C5','Weather and sun','Outdoor temperature, humidity and the sun ring',body.weather)}
      ${sec('look','\uD83C\uDFA8','Appearance and animation','Frame, glow, fonts, flow animation and units',body.look)}
      ${sec('charts','\uD83D\uDCC8','Charts','Energy chart, battery chart and forecast',body.charts)}
      ${rest.length?sec('other','\u2795','Other entities','',ents(rest)):''}
    </div>`;
    {const ed=this.querySelector('.editor');ed.querySelectorAll('details[data-k]').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)open.add(d.dataset.k);else open.delete(d.dataset.k);}));}
    this.querySelector('.editor').addEventListener('change',this._onchange);
    this._iconPickers();
    const ab=this.querySelector('#ed-auto');if(ab)ab.addEventListener('click',()=>this._autoDetect());
  }
}
// Guarded: the file can be loaded twice (e.g. HACS resource + a manual /local copy) and a second define() throws
if(!customElements.get('xpower-flow-card-editor'))customElements.define('xpower-flow-card-editor',XPowerFlowCardEditor);

// Custom icons (#44): 'mdi:…' (any HA icon set) is drawn as a native SVG path, anything with a '/' as an image
const xpfIsImg=v=>typeof v==='string'&&v.indexOf('/')>-1;
const xpfIsIco=v=>typeof v==='string'&&!xpfIsImg(v)&&/^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(v.trim());
const xpfAttr=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// <g> drawing a custom icon of size sz centred on cx,cy; '' when v is not a custom icon
const xpfCI=(v,cx,cy,sz,col,attrs)=>{const a=attrs||'';if(xpfIsImg(v))return '<g'+a+'><image href="'+xpfAttr(v)+'" x="'+(cx-sz/2)+'" y="'+(cy-sz/2)+'" width="'+sz+'" height="'+sz+'" preserveAspectRatio="xMidYMid meet"/></g>';if(xpfIsIco(v))return '<g'+a+'><path data-ic="'+xpfAttr(v.trim())+'" fill="'+col+'" transform="translate('+(cx-sz/2)+','+(cy-sz/2)+') scale('+(sz/24)+')"/></g>';return '';};
// Ask Home Assistant's own <ha-icon> for the path of an icon (works for mdi: and custom icon sets); cached per name
const XPF_ICP=new Map();
const xpfIconPath=name=>{if(XPF_ICP.has(name))return XPF_ICP.get(name);const pr=(async()=>{const ce=window.customElements;if(!ce)return null;if(!ce.get('ha-icon'))await Promise.race([ce.whenDefined('ha-icon'),new Promise(r=>setTimeout(r,5000))]);if(!ce.get('ha-icon'))return null;const el=document.createElement('ha-icon');el.icon=name;el.setAttribute('icon',name);el.style.cssText='position:absolute;width:24px;height:24px;left:-9999px;visibility:hidden;pointer-events:none';document.body.appendChild(el);try{for(let i=0;i<50;i++){const sv=el.shadowRoot&&el.shadowRoot.querySelector('ha-svg-icon');const d=sv&&(sv.path||(sv.shadowRoot&&sv.shadowRoot.querySelector('path')&&sv.shadowRoot.querySelector('path').getAttribute('d')));if(d)return d;await new Promise(r=>setTimeout(r,100));}return null;}finally{el.remove();}})();XPF_ICP.set(name,pr);pr.then(d=>{if(!d){XPF_ICP.delete(name);console.warn('xPower: icon not found',name);}});return pr;};
// Editor: keep a custom icon selectable in the extra icon dropdowns
const xpfXOpt=v=>v&&(xpfIsImg(v)||xpfIsIco(v))?'<option value="'+xpfAttr(v)+'" selected>'+xpfAttr(v)+'</option>':'';
// `colors:` option → the card's --xpf-* custom properties (no card-mod needed)
// keys are what the user sees: the card's own variable names are historic (--solar is the battery amber, solar uses --green)
// solar also sets the charging green (battery fill, EV pill, time to full), which keeps its own brighter default
const XPF_COLORS={solar:['green','charge'],battery:['solar','orange'],grid:['red'],load:['load'],text:['text'],text_secondary:['text-secondary'],background:['bg'],export:['grid']};
// Icons of the extra consumer nodes (one shown per node, picked by data-t)
const XICO=`<g data-t="appliance" style="display:none"><rect x="-9" y="-10" width="18" height="20" rx="2" fill="var(--load)" opacity="0.6"/><circle cx="0" cy="2" r="6" fill="none" stroke="var(--load)" stroke-width="1.4" opacity="0.9"/><circle cx="0" cy="2" r="3" fill="var(--load)" opacity="0.4"/><rect x="-6" y="-8" width="4" height="2" rx="0.5" fill="var(--load)" opacity="0.5"/><circle cx="-6.5" cy="-8" r="0.9" fill="var(--load)" opacity="0.8"/></g>\n<g data-t="heatpump" style="display:none"><rect x="-10" y="-7" width="20" height="14" rx="2" fill="var(--load)" opacity="0.6"/><circle cx="0" cy="0" r="5" fill="none" stroke="var(--load)" stroke-width="1.1" opacity="0.9"/><line x1="0" y1="-5" x2="0" y2="5" stroke="var(--load)" stroke-width="1" opacity="0.7"/><line x1="-5" y1="0" x2="5" y2="0" stroke="var(--load)" stroke-width="1" opacity="0.7"/></g>\n<g data-t="garage" style="display:none"><path d="M-11,-2 L0,-11 L11,-2 Z" fill="var(--load)" opacity="0.8"/><rect x="-9" y="-2" width="18" height="12" rx="1" fill="var(--load)" opacity="0.6"/><line x1="-9" y1="1" x2="9" y2="1" stroke="rgba(0,0,0,0.3)" stroke-width="0.8"/><line x1="-9" y1="4" x2="9" y2="4" stroke="rgba(0,0,0,0.3)" stroke-width="0.8"/><line x1="-9" y1="7" x2="9" y2="7" stroke="rgba(0,0,0,0.3)" stroke-width="0.8"/></g>\n<g data-t="generic" style="display:none"><path d="M1,-10 L-7,3 L-1,3 L-3,10 L8,-3 L2,-3 Z" fill="var(--load)" opacity="0.8"/></g>\n<g data-t="car" style="display:none"><path d="M-11,3.5 Q-11,0 -7.5,-0.8 L-4.5,-5.6 Q-3.6,-6.8 -1.8,-6.8 L3.8,-6.8 Q5.8,-6.8 7,-5 L9.2,-1 Q11,-0.2 11,2.6 L11,3.6 Q11,5 9.6,5 L-9.6,5 Q-11,5 -11,3.5 Z" fill="var(--load)" opacity="0.75"/><path d="M-3.4,-5.2 L-1,-5.2 L-1,-1.4 L-5.6,-1.4 Z M0.6,-5.2 L3.6,-5.2 Q4.6,-5.2 5.2,-4.3 L6.8,-1.4 L0.6,-1.4 Z" fill="rgba(0,0,0,0.35)"/><circle cx="-5.6" cy="5" r="2.7" fill="rgba(0,0,0,0.55)"/><circle cx="5.6" cy="5" r="2.7" fill="rgba(0,0,0,0.55)"/><circle cx="-5.6" cy="5" r="1.1" fill="rgba(255,255,255,0.35)"/><circle cx="5.6" cy="5" r="1.1" fill="rgba(255,255,255,0.35)"/></g>`;
class XPowerFlowCard extends HTMLElement{
constructor(){super();this.attachShadow({mode:'open'});this._c={};this._h=null;this._hist={solar:[],load:[],grid:[],bat:[],soc:[]};this._fs={};this._histTimer=null;this._histLastLoad=0;this._histLoading=false;this._syncSpd=0;this._resync=false;this._rafId=null;this._twv={};this._twq={};this._twRaf=null;this._entList=[];this._srKey='';this._rm=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);this._mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: light)'):null;this._onMq=()=>this._applyTheme();this._mwc=new Map();this._io=null;this._ro=null;this._ringKey='';this._auT=null;this._srT=null;this._vis=true;this._srTk=null;this._srLit=-1;this._onVis=()=>{if(!document.hidden&&this._h){this._histLastLoad=0;this._schedule();}};}

static getConfigElement(){return document.createElement('xpower-flow-card-editor');}
static getStubConfig(hass){return xpfStub(hass&&hass.states);}

setConfig(c){
  this._c={};
  const B=_pdef(c.preset,c);Object.keys(DEFAULTS).forEach(k=>{this._c[k]=c[k]!==undefined?c[k]:B[k];});
  if(c.energy_frame===undefined&&c.autarky_frame!==undefined)this._c.energy_frame=c.autarky_frame;
  _xdet(c,this._c);
  // Backward compatibility: migrate old hardcoded keys to the generic slot system
  if(!c.extra1_power&&c.appliance_power){this._c.extra1_power=c.appliance_power;this._c.extra1_name=c.appliance_name||'';this._c.extra1_icon='appliance';}
  if(!c.extra2_power&&c.heatpump_power){this._c.extra2_power=c.heatpump_power;this._c.extra2_name=c.heatpump_name||'';this._c.extra2_icon='heatpump';}
  if(!c.extra3_power&&c.garage_power){this._c.extra3_power=c.garage_power;this._c.extra3_name=c.garage_name||'';this._c.extra3_icon='garage';}
  // No PV system: drop every solar input so the flows, charts and history ignore it
  this._ns=this._c.show_solar===false;
  // Sections view: rows set by hand in the layout options → fill the grid cell, the diagram scales to fit it
  {const go=c.grid_options;this._fill=!!go&&typeof go==='object'&&typeof go.rows==='number'&&go.rows>0;this.classList.toggle('fill',this._fill);}
  if(this._ns){for(const k of ['solar','solar2','solar3','pv_voltage','pv_voltage2','pv_voltage3','daily_solar'])this._c[k]='';this._c.solar_forecast=false;this._fc=null;}
  {const C=this._c.colors&&typeof this._c.colors==='object'?this._c.colors:{};for(const k in XPF_COLORS){const v=C[k],ok=typeof v==='string'&&v.trim()&&!/[;{}<>]/.test(v);for(const n of XPF_COLORS[k]){if(ok)this.style.setProperty('--xpf-'+n,v.trim());else this.style.removeProperty('--xpf-'+n);}}}
  this._lk=_lk(this._c.language,this._h);this._lang=LANG[this._lk];
  this._entList=[...new Set(ENT_KEYS.map(k=>this._c[k]).filter(Boolean))];
  if(this._hs&&this._hs.key!==this._histKey())this._histLastLoad=0;
  this._render();
  if(this._h){this._applyTheme();this._schedule();}
}

connectedCallback(){
  document.addEventListener('visibilitychange',this._onVis);
  if(this._mq&&this._mq.addEventListener)this._mq.addEventListener('change',this._onMq);
  if(!this._c.compact&&!this._histTimer)this._histTimer=setInterval(()=>{if(this._h&&!document.hidden&&this._vis&&Date.now()-this._histLastLoad>=HIST_INTERVAL-5000)this._loadHistory();},HIST_INTERVAL);
  // Pause animations + skip updates while scrolled out of view
  if(!this._io&&'IntersectionObserver' in window){this._io=new IntersectionObserver(en=>{const v=en[en.length-1].isIntersecting;if(v===this._vis)return;this._vis=v;this.classList.toggle('off',!v);if(v&&this._h)this._schedule();},{threshold:0});this._io.observe(this);}
  if(!this._ro&&'ResizeObserver' in window){this._ro=new ResizeObserver(()=>this._onRz());const cd=this._$('xcard');if(cd)this._ro.observe(cd);}
  this._ringKey='';this._ringPath();
  if(this._h)this._schedule(); // animations start again with the element: give the flows their speed back
}

disconnectedCallback(){
  clearTimeout(this._auT);clearTimeout(this._srT);if(this._rzRaf){cancelAnimationFrame(this._rzRaf);this._rzRaf=null;}
  if(this._ro){this._ro.disconnect();this._ro=null;}
  document.removeEventListener('visibilitychange',this._onVis);
  if(this._mq&&this._mq.removeEventListener)this._mq.removeEventListener('change',this._onMq);
  if(this._io){this._io.disconnect();this._io=null;}this._vis=true;this.classList.remove('off');
  if(this._histTimer){clearInterval(this._histTimer);this._histTimer=null;}
  if(this._rafId){cancelAnimationFrame(this._rafId);this._rafId=null;}if(this._twRaf){cancelAnimationFrame(this._twRaf);this._twRaf=null;}this._twq={};
}

set hass(h){
  const prev=this._h;
  this._h=h;
  if(!this._c.language){const k=_lk('',h);if(k!==this._lk){this._lk=k;this._lang=LANG[k];this._render();this._applyTheme();this._twv={};this._schedule();}}
  if(!prev||h.themes!==prev.themes)this._applyTheme();
  if(!prev||h.locale!==prev.locale){const d=xpfDec(h);if(d!==this._dc){this._dc=d;if(prev)this._schedule();}}
  if(document.hidden||!this._vis)return;
  const now=Date.now();
  if(this._histT0&&Math.floor(this._mid()/HIST_SLOT)*HIST_SLOT!==this._histT0){this._histT0=0;this._hist={solar:[],load:[],grid:[],bat:[],soc:[]};this._fc=null;this._fcT=0;this._histLastLoad=0;this._drawSparks();}
  if(!this._c.compact&&now-this._histLastLoad>HIST_INTERVAL){this._histLastLoad=now;this._loadHistory();}
  if(this._dirty(prev,h))this._schedule();
}

_applyTheme(){
  const h=this._h;if(!h)return;
  const t=this._c.theme||'auto';let light;
  if(t==='auto'){const dm=h.themes?.darkMode;light=dm!==undefined?dm===false:!!(this._mq&&this._mq.matches);}
  else light=t==='light';
  this.classList.toggle('light',light);
  this.classList.toggle('compact',!!this._c.compact);
  this.classList.toggle('hast',this._c.card_style==='ha');
  this._mixC=null;this.classList.toggle('nfull',this._full());this.classList.toggle('relay',this._relayOn());this.classList.toggle('noaur',this._c.energy_frame===false);
  {const d=XPF_DETAIL[this._c.detail]?this._c.detail:'';for(const k of ['essential','normal','technical'])this.classList.toggle('d-'+k,d===k);}
  this.classList.toggle('rm',this._still());
  this.classList.toggle('sync',this._c.flow_speed==='synced');
  this._ringKey='';this._ringPath();
}
// No motion: animations: off, or the system asks for reduced motion (unless animations: always)
_still(){const a=this._c.animations;return a==='off'||(this._rm&&a!=='always');}

// Memoised DOM writes — skip when the value is unchanged
_sa(el,a,v){if(!el)return;const m=el.__xa||(el.__xa={});if(m[a]===v)return;m[a]=v;el.setAttribute(a,v);}
_st(el,v){if(!el||el.__xt===v)return;el.__xt=v;el.textContent=v;}
_ss(el,p,v){if(!el)return;const m=el.__xs||(el.__xs={});if(m[p]===v)return;m[p]=v;el.style[p]=v;}
_sc(el,cls){if(!el||el.__xc===cls)return;el.__xc=cls;if(cls)el.setAttribute('class',cls);else el.removeAttribute('class');}

_schedule(){if(!this._rafId)this._rafId=requestAnimationFrame(()=>{this._rafId=null;this._update();});}

_dirty(o,n){
  if(!o)return true;
  if(o===n)return false;
  const os=o.states,ns=n.states;for(const e of this._entList){if(os[e]!==ns[e])return true;}
  return false;
}

_gv(e){
  if(!e||!this._h||!this._h.states[e])return null;
  const s=this._h.states[e].state;
  if(s==='unavailable'||s==='unknown')return null;
  const v=parseFloat(s);
  return isNaN(v)?null:v;
}
_pf(e){const m=this._c.power_unit||'auto';if(m==='W')return 1;if(m==='kW')return 1000;const st=this._h&&this._h.states[e];const u=(st&&st.attributes&&st.attributes.unit_of_measurement||'').toLowerCase();return u==='kw'?1000:u==='mw'?1e6:1;}
_gp(e){const v=this._gv(e);return v===null?null:v*this._pf(e);}
// Energy in kWh whatever the sensor's unit: Wh / MWh / GWh are converted, kWh or no unit is taken as kWh
_ge(e){const v=this._gv(e);if(v===null)return null;const a=this._h.states[e].attributes,u=String(a&&a.unit_of_measurement||'').trim();return v*(XPF_EU[u]??XPF_EU[u.toLowerCase()]??1);}
// Grid status: true online, false offline, null unavailable/unknown (neutral, #19), undefined not configured
_gst(e){const st=e&&this._h&&this._h.states[e];if(!st)return undefined;const s=String(st.state).trim().toLowerCase();if(!s||s==='unavailable'||s==='unknown'||s==='none')return null;return /^(on|1|true|yes|online|connected|on[-_ ]?grid)$/.test(s);}
_temp(e){const v=this._gv(e);if(v===null)return null;const st=this._h.states[e];return this._tfmt(v,st&&st.attributes&&st.attributes.unit_of_measurement);}
_tfmt(v,su0){const su=(su0||'').toUpperCase();const srcF=su.indexOf('F')>-1;const u=this._c.temp_unit||'auto';let val,unit;if(u==='F'){val=srcF?v:v*9/5+32;unit='\u00B0F';}else if(u==='C'){val=srcF?(v-32)*5/9:v;unit='\u00B0C';}else{val=v;unit=srcF?'\u00B0F':'\u00B0C';}return val.toFixed(0)+unit;}
_nf(v,d){const s=v.toFixed(d);return this._dc===','?s.replace('.',','):s;}
_fmt(v){if(v===null)return this._lang.unavailable;const a=Math.abs(v);return Math.round(a)>=1000?this._nf(a/1000,1)+' kW':a.toFixed(0)+' W';}
_wx(c){const g=this._$('wxG'),b=this._$('wxBody');if(!g||!b)return;const H=this._h&&this._h.states;if(!H)return;const ws=c.weather_entity?H[c.weather_entity]:null;let s=ws?ws.state:'';if(s==='unavailable'||s==='unknown')s='';const sn=H[c.sun_entity||'sun.sun'];const night=!!s&&(s==='clear-night'||(sn&&sn.state==='below_horizon'));const k=s?(WXK[s]||''):'';const key=k+'|'+night;if(key===this._wxKey)return;this._wxKey=key;this._wxOn=!!s;
const L=WXL[k];if(L){this._sa(b,'transform',`translate(${L[0]} ${L[1]}) translate(250 38) scale(${L[2]}) translate(-250 -38)`);this._ss(b,'opacity',String(L[3]));}else{this._ss(b,'opacity','0');}
this._ss(this._$('sunBody'),'display',night?'none':'');this._ss(this._$('moonBody'),'display',night?'':'none');g.innerHTML=WXG[k]+(night&&k===''?WXN:'');}
_sunRing(c){const g=this._$('sunRing');if(!g)return;const eid=c.sun_entity||'sun.sun';const st=this._h&&this._h.states?this._h.states[eid]:null;
if(!st||st.state!=='above_horizon'||!st.attributes||!st.attributes.next_rising||!st.attributes.next_setting){this._ss(g,'display','none');return;}
const now=Date.now();const key=st.attributes.next_setting+'|'+st.attributes.next_rising+'|'+Math.floor(now/60000);if(key===this._srKey)return;this._srKey=key;
const set=new Date(st.attributes.next_setting).getTime();
const rise=new Date(st.attributes.next_rising).getTime()-86400000;
if(!(set>rise)){this._ss(g,'display','none');return;}
const p=Math.min(1,Math.max(0,(now-rise)/(set-rise)));
this._ss(g,'display','');
const tk=this._srTk||(this._srTk=g.querySelectorAll('.srtk')),n=tk.length,lit=Math.round(p*n);
if(lit!==this._srLit){this._srLit=lit;for(let i=0;i<n;i++)tk[i].style.opacity=i<lit?'1':'0.2';}
const tf=t=>{const dt=new Date(t);return String(dt.getHours()).padStart(2,'0')+':'+String(dt.getMinutes()).padStart(2,'0');};
const sr=this._$('srx'),ss=this._$('ssx');
this._st(sr,tf(rise));this._st(ss,tf(set));}
_fmtE(v){if(v===null)return this._lang.unavailable;return this._nf(v,1)+' kWh';}
// kWh so far today from the chart history (s solar, l load, i import, e export, c charge, d discharge); null without data
_hKWh(k){const H=this._hist||{},a=k==='s'?H.solar:k==='l'?H.load:k==='i'||k==='e'?H.grid:H.bat;if(!a||!a.some(v=>v!==null&&v!==undefined))return null;return xpfKWh(k==='e'||k==='c'?a.map(v=>v===null?null:-v):a);}
// Today's energy for a node label: the sensor in kWh; null (shown as --) when the sensor is in HA but unavailable;
// when it is not set or not in HA, the kWh from today's history; undefined (label left out) when there is none
_dayE(e,k){const v=e?this._ge(e):null;if(v!==null)return v;if(e&&this._h&&this._h.states[e])return null;const h=this._hKWh(k);return h===null?undefined:h;}
_fmtC(e){if(!e||!this._h||!this._h.states[e])return '';const s=this._h.states[e];const v=parseFloat(s.state);if(isNaN(v))return '';const u=String(s.attributes?.unit_of_measurement||'€').trim(),n=this._nf(v,2);return /^[A-Za-z]/.test(u)?n+' '+u:u+n;}
// Shrink a text wider than its room (long names, phone sizes). `edge`: next to the right edge of the card, it first grows to the left (that much room)
_tw(el){const w=el.getComputedTextLength?el.getComputedTextLength():0;return w&&Math.max(w,el.getBBox().width);} // Safari leaves the letter spacing out of the first
_fit(el,max,edge){if(!el)return;const k=el.textContent+'|'+max+'|'+!!this._nar;if(el.__fk===k)return;this._ss(el,'fontSize','');const w=this._tw(el);if(!w)return;el.__fk=k;const out=!!edge&&w>max,room=out?edge:max;if(edge){this._ss(el,'textAnchor',out?'end':'');this._sa(el,'x',out?'525':'499');}if(w>room)this._ss(el,'fontSize',((parseFloat(getComputedStyle(el).fontSize)||10)*room/w).toFixed(2)+'px');}
_mw(s){let w=this._mwc.get(s);if(w!==undefined)return w;const m=this._$('meas');if(!m)return 0;m.textContent=s;w=m.getComputedTextLength()||0;if(w){if(this._mwc.size>2000)this._mwc.clear();this._mwc.set(s,w);}return w;}
// Trend arrow: where this value went the last time it changed itself (updates of other sensors leave it alone); flat until there are two readings
_arw(id,cur,col){const g=this._$(id);if(!g)return;const T=this._trd||(this._trd={}),o=T[id];if(cur===null){this._ss(g,'display','none');delete T[id];return;}this._ss(g,'display','');const vx=+g.dataset.vx,vy=+g.dataset.vy;const w=this._mw(this._fmt(cur));const of=this._full()&&{ag:this._moved()?[379,175]:[594,175],al:[199,0]}[id]||[0,0];this._sa(g,'transform','translate('+(vx+of[0]-w/2-11).toFixed(1)+','+(vy+of[1])+')');const inner=g.firstElementChild,p1=inner.children[0],p2=inner.children[1];this._sa(inner,'opacity',cur<10?'0.28':'1');const d=o?cur-o.v:0,dir=!o?'flat':d===0?o.dir:d>5?'up':d<-5?'down':'flat';T[id]={v:cur,dir};const style=this._c.arrow_style==='arrow'?'arrow':'chevron';const G=XPF_ARROW[style][dir];this._sa(p1,'d',G[0]);this._sa(p1,'stroke',col);if(G[1]){this._ss(p2,'display','');this._sa(p2,'d',G[1]);this._sa(p2,'stroke',col);}else{this._ss(p2,'display','none');}if(Math.abs(d)>=1&&dir!=='flat'&&!this._still()){const kf=XPF_NUDGE[style][dir];if(kf){try{inner.animate(kf,{duration:480,easing:'cubic-bezier(.3,0,.2,1)'});}catch{}}}}

_norm(raw,type){
  if(raw===null)return null;
  if(type==='bat'&&this._c.bat_polarity==='positive')return raw*-1;
  if(type==='grid'&&this._c.grid_polarity==='negative')return raw*-1;
  if(type==='meter'&&(this._c.grid_meter_polarity||this._c.grid_polarity)==='negative')return raw*-1;
  return raw;
}

// Today charts: 96 clock-aligned 15-min slots from local midnight, time-weighted (a value holds until it changes); after the first load only new data is fetched
_mid(){const d=new Date();d.setHours(0,0,0,0);return d.getTime();}
_histKey(){const c=this._c;return [c.solar,c.solar2,c.solar3,c.load,c.load?'':c.inverter_power,c.grid,c.battery,c.battery_charge,c.battery_discharge,c.soc,c.charger_ac_power,c.charger_dc_power,c.charger_in_battery,c.power_unit,c.bat_polarity,c.grid_polarity,this._mid()].join('|');}
_hAdd(E,t1,w0){let a=Math.max(E.t,w0);if(E.v===null||!(t1>a))return;while(a<t1){const i=Math.floor(a/HIST_SLOT),b=Math.min(t1,(i+1)*HIST_SLOT),s=E.s[i]||(E.s[i]=[0,0]);s[0]+=E.v*(b-a);s[1]+=b-a;a=b;}}
_hSeries(E,i0,now,raw){const n=HIST_POINTS,out=new Array(n).fill(null),last=Math.min(n-1,Math.floor(now/HIST_SLOT)-i0);let prev=null;for(let k=0;k<=last;k++){const i=i0+k,s=E.s[i];let w=s?s[0]:0,d=s?s[1]:0;if(E.v!==null){const a=Math.max(E.t,i*HIST_SLOT),b=Math.min(now,(i+1)*HIST_SLOT);if(b>a){w+=E.v*(b-a);d+=b-a;}}out[k]=d>0?w/d:prev;prev=out[k];}if(raw)return out;const sm=out.slice();for(let k=1;k<last;k++){if(out[k-1]!==null&&out[k]!==null&&out[k+1]!==null)sm[k]=(out[k-1]+out[k]*2+out[k+1])/4;}return sm;}
// The first load of a day takes Home Assistant's 5-minute averages: a sensor that updates every few seconds has thousands of states a day.
// Fills hs.e with them and returns what is left to read from the history, as [[entity ids, from], …]: the minutes since the last average,
// and the whole day for sensors without statistics
async _stats(hs,ids,w0,now,conv){const all=[[ids,w0]];if(now-w0<20*60000)return all;
let r;try{r=await this._h.callWS({type:'recorder/statistics_during_period',start_time:new Date(w0).toISOString(),statistic_ids:ids,period:'5minute',types:['mean']});}catch{return all;}
const got=[];let end=0;for(const id of ids){const a=r&&r[id];if(!Array.isArray(a))continue;const cv=conv(id),E={v:null,t:w0,n:0,s:{}};
for(const p of a){const t=+new Date(p.start),e=+new Date(p.end),v=cv(p.mean===null||p.mean===undefined?NaN:+p.mean);if(v===null||!(t>=w0)||!(e>t)||e>now)continue;const i=Math.floor(t/HIST_SLOT),s=E.s[i]||(E.s[i]=[0,0]);s[0]+=v*(e-t);s[1]+=e-t;if(e>E.t)E.t=e;}
if(E.t>w0){hs.e[id]=E;got.push(id);if(E.t>end)end=E.t;}}
const rest=ids.filter(id=>!got.includes(id));return [...(got.length?[[got,end]]:[]),...(rest.length?[[rest,w0]]:[])];}
async _loadHistory(){if(this._histLoading||!this._h)return;const c=this._c;if(c.energy_chart==='off'&&c.battery_chart==='off')return;const ids=[...new Set([c.solar,c.solar2,c.solar3,c.load||c.inverter_power,c.grid,c.battery,c.battery_charge,c.battery_discharge,c.soc,...(c.charger_ac_power?[c.charger_ac_power,c.charger_dc_power]:[])].filter(Boolean))];if(!ids.length)return;this._histLoading=true;this._histLastLoad=Date.now();try{
const now=Date.now(),i0=Math.floor(this._mid()/HIST_SLOT),w0=i0*HIST_SLOT,key=this._histKey();
let hs=this._hs;if(!hs||hs.key!==key||hs.until<w0||hs.until>now)hs={key,until:0,e:{}};
const typ=id=>id===c.soc?'soc':id===c.grid?'grid':id===c.battery?'bat':id===c.solar||id===c.solar2||id===c.solar3?'pv':!c.load&&id===c.inverter_power?'ac':'abs';
// Reading → W (or %) with the card's sign; null when it is not a number
const conv=id=>{const ty=typ(id),k=ty==='soc'?1:this._pf(id);return v=>isNaN(v)?null:ty==='pv'?Math.max(0,v*k):ty==='abs'?Math.abs(v)*k:ty==='soc'||ty==='ac'?v*k:this._norm(v*k,ty);};
const todo=hs.until?[[ids,hs.until-60000]]:await this._stats(hs,ids,w0,now,conv);
const parts=await Promise.all(todo.map(([l,from])=>this._h.callWS({type:'history/history_during_period',start_time:new Date(from).toISOString(),entity_ids:l,minimal_response:true,no_attributes:true,significant_changes_only:true})));
if(this._histKey()!==key){this._histLastLoad=0;return;}
for(const res of parts)for(const id in res||{}){const series=res[id];if(!Array.isArray(series)||!series.length)continue;const cv=conv(id),E=hs.e[id]||(hs.e[id]={v:null,t:w0,n:0,s:{}});
for(const p of series){let t=(p.lc!==undefined?p.lc:p.lu)*1000;if(isNaN(t))continue;if(t<E.t){if(E.n)continue;t=E.t;}this._hAdd(E,t,w0);E.t=t;E.v=cv(parseFloat(p.s));E.n++;}}
for(const id in hs.e){const sl=hs.e[id].s;for(const i in sl)if(+i<i0)delete sl[i];}
hs.until=Object.keys(hs.e).length?now:0; // nothing at all (Home Assistant still starting): read the whole day again next time
this._hs=hs;this._histT0=w0;this._histErr=0;
const ser=(e,raw)=>e&&hs.e[e]?this._hSeries(hs.e[e],i0,now,raw):null;
const H={solar:null,load:null,grid:null,bat:null,soc:null};
const sA=[...new Set([c.solar,c.solar2,c.solar3].filter(Boolean))].map(e=>ser(e)).filter(Boolean);
if(sA.length)H.solar=sA[0].map((_,k)=>sA.every(x=>x[k]===null)?null:sA.reduce((a,x)=>a+(x[k]||0),0));
H.load=ser(c.load);const g=ser(c.grid);if(g)H.grid=g;
const bc=ser(c.battery_charge,true),bd=ser(c.battery_discharge,true);
H.bat=bc||bd?(bd||bc).map((_,k)=>{const a=bd?bd[k]:0,b=bc?bc[k]:0;return a===null&&b===null?null:Math.abs(a||0)-Math.abs(b||0);}):ser(c.battery,true);
const iv=!c.load&&c.inverter_power?ser(c.inverter_power):null;
if(!c.load&&(H.solar||g||iv)){const S=H.solar,B=H.bat,chA=c.charger_ac_power?ser(c.charger_ac_power,true):null,chD=c.charger_ac_power?ser(c.charger_dc_power,true):null,chB=c.charger_in_battery!==false;H.load=(S||g||iv).map((_,k)=>{const a=S?S[k]:null,b=g?g[k]:null,ac=iv?iv[k]:null;if(a===null&&b===null&&ac===null)return null;const ca=chA?chA[k]:null,cd=chD?chD[k]:null,cIn=Math.max(0,cd??ca??0),cAin=Math.max(0,ca??cd??0);if(ac!==null)return Math.max(0,ac+(b||0)-cAin);const bt=B&&B[k]!==null&&B[k]!==undefined?B[k]+(chB?cIn:0):((B&&B[k])||0);return Math.max(0,(a||0)+(b||0)-cAin+bt);});}
H.soc=ser(c.soc,true);this._hist=H;
if(c.solar_forecast!==false&&c.energy_chart!=='off'&&(!this._fcT||now-this._fcT>30*60000||this._fcD!==this._mid())){this._fcT=now;this._fcD=this._mid();try{const fr=await this._h.callWS({type:'energy/solar_forecast'});const fc=new Array(HIST_POINTS).fill(0);let any=false;if(fr)for(const eid in fr){const wh=fr[eid]&&fr[eid].wh_hours;if(!wh)continue;for(const ts in wh){const t=Date.parse(ts),k=Math.floor(t/HIST_SLOT)-i0;const W=+wh[ts];if(isNaN(t)||isNaN(W))continue;for(let q=0;q<4;q++){const kk=k+q;if(kk>=0&&kk<HIST_POINTS){fc[kk]+=W;any=true;}}}}if(any){const sm=fc.slice();for(let k=1;k<HIST_POINTS-1;k++)sm[k]=(fc[k-1]+fc[k]*2+fc[k+1])/4;this._fc=sm;this._fcp=xpfHourly(fc);}else this._fc=null;}catch{this._fc=null;}}
this._drawSparks();this._schedule();}catch(e){console.warn('xPower history:',e);
// Try again soon (Home Assistant still starting, connection lost): after 30 s, then 1, 2, 4 and 5 minutes
this._histErr=(this._histErr||0)+1;this._histLastLoad=Date.now()-HIST_INTERVAL+Math.min(HIST_INTERVAL,15000*2**this._histErr);}finally{this._histLoading=false;}}

// Without solar the top of the diagram is cropped: T = first visible row (inner coordinates), pills move down to it
_lay(){const r=this._lay0();if(this._full()){r.w='translate(462,214)';r.p='translate(-18,228)';}return r;}
_lay0(){const c=this._c,fu=this._full();if(!this._ns)return {y:-8,h:478,w:'translate(-20,0)',p:'translate(-20,27)'};const d=c.detail,hW=d!=='essential'&&!!(c.weather_temp||c.weather_humidity||c.weather_entity),hP=d!=='essential'&&d!=='normal'&&!!c.price_sensor;let T=!fu&&(c.extra2_power||c.extra2_switch)?66:!fu&&((c.extra1_power||c.extra1_switch)||(c.extra3_power||c.extra3_switch))?126:176;if(hW||hP)T=Math.min(T,150);const y=+(10+0.95*T).toFixed(1);return {y,h:+(470-y).toFixed(1),w:'translate(-20,'+(T+6)+')',p:'translate('+(hW?90:-20)+','+(T+6)+')'};}
// Extra consumers 4-6 branch down from the home, mirroring 1-3 above it. Slots: left / centre / right; the EV node keeps the centre when set
// EV charger on the grid side (#58): wired between the main meter and the inverter, on a shared bus
_evBus(){const c=this._c;return c.ev_position==='upstream_bus'&&!!(c.ev_power||c.ev_soc);}
_xdSlots(){const c=this._c,n=[4,5,6].filter(k=>(c['extra'+k+'_power']||c['extra'+k+'_switch']));const ev=!!(c.ev_power||c.ev_soc)&&!this._evBus();const pos=ev?['L','R']:n.length===1?['C']:n.length===2?['L','R']:['L','C','R'];const o={};n.forEach((k,i)=>{if(pos[i])o[k]=pos[i];});return o;}
_xdown(){const S=this._xdSlots();let o='';for(const k in S){const P=S[k],d=P==='L'?'M434,304 L434,338 L381,338':P==='R'?'M434,304 L434,338 L487,338':'M434,304 L434,388',x=P==='L'?369:P==='R'?499:434,iy=P==='C'?400:338,ly=P==='C'?424:316,val=P==='C'?'<text x="410" y="400" style="fill:var(--load);font-size:13px;font-weight:600;text-anchor:end;dominant-baseline:middle" id="ex'+k+'val"></text>':'<text x="'+x+'" y="361" class="vm" style="fill:var(--load);font-size:13px" id="ex'+k+'val"></text>';if(this._c['extra'+k+'_switch']){o+=this._xsn(k,P==='L'?360:P==='R'?466:434,P==='C'?345:338,P==='L'?'M434,304 L434,338 L406,338':P==='R'?'M434,304 L434,318':'M434,304 L434,325');continue;}o+='<g id="nExtra'+k+'" class="ct" style="display:none"><path class="fl" d="'+d+'"/><path id="fex'+k+'" class="fa" d="'+d+'" pathLength="100" opacity="0"/>'+(this._cv?this._cv('fex'+k,d):'')+'<text x="'+x+'" y="'+ly+'" class="vl" id="ex'+k+'lbl" font-size="8"></text><g id="ex'+k+'Icon" transform="translate('+x+','+iy+') scale(1.2)">'+this._xci(k)+'</g>'+val+'</g>';}return o;}
_bki(){const v=this._c.backup_icon;if(v&&(xpfIsImg(v)||xpfIsIco(v)))return xpfCI(v,0,0,22,'var(--load)','');return '<path d="M0,-11 L9,-7.5 V-1 C9,5 5,9.5 0,11.5 C-5,9.5 -9,5 -9,-1 V-7.5 Z" fill="var(--load)" opacity="0.6"/><path d="M1.5,-7 L-4,1 H-0.5 L-1.5,7 L4,-1 H0.5 Z" fill="#fff"/>';}
_xci(n){const v=this._c['extra'+n+'_icon'];return XICO+xpfCI(v,0,0,22,'var(--load)',' data-t="'+xpfAttr(v)+'" style="display:none"');}
// Fill the custom mdi: paths once Home Assistant has resolved them
_ciLoad(){const r=this.shadowRoot;if(!r)return;r.querySelectorAll('path[data-ic]').forEach(p=>{xpfIconPath(p.getAttribute('data-ic')).then(d=>{if(d)p.setAttribute('d',d);else if((this.__ct=(this.__ct||0)+1)<=8){clearTimeout(this.__cT);this.__cT=setTimeout(()=>this._ciLoad(),5000);}});});}
_render(){const LY=this._lay();
// EV node: car x1.4 (scale 2.31) with the values pulled up 10 (ET), in both positions
// EV on the grid side (#58): a junction at BX on the grid line; the EV node moves bottom left (group shifted by -373,2)
// and its line runs down from the junction and in from the right: (182,232) > (182,400) > (109,400), written in the group's own coordinates
const EVB=this._evBus(),BX=182,FPD=this._fpd(),FTR=this._ftr(),GD=this._full()?FPD.g:EVB?'M90,225 L'+(BX-7)+',225':'M90,225 L212.7,225',GI='M'+(BX+7)+',225 L212.7,225',ED=EVB?'M555,230 L555,398 L482,398':'M434,302 L434,362',ET=' transform="translate(-1,-10)"';this._cfhSp=0;const CHV=this._c.flow_style!=='comet'&&!this._full()&&(!this._fill||!window.CSS||!CSS.supports||CSS.supports('width','1cqh')),FZ=Math.min(2.5,Math.max(0.5,Number(this._c.flow_size)||0.7)),CSP=Math.max(6,13*FZ),CA=(3*FZ).toFixed(2),CB=(4*FZ).toFixed(2),CC=(2*FZ).toFixed(2);this._chv=CHV;const C=this._c;
// Chevrons: every straight stretch of a flow is an HTML box behind the diagram (clipped, faded at the ends of the path) with a strip of
// chevrons twice as long as the path that only moves by `transform`: the browser animates it on its own, without repainting the card.
// No id (node not set): nothing is drawn, so hidden nodes carry no animations
const FWB=[],FCW=Math.ceil(8*FZ+4),FPX=x=>((25.5+0.95*x)/526*100).toFixed(3)+'%',FPY=y=>((10+0.95*y-LY.y)/LY.h*100).toFixed(3)+'%',FPW=w=>(0.95*w/526*100).toFixed(3)+'%',FPH=h=>(0.95*h/LY.h*100).toFixed(3)+'%';
const CV=this._cv=(id,d,ox,oy)=>{if(!CHV||!id)return '';const sg=xpfSegs(d),L=sg.reduce((a,s)=>a+s.l,0),n=Math.max(2,Math.round(L/CSP)),W=FCW/2,w0=(W-CB).toFixed(2),w1=(W+ +CB).toFixed(2);let o='<div id="c'+id+'" class="cvg idle">';
for(const s of sg){const at=p=>Math.max(0,Math.min(1,p/(0.12*L),(L-p)/(0.12*L))),b=s.a+s.l,st=[s.a,...[0.12*L,0.88*L].filter(p=>p>s.a&&p<b),b].map(p=>'rgba(0,0,0,'+at(p).toFixed(3)+') '+((p-s.a)/s.l*100).toFixed(1)+'%').join(','),mk='linear-gradient(to '+(s.v?(s.n?'top':'bottom'):(s.n?'left':'right'))+','+st+')',x=s.x+(ox||0),y=s.y+(oy||0);
let c='';for(let i=0;i<n;i++)for(let q=((i+0.5)/n*L-s.a+2*L)%L;q<2*L;q+=L)c+='<path class="cv" data-i="'+i+'" d="'+(s.v?'M'+w0+' '+(q-CA).toFixed(2)+'L'+W+' '+(q+ +CC).toFixed(2)+'L'+w1+' '+(q-CA).toFixed(2):'M'+(q-CA).toFixed(2)+' '+w0+'L'+(q+ +CC).toFixed(2)+' '+W+'L'+(q-CA).toFixed(2)+' '+w1)+'"/>';
o+='<div class="sg'+(s.v?' v':'')+(s.n?' n':'')+'" style="left:'+FPX(s.v?x-W:x)+';top:'+FPY(s.v?y:y-W)+';width:'+FPW(s.v?FCW:s.l)+';height:'+FPH(s.v?s.l:FCW)+';-webkit-mask-image:'+mk+';mask-image:'+mk+'"><div class="rt"><svg class="tr" viewBox="0 0 '+(s.v?FCW+' '+(2*L).toFixed(2):(2*L).toFixed(2)+' '+FCW)+'" preserveAspectRatio="none" style="'+(s.v?'width:100%;height:':'height:100%;width:')+(200*L/s.l).toFixed(2)+'%">'+c+'</svg></div></div>';}
FWB.push(o+'</div>');return '';};const FL=Math.min(80,Math.max(10,Number(this._c.flow_length)||60)),FP=100+FL,HL=FL,HP=FP;this._hl=HL;this._hp=HP;this._elc={};this._fsp={};this._fs={};this._wxKey='';this._hmN=undefined;this._syncSpd=0;this._ringKey='';this._mwc=new Map();this._srTk=null;this._srLit=-1;this._srKey='';const L=this._lang;const FSZ=(n=>n>0&&n<=200?n:24)(parseFloat(this._c.font_size));const INV=String(this._c.inverter_name||'').replace(/[<>&]/g,m=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[m]));// Soft glow behind each node, as strong as its power (set in _update)
const GP=this._full()?{s:[45,38],g:this._moved()?[240,400]:[455,400],h:[428,228],b:[45,402]}:{s:[250,38],g:[66,228],h:[434,228],b:[250,402]};const GLW=C.glow===false?'':'<svg id="bk" viewBox="0 '+LY.y+' 526 '+LY.h+'" aria-hidden="true"><defs>'+[['S','var(--green)'],['G','var(--red)'],['X','var(--grid)'],['H','var(--load)'],['B','var(--orange)'],['C','var(--charge)'],['M','var(--load)']].map(g=>'<radialGradient id="gl'+g[0]+'"><stop offset="0" style="stop-color:'+g[1]+'"/><stop offset="0.45" style="stop-color:'+g[1]+';stop-opacity:0.42"/><stop offset="1" style="stop-color:'+g[1]+';stop-opacity:0"/></radialGradient>').join('')+'</defs><g transform="translate(25.5,10) scale(0.95)">'+(this._ns?'':'<circle id="gwS" cx="'+GP.s[0]+'" cy="'+GP.s[1]+'" r="84" fill="url(#glS)"/>')+'<circle id="gwP" cx="'+GP.h[0]+'" cy="'+GP.h[1]+'" r="78" fill="url(#glM)"/><circle id="gwG" cx="'+GP.g[0]+'" cy="'+GP.g[1]+'" r="78" fill="url(#glG)"/><circle id="gwH" cx="'+GP.h[0]+'" cy="'+GP.h[1]+'" r="78" fill="url(#glH)"/><circle id="gwB" cx="'+GP.b[0]+'" cy="'+GP.b[1]+'" r="84" fill="url(#glB)"/></g></svg>';
const s=this.shadowRoot;s.innerHTML=`<style>
:host{--solar:var(--xpf-solar,#FFB300);--battery:var(--xpf-battery,#7C4DFF);--grid:var(--xpf-grid,#42A5F5);--load:var(--xpf-load,#26C6DA);--green:var(--xpf-green,#FFD700);--red:var(--xpf-red,#FF8C00);--orange:var(--xpf-orange,#66BB6A);--charge:var(--xpf-charge,#66BB6A);--t1:var(--xpf-text,rgba(255,255,255,0.92));--t3:var(--xpf-text-secondary,rgba(255,255,255,0.45));--xpf-r:var(--xpf-radius,20px);--xpf-vm-size:var(--xpf-font-size,${FSZ}px);--mps:var(--xpf-mppt-scale,${Math.min(1.6,Math.max(0.8,Number(this._c.mppt_scale)||1))});--flow-w:var(--xpf-flow-width,3);--fw:var(--xpf-frame-width,1px);--fo:var(--xpf-frame-opacity,0.7);--batf:#fff;--batn:#111;--batt:rgba(255,255,255,0.22);--batb:#c3c7cc;--batbg:rgba(255,255,255,0.08);--bolt:#fff;--fc:#9FA8DA;--shd:0.45;--onb:#10240f}
:host(.light){--t1:var(--xpf-text,rgba(0,0,0,0.85));--t3:var(--xpf-text-secondary,rgba(0,0,0,0.45));--batf:rgba(0,0,0,0.85);--batn:#fff;--batt:rgba(0,0,0,0.12);--batb:#7c8189;--batbg:rgba(0,0,0,0.06);--bolt:rgba(0,0,0,0.55);--fc:#5C6BC0;--shd:0.12;--onb:#fff;--green:var(--xpf-green,#C79100);--load:var(--xpf-load,#00838F);--solar:var(--xpf-solar,#C27400);--orange:var(--xpf-orange,#388E3C);--red:var(--xpf-red,#E65100);--grid:var(--xpf-grid,#1976D2);--charge:var(--xpf-charge,#388E3C)}
:host(.light) ha-card{background:var(--xpf-bg,rgba(255,255,255,0.92));box-shadow:var(--xpf-shadow,0 1px 3px rgba(0,0,0,0.12),0 6px 20px rgba(0,0,0,0.08))}
:host(.light) .fl{stroke:rgba(0,0,0,0.06)}
ha-card{background:var(--xpf-bg,rgba(12,14,24,0.92));border:1px solid transparent;border-radius:var(--xpf-r);box-shadow:var(--xpf-shadow,0 2px 40px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.04));padding:var(--xpf-padding,6px 8px 6px);position:relative;overflow:hidden;contain:layout paint;font-variant-numeric:tabular-nums;font-family:-apple-system,sans-serif;--ha-card-background:transparent;--ha-card-border-width:0;--ha-card-border-radius:var(--xpf-r);--ha-card-box-shadow:none}
:host(.hast){--xpf-hbg:var(--ha-card-background,var(--card-background-color,#1c1c1c));--xpf-hsh:var(--ha-card-box-shadow,none);--xpf-hbc:var(--ha-card-border-color,var(--divider-color,transparent));--xpf-hbw:var(--ha-card-border-width,1px);--xpf-hr:var(--ha-card-border-radius,12px)}
:host(.hast) ha-card{background:var(--xpf-bg,var(--xpf-hbg));box-shadow:var(--xpf-shadow,var(--xpf-hsh));border:var(--xpf-hbw) solid var(--xpf-hbc);border-radius:var(--xpf-hr)}
:host(.noaur) #aur{display:none}
#aur{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
#aur path{fill:none;stroke-width:var(--fw);stroke-linecap:butt}
#aur #aurhit{stroke:transparent;stroke-width:12;pointer-events:stroke;cursor:pointer}
#au-s,#au-b,#au-g{opacity:var(--fo)}
#aubadge{pointer-events:none}
#aulbl{opacity:0;transition:opacity 0.35s ease}
#aulbl.show{opacity:1}
:host(.rm) #aulbl{transition:none}
#auhit{cursor:default}
.mpr{cursor:pointer}
#mpw{transform:scale(var(--mps,1));transform-box:fill-box;transform-origin:100% 50%}.mpr:hover{opacity:.85}
svg{width:100%;height:auto;display:block}
#dia{position:relative}#main{position:relative;z-index:1}#bk,#fw{position:absolute;inset:0;pointer-events:none}#bk{height:100%;overflow:visible;opacity:var(--xpf-glow,1)}#bk circle{opacity:0;transition:opacity 0.8s ease}:host(.rm) #bk circle{transition:none}
.fl{fill:none;stroke:rgba(255,255,255,0.04);stroke-width:2;stroke-linecap:round}
.fa{fill:none;stroke-width:var(--flow-w);stroke-linecap:round;stroke-dasharray:0 ${FP-FL} ${FL} 0;transition:stroke 0.8s ease,opacity 0.8s ease}
.cvg{opacity:0.9;transition:opacity 0.8s ease}.cvg.idle{opacity:0}.sg{position:absolute;overflow:hidden}.rt{width:100%;height:100%}.sg.n .rt,.cvg.rv .sg:not(.n) .rt{transform:rotate(180deg)}.cvg.rv .sg.n .rt{transform:none}.tr{animation:cvH var(--spd,${FLOW_DUR}s) linear infinite}.sg.v .tr{animation-name:cvV}.cv{fill:none;stroke:currentColor;stroke-width:${(2.4*Math.sqrt(FZ)).toFixed(2)};stroke-linecap:round;stroke-linejoin:round}@keyframes cvH{from{transform:translateX(-50%)}to{transform:none}}@keyframes cvV{from{transform:translateY(-50%)}to{transform:none}}${CHV?'.fa{display:none}.fl{stroke-width:'+Math.max(1.5,3*FZ).toFixed(1)+';stroke:rgba(255,255,255,0.06)}:host(.light) .fl{stroke:rgba(0,0,0,0.07)}':''}
.fd{animation:fD var(--spd,${FLOW_DUR}s) linear infinite}.fu{animation:fU var(--spd,${FLOW_DUR}s) linear infinite}.fr{animation:fR var(--spd,${FLOW_DUR}s) linear infinite}.fL{animation:fL var(--spd,${FLOW_DUR}s) linear infinite}.fL,.fu{stroke-dasharray:${FL} ${FP-FL}}
@keyframes ledBlink{0%,100%{opacity:1}50%{opacity:0.2}}
.led-on{animation:ledBlink 1.5s ease-in-out infinite}
:host(.rm) .fa,:host(.rm) .led-on{animation:none !important}:host(.rm) .fa{stroke-dasharray:none !important}:host(.rm) .tr{animation:none !important}:host(.rm) #fh{stroke:url(#hsrc)}:host(.rm) #fh2,:host(.rm) #fh3{display:none}
:host(.off) .fa,:host(.off) .tr,:host(.off) .led-on,:host(:not(.sync)) .cvg.idle .tr{animation-play-state:paused}
.wxc{fill:#E5E5EA;stroke:var(--wxcs,none);stroke-width:1.2}
.wxc2{fill:#AEAEB2;stroke:var(--wxcs,none);stroke-width:1.2}
:host(.light){--wxcs:#AEAEB2}
.wxdr{animation:wxdr2 1s linear infinite}@keyframes wxdr2{0%{transform:translateY(-4px);opacity:0}25%{opacity:1}100%{transform:translateY(6px);opacity:0}}
.wxbo{animation:wxbo 2.4s ease-in-out infinite}@keyframes wxbo{0%,38%,52%,100%{opacity:1}44%{opacity:.15}46%{opacity:.35}48%{opacity:1}}
.wxha{animation:wxha 1.1s cubic-bezier(.5,0,.8,.4) infinite}@keyframes wxha{0%{transform:translateY(-5px);opacity:0}20%{opacity:1}80%{transform:translateY(4px)}90%{transform:translateY(2px)}100%{transform:translateY(5px);opacity:0}}
.wxsn{transform-box:fill-box;transform-origin:center;animation:wxsn 2.2s ease-in-out infinite}@keyframes wxsn{0%{transform:translate(0,-4px) rotate(0);opacity:0}25%{opacity:1}100%{transform:translate(2px,6px) rotate(90deg);opacity:0}}
.wxwi{stroke-dasharray:60;animation:wxwi 2.6s ease-in-out infinite}@keyframes wxwi{0%{stroke-dashoffset:60}50%{stroke-dashoffset:0}100%{stroke-dashoffset:-60}}
.wxcl{animation:wxcl 4s ease-in-out infinite}@keyframes wxcl{0%,100%{transform:translateX(0)}50%{transform:translateX(2.5px)}}
.wxst{transform-box:fill-box;transform-origin:center;animation:wxst 2.4s ease-in-out infinite}@keyframes wxst{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.55);opacity:.4}}
.wxpu{transform-box:fill-box;transform-origin:center;animation:wxpu 1.8s ease-in-out infinite}@keyframes wxpu{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
.wxfg{animation:wxfg 3s ease-in-out infinite}@keyframes wxfg{0%,100%{transform:translateX(-2.5px)}50%{transform:translateX(2.5px)}}
:host(.off) .wxa{animation-play-state:paused}
:host(.rm) .wxa{animation:none}#wxBody{transition:opacity .6s ease}
#sunG{transform-origin:250px 38px;transition:opacity 0.8s ease}
@keyframes twrun{to{stroke-dashoffset:-14}}
#gridIcon,#loadIcon,#batIcon,#evIcon{transition:opacity 0.8s ease}
#vs,#vg,#vl,#vb,#ve{transition:opacity 0.8s ease}
@keyframes fR{from{stroke-dashoffset:0}to{stroke-dashoffset:-${FP}}}@keyframes fL{from{stroke-dashoffset:${FL-FP}}to{stroke-dashoffset:${FL}}}@keyframes fD{from{stroke-dashoffset:0}to{stroke-dashoffset:-${FP}}}@keyframes fU{from{stroke-dashoffset:${FL-FP}}to{stroke-dashoffset:${FL}}}@keyframes fH{from{stroke-dashoffset:0}to{stroke-dashoffset:-${HP}}}#fh,#fh2,#fh3{animation-name:fH}
.vm{fill:var(--t1);font-size:var(--xpf-vm-size);font-weight:600;text-anchor:middle;dominant-baseline:middle}
.vl{fill:var(--t3);font-size:10px;font-weight:600;letter-spacing:0.14em;text-anchor:middle;dominant-baseline:middle}
.vs{fill:var(--t1);font-size:22px;font-weight:700;text-anchor:middle;dominant-baseline:middle}
.vd{fill:var(--t3);font-size:13px;font-weight:500;text-anchor:middle;dominant-baseline:middle}
.vc{fill:var(--t3);font-size:11px;font-weight:600;text-anchor:middle;dominant-baseline:middle}tspan{dominant-baseline:middle}.srtk{stroke-width:0.7;opacity:0.2;transition:opacity 0.35s ease}.pvh{fill:var(--t3);font-size:8px;font-weight:700;text-anchor:middle;letter-spacing:0.06em;dominant-baseline:middle}.pvv{fill:var(--t3);font-size:9px;font-weight:600;text-anchor:middle;dominant-baseline:middle}.pvu{fill:var(--t3);font-size:8px;font-weight:500;opacity:0.75;text-anchor:middle;dominant-baseline:middle}.srt{fill:var(--t3);font-size:8px;font-weight:600;dominant-baseline:middle;opacity:0;transition:opacity 0.25s ease}#sunRing:hover .srt,#sunRing.srshow .srt{opacity:1}
:host(.nar) .vl{font-size:13px;letter-spacing:0.08em}:host(.nar) .vc{font-size:14px}:host(.nar) .vd{font-size:15.5px}:host(.nar) .pvh,:host(.nar) .pvu{font-size:10px}:host(.nar) .pvv{font-size:11px}:host(.nar) .srt{font-size:10px}:host(.nar) #va{font-size:12.5px;transform:translateY(1px)}:host(.nar) #aulbl{font-size:10px}:host(.nar) .pz{transform:scale(1.14)}
:host(.nar) .mpr .pvh{transform:translateX(-7px)}:host(.nar) #bv{transform:translateY(-3px)}:host(.nar) :is(#bt,#gv,#dl,#db){transform:translateY(1px)}:host(.nar) :is(#brg,#dg){transform:translateY(3px)}:host(.nar) #dg2{transform:translateY(5px)}
.il{fill:var(--t3);font-size:12px;font-weight:600;letter-spacing:0.05em;text-anchor:middle;dominant-baseline:middle}:host(.nar) .il{font-size:13.5px}
#au-s,#au-b,#au-g{transition:stroke-dasharray .6s cubic-bezier(.33,1,.68,1),stroke-dashoffset .6s cubic-bezier(.33,1,.68,1)}:host(.rm) #au-s,:host(.rm) #au-b,:host(.rm) #au-g{transition:none}
.au-track{stroke:rgba(255,255,255,0.10)}
:host(.light) .au-track{stroke:rgba(0,0,0,0.10)}
#main text{text-rendering:geometricPrecision}.ct{cursor:pointer}.ct:hover{opacity:.85}:host(.nfull) #wicons .wb,:host(.nfull) #wdiv,:host(.nfull) #priceicons{display:none!important}:host(.nfull) #wdrop{transform:translate(-42px,16px)}:host(.nfull) #wh{transform:translate(-44px,15px)}:host(.nfull) #nEV,:host(.nfull) #nBak,:host(.nfull) #nChg{display:none!important}.spo{position:absolute;inset:0;z-index:20;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:12px;box-sizing:border-box}.spo.show{display:flex}.spp{width:100%;max-width:420px;max-height:100%;overflow:auto;box-sizing:border-box;background:var(--xpf-pop,#161c26);color:#e8eef5;border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:14px 14px 16px;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}.spp h4{margin:0;font-size:15px;font-weight:600;display:flex;align-items:center;justify-content:space-between}.spx{width:40px;height:40px;margin:-8px -8px -8px 0;border:0;background:none;color:inherit;font-size:24px;cursor:pointer;border-radius:50%}.spm{font-size:12px;opacity:.65;margin:2px 0 4px}.spl{font-size:11px;letter-spacing:.08em;opacity:.65;margin:14px 2px 6px}.spr{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:8px}.spb{min-height:56px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-size:13px;line-height:1.25;padding:8px 6px;cursor:pointer;text-align:center}.spb small{display:block;font-size:11px;opacity:.6;margin-top:2px}.spb.act{background:rgba(102,187,106,.22);border-color:var(--green);font-weight:600}.spb.pnd{border-style:dashed;border-color:#e0a030;color:#f0c060}.spe{font-size:12px;color:#ff8a80;margin:10px 2px 0}


.wt{fill:var(--t3);font-size:11px;font-weight:500;text-anchor:start;dominant-baseline:middle;font-family:-apple-system,sans-serif}
.wb{fill:none;stroke:var(--t3);stroke-width:0.5;rx:4;ry:4;opacity:0.4}
.xch{display:flex;flex-direction:column;gap:6px}.xch:empty{display:none}#chT{margin:2px 0 12.5px}#chB{margin-top:6px}:host(.compact) .xch{display:none}
:host(.d-essential) :is(#dchg,#tp,#bt,#bv,#gv,#pv,.mpr,#priceicons,#ds,#dg,#dl,#db,#de,#brg,#wicons,#sunRing),:host(.d-normal) :is(#dchg,#tp,#bt,#bv,#gv,#pv,.mpr,#priceicons){display:none !important}.cbx{background:var(--xpf-sparkline-bg,rgba(255,255,255,0.02));border:1px solid rgba(127,127,127,0.12);border-radius:var(--xpf-sparkline-radius,12px);padding:6px 10px 6px;display:flex;flex-direction:column;gap:1px}.chd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:baseline;gap:6px;height:16px;overflow:hidden}.chl{font-size:9px;font-weight:700;letter-spacing:0.1em;color:var(--t3);text-transform:uppercase}.chl.gh{visibility:hidden}.chv{display:flex;justify-content:center;justify-content:safe center;gap:8px;font-size:10px;font-weight:600;white-space:nowrap;overflow:hidden}.chk{font-size:9px;font-weight:600;color:var(--t3);white-space:nowrap;text-align:right}:host(.cnar) .chl,:host(.cnar) .chk{font-size:10px}:host(.cnar) .chv{font-size:11px}:host(.cnar) .chl.gh{display:none}.chd.tt .chl{visibility:hidden;width:0;overflow:hidden}.chd.tt{gap:0}.chd.tt .chv{gap:5px}
.chs{cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;transition:opacity .2s}.chs.off{opacity:.35;text-decoration:line-through}.chs:focus-visible{outline:1px solid currentColor;outline-offset:1px;border-radius:2px}.csv{display:block;width:100%;height:70px;cursor:crosshair;touch-action:pan-y}.csv text{font-size:9px;fill:var(--t3)}.cgr{stroke:var(--t3);stroke-opacity:0.18;stroke-width:1;stroke-dasharray:2 3;fill:none}.cbl{stroke:var(--t3);stroke-opacity:0.35;stroke-width:1;fill:none}
:host(.compact) ha-card{padding:6px 8px 6px}
:host(.fill){display:block;height:100%}:host(.fill) ha-card{height:100%;box-sizing:border-box;display:flex;flex-direction:column}:host(.fill) #diaw{flex:1 1 0;min-height:0;container-type:size;display:flex;align-items:center;justify-content:center}:host(.fill) #dia{width:min(100cqw,calc(100cqh*${(526/LY.h).toFixed(5)}))}@supports not (width:1cqh){:host(.fill) #dia,:host(.fill) #main{width:100%;height:100%}}:host(.fill) .xch{flex:none}
${this._ns?'#nSolar,#flS,#fs,#cfs,#as,#aubadge{display:none !important}':''}
</style>
<ha-card id="xcard"><svg id="aur" role="img" aria-label="${L.energy_src}"><path id="aut" class="au-track"/><path id="au-s" stroke="var(--green)" pathLength="100" stroke-dasharray="0 100"/><path id="au-b" stroke="var(--orange)" pathLength="100" stroke-dasharray="0 100"/><path id="au-g" stroke="var(--red)" pathLength="100" stroke-dasharray="0 100"/><path id="aurhit"><title>${L.energy_src}</title></path></svg><div class="xch" id="chT">${this._chMk('top')}</div><div id="diaw"><div id="dia">${GLW}<svg id="main" viewBox="0 ${LY.y} 526 ${LY.h}"><defs><clipPath id="bat-clip"><rect x="206" y="385" width="88" height="30" rx="6.5"/></clipPath><clipPath id="bkf"><rect id="bkfr" x="196" y="372" width="0" height="50"/></clipPath><clipPath id="bke"><rect id="bker" x="206" y="372" width="100" height="50"/></clipPath><pattern id="batrz" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)"><rect width="3.5" height="7" fill="#FFA726"/><rect x="3.5" width="3.5" height="7" fill="#6b4a1c"/></pattern><clipPath id="ev-clip"><rect x="420.5" y="450.5" width="24" height="12" rx="4"/></clipPath><radialGradient id="sundisc" cx="38%" cy="34%" r="72%"><stop offset="0" stop-color="#FFE082"/><stop offset="0.55" stop-color="#FFC107"/><stop offset="1" stop-color="#FF9800"/></radialGradient><radialGradient id="sunhl" cx="50%" cy="50%" r="50%"><stop offset="0.55" stop-color="#FFC107" stop-opacity="0.30"/><stop offset="1" stop-color="#FFC107" stop-opacity="0"/></radialGradient><radialGradient id="moonhl" cx="50%" cy="50%" r="50%"><stop offset="0.55" stop-color="#90CAF9" stop-opacity="0.22"/><stop offset="1" stop-color="#90CAF9" stop-opacity="0"/></radialGradient><radialGradient id="moondisc" cx="35%" cy="35%" r="75%"><stop offset="0" stop-color="#ECEFF1"/><stop offset="1" stop-color="#B0BEC5"/></radialGradient><mask id="moonmask" maskUnits="userSpaceOnUse" x="200" y="-12" width="100" height="100"><rect x="200" y="-12" width="100" height="100" fill="#fff"/><circle cx="259" cy="31" r="14" fill="#000"/></mask><linearGradient id="ivbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9ECEF"/></linearGradient><linearGradient id="ivpill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34373B"/><stop offset="0.55" stop-color="#2B2E31"/><stop offset="0.56" stop-color="#3C4045"/><stop offset="1" stop-color="#2B2E31"/></linearGradient><linearGradient id="hsrc" gradientUnits="userSpaceOnUse" x1="287.4" y1="225" x2="395" y2="225"><stop id="hs0" offset="0%" stop-color="#66BB6A"/><stop id="hs1" offset="60%" stop-color="#66BB6A"/><stop id="hs2" offset="60%" stop-color="#FFA726"/><stop id="hs3" offset="60%" stop-color="#FFA726"/><stop id="hs4" offset="60%" stop-color="#EF5350"/><stop id="hs5" offset="100%" stop-color="#EF5350"/></linearGradient></defs><g transform="translate(25.5,10) scale(0.95)">
<g id="wicons" style="display:none" transform="${LY.w}"><g class="pz">
<rect class="wb" x="-2" y="-4" width="91" height="20"/>
<g transform="translate(0,1)"><rect x="6" y="0" width="2.5" height="7" rx="1.2" fill="none" stroke="var(--t3)" stroke-width="0.7"/><circle cx="7.2" cy="9" r="2.5" fill="none" stroke="var(--t3)" stroke-width="0.7"/><line x1="7.2" y1="3" x2="7.2" y2="7" stroke="var(--red)" stroke-width="1" stroke-linecap="round"/><circle cx="7.2" cy="9" r="1.2" fill="var(--red)"/></g>
<text x="14" y="8" class="wt" id="wt"></text>
<line id="wdiv" x1="44" y1="2" x2="44" y2="12" stroke="var(--t3)" stroke-width="0.5" opacity="0.4" style="display:none"/>
<g id="wdrop" transform="translate(2,1)"><path d="M46,9 Q46,4 49,0 Q52,4 52,9 Q52,12 49,12 Q46,12 46,9Z" fill="none" stroke="var(--t3)" stroke-width="0.7"/><path d="M47.2,8.5 Q47.2,5.5 49,2 Q50.8,5.5 50.8,8.5 Q50.8,10.5 49,10.5 Q47.2,10.5 47.2,8.5Z" fill="var(--grid)" opacity="0.5"/></g>
<text x="58" y="8" class="wt" id="wh"></text>
</g></g>
<g id="priceicons" style="display:none" transform="${LY.p}"><g class="pz">
<rect class="wb" x="-2" y="-4" width="106" height="20"/>
<circle cx="7" cy="6" r="5.5" fill="none" stroke="var(--t3)" stroke-width="0.7"/>
<text x="7" y="6.5" font-family="-apple-system,sans-serif" font-size="7" font-weight="700" fill="var(--t3)" text-anchor="middle" dominant-baseline="middle">&#164;</text>
<text x="17" y="8" class="wt" id="pr"></text>
</g></g>
<path id="flS" class="fl" d="${FPD.s}"/><path class="fl" d="${FPD.b}"/><path class="fl" d="${FPD.g}"/><path class="fl" d="${FPD.h}"/>
<path id="fs" class="fa" d="${FPD.s}" pathLength="100" opacity="0"/>${CV('fs',FPD.s)}<path id="fb" class="fa" d="${FPD.b}" pathLength="100" opacity="0"/>${CV('fb',FPD.b)}<path id="fg" class="fa" d="${GD}" pathLength="100" opacity="0"/>${CV('fg',GD)}${EVB?`<path id="fgi" class="fa" d="${GI}" pathLength="100" opacity="0"/>${CV('fgi',GI)}<circle cx="${BX}" cy="225" r="6" fill="var(--t3)" opacity="0.35"/><circle cx="${BX}" cy="225" r="3.2" fill="var(--t1)"/><text id="vgi" x="${(BX+212.7)/2}" y="211" class="vc" style="font-size:11px;font-weight:600"></text>`:''}<path id="fh3" class="fa" d="${FPD.h}" pathLength="100" opacity="0"/><path id="fh2" class="fa" d="${FPD.h}" pathLength="100" opacity="0"/><path id="fh" class="fa" d="${FPD.h}" pathLength="100" opacity="0"/>${CV('fh',FPD.h)}
<g id="nSolar" class="ct"${FTR.s}><g id="solOne"><g id="sunRing" style="display:none">${SUNTICKS}<path id="srhit" d="M224.5,63.5 A36,36 0 1 1 275.5,63.5" fill="none" stroke="transparent" stroke-width="16" pointer-events="stroke" style="cursor:pointer"/><text id="srx" x="215" y="66" class="srt" style="text-anchor:end"></text><text id="ssx" x="285" y="66" class="srt" style="text-anchor:start"></text></g><g id="sunG"><g id="wxBody"><g id="sunBody"><circle cx="250" cy="38" r="28" fill="url(#sunhl)"/><circle cx="250" cy="38" r="19" fill="url(#sundisc)"/></g><g id="moonBody" style="display:none"><circle cx="250" cy="38" r="27" fill="url(#moonhl)"/><circle cx="250" cy="38" r="18" fill="url(#moondisc)" mask="url(#moonmask)"/></g></g><g id="wxG"></g></g></g>${TWIN_SVG}<text x="250" y="81" class="vm" style="fill:var(--green)" id="vs"></text><text x="250" y="-10" class="vl" id="slbl">${L.solar}</text><text id="ds" x="338" y="34" class="pvv" style="font-size:13px"></text><text id="pv" x="338" y="48" class="pvu" style="font-size:11px"></text><g id="mpw">${MPPT_ROWS}</g></g>
<g id="aubadge"><g id="au-leaf" transform="translate(498 -2.8)" fill="none" stroke="var(--green)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(-5 -5) scale(0.4167)"><path d="M5 21c.5-4.5 2.5-8 7-10"/><path d="M9 18c6.218 0 10.5-3.288 11-12v-2h-4.014c-9 0-11.986 4-12 9c0 1 0 3 2 5h3z"/></g></g><text x="498" y="8" id="va" font-family="-apple-system,sans-serif" font-size="11" font-weight="800" fill="var(--t1)" text-anchor="middle" dominant-baseline="middle"></text><text id="aulbl" x="511" y="21" font-family="-apple-system,sans-serif" font-size="8" font-weight="500" fill="var(--t3)" text-anchor="end" dominant-baseline="middle">${L.autarky}</text><rect id="auhit" x="482" y="-8" width="32" height="22" fill="transparent" pointer-events="all"/></g>
<g id="srcinfo" class="ct"></g><g id="amps" class="ct"></g><g id="gprice" class="ct"></g><g id="nInv"${this._srcOn()?' class="ct"':''}>${xpfCI(this._c.inverter_icon,250,225,58,'var(--t1)')||`<g transform="translate(250,225) scale(1.65)"><rect x="-19" y="-19" width="38" height="38" rx="5" fill="url(#ivbody)" stroke="rgba(0,0,0,0.18)" stroke-width="0.5"/><rect x="-11" y="18" width="4.5" height="2.4" rx="0.8" fill="rgba(0,0,0,0.35)"/><rect x="-2.25" y="18" width="4.5" height="2.4" rx="0.8" fill="rgba(0,0,0,0.35)"/><rect x="6.5" y="18" width="4.5" height="2.4" rx="0.8" fill="rgba(0,0,0,0.35)"/><rect x="-11" y="-4.6" width="22" height="9.2" rx="4.6" fill="url(#ivpill)"/><circle id="led1" cx="-4" cy="-0.6" r="1.15" fill="rgba(255,255,255,0.12)"/><circle id="led2" cx="0" cy="-0.6" r="1.15" fill="rgba(255,255,255,0.12)"/><circle id="led3" cx="4" cy="-0.6" r="1.15" fill="rgba(255,255,255,0.12)"/><rect id="ivbar" x="-3" y="2.6" width="6" height="0.9" rx="0.45" fill="#E4002B"/></g>`}${INV?'<text x="217.95" y="189.25" class="il" style="text-anchor:end">'+INV+'</text>':''}<text x="296" y="264" class="vc" id="tp"></text></g>
<g id="nGrid" class="ct"${FTR.g}>${xpfCI(this._c.grid_icon,66,225,52,'var(--red)',' id="gridIcon"')||`<g id="gridIcon" transform="translate(66,225) scale(0.85) translate(-32,-32)"><g transform="translate(2.46,6.46) scale(0.923)"><g fill="var(--red)" opacity="0.4"><circle cx="49" cy="4" r="3.5"/><circle cx="42" cy="2" r="2.6"/></g><rect x="45" y="8" width="9" height="28" rx="1.5" fill="var(--red)"/><g fill="#fff" opacity="0.85"><rect x="45" y="13" width="9" height="4"/><rect x="45" y="22" width="9" height="4"/></g><path d="M6 34 L18 24 V34 L30 24 V34 L42 24 V34 H58 V56 Q58 58 56 58 H8 Q6 58 6 56 Z" fill="var(--red)"/><g fill="rgba(0,0,0,0.55)"><rect x="12" y="40" width="7" height="7" rx="1"/><rect x="24" y="40" width="7" height="7" rx="1"/><rect x="36" y="40" width="7" height="7" rx="1"/></g></g></g>`}<text x="66" y="265" class="vm" style="fill:var(--red)" id="vg"></text><text x="66" y="190" class="vl" id="glb">${L.grid}</text><text x="66" y="286" class="vc" id="gv"></text><circle id="gsd" cx="92" cy="189" r="4" fill="rgba(255,255,255,0.12)"/><text x="66" y="300" class="vd" id="dg"></text><text x="66" y="316" class="vd" id="dg2"></text></g>
<g id="nLoad" class="ct"${FTR.h}>${xpfCI(this._c.load_icon,434,222,60,'var(--load)',' id="loadIcon"')||`<g id="loadIcon" transform="translate(434,224) scale(1.05) translate(-32,-34)"><defs><linearGradient id="hmW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE1E5"/></linearGradient><linearGradient id="hmR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4DD0E1"/><stop offset="1" stop-color="#00838F"/></linearGradient><radialGradient id="hmG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD54F" stop-opacity="0.6"/><stop offset="1" stop-color="#FFD54F" stop-opacity="0"/></radialGradient><linearGradient id="hmD" x1="0" y1="0" x2="0" y2="1"><stop id="hmDa" offset="0" stop-color="#B3E5FC"/><stop id="hmDb" offset="1" stop-color="#4FC3F7"/></linearGradient></defs><ellipse cx="32" cy="59" rx="24" ry="2.2" fill="#000" opacity="0.35"/><rect x="44" y="12" width="6" height="12" rx="1.2" fill="#00838F"/><rect x="11" y="30" width="42" height="28" rx="1.8" fill="url(#hmW)" stroke="rgba(0,0,0,0.18)" stroke-width="0.5"/><path d="M5 31.5 L32 9 L59 31.5 Q59.4 33 58 33 H6 Q4.6 33 5 31.5 Z" fill="url(#hmR)"/><path d="M8.6 30 L32 10.8 L33.4 12 L10.6 31 Z" fill="#fff" opacity="0.28"/><g id="hmGl" opacity="0"><circle cx="20.5" cy="40" r="9" fill="url(#hmG)"/><circle cx="43.5" cy="40" r="9" fill="url(#hmG)"/></g><rect x="15.5" y="35.5" width="10" height="9" rx="1" fill="url(#hmD)" stroke="#90A4AE" stroke-width="1"/><rect x="38.5" y="35.5" width="10" height="9" rx="1" fill="url(#hmD)" stroke="#90A4AE" stroke-width="1"/><path d="M20.5 35.5 V44.5 M15.5 40 H25.5 M43.5 35.5 V44.5 M38.5 40 H48.5" stroke="#90A4AE" stroke-width="0.9"/><path id="hmSh" d="M17 37 L19.5 37 M40 37 L42.5 37" stroke="#fff" stroke-width="0.8" stroke-linecap="round" opacity="0.8"/><rect x="27.5" y="43" width="9" height="15" rx="1.4" fill="#00838F"/><circle cx="34.6" cy="51" r="0.8" fill="#E0F7FA"/></g>`}<text x="434" y="268" class="vm" style="fill:var(--load)" id="vl"></text><text x="${this._full()?486:434}" y="${this._full()?206:190}" class="vl" id="hmlbl">${L.load}</text><text x="471" y="226" class="vc" id="itemp" style="text-anchor:start"></text><text x="434" y="288" class="vd" id="dl"></text></g>
<g id="nBat" class="ct"${FTR.b}><g id="batIcon" transform="translate(0,-4)"><rect x="204" y="383" width="92" height="34" rx="8.5" fill="none" stroke="var(--batb)" stroke-width="1.2"/><rect x="297" y="394" width="3.4" height="12" rx="1.7" fill="var(--batb)"/><g clip-path="url(#bat-clip)"><rect x="206" y="385" width="88" height="30" fill="var(--batbg)"/><rect id="bl" x="206" y="385" width="0" height="30" fill="#66BB6A"/><rect id="brz" x="206" y="385" width="17.6" height="30" fill="url(#batrz)" opacity="0.85"/></g><line id="brm" x1="223.6" y1="384" x2="223.6" y2="416" stroke="#FFA726" stroke-width="0.6" stroke-linecap="round"/><g id="bpsp"><text id="bpf" clip-path="url(#bkf)" x="252" y="405.8" font-family="-apple-system,sans-serif" font-size="16" font-weight="800" text-anchor="middle" fill="#111">--</text><text id="bpe" clip-path="url(#bke)" x="252" y="405.8" font-family="-apple-system,sans-serif" font-size="16" font-weight="800" text-anchor="middle" style="fill:var(--t1)">--</text></g><path id="bbolt" d="M285.5,389.5 L277.5,401 L283,401 L280.5,410.5 L289,398.5 L283.5,398.5 Z" fill="#fff" style="display:none"/></g><text x="250" y="432" class="vm" style="fill:var(--orange)" id="vb"></text><text id="meas" class="vm" x="0" y="-999" visibility="hidden"></text><g id="as" data-vx="250" data-vy="81"><g><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="display:none"/></g></g><g id="ag" data-vx="66" data-vy="265"><g><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="display:none"/></g></g><g id="al" data-vx="434" data-vy="268"><g><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="display:none"/></g></g><g id="ab" data-vx="250" data-vy="432"><g><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="display:none"/></g></g><text x="250" y="372" class="vl">${L.battery}</text><text x="308" y="390" class="vc" id="bv" style="text-anchor:start"></text><text x="308" y="402" class="vc" id="bt" style="text-anchor:start"></text><text x="250" y="452" class="vd" id="db"></text><g id="brg" style="display:none"><g id="brclk" fill="none" stroke="var(--t3)" stroke-width="1.3" stroke-linecap="round"><circle cx="4.5" cy="4.5" r="4"/><path d="M4.5 2.3v2.4l1.6 1"/></g><g id="brsun" style="display:none"><circle cx="4.5" cy="4.5" r="2.1" fill="#FFB300"/><path d="M4.5 0.2v1.2M4.5 7.6v1.2M0.2 4.5h1.2M7.6 4.5h1.2M1.45 1.45l.85.85M6.7 6.7l.85.85M1.45 7.55l.85-.85M6.7 2.3l.85-.85" stroke="#FFB300" stroke-width="1.1" stroke-linecap="round"/></g><text id="br" x="216" y="468" class="vc" style="text-anchor:start;fill:var(--t1);font-weight:700"></text><line id="brdv" x1="0" y1="462" x2="0" y2="474" stroke="var(--t3)" stroke-opacity="0.45" stroke-width="0.8"/><g id="bric"><rect x="0.45" y="1.25" width="10.6" height="6.5" rx="1.7" fill="none" stroke="var(--t3)" stroke-width="0.9"/><rect x="11.6" y="3.2" width="1.3" height="2.6" rx="0.55" fill="var(--t3)"/><rect id="bricf" x="1.65" y="2.45" width="8.2" height="4.1" rx="0.8"/></g><text id="br2" x="260" y="468" class="vc" style="text-anchor:start"><tspan id="brt" style="font-weight:700"></tspan><tspan id="bra" dx="4" style="fill:var(--t3);font-weight:600"></tspan></text></g></g>
<g id="nEV" class="ct" style="display:none"${EVB?' transform="translate(-373,2)"':''}><path class="fl" d="${ED}"/><path id="fe" class="fa" d="${ED}" pathLength="100" opacity="0"/>${CV(C.ev_power||C.ev_soc?'fe':'',ED,EVB?-373:0,EVB?2:0)}<text x="434" y="371.6" class="vl">${L.ev}</text><g id="evIcon" transform="translate(434,398) scale(2.31) translate(-434,-398)"><path d="M419.5,402.5 Q419.3,398.2 424,397.1 Q426.5,391.6 432,390.9 L437,390.9 Q442.3,391.3 445.3,395.2 Q449.1,396.1 449.4,399.6 Q449.6,402.5 446.6,402.5 L422.4,402.5 Q419.6,402.5 419.5,402.5 Z" fill="var(--load)" opacity="0.8"/><path d="M427.6,395.9 Q429.1,392.6 432.6,392.3 L433.6,392.3 L433.6,395.9 Z" fill="rgba(0,0,0,0.35)"/><path d="M435.1,392.3 L436.9,392.3 Q440.4,392.7 442.4,395.9 L435.1,395.9 Z" fill="rgba(0,0,0,0.35)"/><circle cx="426" cy="402.4" r="3.1" fill="rgba(0,0,0,0.55)"/><circle cx="426" cy="402.4" r="1.4" fill="rgba(255,255,255,0.35)"/><circle cx="442.3" cy="402.4" r="3.1" fill="rgba(0,0,0,0.55)"/><circle cx="442.3" cy="402.4" r="1.4" fill="rgba(255,255,255,0.35)"/><path id="evbolt" d="M452.5,391 L450.5,396 L453.5,396 L451.5,401" fill="var(--batt)" stroke="var(--batt)" stroke-width="0.5"/></g><text x="434" y="440" class="vm" style="fill:var(--t1)" id="ve"${ET}></text><g id="evPill" style="display:none"${ET}><rect x="420.5" y="450.5" width="24" height="12" rx="4" fill="var(--batt)"/><rect id="evl" x="420.5" y="450.5" width="0" height="12" fill="var(--batf)" clip-path="url(#ev-clip)"/><rect x="444.9" y="453.3" width="3" height="6.4" rx="1.5" fill="var(--batt)"/><svg id="evA" x="420.5" y="450.5" width="24" height="12" viewBox="420.5 450.5 24 12" preserveAspectRatio="xMinYMin slice"><text id="evsoc" x="432.5" y="459.8" font-family="-apple-system,sans-serif" font-size="9.5" font-weight="800" fill="var(--batn)" text-anchor="middle"></text></svg><svg id="evB" x="444.5" y="450.5" width="0" height="12" viewBox="444.5 450.5 0.01 12" preserveAspectRatio="xMinYMin slice"><text id="evsoc2" x="432.5" y="459.8" font-family="-apple-system,sans-serif" font-size="9.5" font-weight="800" fill="var(--batf)" text-anchor="middle"></text></svg></g><text x="434" y="476" class="vd" id="de"${ET}></text></g>
<g id="nBak" class="ct" style="display:none"><path class="fl" d="M287.4,246 L318,246 L318,300"/><path id="fbk" class="fa" d="M287.4,246 L318,246 L318,300" pathLength="100" opacity="0"/>${CV(C.backup_power?'fbk':'','M287.4,246 L318,246 L318,300')}<g id="bkIcon" transform="translate(318,316)">${this._bki()}</g><text x="318" y="343" class="vm" style="fill:var(--load);font-size:13px" id="bkval"></text><text x="318" y="356" class="vl" id="bklbl" font-size="8"></text></g><g id="nChg" class="ct" style="display:none"><path class="fl" d="M66,312 L66,362"/><path class="fl" d="M82,396 L203,396"/><path id="fca" class="fa" d="M66,312 L66,362" pathLength="100" opacity="0"/>${CV(C.charger_ac_power?'fca':'','M66,312 L66,362')}<path id="fcb" class="fa" d="M82,396 L203,396" pathLength="100" opacity="0"/>${CV(C.charger_ac_power?'fcb':'','M82,396 L203,396')}<text x="66" y="372" class="vl">${L.charger}</text><g id="chgIcon"><rect x="51" y="383" width="30" height="30" rx="4" fill="url(#ivbody)" stroke="rgba(0,0,0,0.18)" stroke-width="0.5"/><g fill="none" stroke="#34373B" stroke-width="1.2" stroke-linecap="round"><path d="M54,410 L78,386" stroke-width="0.8" opacity="0.6"/><path d="M54.5,392.5 q2.5,-4 5,0 t5,0"/><path d="M67,403 h10 M67,406.5 h2.2 M71,406.5 h2.2 M75,406.5 h2"/></g></g><text x="66" y="440" class="vm" style="fill:var(--red)" id="vch"></text><text x="66" y="460" class="vd" id="dchg"></text></g>
${this._full()?'':this._c.extra1_switch?this._xsn(1,360,160,'M434,180 L434,160 L406,160'):`<g id="nExtra1" class="ct" style="display:none">
<path class="fl" d="M434,180 L434,160 L381,160"/>
<path id="fex1" class="fa" d="M434,180 L434,160 L381,160" pathLength="100" opacity="0"/>${CV((C.extra1_power||C.extra1_switch)?'fex1':'','M434,180 L434,160 L381,160')}
<text x="369" y="138" class="vl" id="ex1lbl" font-size="8"></text>
<g id="ex1Icon" transform="translate(369,160) scale(1.2)">
${this._xci(1)}
</g>
<text x="369" y="183" class="vm" style="fill:var(--load);font-size:13px" id="ex1val"></text>
</g>`}
${this._full()?'':this._c.extra2_switch?this._xsn(2,434,100,'M434,180 L434,160 L434,120'):`<g id="nExtra2" class="ct" style="display:none">
<path class="fl" d="M434,180 L434,160 L434,112"/>
<path id="fex2" class="fa" d="M434,180 L434,160 L434,112" pathLength="100" opacity="0"/>${CV((C.extra2_power||C.extra2_switch)?'fex2':'','M434,180 L434,160 L434,112')}
<text x="434" y="78" class="vl" id="ex2lbl" font-size="8"></text>
<g id="ex2Icon" transform="translate(434,100) scale(1.2)">
${this._xci(2)}
</g>
<text x="410" y="100" style="fill:var(--load);font-size:13px;font-weight:600;text-anchor:end;dominant-baseline:middle" id="ex2val"></text>
</g>`}
${this._full()?'':this._c.extra3_switch?this._xsn(3,466,116,'M434,180 L434,160 L434,136'):`<g id="nExtra3" class="ct" style="display:none">
<path class="fl" d="M434,180 L434,160 L487,160"/>
<path id="fex3" class="fa" d="M434,180 L434,160 L487,160" pathLength="100" opacity="0"/>${CV((C.extra3_power||C.extra3_switch)?'fex3':'','M434,180 L434,160 L487,160')}
<text x="499" y="138" class="vl" id="ex3lbl" font-size="8"></text>
<g id="ex3Icon" transform="translate(499,160) scale(1.2)">
${this._xci(3)}
</g>
<text x="499" y="183" class="vm" style="fill:var(--load);font-size:13px" id="ex3val"></text>
</g>`}
${this._full()?this._xfull():this._xdown()}
</g></svg><div id="fw" aria-hidden="true">${FWB.join('')}</div></div></div>
<div class="xch" id="chB">${this._chMk('bottom')}</div><div id="srcpop" class="spo"></div></ha-card>`;this._setupCharts();this._setupClicks();this._ciLoad();this._size();this._drawSparks();this._ringPath();requestAnimationFrame(()=>this._ringPath());if(this._ro)this._ro.disconnect();if('ResizeObserver' in window){this._ro=new ResizeObserver(()=>this._onRz());const cd=this._$('xcard');if(cd)this._ro.observe(cd);}}

_$(id){let c=this._elc;if(!c)c=this._elc={};let el=c[id];if(el&&el.isConnected)return el;el=this.shadowRoot.getElementById(id);c[id]=el;return el;}
_rsv(){const c=this._c;const v=c.reserve_entity?this._gv(c.reserve_entity):null;return v!==null&&!isNaN(v)?v:(c.shutdown_soc??20);}
  _srcOn(){const c=this._c;return !!(c.charge_source||c.output_source_battery||c.output_source_solar||c.output_source_utility);}
  _srcOpen(){if(!this._srcOn())return;this._srcShown=true;const o=this._$('srcpop');if(o){o.classList.add('show');this._srcRender();}}
  _srcClose(){this._srcShown=false;const o=this._$('srcpop');if(o)o.classList.remove('show');}
  _srcOut(){const c=this._c,st=this._h&&this._h.states;return [['battery',c.output_source_battery,'Solar \u203a Battery \u203a Grid','SBU'],['solar',c.output_source_solar,'Solar \u203a Grid \u203a Battery','SUB'],['utility',c.output_source_utility,'Grid \u203a Solar \u203a Battery','USB']].filter(x=>x[1]).map(x=>({k:x[0],e:x[1],l:x[2],s:x[3],on:!!(st&&st[x[1]]&&st[x[1]].state==='on')}));}
  _srcRender(){const o=this._$('srcpop');if(!o||!this._srcShown)return;const c=this._c,h=this._h,E=v=>String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),P=this._srcP||(this._srcP={});let html='';const mode=c.inverter_mode&&h.states[c.inverter_mode];
    html+='<div class="spp" role="dialog" aria-label="Source control"><h4><span>'+E(c.inverter_name||'Inverter')+'</span><button class="spx" id="spx" aria-label="Close">\u00d7</button></h4>'+(mode?'<div class="spm">'+E(mode.state)+'</div>':'');
    const out=this._srcOut();
    if(out.length){html+='<div class="spl">OUTPUT SOURCE</div><div class="spr">';out.forEach(x=>{const pn=P['o'+x.k]&&!x.on;html+='<button class="spb'+(x.on?' act':pn?' pnd':'')+'" data-o="'+x.k+'">'+E(x.l)+'<small>'+x.s+'</small></button>';if(x.on&&P['o'+x.k])this._srcDone('o'+x.k);});html+='</div>';}
    const cs=c.charge_source&&h.states[c.charge_source];
    if(cs){const opts=cs.attributes.options||[];html+='<div class="spl">CHARGE SOURCE</div><div class="spr">';opts.forEach((v,i)=>{const on=cs.state===v,pn=P['c'+i]&&!on;html+='<button class="spb'+(on?' act':pn?' pnd':'')+'" data-c="'+i+'">'+E(v)+'</button>';if(on&&P['c'+i])this._srcDone('c'+i);});html+='</div>';}
    if(this._srcErr)html+='<div class="spe">'+E(this._srcErr)+'</div>';
    html+='</div>';if(o.__h===html)return;o.__h=html;o.innerHTML=html;
    const x=o.querySelector('#spx');if(x)x.addEventListener('click',()=>this._srcClose());
    o.querySelectorAll('[data-o]').forEach(b=>b.addEventListener('click',()=>this._srcSetOut(b.dataset.o)));
    o.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>this._srcSetChg(+b.dataset.c)));}
  _srcDone(k){const P=this._srcP;if(P[k]){clearTimeout(P[k].t);delete P[k];}this._srcErr='';}
  _srcPend(k,fn,ok){const P=this._srcP||(this._srcP={});if(P[k]&&P[k].t)clearTimeout(P[k].t);this._srcErr='';fn();const q=P[k]={n:0,t:null};const chk=()=>{if(ok()){this._srcDone(k);this._srcRender();return;}if(q.n<1){q.n++;fn();q.t=setTimeout(chk,7000);}else{delete P[k];this._srcErr='The inverter did not confirm the change.';this._srcRender();}};q.t=setTimeout(chk,7000);this._srcRender();}
  _srcSetOut(k){const x=this._srcOut().find(y=>y.k===k);if(!x||x.on)return;this._srcPend('o'+k,()=>this._h.callService('switch','turn_on',{entity_id:x.e}),()=>{const s=this._h.states[x.e];return !!s&&s.state==='on';});}
  _srcSetChg(i){const c=this._c,s=this._h.states[c.charge_source];if(!s)return;const v=(s.attributes.options||[])[i];if(v===undefined||s.state===v)return;this._srcPend('c'+i,()=>this._h.callService('select','select_option',{entity_id:c.charge_source,option:v}),()=>{const t=this._h.states[c.charge_source];return !!t&&t.state===v;});}
  _rgb(v,d){const m=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((v||'').trim());if(m){let h=m[1];if(h.length===3)h=h.split('').map(x=>x+x).join('');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}const r=/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v||'');return r?[+r[1],+r[2],+r[3]]:d;}
  _hm(a,b,g){const gr=this._$('glM');if(!gr)return;if(!this._mixC){const cs=getComputedStyle(this);this._mixC=[this._rgb(cs.getPropertyValue('--green'),[255,215,0]),null,this._rgb(cs.getPropertyValue('--red'),[255,140,0])];}const t=a+b+g;let col='var(--load)';if(this._c.home_glow_mix!==false&&t>0){const C=[this._mixC[0],this._bcr||[102,187,106],this._mixC[2]],w=[a/t,b/t,g/t];col='rgb('+[0,1,2].map(i=>Math.round(C[0][i]*w[0]+C[1][i]*w[1]+C[2][i]*w[2])).join(',')+')';}Array.from(gr.children).forEach(st=>this._ss(st,'stopColor',col));}
  _bcc(soc){if(soc===null||soc===undefined||isNaN(soc))return {css:'#9aa0a6',rgb:[154,160,166]};const h=Math.max(0,Math.min(100,soc))*1.2,sa=0.7,l=0.46,a=sa*Math.min(l,1-l),f=n=>{const q=(n+h/30)%12;return l-a*Math.max(-1,Math.min(q-3,9-q,1));},rgb=[f(0),f(8),f(4)].map(v=>Math.round(v*255));return {css:'rgb('+rgb.join(',')+')',rgb};}
  _bcl(soc){const k=soc===null?'n':Math.round(Math.max(0,Math.min(100,soc)));if(k===this._bck)return this._bcs;const {css,rgb}=this._bcc(k==='n'?null:k);this._bck=k;this._bcs=css;this._bcr=rgb;if(this.style){this.style.setProperty('--orange','var(--xpf-orange,'+css+')');this.style.setProperty('--charge','var(--xpf-charge,'+css+')');}return css;}
  _full(){return this._c.node_layout==='full'&&!this._ns;}
  _fpd(){if(this._moved()){const c=this._c,f=this._fpd0();f.g=c.flow_lines==='straight'?'M240,358 L240,330 L250,330 L250,256':'M240,358 C240,318 250,318 250,256';return f;}return this._fpd0();}
  _fpd0(){if(!this._full())return {s:'M250,96 L250,187.7',b:'M250,262.4 L250,364',g:'M90,225 L212.7,225',h:'M287.4,225 L395,225'};if(this._c.flow_lines==='straight')return {s:'M45,98 L45,146 L250,146 L250,194',b:'M232,256 L232,312 L45,312 L45,364',g:'M455,370 L455,312 L268,312 L268,256',h:'M287.4,225 L389,225'};return {s:'M45,98 C45,150 250,140 250,194',b:'M232,256 C232,312 45,312 45,364',g:'M455,370 C455,318 268,312 268,256',h:'M287.4,225 L389,225'};}
  _ftr(){if(!this._full())return {s:'',g:'',h:'',b:''};return {s:' transform="translate(-205,0)"',g:this._moved()?' transform="translate(174,175)"':' transform="translate(389,175)"',h:' transform="translate(-6,0)"',b:' transform="translate(-205,0)"'};}
  _fx(){return null;}
  _exList(){const c=this._c;return XN.filter(n=>c['extra'+n+'_power']||c['extra'+n+'_switch']);}
  _moved(){return this._full()&&this._exList().length>6;}
  _xfull(){const list=this._exList(),up=list.slice(0,6),down=list.slice(6,12);let o='';const node=(n,k,ay)=>{const col=k%2;o+=this._xsn(n,col?473:335,ay,(this._c.flow_lines==='straight'?(ay<225?'M428,192 L428,178 L404,178':'M428,296 L428,310 L404,310'):(ay<225?'M428,192 C428,174 404,182 404,164':'M428,296 C428,312 404,304 404,320'))+' L404,'+ay+' L'+(col?427:381)+','+ay);};up.forEach((n,k)=>node(n,k,(list.length<=2?122:146)-(Math.ceil(up.length/2)-1-Math.floor(k/2))*46));down.forEach((n,k)=>node(n,k,322+Math.floor(k/2)*46));return o;}
  _xsn(n,cx,ay,d){const ic=this._xci(n);return '<g id="nExtra'+n+'" class="ct" style="display:none"><path class="fl" d="'+d+'"/><path id="fex'+n+'" class="fa" d="'+d+'" pathLength="100" opacity="0"/>'+(this._cv?this._cv('fex'+n,d):'')+'<rect class="xnb" x="'+(cx-46)+'" y="'+(ay-20)+'" width="92" height="40" rx="10" fill="rgba(128,134,144,0.07)" stroke="var(--xnb,#8a909a)" stroke-width="1.3"/><g id="ex'+n+'Icon" transform="translate('+(cx-30)+','+ay+') scale(1.05)">'+ic+'</g><rect id="exhit'+n+'" x="'+(cx-46)+'" y="'+(ay-20)+'" width="31" height="40" fill="transparent" style="cursor:pointer"/><text x="'+(cx-14)+'" y="'+(ay-4)+'" class="vl" style="text-anchor:start" id="ex'+n+'lbl" font-size="8"></text><text x="'+(cx-14)+'" y="'+(ay+11)+'" style="fill:var(--load);font-size:12px;font-weight:600;text-anchor:start" id="ex'+n+'val"></text></g>';}
  _relayOn(){return this._full()&&this._c.flow_sequence!==false;}
  // Seconds per run of a line: by its power, never slower than the line's own minimum (flow_slow / flow_min_<line>)
  _lineSp(id,p){const c=this._c,n=(v,d,a,b)=>{const x=parseFloat(v);return Math.min(b,Math.max(a,isNaN(x)?d:x));},key=id==='fs'?'solar':id==='fb'?'battery':id.startsWith('fg')?'grid':id.startsWith('fex')?'extra':'home',fast=n(c.flow_fast,0.5,0.2,10),slow=Math.max(fast,n(c.flow_slow,2,0.2,30)),low=Math.max(fast,slow/n(c['flow_min_'+key],1,0.25,8));return Math.min(low,Math.max(fast,fast*n(c.flow_max_power,2000,100,100000)/Math.max(10,Math.abs(p))));}
  // Full layout motion, drawn per line so it can follow curves. With the flow order on, power runs source -> inverter, then
  // inverter -> output: the inputs arrive together and the outputs start when they have arrived. flow_style picks arrows or a pulse
  _motion(){const c=this._c,full=this._full(),arrows=c.flow_style!=='comet',relay=this._relayOn(),active=full&&!this._still(),DL=(this._hl||60)/100,on=[];for(const el of FLOW_IDS.map(id=>this._$(id)).filter(Boolean)){const can=active&&el.getAttribute('opacity')!=='0'&&typeof el.animate==='function'&&el.getTotalLength,L=can?el.getTotalLength():0;if(!L){this._motionStop(el);continue;}const id=el.id,k=el.getAttribute('class')||'',rev=k.includes('fu')||k.includes('fL'),out=id.startsWith('fh')||id.startsWith('fex')||(id==='fb'&&!rev)||((id==='fg'||id==='fgi')&&rev),sp=this._lineSp(id,el.__p||0);if(!el.__v||Math.abs(sp-el.__v)/el.__v>0.15)el.__v=sp;const v=400/el.__v,D=L*DL;on.push({el,id,L,D,rev,out,v,t:(relay||!arrows?L+D:L)/v});}const tin=Math.max(0,...on.filter(x=>!x.out).map(x=>x.t)),tout=Math.max(0,...on.filter(x=>x.out).map(x=>x.t));for(const x of on){const {el,id,L,D,rev,out,t}=x,T=relay?tin+tout:t,seg=el.__seg&&id.startsWith('fh')?el.__seg:[0,1],t0=out?tin:tin-t,a=relay?Math.min(1,Math.max(0,t0/T)):0,b=relay?Math.min(1,Math.max(a,(t0+t)/T)):1,col=el.getAttribute('stroke')||'currentColor';const epoch=this._epoch(relay?'relay':id,T*1000);const key=[arrows,relay,T.toFixed(2),a.toFixed(3),b.toFixed(3),rev,Math.round(L),col,seg[0].toFixed(2),seg[1].toFixed(2),c.flow_size].join();if(el.__rk===key&&el.__ra){for(const an of el.__ra)if(an.startTime!==epoch)an.startTime=epoch;continue;}this._motionStop(el);el.__rk=key;el.style.animation='none';el.__ra=arrows?this._arrowRun(x,{T,a,b,relay,seg,col}):this._pulseRun(x,{T,a,b,seg});for(const an of el.__ra)an.startTime=epoch;}this._homePulse(relay?on.find(x=>x.id.startsWith('fh')):null,tin,tout,this._ep&&this._ep.relay?this._ep.relay.at:0);}
  _homePulse(x,tin,tout,at){const e=this._$('gwP');if(!e||typeof e.animate!=='function')return;const T=tin+tout;if(!x||this._c.home_pulse===false||this._c.glow===false||!T){if(e.__an){e.__an.cancel();e.__an=null;e.__k='';}return;}const hit=Math.min(0.98,(tin+x.t*x.L/(x.L+x.D))/T),key=T.toFixed(2)+','+hit.toFixed(3);if(e.__k===key&&e.__an){if(e.__an.startTime!==at)e.__an.startTime=at;return;}if(e.__an)e.__an.cancel();e.__k=key;e.style.transformOrigin=e.getAttribute('cx')+'px '+e.getAttribute('cy')+'px';const peak=Math.min(1,hit+Math.max(0.02,(1-hit)*0.35)),f=(o,op,sc)=>({offset:o,opacity:op,transform:'scale('+sc+')'});e.__an=e.animate([f(0,0,0.8),f(hit,0,0.8),f(peak,0.75,1.12),f(1,0,1.3)],{duration:T*1000,iterations:Infinity});e.__an.startTime=at;}
  _epoch(k,T){const m=this._ep||(this._ep={}),now=(typeof document!=='undefined'&&document.timeline&&document.timeline.currentTime)||0,o=m[k];if(!o){m[k]={T,at:0};return 0;}if(Math.abs(o.T-T)>1){const phase=(((now-o.at)/o.T)%1+1)%1;o.at=now-phase*T;o.T=T;}return o.at;}
  _pulseRun({el,L,D,rev},{T,a,b,seg}){const d=D*100/L,off=seg[0]*d,len=Math.max(0.5,seg[1]*d),from=rev?-100-off:d-off,to=rev?d-off:-100-off,f=(o,p,vis)=>({offset:o,strokeDashoffset:p,visibility:vis});el.style.strokeDasharray='0 '+off.toFixed(2)+' '+len.toFixed(2)+' 1000';const frames=()=>[f(0,from,'hidden'),f(a,from,'hidden'),f(a,from,'visible'),f(b,to,'visible'),f(b,to,'hidden'),f(1,to,'hidden')],opt={duration:T*1000,iterations:Infinity},out=[el.animate(frames(),opt)];if(this._c.glow!==false){const NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'g');g.setAttribute('class','xglow');g.setAttribute('pointer-events','none');el.parentNode.insertBefore(g,el);el.__ag=g;for(const [w,o] of [[18,0.12],[10,0.28]]){const h=document.createElementNS(NS,'path');h.setAttribute('d',el.getAttribute('d'));h.setAttribute('pathLength','100');h.setAttribute('fill','none');h.setAttribute('stroke',el.getAttribute('stroke')||'currentColor');h.style.cssText='stroke-width:'+w+'px;opacity:'+o+';stroke-linecap:butt;stroke-linejoin:round';h.style.strokeDasharray=el.style.strokeDasharray;g.appendChild(h);if(typeof h.animate==='function')out.push(h.animate(frames(),opt));}}return out;}
  _arrowRun({el,L,D,rev},{T,a,b,relay,seg,col}){const NS='http://www.w3.org/2000/svg',fz=Math.min(2.5,Math.max(0.5,Number(this._c.flow_size)||0.7)),gap=Math.max(6,13*fz),k0=fz/0.7,g=document.createElementNS(NS,'g');g.setAttribute('class','xarw');g.setAttribute('pointer-events','none');el.style.strokeDasharray='';el.style.opacity='0';el.parentNode.insertBefore(g,el.nextSibling);el.__ag=g;const S=40,at=s=>{const q=rev?L-s:s,p=el.getPointAtLength(q),p0=el.getPointAtLength(Math.max(0,q-1)),p1=el.getPointAtLength(Math.min(L,q+1));let ang=Math.atan2(p1.y-p0.y,p1.x-p0.x)*180/Math.PI;if(rev)ang+=180;return [p.x,p.y,ang];},pts=[];let prev=null;for(let i=0;i<=S;i++){const q=at(L*i/S);if(prev!==null){while(q[2]-prev>180)q[2]-=360;while(q[2]-prev<-180)q[2]+=360;}prev=q[2];pts.push(q);}const tf=q=>'translate('+q[0].toFixed(1)+'px,'+q[1].toFixed(1)+'px) rotate('+q[2].toFixed(1)+'deg)',n=relay?Math.floor(D/gap)+1:Math.max(1,Math.round(L/gap)),out=[];for(let i=0;i<n;i++){const share=relay?(D?i*gap/D:0):i/n;if(share<seg[0]-1e-6||share>seg[0]+seg[1]+1e-6)continue;const ch=document.createElementNS(NS,'path');ch.setAttribute('d','M-2.2,-3 L1.6,0 L-2.2,3');ch.setAttribute('fill','none');ch.setAttribute('stroke',col);ch.setAttribute('stroke-width',(1.7*k0).toFixed(2));ch.setAttribute('stroke-linecap','round');ch.setAttribute('stroke-linejoin','round');if(k0!==1)ch.setAttribute('d','M'+(-2.2*k0).toFixed(1)+','+(-3*k0).toFixed(1)+' L'+(1.6*k0).toFixed(1)+',0 L'+(-2.2*k0).toFixed(1)+','+(3*k0).toFixed(1));g.appendChild(ch);const kf=(o,q,vis)=>({offset:o,transform:tf(q),visibility:vis});let frames,opt={duration:T*1000,iterations:Infinity};if(relay){const span=b-a,back=i*gap,f0=a+back/(L+D)*span,f1=a+Math.min(L+D,back+L)/(L+D)*span;frames=[kf(0,pts[0],'hidden'),kf(f0,pts[0],'hidden')];pts.forEach((q,j)=>frames.push(kf(Math.min(1,f0+(f1-f0)*j/S),q,'visible')));frames.push(kf(Math.min(1,f1),pts[S],'hidden'),kf(1,pts[S],'hidden'));}else{frames=pts.map((q,j)=>kf(j/S,q,'visible'));opt.iterationStart=i/n;}let last=0;for(const fr of frames){fr.offset=Math.min(1,Math.max(last,fr.offset));last=fr.offset;}const an=ch.animate(frames,opt);an.startTime=0;out.push(an);}return out;}
  _motionStop(el){if(!el.__ra&&!el.__ag)return;if(el.__ra)el.__ra.forEach(a=>a.cancel());if(el.__ag)el.__ag.remove();el.__ra=el.__ag=null;el.__rk='';el.style.animation='';el.style.opacity='';if(!el.id.startsWith('fh'))el.style.strokeDasharray='';}
  _amps(){const g=this._$('amps');if(!g||!this._h)return;const c=this._c,v=this._full()&&c.inverter_current?this._gv(c.inverter_current):null,txt=v===null?'':this._nf(v,1)+' A';if(g.__k===txt)return;g.__k=txt;g.textContent='';if(!txt)return;const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x','296');t.setAttribute('y','192');t.setAttribute('class','vc');t.textContent=txt;g.appendChild(t);}
  // Full layout: the price in two lines (value, unit) to the left of the grid icon
  _gprice(){const g=this._$('gprice');if(!g||!this._h)return;const c=this._c,d=c.detail,v=this._full()&&c.price_sensor&&d!=='essential'&&d!=='normal'?this._gv(c.price_sensor):null,st=v!==null&&this._h.states[c.price_sensor],lines=st?[this._nf(v,2),(st.attributes&&st.attributes.unit_of_measurement)||''].filter(Boolean):[],mv=this._moved(),x=(mv?240:455)-34,y=400,key=lines.join('|')+'|'+x;if(g.__k===key)return;g.__k=key;g.textContent='';lines.forEach((t2,n)=>{const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x',String(x));t.setAttribute('y',String(y+n*13));t.setAttribute('class','vc');t.style.textAnchor='end';t.textContent=t2;g.appendChild(t);});}
  _srcInfo(){const g=this._$('srcinfo');if(!g||!this._h)return;const c=this._c,rows=[];if(c.source_info!==false){const out=this._srcOut().find(x=>x.on),ch=c.charge_source&&this._h.states[c.charge_source];if(out)rows.push(['OUTPUT',out.s,213]);if(ch&&ch.state!=='unknown'&&ch.state!=='unavailable'){const v=ch.state;rows.push(['CHARGE',/only.*solar|solar.*only/i.test(v)?'Solar only':/solar.*(and|\+).*(utility|grid)/i.test(v)?'Solar + grid':v,240]);}}const key=JSON.stringify(rows);if(g.__k===key)return;g.__k=key;g.textContent='';const NS='http://www.w3.org/2000/svg';for(const [label,val,y] of rows){const t=document.createElementNS(NS,'text');t.setAttribute('x','212');t.setAttribute('y',String(y));t.style.textAnchor='end';const a=document.createElementNS(NS,'tspan');a.textContent=label+' ';a.style.cssText='font-size:8px;letter-spacing:.06em;fill:var(--t3)';const b=document.createElementNS(NS,'tspan');b.textContent=val;b.style.cssText='font-size:11.5px;font-weight:600;fill:var(--t1)';t.appendChild(a);t.appendChild(b);g.appendChild(t);}}
  _moreInfo(entityId){if(!entityId)return;this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));}
_setupClicks(){const c=this._c;const bind=(id,entity)=>{const el=this._$(id);if(el&&entity)el.addEventListener('click',()=>this._moreInfo(entity));};bind('nSolar',c.solar);bind('nGrid',this._evBus()&&c.grid_meter?c.grid_meter:c.grid);bind('nLoad',c.load);bind('nBak',c.backup_power);bind('nBat',c.battery||c.soc);{const bi=this._$('batIcon');if(bi&&c.reserve_entity)bi.addEventListener('click',(e)=>{e.stopPropagation();this._moreInfo(c.reserve_entity);});}bind('nEV',c.ev_power||c.ev_soc);bind('nChg',c.charger_ac_power);{const iv=this._$('nInv');if(iv&&this._srcOn())iv.addEventListener('click',()=>this._srcOpen());{const am=this._$('amps');if(am&&c.inverter_current)am.addEventListener('click',()=>this._moreInfo(c.inverter_current));}{const gp=this._$('gprice');if(gp&&c.price_sensor)gp.addEventListener('click',()=>this._moreInfo(c.price_sensor));}const si=this._$('srcinfo');if(si&&this._srcOn())si.addEventListener('click',()=>this._srcOpen());const po=this._$('srcpop');if(po){po.addEventListener('click',e=>{if(e.target===po)this._srcClose();});po.addEventListener('keydown',e=>{if(e.key==='Escape')this._srcClose();});}}XN.forEach(n=>{const el=this._$('nExtra'+n),sw=c['extra'+n+'_switch'],p=c['extra'+n+'_power'];if(!el)return;if(p||sw)el.addEventListener('click',()=>this._moreInfo(p||sw));const on=e=>{e.stopPropagation();this._moreInfo(sw||p);};for(const id of ['exhit'+n,'ex'+n+'Icon']){const h=this._$(id);if(h&&(p||sw))h.addEventListener('click',on);}});const hit=this._$('srhit'),sg=this._$('sunRing');if(hit&&sg)hit.addEventListener('click',(e)=>{e.stopPropagation();sg.classList.add('srshow');clearTimeout(this._srT);this._srT=setTimeout(()=>sg.classList.remove('srshow'),3000);});[1,2].forEach(k=>{const g=this._$('tw'+k);if(g)g.addEventListener('click',(e)=>{e.stopPropagation();this._moreInfo(g.dataset.e);});});[1,2,3].forEach(k=>{const g=this._$('mp'+k);if(g)g.addEventListener('click',(e)=>{e.stopPropagation();this._moreInfo(g.dataset.e);});});const aH=this._$('auhit'),aB=this._$('aulbl');if(aH&&aB){const show=()=>{aB.classList.add('show');clearTimeout(this._auT);this._auT=setTimeout(()=>aB.classList.remove('show'),3000);};aH.addEventListener('pointerenter',show);aH.addEventListener('pointerdown',e=>{e.stopPropagation();show();});aH.addEventListener('click',e=>e.stopPropagation());aH.addEventListener('pointerleave',()=>{clearTimeout(this._auT);this._auT=setTimeout(()=>aB.classList.remove('show'),600);});}}
// Frame path + stroke width: scales with card width (≈0.75px phone, 1px desktop, 2px TV, max 3px); an explicit --xpf-frame-width wins
_ringPath(){const card=this._$('xcard'),svg=this._$('aur');if(!card||!svg)return;const w=card.clientWidth,h=card.clientHeight;if(!w||!h)return;const cs=getComputedStyle(card);const bw=parseFloat(cs.borderTopWidth)||0;const ov=parseFloat(cs.getPropertyValue('--xpf-frame-width'));const dpr=window.devicePixelRatio||1;const sw=ov>0?ov:Math.min(3,Math.max(dpr>=1.5?0.75:1,Math.round(w/480*100)/100));const i=sw/2,W=w-sw,H=h-sw;let r=(parseFloat(cs.borderTopLeftRadius)||20)-bw-i;r=Math.max(0,Math.min(r,Math.min(W,H)/2));const key=w+'|'+h+'|'+r+'|'+sw;if(key===this._ringKey)return;this._ringKey=key;svg.style.setProperty('--fw',sw+'px');const q=v=>Math.round(v*4)/4;const d='M'+q(i+W/2)+','+q(i)+' H'+q(i+W-r)+' A'+q(r)+','+q(r)+' 0 0 1 '+q(i+W)+','+q(i+r)+' V'+q(i+H-r)+' A'+q(r)+','+q(r)+' 0 0 1 '+q(i+W-r)+','+q(i+H)+' H'+q(i+r)+' A'+q(r)+','+q(r)+' 0 0 1 '+q(i)+','+q(i+H-r)+' V'+q(i+r)+' A'+q(r)+','+q(r)+' 0 0 1 '+q(i+r)+','+q(i)+' Z';this._sa(svg,'viewBox','0 0 '+w+' '+h);['aut','au-s','au-b','au-g','aurhit'].forEach(id=>this._sa(this._$(id),'d',d));}
_spd(p){const a=Math.abs(p);if(a<10)return 0;let s=Math.max(ANIM_MIN_SPD,ANIM_MAX_SPD-(a/ANIM_MAX_W)*(ANIM_MAX_SPD-ANIM_MIN_SPD));if(a>=3000)s*=0.4;else if(a>=2000)s*=0.6;else if(a>=1000)s*=0.8;return s;}
// The chevrons of a flow in path order, each with all its copies in the strips
_cvs(cg){return cg.__cv||(cg.__cv=(()=>{const o=[];cg.querySelectorAll('.cv').forEach(p=>{const i=+p.dataset.i;(o[i]||(o[i]=[])).push(p);});return o;})());}
_cvp(a,p,v){for(const e of a)this._ss(e,p,v);}
// Colour the chevrons of a flow by source: `mix` = [[share, colour], …] in path order from the far end; null = the colour of the flow
_cvm(cg,mix){if(!cg)return;const cs=this._cvs(cg),nc=Math.min(10,cs.length);cs.forEach((a,i)=>{let col='';if(mix){const u=((cs.length-1-i)%nc+0.5)/nc;let s=0;col=mix[mix.length-1][1];for(const m of mix){s+=m[0];if(u<s+1e-9){col=m[1];break;}}}this._cvp(a,'stroke',col);});}
_cvN(cg,p){if(!cg)return;const t=this._c.flow_density==='full'?3:xpfTier(p,cg.__tk);if(t===cg.__tk)return;cg.__tk=t;const cs=this._cvs(cg),show=xpfShow(cs.length,XPF_DENS[t]);cs.forEach((a,i)=>this._cvp(a,'visibility',show(i)?'':'hidden'));}
// Speed of a flow, in seconds per run. The rate of the running animation is changed (at the end of the update, see _rates), so its pulses
// stay where they are; a new duration would make them jump
_spdTo(el,sp){if(!el)return;if(XPF_RATE)(this._rq||(this._rq=[])).push([el,FLOW_DUR/sp]);else if(el.__sp!==sp){el.__sp=sp;el.style.setProperty('--spd',sp.toFixed(2)+'s');}}
_rates(){const q=this._rq;this._rq=null;if(q)for(const [el,r] of q)for(const a of el.getAnimations({subtree:true}))if(a.animationName&&Math.abs(a.playbackRate-r)>0.005)a.updatePlaybackRate(r);}
_sf(el,id,p,d,c,o){if(!el)return;el.__p=Math.abs(p);const cg=this._chv&&el.id!=='fh'?this._$('c'+el.id):null;if(Math.abs(p)<10){this._sa(el,'opacity','0');if(cg)cg.classList.add('idle');return;}if(cg){this._ss(cg,'color',c);cg.classList.remove('idle');this._cvN(cg,p);cg.classList.toggle('rv',d==='fL'||d==='fu');}this._sa(el,'stroke',c);this._sa(el,'opacity',o);if(this._fs[id]!==d){this._fs[id]=d;el.setAttribute('class','fa '+d);this._resync=true;}if(this._c.flow_speed!=='synced'&&!this._relayOn()){const fp=this._fsp||(this._fsp={});const sp=this._lineSp(el.id,p);const o0=fp[id];if(!o0||Math.abs(sp-o0)/o0>0.15)fp[id]=sp;this._spdTo(cg||el,fp[id]);}}
// Count-up to a new value. An update while it runs lets it finish, or carries on from the number shown when the target changed
_tween(id,target,fmt){const el=this._$(id);if(!el)return;if(target===null||this._still()){delete this._twq[id];this._st(el,fmt(target));this._twv[id]=target;return;}const q=this._twq[id];if(q&&q.el===el&&Math.abs(q.to-target)<1)return;const from=q&&q.cur!==undefined?q.cur:this._twv[id];if(from===undefined||from===null||Math.abs(target-from)<1){delete this._twq[id];this._st(el,fmt(target));this._twv[id]=target;return;}this._twq[id]={el,from,to:target,fmt,t0:performance.now()};if(!this._twRaf)this._twRaf=requestAnimationFrame(t=>this._twStep(t));}
_twStep(t){this._twRaf=null;const q=this._twq;let live=false;for(const id in q){const w=q[id];let k=Math.min(1,(t-w.t0)/600);k=1-Math.pow(1-k,3);w.cur=w.from+(w.to-w.from)*k;this._st(w.el,w.fmt(w.cur));if(k<1)live=true;else{this._twv[id]=w.to;delete q[id];}}if(live)this._twRaf=requestAnimationFrame(t2=>this._twStep(t2));}
_chMk(pos){const c=this._c,L=this._lang;let o='';const box=(k,lbl,rt)=>'<div class="cbx" id="cx'+k+'"><div class="chd"><span class="chl">'+lbl+'</span><span class="chv" id="cv'+k+'"></span>'+(rt||'<span class="chl gh" aria-hidden="true">'+lbl+'</span>')+'</div><svg class="csv" id="cs'+k+'" role="img" aria-label="'+lbl+'"><text class="cm" y="-20" visibility="hidden"></text><g id="cg'+k+'"></g><line id="cc'+k+'" y1="2" y2="59" stroke="var(--t3)" stroke-width="1" opacity="0" /><g id="cd'+k+'"></g></svg></div>';if((c.energy_chart||'bottom')===pos)o+=box('E',L.today||'TODAY');if((c.battery_chart||'off')===pos)o+=box('B',L.battery,'<span class="chk" id="ckB"></span>');return o;}
_cGeo(svg){const W=Math.max(120,Math.round(svg.clientWidth||svg.getBoundingClientRect().width||300)),H=Math.max(84,Math.min(170,Math.round(W*0.15))),T0=16,B0=H-13;if(svg.style.height!==H+'px')svg.style.height=H+'px';const cl=svg.querySelector('line[id^="cc"]');if(cl)cl.setAttribute('y2',B0);return this._cAx({W,H,T0,B0,n:HIST_POINTS},this._cL0||26);}
// Left margin of a chart = room for its scale; both charts share it so their hours line up
_cAx(G,L0){G.L0=L0;G.X=i=>L0+(i+0.5)/G.n*(G.W-L0);return G;}
// Small diagram (phone, or a low cell in sections view): bigger secondary texts. Narrow card: shorter chart header
_size(){const cw=this._$('xcard')?.clientWidth||0;if(!cw)return;const n=(this._$('main')?.getBoundingClientRect().width||cw-18)<422,m=cw<440;if(n===!!this._nar&&m===!!this._cnar)return;this._nar=n;this._cnar=m;this.classList.toggle('nar',n);this.classList.toggle('cnar',m);this._brk='';this._mwc=new Map();if(this._h)this._schedule();}
// Resize: one redraw per frame, and only when the card size really changed
_onRz(){this._size();if(this._rzRaf)return;this._rzRaf=requestAnimationFrame(()=>{this._rzRaf=null;const cd=this._$('xcard');if(!cd)return;const k=cd.clientWidth+'x'+cd.clientHeight;if(k===this._rzK)return;this._rzK=k;this._ringPath();this._drawSparks();this._size();});}
_drawSparks(){this._drawChartE();this._drawChartB();this._chHead();}
_drawChartE(){const svg=this._$('csE'),g=this._$('cgE');if(!svg||!g)return;const G=this._cGeo(svg);const {W,H,T0,B0,n}=G;svg.setAttribute('viewBox','0 0 '+W+' '+H);const Hh=this._hist||{},off=this._chOffSet(),S=off.has('s')?[]:Hh.solar||[],Ld=off.has('l')?[]:Hh.load||[],Gr=off.has('g')?[]:Hh.grid||[],F=off.has('f')?[]:this._fc||[];let hi=1000,lo=0;for(const a of [S,Ld,Gr,F])for(const v of a)if(v>hi)hi=v;for(const v of Gr)if(v!==null&&v<lo)lo=v;const {mx,mn,step}=xpfScale(hi,lo,Math.max(4,Math.min(8,Math.floor((B0-T0)/9))));const top=mx/1000+' kW',tm=svg.querySelector('.cm');tm.textContent=top;this._cL0=Math.ceil((tm.getComputedTextLength?tm.getComputedTextLength():0)||top.length*5.6)+6;const {L0,X}=this._cAx(G,this._cL0);const Y=v=>B0-(v-mn)/(mx-mn)*(B0-T0),Z=Y(0);G.Y=Y;G.mx=mx;G.mn=mn;this._cgE=G;
const gr=(id,c,op)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:'+c+';stop-opacity:'+(op||0.32)+'"/><stop offset="1" style="stop-color:'+c+';stop-opacity:0"/></linearGradient>';
let o='<defs>'+gr('egS','var(--green)')+gr('egG','var(--red)')+'<linearGradient id="egX" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color:var(--grid);stop-opacity:0.32"/><stop offset="1" style="stop-color:var(--grid);stop-opacity:0"/></linearGradient>'+gr('egL','var(--load)',0.1)+'<filter id="egSh" x="-5%" y="-30%" width="110%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="1.4" flood-color="#000" style="flood-opacity:var(--shd)"/></filter></defs>';
let gp='';for(let v=mn;v<=mx;v+=step){if(!v)continue;const y=Y(v).toFixed(1);gp+='M'+L0+' '+y+'H'+W;o+='<text x="'+(L0-5)+'" y="'+(+y+3).toFixed(1)+'" text-anchor="end">'+(v<0?'\u2212'+(-v/1000):v/1000)+(v===mx?' kW':'')+'</text>';}
o+='<path class="cgr" d="'+gp+'"/><path class="cbl" d="M'+L0+' '+Z.toFixed(1)+'H'+W+'"/><text x="'+(L0-5)+'" y="'+(Z+3).toFixed(1)+'" text-anchor="end">0</text>';
[0,6,12,18,24].forEach((h,k)=>{o+='<text x="'+(L0+h/24*(W-L0)).toFixed(1)+'" y="'+(H-1)+'" text-anchor="'+(k===0?'start':k===4?'end':'middle')+'">'+String(h).padStart(2,'0')+'h</text>';});
const line=(a,st)=>{let d='';for(const r of xpfRuns(a,X,Y))d+=xpfSmooth(r);return d?'<path d="'+d+'" fill="none" '+st+' stroke-linejoin="round" stroke-linecap="round"/>':'';};
const area=(a,fid)=>{let d='';for(const r of xpfRuns(a,X,Y)){if(r.length<2)continue;d+=xpfSmooth(r)+'L'+r[r.length-1][0].toFixed(1)+' '+Z.toFixed(1)+'L'+r[0][0].toFixed(1)+' '+Z.toFixed(1)+'Z';}return d?'<path d="'+d+'" fill="url(#'+fid+')"/>':'';};
if(F.length&&this._fcp)o+='<path d="'+xpfSmooth(this._fcp.map(p=>[X(p[0]),Y(p[1])]))+'" fill="none" style="stroke:var(--fc)" stroke-width="1.1" stroke-dasharray="3 3" stroke-linecap="round" opacity="0.85"/>';
const Gi=Gr.map(v=>v===null?null:Math.max(0,v)),Ge=Gr.map(v=>v===null?null:Math.min(0,v));o+=area(Ld,'egL')+area(Gi,'egG')+line(Gi.map((v,k)=>v>1||Gi[k-1]>1||Gi[k+1]>1?v:null),'stroke="var(--red)" stroke-width="1"');if(mn<0)o+=area(Ge,'egX')+line(Ge.map((v,k)=>v<-1||Ge[k-1]<-1||Ge[k+1]<-1?v:null),'stroke="var(--grid)" stroke-width="1"');
o+=area(S,'egS')+line(S,'stroke="var(--green)" stroke-width="1.2"');
o+=line(Ld,'stroke="var(--load)" stroke-width="1.2" filter="url(#egSh)"');
const now=Date.now(),t0=this._histT0||this._mid(),nk=Math.floor((now-t0)/HIST_SLOT);if(nk>=0&&nk<n){const nx=(L0+(now-t0)/86400000*(W-L0)).toFixed(1);o+='<line x1="'+nx+'" x2="'+nx+'" y1="2" y2="'+B0+'" stroke="var(--t1)" stroke-width="0.8" stroke-dasharray="2 3" opacity="0.4"/>';}
let pk=-1;for(let k=0;k<n;k++)if(S[k]!==null&&S[k]!==undefined&&(pk<0||S[k]>S[pk]))pk=k;if(pk>=0&&S[pk]>=50){const px=X(pk),py=Y(S[pk]),t=this._nf(S[pk]/1000,2)+' kW',bw=t.length*4.7+9,bx=Math.min(W-bw/2-1,Math.max(L0+bw/2,px)),by=Math.max(0.5,py-16);o+='<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="2.4" style="fill:var(--green)" stroke="rgba(0,0,0,0.35)" stroke-width="1"/><rect x="'+(bx-bw/2).toFixed(1)+'" y="'+by.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="12" rx="3.5" style="fill:var(--green)"/><text x="'+bx.toFixed(1)+'" y="'+(by+9).toFixed(1)+'" text-anchor="middle" style="fill:var(--onb);font-weight:700;font-size:8.5px">'+t+'</text>';}
g.innerHTML=o;}
_drawChartB(){const svg=this._$('csB'),g=this._$('cgB');if(!svg||!g)return;const G=this._cGeo(svg);const {W,H,T0,B0,L0,n,X}=G;svg.setAttribute('viewBox','0 0 '+W+' '+H);const Hh=this._hist||{},C=Hh.soc||[],L=this._lang;const Y=v=>B0-Math.max(0,Math.min(100,v))/100*(B0-T0);G.Y=Y;this._cgB=G;
const _gs=(id,op)=>'<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="0" y1="'+Y(100).toFixed(1)+'" x2="0" y2="'+Y(0).toFixed(1)+'">'+[100,83,67,50,33,17,0].map((v,k)=>'<stop offset="'+(k/6).toFixed(3)+'" style="stop-color:'+this._bcc(v).css+(op?';stop-opacity:'+(op*(0.35+0.65*v/100)).toFixed(2):'')+'"/>').join('')+'</linearGradient>';let o='<defs>'+_gs('bgL')+'</defs><path class="cbl" d="M'+L0+' '+B0+'H'+W+'"/>';
[[100,'100'],[0,'0']].forEach(a=>{o+='<text x="'+(L0-5)+'" y="'+(Y(a[0])+3).toFixed(1)+'" text-anchor="end">'+a[1]+'</text>';});
[0,6,12,18,24].forEach((h,k)=>{o+='<text x="'+(L0+h/24*(W-L0)).toFixed(1)+'" y="'+(H-1)+'" text-anchor="'+(k===0?'start':k===4?'end':'middle')+'">'+String(h).padStart(2,'0')+'h</text>';});
let ln='',ar='';for(const r of xpfRuns(C,X,Y)){const d=xpfSmooth(r);ln+=d;if(r.length>1)ar+=d+'L'+r[r.length-1][0].toFixed(1)+' '+B0+'L'+r[0][0].toFixed(1)+' '+B0+'Z';}
if(ln)o+='<path d="'+ln+'" fill="none" stroke="url(#bgL)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>';
const t0=this._histT0||this._mid();let kl=Math.min(n-1,Math.floor((Date.now()-t0)/HIST_SLOT));while(kl>=0&&(C[kl]===null||C[kl]===undefined))kl--;
const kf=C.findIndex(v=>v!==null&&v!==undefined&&v>=99.5);if(kf>=0&&(kl<0||Math.abs(X(kf)-X(kl))>44)){const fx=X(kf),fy=Y(100),tm=Math.floor(kf*HIST_SLOT/3600000),mm=Math.floor(kf*HIST_SLOT/60000)%60,an=fx<L0+24?'start':fx>W-24?'end':'middle';o+='<circle cx="'+fx.toFixed(1)+'" cy="'+fy.toFixed(1)+'" r="2.2" style="fill:'+this._bcc(100).css+'"/><text x="'+fx.toFixed(1)+'" y="'+(fy+11).toFixed(1)+'" text-anchor="'+an+'">'+(L.full?L.full+' ':'')+String(tm).padStart(2,'0')+':'+String(mm).padStart(2,'0')+'</text>';}
if(kl>=0){const cx=X(kl),cy=Y(C[kl]),t=Math.round(C[kl])+'%',bw=t.length*5.2+9,bh=12,bx=Math.min(W-bw/2-1,Math.max(L0+bw/2,cx)),by=cy-bh-5<1?cy+5:cy-bh-5;o+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="2.6" style="fill:'+this._bcc(C[kl]).css+'" stroke="rgba(0,0,0,0.35)" stroke-width="1"/><rect x="'+(bx-bw/2).toFixed(1)+'" y="'+by.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh+'" rx="6" style="fill:'+this._bcc(C[kl]).css+'"/><text x="'+bx.toFixed(1)+'" y="'+(by+9).toFixed(1)+'" text-anchor="middle" style="fill:var(--onb);font-weight:700;font-size:8.5px">'+t+'</text>';}
g.innerHTML=o;}
_chHead(){const L=this._lang,fmt=v=>this._fmt(v),c=this._c;const eE=this._$('cvE'),eB=this._$('cvB');const k=this._chK,Hh=this._hist||{};const now=k!==null&&k!==undefined&&k>=Math.floor((Date.now()-(this._histT0||this._mid()))/HIST_SLOT)-1,lv0=this._live||{};const at=(a,live)=>k!==null&&k!==undefined&&a&&a[k]!==null&&a[k]!==undefined?a[k]:now&&live!==undefined?live:null;
if(eE){const off=this._chOffSet(),sp=(cl,t,id)=>'<span data-s="'+id+'" role="button" tabindex="0" aria-pressed="'+!off.has(id)+'" class="chs'+(off.has(id)?' off':'')+'" style="color:'+cl+'">'+t+'</span>',nar=!!this._cnar,kw=v=>v===null||v===undefined?L.unavailable:nar?this._nf(v,v>=100?0:1):this._nf(v,1)+' kWh',fw=v=>v===null||v===undefined?L.unavailable:fmt(Math.max(0,v));let html;if(k!==null&&k!==undefined){const f=this._fc;html=(this._ns?'':sp('var(--green)','☀ '+fw(at(Hh.solar,lv0.s)),'s'))+sp('var(--load)','⌂ '+fw(at(Hh.load,lv0.l)),'l')+(v=>v!==null&&v<-1?sp('var(--grid)','⚡ '+L.export_+' '+fmt(-v),'g'):sp('var(--red)','⚡ '+L.import_+' '+fw(v),'g'))(at(Hh.grid,lv0.g))+(f?sp('var(--fc)',L.fcst+' '+fw(f[k]),'f'):'');}else{const dv=(e,k)=>this._dayE(e,k);const dS=dv(c.daily_solar,'s'),dL=dv(c.daily_load,'l'),dI=dv(c.daily_import,'i'),dE=dv(c.daily_export,'e');html=(this._ns?'':sp('var(--green)','☀ '+kw(dS),'s'))+sp('var(--load)','⌂ '+kw(dL),'l')+sp('var(--red)','⚡ '+L.import_+' '+kw(dI),'g')+(dE>=0.05?sp('var(--grid)','⚡ '+L.export_+' '+kw(dE),'g'):'')+(this._fc?sp('var(--fc)',L.fcst+' '+kw(xpfKWh(this._fc)),'f'):'')+(nar?'<span style="color:var(--t3)">kWh</span>':'');}const w=eE.clientWidth;if(eE._h!==html||eE.__w!==w){if(eE._h!==html){eE._h=html;eE.innerHTML=html;}this._fitH(eE,k===null||k===undefined);eE.__w=eE.clientWidth;}}
{const ck=this._$('ckB');if(ck){const dv=(e,k)=>this._dayE(e,k);const a=dv(c.daily_charge,'c'),d=dv(c.daily_discharge,'d');const f=v=>v==null||isNaN(v)?L.unavailable:this._nf(v,1);const html=a===undefined&&d===undefined?'':'<span style="color:var(--orange)">+'+f(a)+'</span> / <span style="color:var(--orange)">\u2212'+f(d)+'</span> kWh';if(ck._h!==html){ck._h=html;ck.innerHTML=html;}}}
if(eB){let soc,b;if(k!==null&&k!==undefined){soc=at(Hh.soc,lv0.soc);b=at(Hh.bat,lv0.b);}else{const lv=this._live||{};soc=lv.soc;b=lv.b;}const stt=b===null||b===undefined?'I':b<-20?'C':b>20?'D':'I';const cl=stt==='C'||stt==='D'?'var(--orange)':'#9aa0a6';const html='<span style="color:'+cl+'">'+(soc===null||soc===undefined?L.unavailable:Math.round(soc)+'%')+'</span><span style="color:var(--t2,var(--t1));opacity:0.8">'+(stt==='C'?'▾ '+fmt(-b):stt==='D'?'▴ '+fmt(b):'')+'</span>';if(eB._h!==html){eB._h=html;eB.innerHTML=html;}}}
// Chart header that does not fit (many values, long words): the title goes first, then the text gets smaller
_fitH(e,rest){const p=e.parentElement,full=()=>e.scrollWidth>e.clientWidth+1;e.style.fontSize='';if(rest){p.classList.remove('tt');if(full())p.classList.add('tt');}if(full())e.style.fontSize=Math.max(8,(parseFloat(getComputedStyle(e).fontSize)||10)*e.clientWidth/e.scrollWidth).toFixed(1)+'px';}
_chOffK(){const c=this._c;let h=0;for(const ch of [c.solar,c.grid,c.battery,c.load,c.soc].join('|'))h=(h*31+ch.charCodeAt(0))|0;return 'xpf-chart-off-'+(h>>>0).toString(36);}
_chOffSet(){if(!this._chOff){let a=[];try{a=JSON.parse(localStorage.getItem(this._chOffK())??localStorage.getItem('xpf-chart-off')??'[]');}catch{}this._chOff=new Set(Array.isArray(a)?a:[]);}return this._chOff;}
_chToggle(id){const off=this._chOffSet();if(off.has(id))off.delete(id);else off.add(id);try{localStorage.setItem(this._chOffK(),JSON.stringify([...off]));}catch{}this._drawSparks();}
_setupCharts(){this._chK=null;{const eE=this._$('cvE');if(eE){const tg=e=>{const t=e.target.closest&&e.target.closest('[data-s]');if(!t)return;e.stopPropagation();if(e.type==='keydown'){if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();}this._chToggle(t.dataset.s);};eE.addEventListener('click',tg);eE.addEventListener('keydown',tg);}}for(const k of ['E','B']){const svg=this._$('cs'+k);if(!svg)continue;const show=cx=>{const G=k==='E'?this._cgE:this._cgB;if(!G)return;const r=svg.getBoundingClientRect();const x=(cx-r.left)/r.width*G.W;let i=Math.floor((x-G.L0)/(G.W-G.L0)*G.n);i=Math.max(0,Math.min(G.n-1,i));const nk=Math.floor((Date.now()-(this._histT0||this._mid()))/HIST_SLOT);i=Math.min(i,Math.max(0,nk));this._chK=i;for(const q of ['E','B']){const ln=this._$('cc'+q),G2=q==='E'?this._cgE:this._cgB,d=this._$('cd'+q);if(!ln||!G2)continue;const X2=G2.X(i).toFixed(1);ln.setAttribute('x1',X2);ln.setAttribute('x2',X2);ln.setAttribute('opacity','0.7');const Hh=this._hist||{};let dots='';const dot=(v,cl)=>{if(v!==null&&v!==undefined)dots+='<circle cx="'+X2+'" cy="'+G2.Y(v).toFixed(1)+'" r="2.6" fill="'+cl+'"/>';};if(q==='E'){const off=this._chOffSet();if(!off.has('s'))dot(Hh.solar&&Hh.solar[i],'var(--green)');if(!off.has('l'))dot(Hh.load&&Hh.load[i],'var(--load)');}else{dot(Hh.soc&&Hh.soc[i],'var(--orange)');}d.innerHTML=dots;}this._chHead();};const hide=()=>{this._chK=null;for(const q of ['E','B']){const ln=this._$('cc'+q),d=this._$('cd'+q);if(ln)ln.setAttribute('opacity','0');if(d)d.innerHTML='';}this._chHead();};svg.addEventListener('mousemove',e=>show(e.clientX));svg.addEventListener('mouseleave',hide);let tx=0,ty=0;svg.addEventListener('touchstart',e=>{const t=e.touches[0];tx=t.clientX;ty=t.clientY;show(t.clientX);},{passive:true});svg.addEventListener('touchmove',e=>{const t=e.touches[0];if(Math.abs(t.clientY-ty)>Math.abs(t.clientX-tx)+6)return hide();show(t.clientX);},{passive:true});svg.addEventListener('touchend',hide);svg.addEventListener('touchcancel',hide);}}

_update(){if(!this._h||!this.shadowRoot.getElementById('vs'))return;if(this._srcShown)this._srcRender();this._srcInfo();this._amps();
const c=this._c,L=this._lang;

const _pv=e=>{const v=this._gp(e);return v===null?null:Math.max(0,v);};
const sol1=_pv(c.solar);
const sol2=_pv(c.solar2);
const sol3=_pv(c.solar3);
const _sv=[sol1,sol2,sol3].filter(v=>v!==null);
const sol=_sv.length?_sv.reduce((a,b)=>a+b,0):null;
const batCh=this._gp(c.battery_charge);
const batDis=this._gp(c.battery_discharge);
const bat=(batCh!==null||batDis!==null)?(batDis??0)-(batCh??0):this._norm(this._gp(c.battery),'bat');
const soc=this._gv(c.soc);
let grid=this._norm(this._gp(c.grid),'grid');const gth=Number(c.grid_threshold)||0;if(grid!==null&&Math.abs(grid)<gth)grid=0;
// EV on the grid side (#58): `grid` stays the inverter's grid port (home and battery maths unchanged); the grid node shows the main meter = grid_meter, else grid + EV
const evB=this._evBus(),evP=evB?this._gp(c.ev_power):null;let meter=grid;if(evB){meter=c.grid_meter?this._norm(this._gp(c.grid_meter),'meter'):(grid!==null||evP!==null?(grid??0)+(evP??0):null);if(meter!==null&&Math.abs(meter)<gth)meter=0;}
// Separate AC/DC charger (#21): what it puts into the battery (DC, else AC) is taken off the battery reading so the inverter line shows only the inverter's share
const chOn=!!c.charger_ac_power,chA=chOn?this._gp(c.charger_ac_power):null,chD=chOn?this._gp(c.charger_dc_power):null,chIn=chOn?Math.max(0,chD??chA??0):0,chAin=chOn?Math.max(0,chA??chD??0):0;
const batI=chOn&&c.charger_in_battery!==false&&bat!==null?bat+chIn:(bat??0);
// The load sensor may count consumption as negative (Fronius). None configured: the home is what the inverter puts out plus the grid when
// `inverter_power` is set, else what the sources leave over (solar + grid + battery); a separate charger's draw is taken off
const ldS=c.load?this._gp(c.load):null,invP=c.load?null:this._gp(c.inverter_power);
const load=c.load?(ldS===null?null:Math.abs(ldS)):invP!==null?Math.max(0,invP+(grid??0)-chAin):(sol!==null||grid!==null?Math.max(0,(sol??0)+(grid??0)-chAin+batI):null);
const temp=this._gv(c.temperature);
const gv=this._gv(c.grid_voltage);
const gv2=this._gv(c.grid_voltage_l2);
const gv3=this._gv(c.grid_voltage_l3);
const bv=this._gv(c.battery_voltage);
const pvv=this._gv(c.pv_voltage);
const pvv2=this._gv(c.pv_voltage2);
const pvv3=this._gv(c.pv_voltage3);
const freq=this._gv(c.frequency);

this._tween('vs',sol,v=>this._fmt(v));
this._tween('vb',bat!==null?Math.abs(bat):null,v=>this._fmt(v));
this._tween('vg',meter!==null?Math.abs(meter):null,v=>this._fmt(v));
// Backup / EPS loads (#22): own node and flow from the inverter; when they are part of the load sensor the home shows the rest
const bkOn=!!c.backup_power,bkV=bkOn?this._gp(c.backup_power):null,bkA=bkV!==null?Math.abs(bkV):0,home=load!==null&&bkOn&&c.backup_in_load!==false?Math.max(0,load-bkA):load;
this._tween('vl',home,v=>this._fmt(v));
// Grid node: import in the grid colour, export in the one the energy chart uses for it
const gCol=meter!==null&&meter<-10?'var(--grid)':'var(--red)';this._ss(this._$('vg'),'fill',gCol);{const gi=this._$('gridIcon');if(gi&&gi.__c!==gCol){gi.__c=gCol;gi.style.setProperty('--red',gCol==='var(--red)'?'':gCol);}}
{const g=this._$('as'),box=this._$('twbox'),two=[c.solar,c.solar2,c.solar3].filter(Boolean).length===2;if(g)g.dataset.vx=two?'247':'250';if(two&&box&&sol!==null){const w=this._mw(this._fmt(sol));if(w){this._sa(box,'x',(246-w/2).toFixed(1));this._sa(box,'width',(w+8).toFixed(1));}}}
this._arw('as',sol,'var(--green)');
this._arw('ab',bat!==null?Math.abs(bat):null,'var(--orange)');
this._arw('ag',meter!==null?Math.abs(meter):null,gCol);
this._arw('al',home,'var(--load)');

const socVal=soc??0;
const bpTxt=soc!==null?Math.round(soc)+'%':L.unavailable;for(const k of ['bpf','bpe']){const t=this._$(k);if(t)this._st(t,bpTxt);}
const shu=this._rsv();const ch=bat!==null&&bat<-10&&socVal<100;const _bc=this._bcl(soc!==null?socVal:null),batC=ch?'var(--charge)':_bc;const bw=88*Math.max(0,Math.min(100,socVal))/100;const blEl=this._$('bl');if(blEl){this._sa(blEl,'width',bw.toFixed(1));this._sa(blEl,'fill',batC);this._sc(blEl,'');}const rz=88*Math.max(0,Math.min(100,shu))/100;const rzEl=this._$('brz'),rmEl=this._$('brm');if(rzEl)this._sa(rzEl,'width',rz.toFixed(2));if(rmEl){const mx=(206+rz).toFixed(2);this._sa(rmEl,'x1',mx);this._sa(rmEl,'x2',mx);}const edge=206+bw;{const kf=this._$('bkfr'),ke=this._$('bker'),bf=this._$('bpf');if(kf)this._sa(kf,'width',(edge-196).toFixed(2));if(ke){this._sa(ke,'x',edge.toFixed(2));this._sa(ke,'width',Math.max(0.01,304-edge).toFixed(2));}if(bf)this._sa(bf,'fill','#111');}const bboltEl=this._$('bbolt');if(bboltEl){this._ss(bboltEl,'display',ch?'':'none');this._sa(bboltEl,'fill',edge>285?'#111':'var(--bolt)');}

if(temp!==null)this._st(this._$('tp'),this._temp(c.temperature));else this._st(this._$('tp'),'');
const itS=this._temp(c.indoor_temp);this._st(this._$('itemp'),itS===null?'':itS);
const gvTxt=gv!==null?(gv2!==null&&gv3!==null?gv.toFixed(0)+'/'+gv2.toFixed(0)+'/'+gv3.toFixed(0)+'V':gv.toFixed(0)+'V'):null;
{if(gvTxt!==null&&freq!==null)this._st(this._$('gv'),gvTxt+' \u00B7 '+this._nf(freq,1)+'Hz');else if(gvTxt!==null)this._st(this._$('gv'),gvTxt);else if(freq!==null)this._st(this._$('gv'),this._nf(freq,1)+'Hz');else this._st(this._$('gv'),'');this._fit(this._$('gv'),180);}
if(bv!==null)this._st(this._$('bv'),this._nf(bv,1)+'V');else this._st(this._$('bv'),'');
const btS=this._temp(c.battery_temperature);this._st(this._$('bt'),btS===null?'':btS);

const dS=this._dayE(c.daily_solar,'s'),dI=this._dayE(c.daily_import,'i'),dE=this._dayE(c.daily_export,'e'),dL=this._dayE(c.daily_load,'l'),dC=this._dayE(c.daily_charge,'c'),dD=this._dayE(c.daily_discharge,'d');
// Daily label: symbol + kWh (+ cost); '' when there is neither a value nor a cost
const dayT=(sym,v,cost)=>v===undefined&&!cost?'':sym+' '+[v===undefined?'':this._fmtE(v),cost].filter(Boolean).join(' \u00B7 ');
// Solar node: with 2+ MPPT, compact list left of the sun (x 112–192), daily total right (x 338)
const _mp=[[c.solar,sol1,pvv],[c.solar2,sol2,pvv2],[c.solar3,sol3,pvv3]].map((m,i)=>({e:m[0],p:m[1],v:m[2],n:'PV'+(i+1)})).filter(m=>m.e);
const _twin=_mp.length===2,_list=_mp.length>2;
{const one=this._$('solOne'),tw=this._$('twin');if(one)this._ss(one,'display',_twin?'none':'');if(tw)this._ss(tw,'display',_twin?'':'none');const t=this._$('slbl');if(t)this._ss(t,'display',_twin?'none':'');
if(_twin)_mp.forEach((m,i)=>{const k=i+1,nm=this._$('twn'+k),on=(m.p??0)>10;this._st(nm,String((i===0?c.pv1_name:c.pv2_name)||m.n));this._fit(nm,52);this._$('tw'+k).dataset.e=m.e;this._st(this._$('tww'+k),this._fmt(m.p));this._st(this._$('twv'+k),m.v!==null?m.v.toFixed(0)+'V':'');this._fit(this._$('tww'+k),52);{const x=k===1?220:280,d=c.flow_lines==='straight'?'M'+x+',48 L'+x+',57 L250,57 L250,65':'M'+x+',48 C'+x+',59 250,53 250,65',f2=this._$('twf'+k);this._sa(f2,'d',d);this._sa(this._$('twl'+k),'d',d);}this._ss(this._$('twsun'+k),'opacity',on?'1':'0.3');const f=this._$('twf'+k);this._ss(f,'display',on?'':'none');this._ss(f,'animation',this._still()?'none':'twrun 0.9s linear infinite');});}
for(let k=1;k<=3;k++){const g=this._$('mp'+k);if(!g)continue;const m=_list?_mp[k-1]:null;if(!m){this._ss(g,'display','none');continue;}this._ss(g,'display','');if(g.dataset.e!==m.e)g.dataset.e=m.e;this._sa(g,'transform','translate(0,'+(34-(_mp.length-1)*7+(k-1)*14)+')');this._st(this._$('ml'+k),m.n);this._st(this._$('mw'+k),this._fmt(m.p));this._st(this._$('mv'+k),m.v!==null?m.v.toFixed(0)+'V':'');}
this._st(this._$('ds'),dayT(L.daily,dS,''));this._sa(this._$('ds'),'x',_twin?'348':'338');
{const v0=_mp.length?_mp[0].v:null;this._st(this._$('pv'),!_list&&!_twin&&v0!==null?v0.toFixed(0)+'V':'');}
if(!this._ns){this._sunRing(c);this._wx(c);}
{const dg=this._$('dg'),d2=this._$('dg2'),ci=this._fmtC(c.import_cost),ce=this._fmtC(c.export_cost),li=dayT(L.import_,dI,ci),le=dayT(L.export_,dE,ce),two=(ci||ce)&&li&&le&&!chOn;this._st(dg,two?li:[li,le].filter(Boolean).join(' '));this._st(d2,two?le:'');this._fit(dg,180);this._fit(d2,180);}
this._st(this._$('dl'),dayT(L.daily,dL,''));
this._st(this._$('db'),[dayT(L.charge,dC,''),dayT(L.discharge,dD,'')].filter(Boolean).join(' '));

const solF=sol??0,batF=bat??0,gridF=grid??0,loadF=load??0,homeF=home??0;
this._live={s:sol,l:load,g:grid,b:bat,soc:soc};if(this._chK===null||this._chK===undefined)this._chHead();
const mF=meter??0;const maxP=Math.max(solF,Math.abs(batI),Math.abs(gridF),Math.abs(mF),Math.abs(evP??0),loadF,chAin);
this._relayP=maxP;const syncSpd=maxP>10?this._spd(maxP):3;
if(c.glow!==false){const ref=Math.max(500,solF,Math.abs(batF),Math.abs(mF),homeF),gw=(id,p,g)=>{const e=this._$('gw'+id);if(!e)return;this._ss(e,'opacity',p<10?'0':(0.1+Math.round(Math.min(1,p/ref)*9)*0.02).toFixed(2));if(g&&p>=10)this._sa(e,'fill','url(#gl'+g+')');};gw('S',solF);gw('G',Math.abs(mF),mF<0?'X':'G');gw('H',homeF,c.home_glow_mix===false?'':'M');gw('B',Math.abs(batF),batF<0?'C':'B');}
if(c.flow_speed==='synced'&&!this._relayOn()){if(this._syncSpd<=0||Math.abs(syncSpd-this._syncSpd)/this._syncSpd>0.1){this._syncSpd=syncSpd;if(!XPF_RATE)this._resync=true;}FLOW_IDS.forEach(id=>this._spdTo(this._$('c'+id)||this._$(id),this._syncSpd));}
this._sf(this._$('fs'),'s',solF,'fd','var(--green)','0.8');
this._sf(this._$('fg'),'g',mF,mF>0?'fr':'fL',mF>0?'var(--red)':'var(--green)','0.7');
if(evB){const gc=gridF>0?'var(--red)':'var(--green)';this._sf(this._$('fgi'),'gi',gridF,gridF>0?'fr':'fL',gc,'0.7');const t=this._$('vgi');if(t){this._st(t,Math.abs(gridF)>=10?this._fmt(Math.abs(gridF)):'');this._ss(t,'fill',gc);}}
const FX=xpfFlows(solF,batI,gridF,loadF+(bkOn&&c.backup_in_load===false?bkA:0)),{sToH:_sToH,bDis:_bDis,gImp:_gImp,gB:_gB,sB:_sB,feed:_feed}=FX;
this._sf(this._$('fb'),'b',batI,batI<0?'fd':'fu',batI<0?(_gB>_sB?'var(--red)':'var(--green)'):'var(--orange)','0.75');
if(this._chv)this._cvm(this._$('cfb'),batI<-10&&_gB>0&&_sB>0?[[_sB/(_gB+_sB),'var(--green)'],[_gB/(_gB+_sB),'var(--red)']]:null);
{const _sc=[[_sToH,'var(--green)'],[_bDis,'var(--orange)'],[_gImp,'var(--red)']];let _ac=0;for(let _i=0;_i<3;_i++){const _f=_feed>0?_sc[_i][0]/_feed*100:0;const _p0=this._$('hs'+(_i*2)),_p1=this._$('hs'+(_i*2+1));if(_p0){this._sa(_p0,'offset',_ac.toFixed(1)+'%');this._sa(_p0,'stop-color',_sc[_i][1]);}_ac+=_f;if(_p1){this._sa(_p1,'offset',_ac.toFixed(1)+'%');this._sa(_p1,'stop-color',_sc[_i][1]);}}}
{const _mx=[['fh','h',_sToH,'var(--green)'],['fh2','h2',_bDis,'var(--orange)'],['fh3','h3',_gImp,'var(--red)']],FL=this._hl,FP=this._hp;let _c=0;for(const [_id,_k,_w,_col] of _mx){const el=this._$(_id);if(!el)continue;const _l=_feed>0?_w/_feed*FL:0;if(_l<0.5){this._sa(el,'opacity','0');continue;}this._sf(el,_k,homeF,'fr',_col,'0.75');el.__seg=[(FL-_c-_l)/FL,_l/FL];if(!el.__ra)el.style.strokeDasharray='0 '+(FP-_c-_l).toFixed(2)+' '+_l.toFixed(2)+' '+_c.toFixed(2);_c+=_l;}const cg=this._chv&&this._$('cfh');if(cg){const on=homeF>=10&&_feed>0;cg.classList.toggle('idle',!on);if(on){this._cvN(cg,homeF);this._cvm(cg,[[_sToH/_feed,'var(--green)'],[_bDis/_feed,'var(--orange)'],[_gImp/_feed,'var(--red)']].filter(m=>m[0]>0));if(c.flow_speed!=='synced'){const sp=this._lineSp('fh',homeF),o0=this._cfhSp;if(!o0||Math.abs(sp-o0)/o0>0.15)this._cfhSp=sp;this._spdTo(cg,this._cfhSp);}}}}

{const nB=this._$('nBak');if(nB){this._ss(nB,'display',bkOn?'':'none');if(bkOn){this._tween('bkval',bkV!==null?bkA:null,v=>this._fmt(v));this._st(this._$('bklbl'),(c.backup_name||L.backup).toUpperCase());this._fit(this._$('bklbl'),Object.values(this._xdSlots()).includes('L')?60:120);this._sf(this._$('fbk'),'bk',bkA,'fd','var(--green)','0.75');const dm=bkA>10?'1':'0.25';this._ss(this._$('bkIcon'),'opacity',dm);this._ss(this._$('bkval'),'opacity',dm);}}}
// EV node — visible only when ev_power/ev_soc configured
{const nC=this._$('nChg');if(nC){this._ss(nC,'display',chOn?'':'none');if(chOn){this._tween('vch',chA!==null?Math.max(0,chA):null,v=>this._fmt(v));const ef=chD!==null&&chA!==null&&chA>50&&chD>0&&chD<=chA*1.05?' \u00B7 '+Math.round(Math.min(100,chD/chA*100))+'%':'';this._st(this._$('dchg'),chD!==null?'DC '+this._fmt(Math.max(0,chD))+ef:'');this._ss(this._$('chgIcon'),'opacity',chAin>10?'1':'0.25');this._ss(this._$('vch'),'opacity',chAin>10?'1':'0.25');this._sf(this._$('fca'),'ca',chAin,'fd','var(--red)','0.7');this._sf(this._$('fcb'),'cb',chIn,'fr','var(--red)','0.7');}}}
const nEV=this._$('nEV');
if(nEV){
  if(c.ev_power||c.ev_soc){
    this._ss(nEV,'display','');
    const evV=this._gp(c.ev_power);
    const evAbs=evV!==null?Math.abs(evV):0;
    this._tween('ve',evV!==null?evAbs:null,v=>this._fmt(v));
    const evSoc=this._gv(c.ev_soc);
    const evPill=this._$('evPill');
    if(evPill){
      if(evSoc!==null){
        this._ss(evPill,'display','');
        const et=String(Math.round(evSoc));
        const e1=this._$('evsoc'),e2=this._$('evsoc2');
        if(e1)this._st(e1,et);if(e2)this._st(e2,et);
        const ew=24*Math.max(0,Math.min(100,evSoc))/100;
        const evl=this._$('evl');
        if(evl)this._sa(evl,'width',ew.toFixed(1));
        const eA=this._$('evA'),eB=this._$('evB');
        if(eA){this._sa(eA,'width',ew.toFixed(2));this._sa(eA,'viewBox','420.5 450.5 '+Math.max(ew,0.01).toFixed(2)+' 12');}
        if(eB){const er=24-ew;this._sa(eB,'x',(420.5+ew).toFixed(2));this._sa(eB,'width',er.toFixed(2));this._sa(eB,'viewBox',(420.5+ew).toFixed(2)+' 450.5 '+Math.max(er,0.01).toFixed(2)+' 12');}
        const evCh=evAbs>10;const efC=evCh?'var(--charge)':'var(--batf)';
        if(evl)this._sa(evl,'fill',efC);
        if(e1)this._sa(e1,'fill',evCh?'#fff':'var(--batn)');
        if(e2)this._sa(e2,'fill',efC);
      }else this._ss(evPill,'display','none');
    }
    const dEV=this._ge(c.daily_ev);
    this._st(this._$('de'),dEV!==null?L.daily+' '+this._fmtE(dEV):'');
    if(!evB)this._sf(this._$('fe'),'e',evAbs,'fd','var(--green)','0.75');
    else{
      // Grid-side EV (#58): the inverter covers what it sends onto the bus, the grid the rest; a negative reading (V2G) flows back to the bus
      const inv=evV!==null&&evV>10?Math.min(evV,Math.max(0,-gridF)):0,fI=evV>10?inv/evV:0;
      this._sf(this._$('fe'),'e',evAbs,evV!==null&&evV<0?'fu':'fd',evV!==null&&evV<0?'var(--load)':fI>=0.5?'var(--green)':'var(--red)','0.75');
      if(this._chv)this._cvm(this._$('cfe'),fI>0&&fI<1?[[fI,'var(--green)'],[1-fI,'var(--red)']]:null);
    }
    const evIcon=this._$('evIcon');if(evIcon)this._ss(evIcon,'opacity',evAbs>10?'1':'0.25');
    this._ss(this._$('ve'),'opacity',evAbs>10?'1':'0.25');
    const evbolt=this._$('evbolt');if(evbolt){if(evAbs>10){this._sa(evbolt,'fill','var(--green)');this._sa(evbolt,'stroke','var(--green)');this._sc(evbolt,'led-on');}else{this._sa(evbolt,'fill','var(--batt)');this._sa(evbolt,'stroke','var(--batt)');this._sc(evbolt,'');}}
  }else{this._ss(nEV,'display','none');}
}

// Extra consumer nodes (1-3 above the home, 4-6 below) — generic slots, each with a selectable icon
// Room for each name: up to the branch line, the backup node or the edge of the card
const XS=this._xdSlots(),XR=[54,84],XW={1:[(c.extra2_power||c.extra2_switch)?120:180],2:[180],3:XR};for(const k in XS)XW[k]=XS[k]==='R'?XR:[XS[k]==='L'&&bkOn?70:XS[k]==='L'?120:150];
const iconLbl={appliance:L.appliance,heatpump:L.heatpump,garage:L.garage,car:L.ev,generic:L.extra};
XN.forEach(n=>{
  const nEl=this._$('nExtra'+n);
  if(!nEl)return;
  const pKey=c['extra'+n+'_power'],sKey=c['extra'+n+'_switch'];
  if(pKey||sKey){
    this._ss(nEl,'display','');
    const v=this._gp(pKey);
    const abs=v!==null?Math.abs(v):0;
    if(pKey)this._tween('ex'+n+'val',v!==null?abs:null,val=>this._fmt(val));else{const _ss0=this._h.states[sKey]&&this._h.states[sKey].state;this._st(this._$('ex'+n+'val'),_ss0==='on'?'On':_ss0==='off'?'Off':'--');}
    const iconType=c['extra'+n+'_icon']||'generic';
    const lbl=this._$('ex'+n+'lbl');if(lbl){this._st(lbl,(c['extra'+n+'_name']||iconLbl[iconType]||L.extra).toUpperCase());this._fit(lbl,...(this._$('exhit'+n)?[56]:XW[n]));}
    this._sf(this._$('fex'+n),'ex'+n,abs,'fd','var(--green)','0.75');
    const iconGroup=this._$('ex'+n+'Icon');
    if(iconGroup)Array.from(iconGroup.children).forEach(ch=>{this._ss(ch,'display',(ch.getAttribute('data-t')===iconType)?'':'none');});
    const swOn=!!sKey&&!!this._h.states[sKey]&&this._h.states[sKey].state==='on';
    const box=!!this._$('exhit'+n),used=pKey?abs>10:swOn,dim=(box||used)?'1':'0.25';
    if(iconGroup)this._ss(iconGroup,'opacity',dim);
    const valEl=this._$('ex'+n+'val');if(valEl)this._ss(valEl,'opacity',dim);
    if(box){const grey='#8a909a';if(iconGroup)iconGroup.style.setProperty('--load',used?'':grey);if(valEl)this._ss(valEl,'fill',used?'var(--load)':grey);if(lbl)this._ss(lbl,'fill',used?'var(--load)':grey);}
  }else{this._ss(nEl,'display','none');}
});

// Phase lock — restart all flow animations in the same frame so pulses relay through the inverter
if(this._resync&&c.flow_speed==='synced'&&!this._relayOn()){const half='-'+((XPF_RATE?FLOW_DUR:this._syncSpd)/2).toFixed(2)+'s';FLOW_IDS.map(id=>this._$(id)).filter(Boolean).forEach(el=>{let d='0s';if(el.id==='fh'||el.id==='fh2'||el.id==='fh3')d=half;else if(el.id==='fb'&&this._fs['b']==='fd')d=half;else if(el.id==='fg'&&this._fs['g']==='fL')d=half;el.style.animationDelay=d;if(el.getAnimations)el.getAnimations().forEach(a=>{a.currentTime=0;});});}
this._gprice();try{this._motion();}catch(e){console.error('xPower motion',e);}this._resync=false;this._rates();

const batCap=c.battery_capacity??5120;const shuSoc=this._rsv();
const brEl=this._$('br'),br2=this._$('br2'),brG=this._$('brg');let rt=null;
const _now=Date.now();if(!this._bph)this._bph=[];if(Number.isFinite(batF)){const _lp=this._bph[this._bph.length-1];if(_lp&&_now-_lp[0]>15*60000)this._bph=[];this._bph.push([_now,batF]);if(this._bph.length>3000)this._bph.splice(0,this._bph.length-3000);}
const _cut=_now-15*60000;while(this._bph.length>1&&this._bph[1][0]<=_cut)this._bph.shift();
let bA=batF;if(this._bph.length>1){let sm=0,wt=0;for(let i=0;i<this._bph.length;i++){const t0=Math.max(this._bph[i][0],_cut),t1=i+1<this._bph.length?this._bph[i+1][0]:_now;const d=Math.max(0,t1-t0);sm+=this._bph[i][1]*d;wt+=d;}if(wt>0)bA=sm/wt;}
const rD=(batF>0&&bA>RUNTIME_MIN_W)?bA:batF,rC=(batF<0&&bA<-RUNTIME_MIN_W)?-bA:-batF;
if(batF>RUNTIME_MIN_W&&socVal>shuSoc){rt={min:Math.round((socVal-shuSoc)/100*batCap/rD*60),lbl:Math.round(shuSoc)+'%',col:'var(--orange)',pct:shuSoc};}
else if(batF<-RUNTIME_MIN_W&&socVal>0&&socVal<100){rt={min:Math.round((100-socVal)/100*batCap/rC*60),lbl:'100%',col:'var(--charge)',pct:100};
  const sst=this._h&&this._h.states?this._h.states[c.sun_entity||'sun.sun']:null;const ssT=sst&&sst.state==='above_horizon'&&sst.attributes?Date.parse(sst.attributes.next_setting):NaN;
  if(Number.isFinite(ssT)&&ssT>_now&&_now+rt.min*60000>ssT){const pAt=Math.min(99,socVal+rC*((ssT-_now)/3600000)/batCap*100);rt={sun:ssT,lbl:'~'+Math.round(pAt)+'%',col:'var(--charge)',pct:pAt};}}
if(!rt){if(brG)this._ss(brG,'display','none');}else if(brG&&brEl&&br2){const pad=v=>String(v).padStart(2,'0');let dur,at;
  if(rt.sun){const ts=new Date(rt.sun);dur=pad(ts.getHours())+':'+pad(ts.getMinutes());at='';}
  else if(rt.min>2880){dur='> 48h';at='';}
  else{const h=Math.floor(rt.min/60),m=rt.min%60;const t=new Date(_now+rt.min*60000);dur=h+'h '+pad(m)+'m';at=pad(t.getHours())+':'+pad(t.getMinutes());}
  this._st(brEl,dur);const bt=this._$('brt');this._st(bt,rt.lbl);this._sa(bt,'fill',rt.col);const ba=this._$('bra');this._st(ba,at);this._sa(ba,'dx',at?'4':'0');
  const ck=this._$('brclk'),sg=this._$('brsun');this._ss(ck,'display',rt.sun?'none':'');this._ss(sg,'display',rt.sun?'':'none');
  const bi=this._$('bric'),bf=this._$('bricf');this._sa(bf,'fill',rt.col);this._sa(bf,'width',(8.2*Math.max(8,Math.min(100,rt.pct))/100).toFixed(2));this._ss(brG,'display','');
  const key=dur+rt.lbl+at+(rt.sun?'s':'');if(key!==this._brk){const L1=brEl.getComputedTextLength(),L2=br2.getComputedTextLength();if(L1>0&&L2>0){this._brk=key;const W=9+3.5+L1+7+1+7+12.9+3+L2+4,x0=250-W/2;let x=x0;const tr='translate('+x.toFixed(2)+',463.5)';this._sa(ck,'transform',tr);this._sa(sg,'transform',tr);x+=9+3.5;this._sa(brEl,'x',x.toFixed(2));x+=L1+7;const dv=this._$('brdv');this._sa(dv,'x1',x.toFixed(2));this._sa(dv,'x2',x.toFixed(2));x+=1+7;this._sa(bi,'transform','translate('+x.toFixed(2)+',463.5)');x+=12.9+3;this._sa(br2,'x',x.toFixed(2));}}}

// Self-sufficiency frame — segments anchored to their source: solar top (0), battery bottom (50), grid left (75); smaller segments weigh more (1/f²)
const gridImp=_gImp;
this._tween('va',FX.autarky,v=>Math.round(v)+'%');
const _batDis=_bDis,_solH=_sToH,_tot=_feed;const _seg=(k,st,ln)=>{const el=this._$('au-'+k),l=Math.max(0,ln);if(el){this._sa(el,'stroke-dasharray',l.toFixed(2)+' '+(100-l).toFixed(2));this._sa(el,'stroke-dashoffset',(-st).toFixed(2));}};if(_tot>0){const fS=_solH/_tot*100,fB=_batDis/_tot*100,fG=gridImp/_tot*100;const nb=fB+fG;let t=0;if(nb>0){const cen=(50*fB+75*fG)/nb;t=((cen+nb/2)%100+100)%100;}_seg('s',t,fS);_seg('b',t+fS,fB);_seg('g',t+fS+fB,fG);}else{_seg('s',0,0);_seg('b',0,0);_seg('g',0,0);}this._hm(_tot>0?_solH/_tot:0,_tot>0?_batDis/_tot:0,_tot>0?gridImp/_tot:0);

const wA=c.weather_entity&&this._h.states[c.weather_entity]?this._h.states[c.weather_entity].attributes||{}:null;const wtv=c.weather_temp?this._gv(c.weather_temp):(wA&&typeof wA.temperature==='number'?wA.temperature:null);const whv=c.weather_humidity?this._gv(c.weather_humidity):(wA&&typeof wA.humidity==='number'?wA.humidity:null);
const wicons=this._$('wicons');const wdrop=this._$('wdrop');const wdiv=this._$('wdiv');
const wtEl=this._$('wt');const whEl=this._$('wh');
if(wtv!==null||whv!==null){
  if(wicons)this._ss(wicons,'display','');
  if(wtEl)this._st(wtEl,wtv!==null?(c.weather_temp?this._temp(c.weather_temp):this._tfmt(wtv,wA.temperature_unit)):'');
  if(whEl)this._st(whEl,whv!==null?whv.toFixed(0)+'%':'');
  if(wdrop)this._ss(wdrop,'display',whv!==null?'':'none');
  if(wdiv)this._ss(wdiv,'display',(wtv!==null&&whv!==null)?'':'none');
}else{
  if(wicons)this._ss(wicons,'display','none');
}

const prv=this._gv(c.price_sensor);
const priceIcons=this._$('priceicons');const prEl=this._$('pr');
if(c.price_sensor&&prv!==null){
  if(priceIcons)this._ss(priceIcons,'display','');
  const prU=(this._h&&this._h.states[c.price_sensor]&&this._h.states[c.price_sensor].attributes&&this._h.states[c.price_sensor].attributes.unit_of_measurement)||'';
  if(prEl)this._st(prEl,this._nf(prv,2)+(prU?' '+prU:''));
}else{
  if(priceIcons)this._ss(priceIcons,'display','none');
}

const _led=(id,on,color)=>{const el=this._$(id);if(!el)return;this._sa(el,'fill',on?color:'rgba(255,255,255,0.12)');this._sc(el,on?'led-on':'');};
_led('led1',solF>10,'var(--green)');
_led('led2',batI>10,'var(--orange)');
_led('led3',gridF>10,'var(--red)');

// Grid status dot
const gst=this._gst(c.grid_status);
const gsd=this._$('gsd');if(gsd){if(gst===undefined)this._ss(gsd,'display','none');else{const gl=this._$('glb'),lw=gl.__w&&gl.__n===!!this._nar?gl.__w:(gl.__n=!!this._nar,gl.__w=this._tw(gl));this._sa(gsd,'cx',(66+(lw?lw/2+10:26)).toFixed(1));this._sa(gsd,'fill',gst===null?'var(--t3)':gst?'var(--green)':'var(--red)');this._ss(gsd,'display','');}}
const ivbar=this._$('ivbar');if(ivbar)this._sa(ivbar,'fill',gst===undefined?'#E4002B':gst===null?'#8E8E93':gst?'var(--green)':'var(--red)');

// Sun spin when generating
const sunG=this._$('sunG');if(sunG)this._ss(sunG,'opacity',(this._wxOn||solF>10)?'1':'0.25');
const gridIcon=this._$('gridIcon');if(gridIcon){this._ss(gridIcon,'opacity',Math.abs(mF)>10?'1':'0.25');}
const loadIcon=this._$('loadIcon');if(loadIcon){this._ss(loadIcon,'opacity',homeF>10?'1':'0.25');}
{const nst=this._h&&this._h.states?this._h.states[c.sun_entity||'sun.sun']:null;const ngt=!!(nst&&nst.state==='below_horizon');if(ngt!==this._hmN){this._hmN=ngt;this._sa(this._$('hmDa'),'stop-color',ngt?'#FFE082':'#B3E5FC');this._sa(this._$('hmDb'),'stop-color',ngt?'#FFB300':'#4FC3F7');this._sa(this._$('hmGl'),'opacity',ngt?'1':'0');this._sa(this._$('hmSh'),'opacity',ngt?'0':'0.8');}}
const batIcon=this._$('batIcon');if(batIcon){this._ss(batIcon,'opacity',soc!==null||Math.abs(batF)>10?'1':'0.25');}
this._ss(this._$('vs'),'opacity',solF>10?'1':'0.25');
this._ss(this._$('vg'),'opacity',Math.abs(mF)>10?'1':'0.25');
this._ss(this._$('vl'),'opacity',homeF>10?'1':'0.25');
this._ss(this._$('vb'),'opacity',Math.abs(batF)>10?'1':'0.25');

}

// Sections view: no `rows`, so the cell takes the height of the card (it depends on the width and on the charts shown). Rows set by hand
// in the layout options arrive in the config and the card fills them (see setConfig)
getGridOptions(){return {columns:12,min_columns:6,min_rows:this._c.compact||this._ns?4:6};}
getCardSize(){const n=this._c.compact?4:6;return this._ns?Math.max(2,Math.round(n*this._lay().h/478)):n;}
}

if(!customElements.get('xpower-flow-card'))customElements.define('xpower-flow-card',XPowerFlowCard);
window.customCards=window.customCards||[];
if(!window.customCards.some(x=>x&&x.type==='xpower-flow-card'))window.customCards.push({type:'xpower-flow-card',name:'xPower Flow Card',description:'Universal power flow card for solar hybrid inverters — Deye, Sunsynk, Huawei, Fronius, Growatt, Victron, SolarEdge, Solis',preview:true,documentationURL:'https://github.com/BTNBx/xPower-Flow-Card'});
console.info('%c XPOWER-FLOW %c v'+V+' ','background:#7C4DFF;color:white;font-weight:bold;border-radius:4px 0 0 4px;padding:2px 6px','background:#333;color:white;border-radius:0 4px 4px 0;padding:2px 6px');
