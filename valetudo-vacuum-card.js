/*
 * Valetudo Vacuum Card for Home Assistant
 * Based on the look and animations of denysdovhan/vacuum-card (MIT).
 * Single file, no build step, no dependencies.
 */
const CARD_VERSION = '1.0.0';
const VACUUM_IMG = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDkwIiBoZWlnaHQ9IjQ5MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNDkwIDI0NWMwIDEzNS4zMS0xMDkuNjkgMjQ1LTI0NSAyNDVTMCAzODAuMzEgMCAyNDVjMC0zLjAxMy4wNTQzODkxLTYuMDEzLjE2MjIzOS05SDVsNSAzdi0xMmwtOC44NDkxOS01Ljg5OUMxMy4xNjQzIDk3LjAwNjQgMTE3Ljc1NCAwIDI0NSAwYzEyNy4wODkgMCAyMzEuNTc4IDk2Ljc2NzIgMjQzLjgwNCAyMjAuNjQxTDQ4MCAyMjd2MTIuNWw1LTRoNC44MTljLjEyIDMuMTUyLjE4MSA2LjMxOS4xODEgOS41WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik00MTEuNzQ5IDExOWMtNi4zMDctOC4zNDgtMTMuMjctMTYuMjU4LTIwLjg1MS0yMy42NDkyQzM1MS44MSA1Ny4yNDMgMjk5LjM2NCAzNS45NDEgMjQ0Ljc3NCAzNi4wMDAxYy01NC41OS4wNTkxLTEwNi45OSAyMS40NzQ2LTE0NS45OTU0IDU5LjY2N0M1OS43NzM1IDEzMy44NiAzNy4yNTk2IDE4NS43OTcgMzYuMDUxMiAyNDAuMzc0bDIuMDg5NS4wNDZjLjkxOC00MS40NiAxNC4yNTU2LTgxLjM4MiAzNy44NTkzLTExNC43OThWMTI2aDExNnYtMkg3Ny4xNTc2Yy43MjUzLTEuMDA2IDEuNDYtMi4wMDYgMi4yMDQtM0gxOTJ2LTJIODAuODc3OWM1Ljg5ODgtNy42ODMgMTIuMzYyNi0xNC45ODUgMTkuMzYzMS0yMS44Mzk1IDM4LjYxNS0zNy44MTA1IDkwLjQ5MS01OS4wMTE5IDE0NC41MzUtNTkuMDcwNCA1NC4wNDQtLjA1ODUgMTA1Ljk2NiAyMS4wMzA1IDE0NC42NjMgNTguNzU3MiA3LjEyMyA2Ljk0NDcgMTMuNjk0IDE0LjM1MTcgMTkuNjgzIDIyLjE1MjdIMjk5djJoMTExLjYzOGMuNzQ0Ljk5NCAxLjQ3OSAxLjk5NCAyLjIwNCAzSDI5OXYyaDExNS4yNjZjMjMuMzUgMzMuMjEzIDM2LjU4MyA3Mi44MjEgMzcuNTgzIDExMy45NzJsMi4wODktLjA1MWMtMS4wNjYtNDMuODQ4LTE1Ljg4Mi04NS45NjItNDEuOTM4LTEyMC41ODlWMTE5aC0uMjUxWiIgZmlsbD0iI0FBQSIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMzAwIDEyMi41YzAgMzAuMS0yNC42MjQgNTQuNS01NSA1NC41cy01NS0yNC40LTU1LTU0LjVjMC0zMC4wOTk1IDI0LjYyNC01NC41IDU1LTU0LjVzNTUgMjQuNDAwNSA1NSA1NC41Wm0tNCAwYzAgMjcuODU2LTIyLjc5OSA1MC41LTUxIDUwLjVzLTUxLTIyLjY0NC01MS01MC41UzIxNi43OTkgNzIgMjQ1IDcyczUxIDIyLjY0NCA1MSA1MC41WiIgZmlsbD0iIzY2NiIvPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMS4xMjc0MSAyMjEuNTIzQzYuOTU2NyAxNjAuOTcgMzUuMTA1NSAxMDQuNzUgODAuMDk2NCA2My44MDQ1IDEyNS4wODcgMjIuODU4OSAxODMuNzAyLjExNTY3NSAyNDQuNTM2LjAwMDQ0MDE2IDMwNS4zNjktLjExNDgwOSAzNjQuMDcgMjIuNDA2MSA0MDkuMjE2IDYzLjE4MTFjNDQuOTg1IDQwLjYyOTkgNzMuMzA1IDk2LjQ4NzkgNzkuNSAxNTYuNzcxOWwuMDExLjAwMWMtLjAwMi4wMTMtLjAwNC4wMjUtLjAwNy4wMzguMDIxLjIwMi4wNDIuNDA1LjA2Mi42MDdsLS4yNzkuMDI4Yy0uMTQ1LjI4Ni0uMzEyLjQ4My0uMzgyLjU2NWwtLjAwMy4wMDVjLS4xODUuMjE4LS40MDIuNDI2LS42MTEuNjEyLS40MjUuMzc3LS45OTQuODE3LTEuNjUxIDEuMjk0LTEuMzI1Ljk2My0zLjE3MSAyLjE5NC01LjM0MSAzLjU4OC0uMTcuMTA5LS4zNDEuMjE5LS41MTUuMzN2MTIuMjE1bC4yNDktLjE3NGMxLjU0LTEuMDczIDIuODIzLTEuOTgxIDMuNzM2LTIuNjQ0LjM5LS4yODMuNzAzLS41MTUuOTM2LS42OTNsLS4wMDctLjE4My4yNTQtLjAxYy4wNDgtLjAzOC4wODMtLjA2Ny4xMDYtLjA4N2wuMDA4LS4wMDctLjAxLjAxYy0uMDEuMDA5LS4wMzMuMDMyLS4wNjMuMDY2bC0uMDE1LjAxNyA0LjYxNi0uMTgyYzEuMjk4IDMyLjkzOC00LjA2MyA2NS43OTktMTUuNzY0IDk2LjYxNi0xMS43IDMwLjgxNi0yOS40OTkgNTguOTU1LTUyLjMzMSA4Mi43MzEtMjIuODMyIDIzLjc3Ni01MC4yMjYgNDIuNy04MC41NDQgNTUuNjQtMzAuMzE3IDEyLjkzOS02Mi45MzQgMTkuNjI3LTk1Ljg5OCAxOS42NjQtMzIuOTYzLjAzNy02NS41OTQtNi41NzktOTUuOTQxLTE5LjQ1LTMwLjM0Ni0xMi44NzItNTcuNzgzLTMxLjczNS04MC42Njc3LTU1LjQ2LTIyLjg4NDYtMjMuNzI1LTQwLjc0NjMtNTEuODI0LTUyLjUxNTctODIuNjE0LTExLjc2OTM1LTMwLjc5MS0xNy4yMDQyOS02My42NC0xNS45NzkzNzctOTYuNThsMy44MzA4MDcuMTQyVjIzNmMuMTg1NTUgMCAuMzU4OTguMDI1LjUwNDg5LjA1N2wuNTYwOTEuMDIxLS4wMDU4MS4xNThjLjEzMDQ4LjA1My4yNjExOC4xMTIuMzg1ODkuMTcxLjM1MzA1LjE2Ny43ODQ4My4zOTcgMS4yNjY0OS42NjcuODc0MDQuNDg5IDEuOTk5MTUgMS4xNTggMy4yODc2IDEuOTQ5di0xMi4xM2wtLjQ4MTUtLjMwMmMtMi4xNzcxNi0xLjM2Ny00LjAyMDkyLTIuNTM2LTUuMzUyNDYtMy4zOTgtLjY2NDI2LS40MzEtMS4yMTE1NS0uNzkyLTEuNjEyNjItMS4wNjYtLjE5OTA1LS4xMzYtLjM3NTg5LS4yNjEtLjUxODM0LS4zNjZsLS4wMTIyMi0uMDA5Yy0uMDQwNjEtLjAzLS4xMTc4MS0uMDg3LS4yMDc5NS0uMTYzbC0uNjg3NS0uMDY2Wk00NjQuNjQ0IDIzNi40NzVjMy41NjQtMi4xNDcgNy4xMjctNC4zMTIgMTAuMzU2LTYuMzEzdjEyLjUyOGMtMS45MDkgMS4zMS0zLjk0NSAyLjY5OS01Ljk4NyA0LjA4Ni00LjA5MyAyLjc3OS04LjIwNiA1LjU0Ni0xMS4zNzYgNy42NDgtMS41ODYgMS4wNTItMi45MyAxLjkzMy0zLjkxNSAyLjU2Ni0uNDc0LjMwNC0uODU3LjU0Ni0xLjE0LjcxOWwtLjE5LS4wMTEtLjAwNy4xMzFjLS4wNjMuMDM3LS4xMDcuMDYyLS4xMzUuMDc5LS4wMy4wMTctLjA0Mi4wMjUtLjA0Mi4wMjVsLjAyNC0uMDA5Yy4wMS0uMDA0LjAyMy0uMDEuMDM5LS4wMTZsLjA5NS4yNDFjLTMuMjE3IDUyLjg2LTI2LjQ1MyAxMDIuNTE2LTY0Ljk4OSAxMzguODU4LTM4LjY0NiAzNi40NDQtODkuNzU5IDU2Ljc0My0xNDIuODc4IDU2Ljc0My01My4xMiAwLTEwNC4yMzItMjAuMy0xNDIuODc4LTU2Ljc0NS0zOC42NDUzLTM2LjQ0NS02MS45MDI5LTg2LjI4MS02NS4wMTM2LTEzOS4zMWwtLjIxMDguMDEzYy0uMDU0OS0uMTctLjExOTQtLjMtLjE2MTYtLjM3OC0uMDg1OS0uMTYtLjE3ODgtLjI5LS4yNDg5LS4zOC0uMTQwMS0uMTgxLS4yOTkyLS4zNDYtLjQzODYtLjQ4Mi0uMjg1OC0uMjc5LS42NjAxLS41OTgtMS4wNzk2LS45MzYtLjg0ODgtLjY4NC0yLjAyOS0xLjU2My0zLjQxMy0yLjU1Ni0yLjc3NjEtMS45OTEtNi40NjYxLTQuNTA3LTEwLjE4NzMtNi45NzQtMS45ODYyLTEuMzE3LTMuOTg2Ni0yLjYyMi01Ljg2NzYtMy44M3YtMTIuMTU3YzMuMjE3MyAyLjAwMSA2Ljc1NDIgNC4xOSAxMC4yNzgzIDYuMzY1IDUuNjg2IDMuNTA5IDExLjM0MjcgNi45ODUgMTUuNTc3NiA5LjU4MyAyLjExNzUgMS4yOTkgMy44Nzk4IDIuMzc5IDUuMTEyNiAzLjEzNGwxLjA3NzQuNjZjMS4wOTg5IDUxLjAxNyAyMS45MDkgOTkuNjc1IDU4LjEzMDEgMTM1LjcyNSAzNi45MDIgMzYuNzI5IDg2LjgxNiA1Ny40MDEgMTM4Ljg4MSA1Ny41MTggNTIuMDY2LjExNiAxMDIuMDcyLTIwLjMzMSAxMzkuMTM5LTU2Ljg5NSAzNi41MDctMzYuMDEyIDU3LjU1NC04NC43ODcgNTguNzUtMTM1Ljk5Mi4zNTItLjIyNC44MTctLjUxMyAxLjM4NS0uODYxIDEuMzI1LS44MTMgMy4xNzItMS45MjMgNS4zNzEtMy4yMzggMS4yODctLjc3IDIuNjkzLTEuNjA5IDQuMTgzLTIuNDk4bC4wOTctLjA1OGMzLjU3NC0yLjEzMyA3LjYyNC00LjU1IDExLjY2Mi02Ljk4M1pNNi4yMjk5NSAyMTkuNzY0bC4xMTEzMS4wNzJjMS4zMDcxLjg0NyAzLjEzMTU2IDIuMDA0IDUuMzA0MjQgMy4zNjggNC4zNDMgMi43MjcgMTAuMDUwNyA2LjI2NSAxNS43MzM2IDkuNzcyIDUuNjgxOSAzLjUwNyAxMS4zMzU0IDYuOTggMTUuNTY4NiA5LjU3OCAyLjExNjUgMS4yOTggMy44Nzc4IDIuMzc3IDUuMTEgMy4xMzJsMS45MDQ5IDEuMTY2Ljk5MjEtLjAwN2MuMzU0NiA1MS4wMjQgMjAuODQyOCA5OS44NDMgNTcuMDA3MyAxMzUuODM3IDM2LjE2NSAzNS45OTUgODUuMDggNTYuMjUzIDEzNi4xMDQgNTYuMzY3IDUxLjAyNS4xMTUgMTAwLjAzLTE5LjkyNCAxMzYuMzU2LTU1Ljc1NiAzNi4zMjUtMzUuODMyIDU3LjAzMi04NC41NTkgNTcuNjE1LTEzNS41OGwuNTg1LjAwNi0uMDcxLS4wNjZjLjE5LS4yMDQuNDM0LS4zNzQuNTIyLS40MzVsLjAxMi0uMDA4Yy4xNDQtLjEwMS4zMjMtLjIyLjUyNC0uMzUuNDA2LS4yNjIuOTYtLjYwNyAxLjYzMS0xLjAxOCAxLjM0Ni0uODI2IDMuMjEtMS45NDYgNS40MDktMy4yNjEgMS4zMjEtLjc5IDIuNzY0LTEuNjUxIDQuMjkyLTIuNTYzIDMuNTcxLTIuMTMxIDcuNjA4LTQuNTQgMTEuNjM5LTYuOTY5IDUuNzU3LTMuNDY5IDExLjQ3Ni02Ljk2MyAxNS43NzMtOS43MjMgMi4xNTItMS4zODQgMy45MjEtMi41NjUgNS4xNTItMy40NTkuMDUzLS4wMzguMTA0LS4wNzYuMTU0LS4xMTNsLjEwMi0uMDc1Yy02LjIzMy01OC43ODItMzMuOTM3LTExMy4yMTktNzcuODI5LTE1Mi44NjE2QzM2MS42ODkgMjYuODU4IDMwNC4xNjIgNC43ODc0OSAyNDQuNTQ1IDQuOTAwNDIgMTg0LjkyOCA1LjAxMzM2IDEyNy40ODYgMjcuMzAxNyA4My4zOTQ1IDY3LjQyODQgMzkuODU2IDEwNy4wNTIgMTIuNDExNiAxNjEuMjcxIDYuMjI5OTUgMjE5Ljc2NFptMi4wOTkwOCAyMi45MjhjLTEuMzU1NzctLjgzNy0yLjUxMjczLTEuNTMtMy4zODk5MS0yLjAyNi0uNTU1MDUgMzAuNzQgNC43OTkwMSA2MS4zMTUgMTUuNzg2NDggOTAuMDYgMTEuNTM0IDMwLjE3NSAyOS4wMzg1IDU3LjcxMiA1MS40NjU0IDgwLjk2MyAyMi40MjcgMjMuMjUgNDkuMzE1IDQxLjczNiA3OS4wNTUgNTQuMzUgMjkuNzM5IDEyLjYxNCA2MS43MTggMTkuMDk3IDk0LjAyMiAxOS4wNjEgMzIuMzA0LS4wMzYgNjQuMjY5LTYuNTkxIDkzLjk4LTE5LjI3MSAyOS43MTEtMTIuNjgxIDU2LjU1OC0zMS4yMjYgNzguOTMzLTU0LjUyNyAyMi4zNzUtMjMuMyAzOS44MTgtNTAuODc2IDUxLjI4NC04MS4wNzcgMTAuODcxLTI4LjYzMiAxNi4xNTktNTkuMDY0IDE1LjU5NC04OS42NTUtLjczNC41MjItMS41ODQgMS4xMTktMi41MjIgMS43NzMtMy4wOTUgMi4xNTktNy4xNzYgNC45NTgtMTEuMjc3IDcuNzQyLTQuMTAxIDIuNzg1LTguMjI3IDUuNTYtMTEuNDEyIDcuNjczLTEuMjg0Ljg1MS0yLjQxOSAxLjU5Ny0zLjM0IDIuMTk0LTMuNjM3IDUzLjM2MS0yNy4yNjggMTAzLjQxOC02Ni4yMTYgMTQwLjE0N0MzNTAuODU4IDQzNy4yODcgMjk4LjcwMiA0NTggMjQ0LjQ5OCA0NThjLTU0LjIwNCAwLTEwNi4zNTktMjAuNzE0LTE0NS43OTI3LTU3LjkwMy0zOS4xNjc5LTM2LjkzOC02Mi44NDUyLTg3LjM1Ni02Ni4yNzM1LTE0MS4wNTctLjEzMDEtLjExMi0uMjg3Ni0uMjQzLS40NzQyLS4zOTQtLjc2MTEtLjYxMy0xLjg2OTctMS40NDEtMy4yMzQxLTIuNDE5LTIuNzIwOS0xLjk1Mi02LjM2NjMtNC40MzktMTAuMDY1OS02Ljg5MS0zLjY5ODYtMi40NTItNy40MzI5LTQuODU3LTEwLjMyODU3LTYuNjQ0WiIgZmlsbD0iIzY2NiIvPjxyZWN0IHg9IjIzMyIgeT0iMzY1IiB3aWR0aD0iMjQiIGhlaWdodD0iNTMiIHJ4PSIxMiIgc3Ryb2tlPSIjQUFBIiBzdHJva2Utd2lkdGg9IjIiLz48L3N2Zz4=';

const CLEANING = ['cleaning', 'on', 'auto', 'spot', 'edge', 'single_room', 'segment_cleaning', 'zoned_cleaning', 'going_to_target'];
const NO_ERROR = ['', 'unknown', 'unavailable', 'none', 'no error', 'ok', '-', 'null'];
const NO_ROOM = ['', '0', 'unknown', 'unavailable', 'none'];
const LABELS = { vacuum_and_mop: 'Both' };
const ENTITY_KEYS = ['entity', 'battery_entity', 'mode_entity', 'fan_entity', 'water_entity', 'area_entity', 'error_entity', 'detergent_entity', 'bag_entity', 'water_level_entity', 'segment_entity', 'room_entity'];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = (s) => String(s).replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
const label = (o) => LABELS[o] ?? cap(o);

const STYLE = `
:host{display:flex;flex:1;flex-direction:column;--vc-tx:var(--primary-text-color);--vc-tx2:var(--secondary-text-color);--vc-div:var(--entities-divider-color,var(--divider-color));--vc-chip:var(--secondary-background-color,rgba(127,127,127,.12));--vc-ok:var(--success-color,#2e9e5b);--vc-warn:var(--warning-color,#f5a524);--vc-bad:var(--error-color,#e5484d)}
ha-card{flex:1;overflow:hidden;position:relative;background:var(--ha-card-background,var(--card-background-color,transparent))}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
ha-icon{color:var(--vc-tx2);--mdc-icon-size:20px;display:inline-flex}
.hdr{display:flex;align-items:center;padding:8px 8px 0 14px;gap:4px;color:var(--vc-tx2)}
.hdr .sp{flex:1}
.ib{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;padding:0}
.ib:hover{background:var(--vc-chip)}
.tip{display:inline-flex;align-items:center;gap:4px;cursor:pointer}
.tip ha-icon{--mdc-icon-size:18px}
.vac{display:block;width:150px;height:150px;max-width:90%;margin:6px auto;filter:brightness(.9);cursor:pointer;image-rendering:crisp-edges}
.vac.docked{opacity:.5}
.vac.error{filter:brightness(.9) sepia(1) hue-rotate(310deg) saturate(4)}
.vac.cleaning{animation:cleaning 5s linear infinite}
.vac.returning{animation:returning 2s linear infinite}
@keyframes cleaning{0%{transform:rotate(0)}5%{transform:translate(0,-10px)}10%{transform:translate(0,5px)}15%{transform:none}20%,35%{transform:rotate(30deg)}25%{transform:rotate(30deg) translate(0,-10px)}30%{transform:rotate(30deg) translate(0,5px)}40%{transform:none}45%,60%{transform:rotate(-30deg)}50%{transform:rotate(-30deg) translate(0,-10px)}55%{transform:rotate(-30deg) translate(0,5px)}70%,100%{transform:none}}
@keyframes returning{25%{transform:rotate(10deg)}50%{transform:none}75%{transform:rotate(-10deg)}100%{transform:none}}
.meta{text-align:center;margin:6px 0}
.name{font-weight:700;font-size:16px;color:var(--vc-tx)}
.status{color:var(--vc-tx2);display:flex;justify-content:center;align-items:center;gap:8px}
.err{margin:10px 14px 0;padding:8px 12px;border-radius:10px;background:color-mix(in srgb,var(--vc-bad) 16%,transparent);color:var(--vc-bad);display:flex;gap:8px;align-items:center;cursor:pointer}
.err ha-icon{color:var(--vc-bad)}
.row{display:flex;gap:8px;padding:12px 14px 0}
.sel{flex:1;min-width:0;background:var(--vc-chip);border-radius:12px;padding:6px 10px;display:block}
.sel small{display:block;color:var(--vc-tx2);font-size:10px;text-transform:uppercase;letter-spacing:.04em}
.sel select{width:100%;background:none;border:0;color:var(--vc-tx);font:inherit;font-weight:500;padding:0;appearance:none;-webkit-appearance:none;cursor:pointer;outline:none}
.sel select option{background:var(--card-background-color,#fff);color:var(--primary-text-color,#000)}
.sel.off{opacity:.35;pointer-events:none}
.cons{display:flex;gap:8px;padding:10px 14px 0}
.pill{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:999px;padding:5px 6px;font-size:12px;cursor:pointer;background:color-mix(in srgb,var(--vc-ok) 14%,transparent);color:var(--vc-ok)}
.pill ha-icon{--mdc-icon-size:16px;color:inherit}
.pill.bad{background:color-mix(in srgb,var(--vc-warn) 20%,transparent);color:var(--vc-warn)}
.pill.na{background:var(--vc-chip);color:var(--vc-tx2)}
.stats{display:flex;margin-top:12px;border-top:1px solid var(--vc-div)}
.sb{flex:1;text-align:center;padding:10px 0;border-right:1px solid var(--vc-div);color:var(--vc-tx2);cursor:pointer}
.sb:last-child{border:0}
.sb b{display:block;font-size:20px;font-weight:400;color:var(--vc-tx)}
.sb span{font-size:10px;text-transform:uppercase;letter-spacing:.04em}
.room{display:flex;gap:8px;align-items:stretch;padding:10px 14px;border-top:1px solid var(--vc-div)}
.go{border-radius:12px;background:var(--primary-color);color:var(--text-primary-color,#fff);font-weight:500;padding:0 14px;display:flex;align-items:center;gap:6px}
.go ha-icon{color:inherit}
.tb{display:flex;flex-wrap:wrap;justify-content:space-evenly;padding:4px;border-top:1px solid var(--vc-div)}
.tb button{color:var(--vc-tx2);display:flex;align-items:center;gap:4px;padding:12px 10px;border-radius:8px}
.tb button:hover{background:var(--vc-chip)}
.na-card{padding:24px;text-align:center;color:var(--vc-tx2);filter:grayscale(1)}
`;

class ValetudoVacuumCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._busy = false;
    this.shadowRoot.addEventListener('click', (e) => this._onClick(e));
    this.shadowRoot.addEventListener('change', (e) => this._onChange(e));
  }

  static getStubConfig(_hass, entities) {
    return { entity: (entities || []).find((e) => e.startsWith('vacuum.')) || '' };
  }

  static getConfigForm() {
    const ent = (domain, name) => ({ name, selector: { entity: domain ? { domain } : {} } });
    return {
      schema: [
        { ...ent('vacuum', 'entity'), required: true },
        { name: 'name', selector: { text: {} } },
        { name: 'valetudo_url', selector: { text: {} } },
        ent('sensor', 'battery_entity'),
        ent('select', 'mode_entity'),
        ent('select', 'fan_entity'),
        ent('select', 'water_entity'),
        ent('sensor', 'area_entity'),
        ent('sensor', 'error_entity'),
        ent('sensor', 'detergent_entity'),
        ent('sensor', 'bag_entity'),
        ent('sensor', 'water_level_entity'),
        ent('sensor', 'segment_entity'),
        ent('input_select', 'room_entity'),
        ent('script', 'room_script'),
        { name: 'show_name', selector: { boolean: {} } },
        { name: 'show_status', selector: { boolean: {} } },
        { name: 'show_toolbar', selector: { boolean: {} } },
      ],
      computeLabel: (s) => cap(s.name),
    };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error('Specifying entity is required!');
    this._config = { show_name: true, show_status: true, show_toolbar: true, image: 'default', segments: {}, shortcuts: [], ...config };
    this._render();
  }

  getCardSize() { return 8; }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    const ids = ENTITY_KEYS.map((k) => this._config[k]).filter(Boolean);
    if (old && old.states[this._config.entity]?.state !== hass.states[this._config.entity]?.state) this._busy = false;
    if (!old || ids.some((id) => old.states[id] !== hass.states[id])) this._render();
  }

  _s(id) { return id && this._hass ? this._hass.states[id] : undefined; }

  _more(entityId) {
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  _call(domain, service, data, target) { this._hass.callService(domain, service, data, target); }

  _setBusy() {
    this._busy = true;
    this._render();
    clearTimeout(this._busyT);
    this._busyT = setTimeout(() => { this._busy = false; this._render(); }, 15000);
  }

  _onClick(e) {
    const t = e.target.closest('[data-act],[data-more]');
    if (!t || !this._hass) return;
    const c = this._config;
    if (t.dataset.more) return this._more(t.dataset.more);
    const act = t.dataset.act;
    if (act === 'gear') return void window.open(c.valetudo_url, '_blank', 'noopener');
    if (act === 'clean_room') { this._call('script', 'turn_on', { entity_id: c.room_script }); return this._setBusy(); }
    if (act === 'shortcut') {
      const s = c.shortcuts[Number(t.dataset.i)];
      if (s && s.service) { const [d, n] = s.service.split('.'); this._call(d, n, s.service_data, s.target); }
      return;
    }
    this._call('vacuum', act === 'resume' ? 'start' : act, { entity_id: c.entity });
    if (act !== 'locate') this._setBusy();
  }

  _onChange(e) {
    const sel = e.target.closest('select');
    if (!sel || !this._hass) return;
    const { kind, entity } = sel.dataset;
    if (kind === 'vacfan') this._call('vacuum', 'set_fan_speed', { entity_id: this._config.entity, fan_speed: sel.value });
    else this._call(entity.split('.')[0], 'select_option', { entity_id: entity, option: sel.value });
  }

  _select(title, entityId, disabled) {
    const st = this._s(entityId);
    const opts = st?.attributes?.options;
    if (!Array.isArray(opts) || !opts.length) return '';
    return this._selectHtml(title, opts, st.state, `data-entity="${esc(entityId)}"`, disabled);
  }

  _selectHtml(title, opts, value, attrs, disabled) {
    const o = opts.map((x) => `<option value="${esc(x)}" ${x === value ? 'selected' : ''}>${esc(label(x))}</option>`).join('');
    return `<label class="sel ${disabled ? 'off' : ''}"><small>${esc(title)}</small><select ${attrs} ${disabled ? 'disabled' : ''}>${o}</select></label>`;
  }

  _roomName() {
    const c = this._config;
    const st = this._s(c.segment_entity);
    const v = st ? String(st.state).trim() : '';
    if (!st || NO_ROOM.includes(v.toLowerCase())) return null;
    const a = st.attributes || {};
    return c.segments[v] ?? a.rooms?.[v] ?? (typeof a[v] === 'string' ? a[v] : null) ?? `Room ${v}`;
  }

  _battery(state) {
    const c = this._config;
    const b = this._s(c.battery_entity);
    let level = b ? parseFloat(b.state) : parseFloat(this._s(c.entity)?.attributes?.battery_level);
    if (Number.isNaN(level)) return '';
    const icon = level >= 95 ? 'mdi:battery' : level < 5 ? 'mdi:battery-outline' : `mdi:battery-${Math.round(level / 10) * 10}`;
    const bolt = state === 'docked' ? '<ha-icon icon="mdi:lightning-bolt"></ha-icon>' : '';
    return `<span class="tip" data-more="${esc(b ? c.battery_entity : c.entity)}"><ha-icon icon="${icon}"></ha-icon><span>${Math.round(level)}%</span>${bolt}</span>`;
  }

  _pill(entityId, title, icon) {
    const st = this._s(entityId);
    if (!entityId || !st) return '';
    const v = String(st.state).toLowerCase();
    const cls = v === 'ok' ? '' : ['unknown', 'unavailable'].includes(v) ? 'na' : 'bad';
    return `<div class="pill ${cls}" data-more="${esc(entityId)}" title="${esc(st.state)}"><ha-icon icon="${cls === 'bad' ? 'mdi:alert' : icon}"></ha-icon>${esc(title)}</div>`;
  }

  _toolbar(state) {
    const c = this._config;
    if (!c.show_toolbar) return '';
    const b = (act, icon, text) => `<button data-act="${act}"><ha-icon icon="${icon}"></ha-icon>${text}</button>`;
    let btns;
    if (CLEANING.includes(state)) btns = [b('pause', 'mdi:pause', 'Pause'), b('stop', 'mdi:stop', 'Stop'), b('return_to_base', 'mdi:home-map-marker', 'Dock')];
    else if (state === 'paused') btns = [b('resume', 'mdi:play', 'Continue'), b('return_to_base', 'mdi:home-map-marker', 'Dock')];
    else if (state === 'returning') btns = [b('resume', 'mdi:play', 'Continue'), b('pause', 'mdi:pause', 'Pause')];
    else {
      btns = [b('start', 'mdi:play', 'Clean'), b('locate', 'mdi:map-marker', 'Locate')];
      if (state !== 'docked') btns.push(b('return_to_base', 'mdi:home-map-marker', 'Dock'));
      c.shortcuts.forEach((s, i) => btns.push(`<button data-act="shortcut" data-i="${i}" title="${esc(s.name)}"><ha-icon icon="${esc(s.icon || 'mdi:star')}"></ha-icon></button>`));
    }
    return `<div class="tb">${btns.join('')}</div>`;
  }

  _render() {
    const root = this.shadowRoot;
    const c = this._config;
    if (!c || !this._hass) return;
    const ent = this._s(c.entity);
    if (!ent) {
      root.innerHTML = `<style>${STYLE}</style><ha-card><div class="na-card">Vacuum is not available</div></ha-card>`;
      return;
    }
    const state = ent.state;
    const attrs = ent.attributes || {};
    const cleaning = CLEANING.includes(state);
    const animClass = cleaning ? 'cleaning' : state === 'returning' ? 'returning' : state === 'docked' ? 'docked' : state === 'error' ? 'error' : '';
    const room = cleaning ? this._roomName() : null;
    const statusText = cap(attrs.status || state) + (room ? ` · ${room}` : '');

    // error banner
    const errSt = this._s(c.error_entity);
    const errText = errSt && !NO_ERROR.includes(String(errSt.state).trim().toLowerCase()) ? errSt.state : null;

    // mode-aware dropdowns
    const mode = this._s(c.mode_entity)?.state;
    let fan = this._select('Suction', c.fan_entity, mode === 'mop');
    if (!c.fan_entity && Array.isArray(attrs.fan_speed_list) && attrs.fan_speed) {
      fan = this._selectHtml('Suction', attrs.fan_speed_list, attrs.fan_speed, 'data-kind="vacfan"', mode === 'mop');
    }
    const selects = this._select('Mode', c.mode_entity, false) + fan + this._select('Water flow', c.water_entity, mode === 'vacuum');

    const cons = this._pill(c.detergent_entity, 'Detergent', 'mdi:spray-bottle') + this._pill(c.bag_entity, 'Bag', 'mdi:bag-personal-outline') + this._pill(c.water_level_entity, 'Tank', 'mdi:water-outline');

    // stats
    const blocks = [];
    const area = this._s(c.area_entity);
    if (area) {
      let v = parseFloat(area.state);
      let unit = area.attributes.unit_of_measurement || '';
      if (!Number.isNaN(v)) {
        if (/cm/i.test(unit)) { v /= 10000; unit = 'm²'; }
        blocks.push(`<div class="sb" data-more="${esc(c.area_entity)}"><b>${Math.round(v * 10) / 10} ${esc(unit)}</b><span>Area cleaned</span></div>`);
      } else {
        blocks.push(`<div class="sb" data-more="${esc(c.area_entity)}"><b>—</b><span>Area cleaned</span></div>`);
      }
    }
    if (this._s(c.segment_entity)) blocks.push(`<div class="sb" data-more="${esc(c.segment_entity)}"><b>${esc(room || '—')}</b><span>Current room</span></div>`);

    // room picker
    let roomRow = '';
    const rs = this._s(c.room_entity);
    if (rs && Array.isArray(rs.attributes.options)) {
      const sel = this._selectHtml('Room', rs.attributes.options, rs.state, `data-entity="${esc(c.room_entity)}"`, false).replace(/<option value="([^"]*)" ([^>]*)>[^<]*<\/option>/g, (m, v, r) => `<option value="${v}" ${r}>${v}</option>`);
      const go = c.room_script ? '<button class="go" data-act="clean_room"><ha-icon icon="mdi:play"></ha-icon>Clean room</button>' : '';
      roomRow = `<div class="room">${sel}${go}</div>`;
    }

    const img = c.image === 'default' ? VACUUM_IMG : c.image;
    const name = c.name || attrs.friendly_name || '';

    root.innerHTML = `<style>${STYLE}</style><ha-card>
      <div class="hdr">${this._battery(state)}<span class="sp"></span>
        ${c.valetudo_url ? '<button class="ib" data-act="gear" title="Open Valetudo"><ha-icon icon="mdi:cog"></ha-icon></button>' : ''}
        <button class="ib" data-more="${esc(c.entity)}"><ha-icon icon="mdi:dots-vertical"></ha-icon></button></div>
      <img class="vac ${animClass}" src="${esc(img)}" alt="" data-more="${esc(c.entity)}">
      <div class="meta">${c.show_name ? `<div class="name">${esc(name)}</div>` : ''}
        ${c.show_status ? `<div class="status">${this._busy ? '<ha-spinner size="tiny"></ha-spinner>' : ''}<span>${esc(statusText)}</span></div>` : ''}</div>
      ${errText ? `<div class="err" data-more="${esc(c.error_entity)}"><ha-icon icon="mdi:alert"></ha-icon><span>${esc(errText)}</span></div>` : ''}
      ${selects ? `<div class="row">${selects}</div>` : ''}
      ${cons ? `<div class="cons">${cons}</div>` : ''}
      ${blocks.length ? `<div class="stats">${blocks.join('')}</div>` : '<div style="height:12px"></div>'}
      ${roomRow}
      ${this._toolbar(state)}
    </ha-card>`;
  }
}

if (!customElements.get('valetudo-vacuum-card')) customElements.define('valetudo-vacuum-card', ValetudoVacuumCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'valetudo-vacuum-card',
  name: 'Valetudo Vacuum Card',
  description: 'Vacuum card with mode, suction, water flow, consumables, errors, room cleaning and a Valetudo shortcut.',
  preview: true,
});

console.info(`%c VALETUDO-VACUUM-CARD %c ${CARD_VERSION}`, 'color:white;background:blue;font-weight:700', 'color:blue;background:white;font-weight:700');
