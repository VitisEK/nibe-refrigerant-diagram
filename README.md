# NIBE Refrigerant Diagram

A standalone, interactive Lovelace card for visualizing the refrigerant circuit of a NIBE heat pump in Home Assistant.

Tested on NIBE S2125-8 + VVM S320 with NIBE Local REST API sensors. Other models and Modbus integrations can be mapped to equivalent entities.

## Features
- Live compressor frequency and current, suction/discharge/liquid temperatures, low and high pressure.
- Evaporating and condensing saturation temperatures, outdoor and water temperatures.
- Expansion valve opening, actual and target superheat.
- Operating mode and defrost indication; inactive flow arrows when the compressor is stopped.
- Click a component to open its sensor's More Info dialog.
- Responsive layout, native Home Assistant theme colors, no external dependencies.

## HACS installation
1. Open HACS and select **Custom repositories** from the menu.
2. Add `https://github.com/VitisEK/nibe-refrigerant-diagram`, category **Dashboard**.
3. Download the card and refresh Home Assistant.
4. Add a Manual card using the configuration below.

## Manual installation
Copy `nibe-refrigerant-diagram.js` into `/config/www/`, then register `/local/nibe-refrigerant-diagram.js` as a JavaScript module in Dashboard Resources. Use the same card configuration below.

## Configuration
Replace the example entity IDs with those in your Home Assistant installation. All data is read-only. Missing values are displayed as a dash.

```yaml
type: custom:nibe-refrigerant-diagram
entities:
  mode: sensor.nibe_api_operating_priority
  defrost: sensor.nibe_api_defrost_status_eb101
  frequency: sensor.nibe_api_compressor_frequency_eb101
  current: sensor.nibe_api_compressor_current_eb101_ep14
  evap: sensor.nibe_api_low_pressure_dew_point_eb101_bp8
  cond: sensor.nibe_api_high_pressure_dew_point_eb101_bp9
  suction: sensor.nibe_api_suction_gas_temperature_eb101_bt17
  hotgas: sensor.nibe_api_hot_gas_temperature_eb101_bt14
  liquid: sensor.nibe_api_liquid_line_temperature_eb101_bt15
  low: sensor.nibe_api_low_pressure_eb101_bp8
  high: sensor.nibe_api_high_pressure_eb101_bp9
  eev: sensor.nibe_api_eev_opening_degree_eb101
  superheat: sensor.nibe_api_eev_superheat_eb101
  superheat_set: sensor.nibe_api_eev_superheat_reference_eb101
  air: sensor.nibe_api_heat_pump_outdoor_temperature_eb101_bt28
  return: sensor.nibe_api_heat_pump_return_temperature_eb101_bt3
  supply: sensor.nibe_api_condenser_supply_temperature_eb101_bt12
```

Units expected: temperatures in °C, superheat in K (temperature difference), pressures in bar, frequency in Hz, current in A. EEV is shown as the raw register value, not as a percentage. Saturation temperatures must be supplied by sensors; this card does not convert pressure to temperature. Mode and defrost values use the NIBE REST API conventions. The display is currently in Czech. 

This is a functional visualization, not a manufacturer's service diagram. In cooling/defrost the physical heat-exchanger roles reverse; the diagram represents thermodynamic roles, not the exact piping arrangement.

## License
No license has been specified yet.
