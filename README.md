# Valetudo Vacuum Card
A custom vacuum card for [Home Assistant](https://www.home-assistant.io/) designed to be used with [Valetudo](https://valetudo.cloud/) robot vacuums (although it may also work for other vacuum integrations). It takes inspiration and styling cues from [https://github.com/denysdovhan/vacuum-card](https://github.com/denysdovhan/vacuum-card) as well as reuses his default vacuum image and animation code.

## How to Install
1. Open the "Marketplace" from Home Assistant Settings.
2. Choose the "Add from link" option in the top right and add "https://github.com/colino17/valetudo-vacuum-card"
3. Install the newly added card in the same manner as any other Marketplace item.

## How to Configure
All settings can be configured via the UI, or via YAML. An example of the latter is below:

```yaml
type: custom:valetudo-vacuum-card
entity: vacuum.bb8
name: BB8
# ENTER THE URL FOR YOUR VALETUDO WEBUI TO ADD A QUICK ACCESS BUTTON
valetudo_url: http://bb8.local
# CHOOSE EITHER "bright" (DEFAULT) OR "soft" THEMING FOR PILLS AND ERROR MESSAGES
pill_style: bright
# IDENTIFY THE SPECIFIC ENTITIES RELATED TO YOUR ROBOT
battery_entity: sensor.bb8_battery_level
mode_entity: select.bb8_mode
fan_entity: select.bb8_fan
water_entity: select.bb8_water
area_entity: sensor.bb8_area
error_entity: sensor.bb8_error
detergent_entity: sensor.bb8_detergent
bag_entity: sensor.bb8_bag
water_level_entity: sensor.bb8_water_level
# FOR SELECTIVE ROOM CLEANING IT'S RECOMMENDED TO CREATE INPUT SELECT AND A SCRIPT (SEE BELOW)
room_entity: input_select.downstairs_room
room_script: script.downstairs_room
```

## Optional Inputs and Scripts
It's recommended to create an input select to map your Valetudo segments to rooms in the way you want, as well as scripts that let you kick off targeted cleaning using the settings you prefer. In the example below, most rooms will be cleaned with two passes, but the bathroom will receive three passes on targeted cleaning.

```yaml
input_select:
  downstairs_room:
    options:
      - Bathroom
      - Server Room
      - Lounge
      - Man Cave
script:
  downstairs_room:
    sequence:
      - action: mqtt.publish
        data:
          topic: valetudo/bb8/MapSegmentationCapability/clean/set
          payload: |-
            {% if is_state('input_select.downstairs_room', 'Lounge') %}
              {"segment_ids": ["4"], "iterations": 2, "customOrder": true}
            {% elif is_state('input_select.downstairs_room', 'Man Cave') %}
              {"segment_ids": ["3"], "iterations": 2, "customOrder": true}
            {% elif is_state('input_select.downstairs_room', 'Server Room') %}
              {"segment_ids": ["1"], "iterations": 2, "customOrder": true}
            {% else %}
              {"segment_ids": ["2"], "iterations": 3, "customOrder": true}
            {% endif %}
```

## Screenshots
<img width="578" height="672" alt="screenshot2" src="https://github.com/user-attachments/assets/355ffea0-963f-49e4-8419-edf9151ba0d4" />
<img width="576" height="615" alt="screenshot1" src="https://github.com/user-attachments/assets/cd2fff5d-6277-4462-9e80-f84550dd1d21" />

## Disclosure
Claude was heavily used to assist the development of the subject code.
