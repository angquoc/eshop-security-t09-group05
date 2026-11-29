# ZAP Desktop screenshots

Real ZAP Desktop 2.17.0 screens for the ZAP slides. Not placed on the slides; kept here as reference and as backup images. Every file is a frame taken from Hương's raw demo clips in `fit-video-template/public/clips/T09Demo/` (recorded 23/10/2026, 1280 x 720).

| File | Shows | Wanted for | Source clip, time |
| --- | --- | --- | --- |
| `01_record_manual_explore.png` | Quick Start → Manual Explore, URL `http://localhost:5174`, Firefox | Record & Playback | `huong_d04_record_replay.mp4`, 0:09 |
| `02_record_resend_200_ok.png` | Manual Request Editor (right-click a History row → Open/Resend with Request Editor) after Send; response `HTTP/1.1 200 OK` | Record & Playback | `huong_d04_record_replay.mp4`, 1:06 |
| `03_fuzz_location_select_1.png` | Fuzzer dialog, the `1` in `/api/orders/1` selected as the fuzz location | Data-driven with ZAP Fuzzer | `huong_d06_data_driven-fuzzer.mp4`, 0:50 |
| `04_fuzz_add_payload.png` | Add Payload dialog | Data-driven with ZAP Fuzzer | `huong_d06_data_driven-fuzzer.mp4`, 1:09 |
| `05_manage_addons_installed.png` | Manage Add-ons, tab Installed (Active scanner rules and other add-ons) | Built-in rules | `huong_d01_install-3.mp4`, 0:29 (cropped to the dialog) |

Not in any clip, so still missing:

- The Requester tab after Send. Image 02 shows the Manual Request Editor instead, which resends the same way.
- The File payload with `order_ids.txt`. The demo used the Numberzz payload type (image 04).
- Tools → Options → Passive Scan Rules, and the Marketplace tab of Manage Add-ons.
- The Scripts tab with the rule script open. The rule was written in VS Code and loaded by the plan, not opened in ZAP Desktop.

These need a new screenshot taken in ZAP Desktop on the demo machine.
